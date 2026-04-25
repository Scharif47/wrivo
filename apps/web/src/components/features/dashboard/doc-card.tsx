"use client";

import type { JSX } from "react";
import { MoreHorizontal } from "lucide-react";
import { ContentBadge } from "@/components/ui/content-badge";

export type DocCardData = {
  title: string;
  type: string;
  excerpt: string;
  updated: string;
  words: number;
  voice: string;
};

export function DocCard({ title, type, excerpt, updated, words, voice }: Readonly<DocCardData>): JSX.Element {
  return (
    <div className="group/card relative min-h-42 rounded-xl border border-border bg-surface-1 p-4 cursor-pointer flex flex-col gap-2.5 transition-[background,border-color,transform] duration-150 hover:bg-surface-2 hover:border-border-strong hover:-translate-y-px">
      <div className="flex items-center gap-2">
        <ContentBadge type={type} />
        <div className="flex-1" />
        <button className="w-iconbtn opacity-0 group-hover/card:opacity-100 transition-opacity duration-150" style={{ width: 24, height: 24 }}>
          <MoreHorizontal size={14} />
        </button>
      </div>

      <div className="text-[14px] font-medium tracking-[-0.1px] leading-[1.35] text-fg">
        {title}
      </div>

      <div
        className="text-[12.5px] text-fg-3 leading-normal flex-1"
        style={{
          display: "-webkit-box",
          WebkitLineClamp: 2,
          WebkitBoxOrient: "vertical",
          overflow: "hidden",
        }}
      >
        {excerpt}
      </div>

      <div className="flex items-center gap-2.5 mt-auto">
        <span className="font-mono text-[10.5px] text-fg-4">{updated}</span>
        <span className="w-0.5 h-0.5 rounded-[1px] bg-fg-4" />
        <span className="font-mono text-[10.5px] text-fg-4">{words} words</span>
        <div className="flex-1" />
        <div className="flex items-center gap-1.25">
          <div className="w-1.25 h-1.25 rounded-full bg-accent" />
          <span className="font-mono text-[10.5px] text-fg-4">{voice}</span>
        </div>
      </div>
    </div>
  );
}
