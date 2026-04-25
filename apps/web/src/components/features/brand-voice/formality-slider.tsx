"use client";

import type { JSX } from "react";

type Props = Readonly<{
  value: number;
  onChange: (value: number) => void;
}>;

function formalityLabel(value: number): string {
  if (value < 30) return "Duzen";
  if (value < 65) return "Gemischt";
  return "Siezen";
}

export function FormalitySlider({ value, onChange }: Props): JSX.Element {
  return (
    <div className="mt-5 p-[14px_16px] rounded-[10px] border border-border bg-surface-1">
      <div className="flex items-baseline mb-2.5">
        <span className="font-mono text-[10.5px] text-fg-3 uppercase tracking-[0.4px]">
          Formality · Du → Sie
        </span>
        <div className="flex-1" />
        <span className="font-mono text-[11px] text-fg">
          {formalityLabel(value)} · {value}%
        </span>
      </div>
      <div className="relative h-4 flex items-center">
        <div className="absolute inset-x-0 inset-y-1.75 rounded-sm bg-surface-3" />
        <div
          className="absolute top-1.75 bottom-1.75 left-0 rounded-sm bg-accent"
          style={{ width: `${value}%` }}
        />
        <input
          type="range"
          min="0"
          max="100"
          value={value}
          onChange={(e) => onChange(Number(e.target.value))}
          className="absolute inset-0 opacity-0 cursor-pointer"
          aria-label="Formality level"
        />
        <div
          className="absolute top-px w-3.5 h-3.5 rounded-full bg-fg pointer-events-none"
          style={{ left: `calc(${value}% - 7px)`, boxShadow: "0 2px 4px rgba(0,0,0,0.5)" }}
        />
      </div>
    </div>
  );
}
