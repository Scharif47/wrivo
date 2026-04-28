"use client";

import type { JSX } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { signOut } from "next-auth/react";
import {
  FileText, LayoutGrid, Mic2, BarChart3, Settings,
  ChevronDown, Search, LayoutDashboard, LogOut,
} from "lucide-react";

type SidebarUser = Readonly<{
  name?: string | null;
  email?: string | null;
  image?: string | null;
}>;

type SidebarWorkspace = Readonly<{
  name: string;
  planId: string;
  planStatus: string;
}> | null;

function initials(name: string): string {
  return name
    .split(/\s+/)
    .slice(0, 2)
    .map((w) => w[0]?.toUpperCase() ?? "")
    .join("")
    .slice(0, 2);
}

function displayWorkspaceName(name: string): string {
  return name.replace(/'s Workspace$/, "").trim() || name;
}

function planLabel(planId: string, planStatus: string): string {
  if (planStatus === "trialing") return "Pro-Test";
  if (planId === "pro") return "Pro";
  return "Free";
}

const navItems = [
  { id: "workspace", label: "Übersicht",     icon: LayoutDashboard, href: "/workspace" },
  { id: "documents", label: "Dokumente",     icon: FileText,        href: "/documents", count: 24 },
  { id: "templates", label: "Vorlagen",      icon: LayoutGrid,      href: "/templates" },
  { id: "voice",     label: "Markenstimme",  icon: Mic2,            href: "/brand-voice" },
  { id: "usage",     label: "Nutzung",       icon: BarChart3,       href: "/usage" },
  { id: "settings",  label: "Einstellungen", icon: Settings,        href: "/settings" },
] as const;

function activeItemFromPath(pathname: string): string {
  if (pathname.startsWith("/workspace"))   return "workspace";
  if (pathname.startsWith("/documents"))   return "documents";
  if (pathname.startsWith("/templates"))   return "templates";
  if (pathname.startsWith("/brand-voice")) return "voice";
  if (pathname.startsWith("/usage"))       return "usage";
  if (pathname.startsWith("/settings"))    return "settings";
  return "";
}

export function Sidebar({
  user,
  workspace,
}: Readonly<{ user: SidebarUser; workspace: SidebarWorkspace }>): JSX.Element {
  const pathname = usePathname();
  const activeId = activeItemFromPath(pathname);

  const isTrialing = workspace?.planStatus === "trialing";
  const isPro = workspace?.planId === "pro" && workspace.planStatus === "active";

  return (
    <aside className="w-58 shrink-0 h-full bg-surface-1 border-r border-border flex flex-col">
      {/* User row — links to account page */}
      <Link
        href="/account"
        className="flex items-center gap-2.5 mx-2 mt-2 mb-0 p-[8px_10px] rounded-lg border border-border bg-transparent hover:bg-surface-2 transition-colors duration-150 w-[calc(100%-16px)]"
      >
        {user.image ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={user.image}
            alt=""
            referrerPolicy="no-referrer"
            className="w-6 h-6 rounded-full shrink-0 object-cover"
          />
        ) : (
          <div className="w-6 h-6 rounded-full bg-surface-3 border border-border-strong text-fg-2 grid place-items-center text-[11px] font-semibold shrink-0">
            {initials(user.name ?? "?")}
          </div>
        )}
        <div className="flex-1 min-w-0">
          <div className="text-[13px] font-medium leading-[1.2] text-fg truncate">
            {user.name ?? "Kein Name"}
          </div>
          <div className="font-mono text-[10px] text-fg-3 leading-[1.3] truncate">{user.email}</div>
        </div>
        <ChevronDown size={10} className="text-fg-3 shrink-0" />
      </Link>

      {/* Search */}
      <div className="px-2 pt-2 pb-2.5">
        <div className="flex items-center gap-2 px-2.5 py-1.5 rounded-lg bg-surface-2 border border-transparent">
          <Search size={14} className="text-fg-3 shrink-0" />
          <span className="text-[12.5px] text-fg-3 flex-1">Suchen …</span>
          <span className="w-kbd">⌘K</span>
        </div>
      </div>

      {/* Nav */}
      <nav className="px-2 flex flex-col gap-px">
        {navItems.map((item) => {
          const isActive = item.id === activeId;
          const Icon = item.icon;
          return (
            <Link
              key={item.id}
              href={item.href}
              className={`flex items-center gap-2.5 h-7.5 px-2.5 rounded-md text-[13px] transition-[background,color] duration-150 ${
                isActive
                  ? "bg-surface-2 font-medium text-fg"
                  : "font-normal text-fg-2 hover:bg-surface-2 hover:text-fg"
              }`}
            >
              <Icon size={16} className={isActive ? "text-accent" : "text-fg-3"} />
              <span className="flex-1">{item.label}</span>
              {"count" in item && item.count != null && (
                <span className="font-mono text-[10.5px] text-fg-4">{item.count}</span>
              )}
            </Link>
          );
        })}

        <button
          onClick={() => void signOut({ callbackUrl: "/sign-in" })}
          className="flex items-center gap-2.5 h-7.5 px-2.5 rounded-md text-[13px] w-full font-normal text-fg-2 hover:bg-surface-2 hover:text-fg transition-[background,color] duration-150 mt-px"
        >
          <LogOut size={16} className="text-fg-3" />
          <span>Abmelden</span>
        </button>
      </nav>

      <div className="flex-1" />

      {/* Plan card */}
      <div className="p-2 border-t border-border">
        {!isPro && (
          <div className="p-3 rounded-[10px] bg-surface-2 border border-border mb-2">
            <div className="flex items-center gap-1.5 mb-1.5">
              <div className={`w-1.5 h-1.5 rounded-full ${isTrialing ? "bg-accent" : "bg-fg-4"}`} />
              <span className="font-mono text-[10px] text-fg-3 uppercase tracking-[0.4px]">
                {isTrialing ? "Pro-Test" : "Free"}
              </span>
            </div>
            <div className="text-[11.5px] text-fg-3 leading-[1.4] mb-2.5">
              {isTrialing
                ? "Testphase aktiv. Upgrade, um nach der Testphase weiterzumachen."
                : "Upgrade für 100k Tokens/Monat und alle Markenstimmen-Features."}
            </div>
            <Link
              href="/account"
              className="w-btn w-btn-primary w-full flex items-center justify-center"
              style={{ height: 28, fontSize: 12 }}
            >
              {isTrialing ? "Plan verwalten" : "Upgraden"}
            </Link>
          </div>
        )}

      </div>
    </aside>
  );
}
