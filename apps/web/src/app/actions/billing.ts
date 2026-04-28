"use server";

import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { auth, signOut } from "@/lib/auth";
import { db } from "@/lib/db";
import { stripe } from "@/lib/stripe";

async function getAuthenticatedWorkspace() {
  const session = await auth();
  if (!session) redirect("/sign-in");

  const member = await db.workspaceMember.findFirst({
    where: { userId: session.user.id },
    select: {
      workspace: {
        select: {
          id: true,
          stripeCustomerId: true,
          stripeSubscriptionId: true,
          planId: true,
          planStatus: true,
        },
      },
    },
  });

  if (!member) redirect("/sign-in");

  return { session, workspace: member.workspace };
}

async function ensureStripeCustomer(
  workspaceId: string,
  userId: string,
  currentCustomerId: string | null,
): Promise<string> {
  if (currentCustomerId) return currentCustomerId;

  const user = await db.user.findUnique({
    where: { id: userId },
    select: { email: true, name: true },
  });

  const customer = await stripe().customers.create({
    email: user?.email ?? undefined,
    name: user?.name ?? undefined,
    metadata: { workspaceId },
  });

  await db.workspace.update({
    where: { id: workspaceId },
    data: { stripeCustomerId: customer.id },
  });

  return customer.id;
}

export async function createCheckoutSession(): Promise<void> {
  const { session, workspace } = await getAuthenticatedWorkspace();

  const customerId = await ensureStripeCustomer(
    workspace.id,
    session.user.id,
    workspace.stripeCustomerId,
  );

  const checkoutSession = await stripe().checkout.sessions.create({
    customer: customerId,
    mode: "subscription",
    line_items: [{ price: process.env.STRIPE_PRO_PRICE_ID!, quantity: 1 }],
    subscription_data: { metadata: { workspaceId: workspace.id } },
    success_url: `${process.env.NEXT_PUBLIC_APP_URL}/account?success=1`,
    cancel_url: `${process.env.NEXT_PUBLIC_APP_URL}/account`,
    metadata: { workspaceId: workspace.id },
  });

  redirect(checkoutSession.url!);
}

export async function cancelSubscriptionAction(): Promise<void> {
  const { workspace } = await getAuthenticatedWorkspace();

  if (!workspace.stripeSubscriptionId) throw new Error("No active subscription");

  await stripe().subscriptions.update(workspace.stripeSubscriptionId, {
    cancel_at_period_end: true,
  });

  await db.subscription.update({
    where: { workspaceId: workspace.id },
    data: { cancelAtPeriodEnd: true },
  });

  revalidatePath("/account");
}

export async function restoreSubscriptionAction(): Promise<void> {
  const { workspace } = await getAuthenticatedWorkspace();

  if (!workspace.stripeSubscriptionId) throw new Error("No active subscription");

  await stripe().subscriptions.update(workspace.stripeSubscriptionId, {
    cancel_at_period_end: false,
  });

  await db.subscription.update({
    where: { workspaceId: workspace.id },
    data: { cancelAtPeriodEnd: false },
  });

  revalidatePath("/account");
}

export async function cancelTrialAction(): Promise<void> {
  const { workspace } = await getAuthenticatedWorkspace();

  if (!workspace.stripeSubscriptionId) throw new Error("No active subscription");

  await stripe().subscriptions.cancel(workspace.stripeSubscriptionId);

  await db.$transaction([
    db.workspace.update({
      where: { id: workspace.id },
      data: { planId: "free", planStatus: "active", stripeSubscriptionId: null },
    }),
    db.subscription.deleteMany({ where: { workspaceId: workspace.id } }),
  ]);

  revalidatePath("/account");
}

export async function deleteAccountAction(): Promise<void> {
  const session = await auth();
  if (!session) redirect("/sign-in");

  const userId = session.user.id;

  const ownedMemberships = await db.workspaceMember.findMany({
    where: { userId, role: "OWNER" },
    select: {
      workspace: { select: { id: true, stripeSubscriptionId: true } },
    },
  });

  // Cancel any active Stripe subscriptions before deleting
  for (const { workspace } of ownedMemberships) {
    if (workspace.stripeSubscriptionId) {
      try {
        await stripe().subscriptions.cancel(workspace.stripeSubscriptionId);
      } catch {
        // Subscription may already be canceled — continue with deletion
      }
    }
  }

  const workspaceIds = ownedMemberships.map((m) => m.workspace.id);

  await db.$transaction([
    db.workspace.deleteMany({ where: { id: { in: workspaceIds } } }),
    db.user.delete({ where: { id: userId } }),
  ]);

  await signOut({ redirectTo: "/" });
}
