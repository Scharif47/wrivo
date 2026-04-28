import type { JSX } from "react";
import Link from "next/link";
import { redirect } from "next/navigation";
import { FileText, Share2, Mail, Image as ImageIcon, Plus } from "lucide-react";
import { auth } from "@/lib/auth";
import { db } from "@/lib/db";
import { ContentBadge } from "@/components/ui/content-badge";
import { GreetingHeadline } from "@/components/features/workspace/greeting-client";

function relativeDate(date: Date): string {
  const diffMs = Date.now() - date.getTime();
  const minutes = Math.floor(diffMs / 60_000);
  if (minutes < 1) return "gerade eben";
  if (minutes < 60) return `vor ${minutes} Min.`;
  const hours = Math.floor(minutes / 60);
  if (hours < 24) return `vor ${hours} Std.`;
  const days = Math.floor(hours / 24);
  if (days === 1) return "gestern";
  if (days < 7) return `vor ${days} Tagen`;
  return date.toLocaleDateString("de-DE", { day: "numeric", month: "short" });
}

function roughWordCount(content: string | null): number {
  if (!content) return 0;
  return content.split(/\s+/).filter(Boolean).length;
}

function userInitials(name: string | null | undefined): string {
  if (!name) return "?";
  return name
    .split(/\s+/)
    .slice(0, 2)
    .map((w) => w[0]?.toUpperCase() ?? "")
    .join("");
}

function workspaceInitials(name: string): string {
  return name
    .split(/\s+/)
    .slice(0, 2)
    .map((w) => w[0]?.toUpperCase() ?? "")
    .join("");
}

const QUICK_ACTIONS = [
  { label: "Blog-Beitrag", contentType: "Blogbeitrag", icon: FileText },
  { label: "LinkedIn-Post", contentType: "Caption", icon: Share2 },
  { label: "E-Mail schreiben", contentType: "E-Mail", icon: Mail },
  { label: "Caption", contentType: "Caption", icon: ImageIcon },
] as const;

