"use client";

import type { JSX } from "react";

type Props = Readonly<{ used: number; total: number }>;

export function UsageMeter({ used, total }: Props): JSX.Element {
  const percentage = Math.min(100, (used / total) * 100);

  return (
    <div className="group flex items-center gap-2.5 px-2.5 py-1.5 rounded-lg border border-transparent transition-[background,border-color] duration-150 cursor-default hover:bg-surface-2 hover:border-border">
      <span className="font-mono text-[11px] text-fg-3 tracking-[0.2px]">
        {(used / 1000).toFixed(1)}k / {(total / 1000).toFixed(0)}k
      </span>
      <div className="relative w-20 h-1 rounded-sm bg-surface-3">
        <div
          className="absolute inset-0 rounded-sm bg-accent transition-shadow duration-200 group-hover:shadow-[0_0_8px_rgba(245,165,36,0.5)]"
          style={{ width: `${percentage}%` }}
        />
      </div>
    </div>
  );
}
