"use client";

import type { JSX } from "react";
import { X, Plus } from "lucide-react";

const MAX_EXAMPLES = 5;

type Props = Readonly<{
  samples: string[];
  onChange: (samples: string[]) => void;
}>;

export function ExampleSentences({ samples, onChange }: Props): JSX.Element {
  const paddedSamples = [
    ...samples,
    ...new Array(Math.max(0, MAX_EXAMPLES - samples.length)).fill(""),
  ];

  const remove = (index: number): void => {
    onChange(samples.filter((_, i) => i !== index));
  };

  const filledCount = samples.filter(Boolean).length;
  const confidence = Math.min(95, 40 + filledCount * (55 / MAX_EXAMPLES));

  return (
    <div>
      <div className="flex flex-col gap-2">
        {paddedSamples.map((sample, i) => {
          const isFilled = Boolean(sample);
          return (
            <div
              key={sample || `empty-${i}`}
              className={`flex items-start gap-2.5 p-[11px_14px] rounded-[10px] border ${
                isFilled
                  ? "border-border bg-surface-1"
                  : "border-dashed border-border bg-transparent"
              }`}
            >
              <span className="font-mono text-[10.5px] text-fg-4 mt-0.5 min-w-3.5 shrink-0">
                {String(i + 1).padStart(2, "0")}
              </span>
              {isFilled ? (
                <div className="flex-1 text-[13.5px] leading-[1.55] text-fg">{sample}</div>
              ) : (
                <div className="flex-1 text-[13px] text-fg-4">Add another example…</div>
              )}
              {isFilled && (
                <button
                  onClick={() => remove(i)}
                  className="w-iconbtn shrink-0"
                  aria-label="Remove example"
                >
                  <X size={14} />
                </button>
              )}
            </div>
          );
        })}
      </div>

      <div className="flex items-center gap-2.5 mt-2.5">
        <button className="w-btn" style={{ height: 28, fontSize: 12 }}>
          <Plus size={12} /> Import from URL
        </button>
        <span className="font-mono text-[11px] text-fg-3">
          {filledCount} / {MAX_EXAMPLES} examples · voice confidence{" "}
          <span className="text-accent">{Math.round(confidence)}%</span>
        </span>
      </div>
    </div>
  );
}
