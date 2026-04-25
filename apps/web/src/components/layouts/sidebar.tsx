"use client";

import type { JSX } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { FileText, LayoutGrid, Mic2, BarChart3, Settings, ChevronDown, Search } from "lucide-react";

const navItems = [
  { id: "documents", label: "Documents", icon: FileText, href: "/documents", count: 24 },
  { id: "templates", label: "Templates", icon: LayoutGrid, href: "/templates" },
  { id: "voice",     label: "Brand voice", icon: Mic2, href: "/brand-voice" },
  { id: "usage",     label: "Usage", icon: BarChart3, href: "/usage" },
  { id: "settings",  label: "Settings", icon: Settings, href: "/settings" },
] as const;

function activeItemFromPath(pathname: string): string {
  if (pathname.startsWith("/documents")) return "documents";
  if (pathname.startsWith("/templates")) return "templates";
  if (pathname.startsWith("/brand-voice")) return "voice";
  if (pathname.startsWith("/usage")) return "usage";
  if (pathname.startsWith("/settings")) return "settings";
  return "";
}

export function Sidebar(): JSX.Element {
  const pathname = usePathname();
  const activeId = activeItemFromPath(pathname);

  return (
    <aside className="w-58 shrink-0 h-full bg-surface-1 border-r border-border flex flex-col">
      <button className="flex items-center gap-2.5 mx-2 mt-2 mb-0 p-[8px_10px] rounded-lg border border-border bg-transparent text-left cursor-pointer transition-colors duration-150 hover:bg-surface-2 w-[calc(100%-16px)]">
        <div
          className="w-5.5 h-5.5 rounded-md grid place-items-center font-bold text-[11px] text-[#1A1102] tracking-[-0.3px] shrink-0"
          style={{ background: "linear-gradient(135deg, #F5A524, #D97706)" }}
        >
          MR
        </div>
        <div className="flex-1 min-w-0">
          <div className="text-[13px] font-medium leading-[1.2] text-fg truncate">Möller & Reuss</div>
          <div className="font-mono text-[10px] text-fg-3 leading-[1.3]">Team · Pro</div>
        </div>
        <ChevronDown size={10} className="text-fg-3 shrink-0" />
      </button>

      <div className="px-2 pt-2 pb-2.5">
        <div className="flex items-center gap-2 px-2.5 py-1.5 rounded-lg bg-surface-2 border border-transparent">
          <Search size={14} className="text-fg-3 shrink-0" />
          <span className="text-[12.5px] text-fg-3 flex-1">Search…</span>
          <span className="w-kbd">⌘K</span>
        </div>
      </div>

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
      </nav>

      <div className="flex-1" />

      <div className="p-2 border-t border-border">
        <div className="p-3 rounded-[10px] bg-surface-2 border border-border mb-2">
          <div className="flex items-center gap-1.5 mb-1.5">
            <div className="w-1.5 h-1.5 rounded-full bg-accent" />
            <span className="font-mono text-[10px] text-fg-3 uppercase tracking-[0.4px]">Pro trial</span>
          </div>
          <div className="text-[12.5px] text-fg mb-0.5">11 days remaining</div>
          <div className="text-[11.5px] text-fg-3 leading-[1.4] mb-2.5">
            Full access to brand voices and 100k tokens/mo.
          </div>
          <button className="w-btn w-btn-primary w-full" style={{ height: 28, fontSize: 12 }}>
            Upgrade
          </button>
        </div>

        <div className="flex items-center gap-2 px-1.5 py-2.5">
          <div className="w-5.5 h-5.5 rounded-full bg-[#3F3F46] text-fg grid place-items-center text-[10px] font-semibold shrink-0">
            LW
          </div>
          <div className="flex-1 min-w-0">
            <div className="text-[12px] font-medium leading-[1.2] truncate">Lena Wagner</div>
            <div className="text-[10.5px] text-fg-3 leading-[1.2] truncate">lena@moeller-reuss.de</div>
          </div>
          <button className="w-iconbtn" style={{ width: 22, height: 22 }}>
            <Settings size={13} />
          </button>
        </div>
      </div>
    </aside>
  );
}
