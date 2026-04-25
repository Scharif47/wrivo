"use client";

import type { JSX } from "react";
import { Check } from "lucide-react";

export type Tone = {
  id: string;
  label: string;
  desc: string;
};

const TONES: Tone[] = [
  { id: "reflective", label: "Reflective", desc: "Slow, sensory, essay-like" },
  { id: "confident",  label: "Confident",  desc: "Direct, assured, no hedging" },
  { id: "warm",       label: "Warm",       desc: "Personal, relational, close" },
  { id: "witty",      label: "Witty",      desc: "Dry humor, clever asides" },
  { id: "formal",     label: "Formal",     desc: "Precise, Sie-form, trade-appropriate" },
  { id: "punchy",     label: "Punchy",     desc: "Short sentences. Rhythmic." },
];

type Props = Readonly<{
  selected: string[];
  onChange: (selected: string[]) => void;
}>;

export function ToneCardGrid({ selected, onChange }: Props): JSX.Element {
  const toggle = (toneId: string): void => {
    if (selected.includes(toneId)) {
      onChange(selected.filter((t) => t !== toneId));
    } else if (selected.length < 2) {
      onChange([...selected, toneId]);
    }
  };

  return (
    <div className="grid grid-cols-3 gap-2">
      {TONES.map((tone) => {
        const isSelected = selected.includes(tone.id);
        const isDisabled = !isSelected && selected.length >= 2;
        let stateClasses: string;
        if (isSelected) stateClasses = "border-accent text-fg";
        else if (isDisabled) stateClasses = "border-border text-fg-3 opacity-50 cursor-not-allowed";
        else stateClasses = "border-border text-fg hover:border-border-strong hover:bg-surface-2";
        return (
          <button
            key={tone.id}
            onClick={() => toggle(tone.id)}
            disabled={isDisabled}
            className={`text-left p-[12px_14px] rounded-[10px] border cursor-pointer relative transition-[background,border-color] duration-150 ${stateClasses}`}
            style={{ background: isSelected ? "var(--accent-dim)" : "var(--surface-1)" }}
          >
            <div className="text-[13px] font-medium mb-0.75">{tone.label}</div>
            <div className="text-[11.5px] text-fg-3 leading-[1.4]">{tone.desc}</div>
            {isSelected && (
              <div className="absolute top-2.5 right-2.5 w-3.5 h-3.5 rounded-full bg-accent text-[#1A1102] grid place-items-center">
                <Check size={8} strokeWidth={3} />
              </div>
            )}
          </button>
        );
      })}
    </div>
  );
}
