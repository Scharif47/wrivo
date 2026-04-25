"use client";

import { type JSX, useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { Plus, ChevronDown, Bell, ChevronRight } from "lucide-react";
import { UsageMeter } from "@/components/ui/usage-meter";
import { DocCard, type DocCardData } from "./doc-card";

const FILTER_TYPES = ["All", "Blog post", "Caption", "Email", "Ad copy"] as const;
type FilterType = (typeof FILTER_TYPES)[number];

const STATS = [
  { label: "Documents", value: "24", trend: "+4 this week" },
  { label: "Tokens used", value: "68.4k", trend: "68.4% of monthly" },
  { label: "Active brand voices", value: "3", trend: "Möller & Reuss · HR · Retail" },
  { label: "Avg. generation time", value: "2.1s", trend: "−0.4s vs last week" },
] as const;

type Props = Readonly<{ docs: DocCardData[]; greeting: string; dateLabel: string }>;

export function DocumentsClient({ docs, greeting, dateLabel }: Props): JSX.Element {
  const router = useRouter();
  const [activeFilter, setActiveFilter] = useState<FilterType>("All");

  const filteredDocs =
    activeFilter === "All" ? docs : docs.filter((d) => d.type === activeFilter);

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (
        e.key === "n" &&
        !e.metaKey &&
        !e.ctrlKey &&
        !(e.target instanceof HTMLInputElement) &&
        !(e.target instanceof HTMLTextAreaElement)
      ) {
        router.push("/documents/new");
      }
    };
    document.addEventListener("keydown", handleKey);
    return () => document.removeEventListener("keydown", handleKey);
  }, [router]);

  return (
    <>
      <header className="h-13 shrink-0 flex items-center gap-3 px-6 border-b border-border">
        <div className="flex items-center gap-1.5 text-[12.5px] text-fg-3">
          <span>Workspace</span>
          <ChevronRight size={10} className="text-fg-4" />
          <span className="text-fg">Documents</span>
        </div>
        <div className="flex-1" />
        <UsageMeter used={68400} total={100000} />
        <button className="w-iconbtn">
          <Bell size={14} />
        </button>
        <div className="w-px h-4.5 bg-border mx-1" />
        <button onClick={() => router.push("/documents/new")} className="w-btn w-btn-primary">
          <Plus size={14} />
          New document
          <span
            className="w-kbd"
            style={{ background: "rgba(0,0,0,0.15)", borderColor: "rgba(0,0,0,0.2)", color: "rgba(26,17,2,0.6)" }}
          >
            N
          </span>
        </button>
      </header>

      <div className="flex-1 overflow-auto px-10 py-8 pb-12">
        <div className="flex items-end gap-5 mb-7">
          <div>
            <div className="font-mono text-[11px] text-fg-3 uppercase tracking-[0.4px] mb-1.5">
              {dateLabel}
            </div>
            <h1 className="text-[28px] font-semibold tracking-[-0.6px] m-0 text-fg">{greeting}</h1>
            <div className="text-[14px] text-fg-2 mt-1">
              Du hast <span className="text-fg">3 Entwürfe</span> offen und deine Brand Voice wurde heute früh aktualisiert.
            </div>
          </div>
          <div className="flex-1" />
          <div className="flex gap-1.5 items-center">
            {FILTER_TYPES.map((f) => (
              <button
                key={f}
                onClick={() => setActiveFilter(f)}
                className={`h-7 px-2.75 rounded-md border text-[12.5px] cursor-pointer transition-[background,border-color,color] duration-150 ${
                  f === activeFilter
                    ? "border-border-strong bg-surface-2 text-fg"
                    : "border-transparent bg-transparent text-fg-2 hover:bg-surface-2 hover:text-fg"
                }`}
              >
                {f}
              </button>
            ))}
            <div className="w-px h-4.5 bg-border mx-1" />
            <button className="w-btn w-btn-ghost" style={{ height: 28, padding: "0 10px", fontSize: 12.5 }}>
              <span className="text-fg-3">Sort:</span> Recent{" "}
              <ChevronDown size={10} className="text-fg-3" />
            </button>
          </div>
        </div>

        <div className="grid grid-cols-4 border border-border rounded-xl bg-surface-1 mb-8">
          {STATS.map((stat, i) => (
            <div key={stat.label} className={`p-[16px_20px] ${i > 0 ? "border-l border-border" : ""}`}>
              <div className="font-mono text-[10.5px] text-fg-3 uppercase tracking-[0.5px] mb-2">
                {stat.label}
              </div>
              <div className="text-[24px] font-medium tracking-[-0.6px] leading-none text-fg">
                {stat.value}
              </div>
              <div className="text-[11.5px] text-fg-3 mt-1.5">{stat.trend}</div>
            </div>
          ))}
        </div>

        <div className="flex items-baseline gap-2.5 mb-3.5">
          <h2 className="text-[13px] font-medium m-0 text-fg">Recent</h2>
          <span className="font-mono text-[11px] text-fg-3">{filteredDocs.length}</span>
          <div className="flex-1" />
          <button className="bg-transparent border-none text-fg-3 text-[12px] cursor-pointer hover:text-fg transition-colors">
            View all →
          </button>
        </div>

        <div className="grid grid-cols-3 gap-3">
          <button
            onClick={() => router.push("/documents/new")}
            className="group/new min-h-42 rounded-xl border border-dashed border-border-strong bg-surface-1 flex flex-col items-start justify-between p-4.5 cursor-pointer text-fg transition-[border-color,background] duration-150 hover:border-accent hover:bg-surface-2"
          >
            <div
              className="w-9 h-9 rounded-lg grid place-items-center text-accent transition-colors duration-150"
              style={{ background: "var(--accent-dim)" }}
            >
              <Plus size={16} />
            </div>
            <div className="text-left">
              <div className="text-[15px] font-medium mb-1">New document</div>
              <div className="text-[12.5px] text-fg-3 leading-normal">
                Start blank, from a template, or import existing copy.
              </div>
            </div>
          </button>

          {filteredDocs.map((doc) => (
            <DocCard key={doc.title} {...doc} />
          ))}
        </div>
      </div>
    </>
  );
}
