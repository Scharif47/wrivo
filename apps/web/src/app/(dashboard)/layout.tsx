import type { JSX, ReactNode } from "react";
import { redirect } from "next/navigation";
import { Sidebar } from "@/components/layouts/sidebar";
import { auth } from "@/lib/auth";
import { db } from "@/lib/db";

export default async function DashboardLayout({ children }: Readonly<{ children: ReactNode }>): Promise<JSX.Element> {
  const session = await auth();
  if (!session) redirect("/sign-in");

  const member = await db.workspaceMember.findFirst({
    where: { userId: session.user.id },
    select: {
      workspace: { select: { name: true, planId: true, planStatus: true } },
    },
  });

  return (
    <div className="flex h-screen bg-bg overflow-hidden">
      <Sidebar
        user={session.user}
        workspace={
          member
            ? {
                name: member.workspace.name,
                planId: member.workspace.planId,
                planStatus: member.workspace.planStatus,
              }
            : null
        }
      />
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">{children}</div>
    </div>
  );
}