export default async function WorkspacePage(): Promise<JSX.Element> {
  const session = await auth();
  if (!session) redirect("/sign-in");

  const member = await db.workspaceMember.findFirst({
    where: { userId: session.user.id },
    include: { workspace: true },
  });

  if (!member) redirect("/sign-in");

  const workspaceId = member.workspace.id;

  const [documentCount, generationAgg, brandVoice, recentDocs] = await Promise.all([
    db.document.count({ where: { workspaceId } }),
    db.generationLog.aggregate({
      where: { workspaceId },
      _sum: { outputTokens: true },
    }),
    db.brandVoice.findUnique({ where: { workspaceId } }),
    db.document.findMany({
      where: { workspaceId },
      orderBy: { updatedAt: "desc" },
      take: 5,
      select: { id: true, title: true, contentType: true, content: true, updatedAt: true },
    }),
  ]);

  const approximateWords = Math.round((generationAgg._sum.outputTokens ?? 0) * 0.75);

  return (
    <div className="flex-1 overflow-y-auto">
      <header className="sticky top-0 z-10 flex items-center gap-4 px-8 py-5 border-b border-border bg-bg">
        <div className="flex items-center gap-2.5 flex-1 min-w-0">
          <div
            className="w-6 h-6 rounded-md grid place-items-center font-bold text-[10px] text-[#1A1102] shrink-0"
            style={{ background: "linear-gradient(135deg, #F5A524, #D97706)" }}
          >
            {workspaceInitials(member.workspace.name)}
          </div>
          <h1 className="text-[15px] font-semibold text-fg truncate">{member.workspace.name}</h1>
        </div>
        <Link href="/documents/new" className="w-btn w-btn-primary">
          <Plus size={14} />
          Neues Dokument
        </Link>
        <div className="w-7 h-7 rounded-full bg-surface-3 border border-border-strong grid place-items-center text-[11px] font-semibold text-fg-2 shrink-0">
          {userInitials(session.user.name)}
        </div>
      </header>

      <div className="px-8 py-7 max-w-4xl">
        <GreetingHeadline name={session.user.name} documentCount={documentCount} />

        <div className="grid grid-cols-3 gap-4 mb-8 w-in" style={{ animationDelay: "40ms" }}>
          <div className="rounded-xl border border-border bg-surface-1 p-5">
            <div className="text-[11px] font-mono text-fg-3 uppercase tracking-[0.3px] mb-3">
              Dokumente
            </div>
            <div className="text-[26px] font-semibold text-fg leading-none">{documentCount}</div>
          </div>

          <div className="rounded-xl border border-border bg-surface-1 p-5">
            <div className="text-[11px] font-mono text-fg-3 uppercase tracking-[0.3px] mb-3">
              Wörter generiert
            </div>
            <div className="text-[26px] font-semibold text-fg leading-none">
              {approximateWords > 0 ? approximateWords.toLocaleString("de-DE") : "0"}
            </div>
          </div>

          <div className="rounded-xl border border-border bg-surface-1 p-5">
            <div className="text-[11px] font-mono text-fg-3 uppercase tracking-[0.3px] mb-3">
              Markenstimme
            </div>
            <div className="flex items-center gap-2 mt-2">
              <span
                className="w-2 h-2 rounded-full shrink-0"
                style={{ background: brandVoice ? "var(--success)" : "var(--fg-4)" }}
              />
              <span className="text-[15px] font-semibold text-fg">
                {brandVoice ? "Konfiguriert" : "Ausstehend"}
              </span>
            </div>
          </div>
        </div>

        <section className="mb-8 w-in" style={{ animationDelay: "60ms" }}>
          <div className="flex items-center justify-between mb-3">
            <h2 className="text-[13px] font-medium text-fg-2">Zuletzt bearbeitet</h2>
            <Link
              href="/documents"
              className="text-[12px] text-fg-3 hover:text-fg transition-colors"
            >
              Alle anzeigen →
            </Link>
          </div>

          {recentDocs.length === 0 ? (
            <div className="rounded-xl border border-dashed border-border bg-surface-1 px-6 py-10 flex flex-col items-center gap-3 text-center">
              <div className="w-9 h-9 rounded-xl bg-surface-2 border border-border grid place-items-center">
                <FileText size={16} className="text-fg-4" />
              </div>
              <div>
                <div className="text-[13.5px] font-medium text-fg mb-1">Noch keine Dokumente</div>
                <div className="text-[12.5px] text-fg-3 leading-relaxed">
                  Erstelle dein erstes Dokument und lege los.
                </div>
              </div>
              <Link
                href="/documents/new"
                className="w-btn w-btn-primary"
                style={{ height: 30, fontSize: 12, marginTop: 4 }}
              >
                <Plus size={13} />
                Erstes Dokument erstellen
              </Link>
            </div>
          ) : (
            <div className="rounded-xl border border-border bg-surface-1 overflow-hidden">
              {recentDocs.map((doc, idx) => (
                <Link
                  key={doc.id}
                  href={`/documents/${doc.id}`}
                  className={`flex items-center gap-4 px-5 py-3.5 hover:bg-surface-2 transition-colors ${
                    idx < recentDocs.length - 1 ? "border-b border-border" : ""
                  }`}
                >
                  <span className="flex-1 min-w-0 text-[13.5px] font-medium text-fg truncate">
                    {doc.title}
                  </span>
                  <ContentBadge type={doc.contentType} />
                  <span className="text-[12px] text-fg-4 tabular-nums w-16 text-right shrink-0">
                    {roughWordCount(doc.content).toLocaleString("de-DE")} W.
                  </span>
                  <span className="text-[12px] text-fg-4 w-24 text-right shrink-0">
                    {relativeDate(doc.updatedAt)}
                  </span>
                </Link>
              ))}
            </div>
          )}
        </section>

        <section className="w-in" style={{ animationDelay: "120ms" }}>
          <h2 className="text-[13px] font-medium text-fg-2 mb-3">Schnellstart</h2>
          <div className="grid grid-cols-4 gap-3">
            {QUICK_ACTIONS.map((action) => {
              const Icon = action.icon;
              return (
                <Link
                  key={action.label}
                  href={`/documents/new?type=${action.contentType}`}
                  className="flex flex-col items-start gap-3 p-4 rounded-xl border border-border bg-surface-2 hover:bg-surface-3 hover:border-border-strong transition-[background,border-color] duration-150 group"
                >
                  <div className="w-7 h-7 rounded-lg bg-surface-3 border border-border grid place-items-center group-hover:border-border-strong transition-colors duration-150">
                    <Icon size={14} className="text-accent" />
                  </div>
                  <span className="text-[13px] font-medium text-fg">{action.label}</span>
                </Link>
              );
            })}
          </div>
        </section>
      </div>
    </div>
  );
}
