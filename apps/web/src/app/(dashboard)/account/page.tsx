import type { JSX } from "react";
import { redirect } from "next/navigation";
import { ChevronRight, GitBranch, Check, TriangleAlert } from "lucide-react";
import { auth } from "@/lib/auth";
import { db } from "@/lib/db";
import {
  createCheckoutSession,
  cancelSubscriptionAction,
  cancelTrialAction,
  restoreSubscriptionAction,
  deleteAccountAction,
} from "@/app/actions/billing";

function initials(name?: string | null): string {
  if (!name) return "?";
  return name
    .split(/\s+/)
    .slice(0, 2)
    .map((w) => w[0]?.toUpperCase() ?? "")
    .join("");
}

function formatDate(date: Date): string {
  return date.toLocaleDateString("de-DE", { day: "numeric", month: "long", year: "numeric" });
}

const FREE_FEATURES = [
  "Unbegrenzte Dokumente",
  "1 Markenstimme",
  "10.000 Tokens / Monat",
  "Standard-Generierungsgeschwindigkeit",
];

const PRO_FEATURES = [
  "Alles aus Free",
  "5 Markenstimmen",
  "100.000 Tokens / Monat",
  "Prioritätssupport",
];

export default async function AccountPage(): Promise<JSX.Element> {
  const session = await auth();
  if (!session) redirect("/sign-in");

  const [user, member] = await Promise.all([
    db.user.findUnique({
      where: { id: session.user.id },
      select: { name: true, email: true, image: true, createdAt: true },
    }),
    db.workspaceMember.findFirst({
      where: { userId: session.user.id },
      include: { workspace: { include: { subscription: true } } },
    }),
  ]);

  if (!user || !member) redirect("/sign-in");

  const { workspace } = member;
  const subscription = workspace.subscription;

  const isTrialing = workspace.planStatus === "trialing";
  const isPro = workspace.planId === "pro";
  const isActiveSubscription =
    subscription !== null &&
    !subscription.cancelAtPeriodEnd &&
    subscription.status === "active";
  const isCanceledAtPeriodEnd = subscription?.cancelAtPeriodEnd === true;

  const currentPlanIsPro = isPro || isTrialing;
  const currentPlanIsFree = !currentPlanIsPro;

  const showCancelOption = (isTrialing || isActiveSubscription) && !isCanceledAtPeriodEnd;

  return (
    <>
      <header className="h-13 shrink-0 flex items-center gap-3 px-6 border-b border-border">
        <div className="flex items-center gap-1.5 text-[12.5px] text-fg-3">
          <span>Einstellungen</span>
          <ChevronRight size={10} className="text-fg-4" />
          <span className="text-fg">Konto</span>
        </div>
      </header>

      <div className="flex-1 overflow-auto px-8 py-8 pb-16">
        <div className="max-w-xl">

          {/* ── Profile ───────────────────────────────────────── */}
          <section className="mb-10">
            <h2 className="text-[11px] font-mono text-fg-3 uppercase tracking-[0.4px] mb-4">Profil</h2>
            <div className="rounded-xl border border-border bg-surface-1 overflow-hidden">
              <div className="p-6 flex items-center gap-5">
                {user.image ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={user.image}
                    alt=""
                    referrerPolicy="no-referrer"
                    className="w-14 h-14 rounded-full object-cover shrink-0"
                  />
                ) : (
                  <div className="w-14 h-14 rounded-full bg-surface-3 border border-border grid place-items-center text-[18px] font-semibold text-fg-2 shrink-0">
                    {initials(user.name)}
                  </div>
                )}
                <div className="flex-1 min-w-0">
                  <div className="text-[16px] font-semibold text-fg leading-[1.2] mb-0.5">
                    {user.name ?? "Kein Name"}
                  </div>
                  <div className="text-[13px] text-fg-3">{user.email}</div>
                  <div className="flex items-center gap-1.5 mt-2 text-[11.5px] text-fg-4">
                    <GitBranch size={12} />
                    GitHub · Mitglied seit {formatDate(user.createdAt)}
                  </div>
                </div>
              </div>
              <div className="px-6 py-3 border-t border-border bg-surface-2">
                <p className="text-[12px] text-fg-4 leading-relaxed">
                  Name, E-Mail und Profilbild werden über dein GitHub-Konto verwaltet und können hier nicht geändert werden.
                </p>
              </div>
            </div>
          </section>

          {/* ── Plan management ───────────────────────────────── */}
          <section className="mb-10">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-[11px] font-mono text-fg-3 uppercase tracking-[0.4px]">Mitgliedschaft</h2>
              {isTrialing && (
                <span className="font-mono text-[10.5px] text-accent border border-accent/30 bg-accent/10 px-2 py-0.5 rounded-full">
                  Testphase aktiv
                </span>
              )}
            </div>

            <div className="grid grid-cols-2 gap-3">
              {/* Free card */}
              <div
                className={`rounded-xl border p-5 flex flex-col ${
                  currentPlanIsFree
                    ? "border-border-strong bg-surface-1"
                    : "border-border bg-surface-1 opacity-60"
                }`}
              >
                <div className="flex items-start justify-between mb-1">
                  <div className="text-[15px] font-semibold text-fg">Free</div>
                  {currentPlanIsFree && (
                    <span className="font-mono text-[10px] text-fg-3 bg-surface-2 border border-border px-1.5 py-0.5 rounded-full">
                      Aktuell
                    </span>
                  )}
                </div>
                <div className="text-[13px] text-fg-3 mb-4">Kostenlos</div>
                <ul className="flex flex-col gap-1.5 flex-1">
                  {FREE_FEATURES.map((f) => (
                    <li key={f} className="flex items-start gap-2 text-[12px] text-fg-2">
                      <Check size={12} className="text-fg-3 mt-0.5 shrink-0" />
                      {f}
                    </li>
                  ))}
                </ul>
                {currentPlanIsPro && !isTrialing && (
                  <form action={cancelSubscriptionAction}>
                    <button
                      type="submit"
                      className="w-btn w-full mt-4"
                      style={{ height: 32, fontSize: 12.5 }}
                    >
                      Zu Free wechseln
                    </button>
                  </form>
                )}
              </div>

              {/* Pro card */}
              <div
                className={`rounded-xl border p-5 flex flex-col ${
                  currentPlanIsPro
                    ? "border-accent bg-accent/5"
                    : "border-border bg-surface-1"
                }`}
              >
                <div className="flex items-start justify-between mb-1">
                  <div className="text-[15px] font-semibold text-fg">Pro</div>
                  {currentPlanIsPro && (
                    <span className="font-mono text-[10px] text-accent border border-accent/30 bg-accent/10 px-1.5 py-0.5 rounded-full">
                      {isTrialing ? "Testphase" : "Aktuell"}
                    </span>
                  )}
                </div>
                <div className="text-[13px] text-fg-3 mb-4">29 € / Monat</div>
                <ul className="flex flex-col gap-1.5 flex-1">
                  {PRO_FEATURES.map((f) => (
                    <li key={f} className="flex items-start gap-2 text-[12px] text-fg-2">
                      <Check size={12} className="text-accent mt-0.5 shrink-0" />
                      {f}
                    </li>
                  ))}
                </ul>
                {currentPlanIsFree && (
                  <form action={createCheckoutSession}>
                    <button
                      type="submit"
                      className="w-btn w-btn-primary w-full mt-4"
                      style={{ height: 32, fontSize: 12.5 }}
                    >
                      Upgraden
                    </button>
                  </form>
                )}
              </div>
            </div>

            {/* Active subscription renewal info */}
            {isActiveSubscription && subscription && (
              <div className="mt-3 px-4 py-3 rounded-lg bg-surface-2 border border-border">
                <p className="text-[12px] text-fg-3">
                  Nächste Abrechnung:{" "}
                  <span className="text-fg">{formatDate(subscription.currentPeriodEnd)}</span>
                </p>
              </div>
            )}

            {/* Already-canceling info + restore */}
            {isCanceledAtPeriodEnd && subscription && (
              <div className="mt-3 px-4 py-3 rounded-lg bg-surface-2 border border-border flex items-center justify-between gap-4">
                <p className="text-[12px] text-fg-3">
                  {"Abo endet am "}
                  <span className="text-fg">{formatDate(subscription.currentPeriodEnd)}</span>
                  {". Danach wechselst du zu Free."}
                </p>
                <form action={restoreSubscriptionAction}>
                  <button
                    type="submit"
                    className="w-btn w-btn-primary shrink-0"
                    style={{ height: 30, fontSize: 12 }}
                  >
                    Kündigung zurücknehmen
                  </button>
                </form>
              </div>
            )}
          </section>

          {/* ── Danger zone ───────────────────────────────────── */}
          <section>
            <div className="flex items-center gap-2 mb-4">
              <TriangleAlert size={13} className="text-danger" />
              <h2 className="text-[11px] font-mono text-danger uppercase tracking-[0.4px]">
                Gefahrenzone
              </h2>
            </div>

            <div className="rounded-xl border border-danger/20 overflow-hidden divide-y divide-danger/10">
              {showCancelOption && (
                <div className="px-5 py-4 flex items-center justify-between gap-6 bg-danger/4">
                  {isTrialing ? (
                    <>
                      <div className="min-w-0">
                        <div className="text-[13px] font-medium text-fg mb-0.5">
                          Testphase kündigen
                        </div>
                        <div className="text-[12px] text-fg-3 leading-relaxed">
                          Die Testphase endet sofort und dein Konto wechselt unmittelbar zu Free.
                        </div>
                      </div>
                      <form action={cancelTrialAction} className="shrink-0">
                        <button
                          type="submit"
                          className="whitespace-nowrap h-8 px-3.5 rounded-lg border text-[12px] font-medium cursor-pointer transition-colors duration-150 border-danger/30 text-danger bg-danger/8 hover:bg-danger/15"
                        >
                          Testphase beenden
                        </button>
                      </form>
                    </>
                  ) : (
                    <>
                      <div className="min-w-0">
                        <div className="text-[13px] font-medium text-fg mb-0.5">
                          Pro-Abo kündigen
                        </div>
                        <div className="text-[12px] text-fg-3 leading-relaxed">
                          {subscription
                            ? `Aktiv bis ${formatDate(subscription.currentPeriodEnd)}, danach automatisch zu Free.`
                            : "Zum Ende der aktuellen Abrechnungsperiode gekündigt."}
                        </div>
                      </div>
                      <form action={cancelSubscriptionAction} className="shrink-0">
                        <button
                          type="submit"
                          className="whitespace-nowrap h-8 px-3.5 rounded-lg border text-[12px] font-medium cursor-pointer transition-colors duration-150 border-danger/30 text-danger bg-danger/8 hover:bg-danger/15"
                        >
                          Abo kündigen
                        </button>
                      </form>
                    </>
                  )}
                </div>
              )}

              <div className="px-5 py-4 flex items-center justify-between gap-6 bg-danger/4">
                <div className="min-w-0">
                  <div className="text-[13px] font-medium text-fg mb-0.5">Konto löschen</div>
                  <div className="text-[12px] text-fg-3 leading-relaxed">
                    Alle Daten werden unwiderruflich gelöscht.
                    {isActiveSubscription || isTrialing ? " Das aktive Abo wird sofort beendet." : ""}
                  </div>
                </div>
                <form action={deleteAccountAction} className="shrink-0">
                  <button
                    type="submit"
                    className="whitespace-nowrap h-8 px-3.5 rounded-lg border text-[12px] font-medium cursor-pointer transition-colors duration-150 border-danger/30 text-danger bg-danger/8 hover:bg-danger/15"
                  >
                    Konto löschen
                  </button>
                </form>
              </div>
            </div>
          </section>

        </div>
      </div>
    </>
  );
}
