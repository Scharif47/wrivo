"use client";

import { type JSX, type ReactNode, useState } from "react";
import { Sparkles, ChevronDown, MoreHorizontal, ArrowDown, Replace, FileText } from "lucide-react";
import type { GenerationStream } from "@/types/generation";

const TONES = ["Professionell", "Locker", "Verspielt", "Direkt"] as const;

type InsertMode = "cursor" | "replace";

type Props = Readonly<Pick<GenerationStream, "isStreaming" | "generate" | "stop">>;

function FieldLabel({ label, trailing }: Readonly<{ label: string; trailing?: ReactNode }>): JSX.Element {
  return (
    <div className="flex items-baseline mb-1.5">
      <span className="font-mono text-[10.5px] text-fg-3 uppercase tracking-[0.5px]">{label}</span>
      <div className="flex-1" />
      {trailing}
    </div>
  );
}

export function GenerationPanel({ isStreaming, generate, stop }: Props): JSX.Element {
  const [prompt, setPrompt] = useState(
    "Schreibe eine reflektierende Blog-Einleitung über unsere Entscheidung, ausschließlich alte Eichenbestände im Atelier zu verwenden. Persönlich, langsam, sinnlich.",
  );
  const contentType = "Blogbeitrag";
  const [toneIdx, setToneIdx] = useState(0);
  const [length, setLength] = useState(40);
  const [insertMode, setInsertMode] = useState<InsertMode>("cursor");

  let lengthLabel: string;
  if (length <= 25) lengthLabel = "Kurz";
  else if (length <= 55) lengthLabel = "Mittel";
  else if (length <= 80) lengthLabel = "Lang";
  else lengthLabel = "Sehr lang";
  const estimatedWords = Math.round(length * 14);

  const handleGenerate = (): void => {
    if (isStreaming) {
      stop();
      return;
    }
    generate({
      prompt,
      contentType,
      tone: TONES[toneIdx],
      lengthWords: estimatedWords,
      brandVoiceId: "moeller-reuss",
      insertMode,
    });
  };

  return (
    <aside className="w-95 shrink-0 flex flex-col bg-surface-1">
      <div className="h-11 px-4.5 flex items-center gap-2 border-b border-border">
        <Sparkles size={14} className="text-accent" />
        <span className="text-[13px] font-medium">Generieren</span>
        <span className="font-mono text-[10.5px] text-fg-3 px-1.5 py-0.5 rounded bg-surface-2">Wrivo · v2</span>
        <div className="flex-1" />
        <button className="w-iconbtn">
          <MoreHorizontal size={14} />
        </button>
      </div>

      <div className="flex-1 overflow-auto px-4.5 py-4.5 flex flex-col gap-4.5">
        <div>
          <FieldLabel
            label="Prompt"
            trailing={<span className="text-[11px] text-fg-4">Was möchten Sie schreiben?</span>}
          />
          <div className="rounded-[10px] border border-border bg-surface-2 p-3 min-h-24 text-[13.5px] leading-[1.55] text-fg relative">
            <textarea
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              className="w-full h-full bg-transparent border-none outline-none resize-none text-[13.5px] leading-[1.55] text-fg"
              style={{ minHeight: 72 }}
            />
          </div>
          <div className="flex gap-1.5 mt-2">
            {["+ Fortsetzen", "+ Kürzen", "+ Erweitern"].map((action) => (
              <button
                key={action}
                className="h-6 px-2 rounded-[5px] border border-border bg-transparent text-fg-2 text-[11.5px] cursor-pointer hover:bg-surface-2 hover:text-fg transition-colors duration-150"
              >
                {action}
              </button>
            ))}
          </div>
        </div>

        <div>
          <FieldLabel label="Inhaltstyp" />
          <button className="flex items-center gap-2 w-full h-8.5 px-2.5 rounded-lg border border-border bg-surface-2 cursor-pointer text-[13px] text-fg text-left hover:bg-surface-3 transition-colors duration-150">
            <FileText size={14} className="text-fg-3" />
            <span className="flex-1">{contentType}</span>
            <ChevronDown size={10} className="text-fg-3" />
          </button>
        </div>

        <div>
          <FieldLabel label="Tonalität" trailing={<span className="font-mono text-[10.5px] text-fg-3">4</span>} />
          <div className="grid grid-cols-4 gap-1 p-0.5 rounded-lg bg-surface-2 border border-border">
            {TONES.map((tone, i) => (
              <button
                key={tone}
                onClick={() => setToneIdx(i)}
                className={`h-7 rounded-md border-none cursor-pointer text-[12px] transition-[background,color] duration-150 ${
                  i === toneIdx ? "bg-surface-3 text-fg font-medium" : "bg-transparent text-fg-2"
                }`}
                style={{ boxShadow: i === toneIdx ? "inset 0 0 0 1px var(--border-strong)" : "none" }}
              >
                {tone}
              </button>
            ))}
          </div>
        </div>

        <div>
          <FieldLabel
            label="Länge"
            trailing={
              <span className="font-mono text-[11px] text-fg-2">
                {lengthLabel} · ~{estimatedWords} Wörter
              </span>
            }
          />
          <div className="pt-2 px-0.5">
            <div className="relative h-5 flex items-center">
              <div className="absolute inset-x-0 inset-y-2.25 rounded-sm bg-surface-3" />
              <div
                className="absolute top-2.25 bottom-2.25 left-0 rounded-sm bg-accent"
                style={{ width: `${length}%` }}
              />
              <input
                type="range"
                min="5"
                max="100"
                value={length}
                onChange={(e) => setLength(Number(e.target.value))}
                className="absolute inset-0 opacity-0 cursor-pointer"
              />
              <div
                className="absolute top-0.75 w-3.5 h-3.5 rounded-full bg-fg pointer-events-none"
                style={{ left: `calc(${length}% - 7px)`, boxShadow: "0 2px 4px rgba(0,0,0,0.5)" }}
              />
            </div>
            <div className="font-mono flex justify-between text-[10px] text-fg-4 mt-1.5">
              <span>50w</span>
              <span>250w</span>
              <span>800w</span>
              <span>1.4k</span>
            </div>
          </div>
        </div>

        <div>
          <FieldLabel label="Markenstimme" />
          <button className="flex items-center gap-2.5 w-full p-[10px_12px] rounded-[10px] border border-border bg-surface-2 cursor-pointer text-left hover:bg-surface-3 transition-colors duration-150">
            <div
              className="w-5.5 h-5.5 rounded-md grid place-items-center font-bold text-[10px] text-[#1A1102] shrink-0"
              style={{ background: "linear-gradient(135deg, #F5A524, #D97706)" }}
            >
              MR
            </div>
            <div className="flex-1 min-w-0">
              <div className="text-[12.5px] font-medium text-fg">Möller & Reuss</div>
              <div className="text-[11px] text-fg-3">Reflektiv · handwerklich · de-DE</div>
            </div>
            <ChevronDown size={10} className="text-fg-3" />
          </button>
        </div>

        <div className="mt-auto pt-2">
          <div className="grid grid-cols-2 gap-1.5 p-0.5 rounded-lg bg-surface-2 border border-border mb-2.5">
            {(
              [
                { mode: "cursor" as InsertMode, label: "Unterhalb einfügen", Icon: ArrowDown },
                { mode: "replace" as InsertMode, label: "Auswahl ersetzen", Icon: Replace },
              ] as const
            ).map(({ mode, label, Icon }) => (
              <button
                key={mode}
                onClick={() => setInsertMode(mode)}
                className={`flex items-center justify-center gap-1.5 h-7.5 rounded-md border-none cursor-pointer text-[12px] transition-[background,color] duration-150 ${
                  insertMode === mode ? "bg-surface-3 text-fg font-medium" : "bg-transparent text-fg-2"
                }`}
                style={{ boxShadow: insertMode === mode ? "inset 0 0 0 1px var(--border-strong)" : "none" }}
              >
                <Icon size={12} />
                {label}
              </button>
            ))}
          </div>

          <button
            onClick={handleGenerate}
            className="w-btn w-btn-primary w-full flex items-center"
            style={{ height: 40, fontSize: 13.5 }}
          >
            <Sparkles size={14} />
            {isStreaming ? "Generiert…" : "Generieren"}
            <div className="flex-1" />
            <span
              className="w-kbd"
              style={{ background: "rgba(0,0,0,0.15)", borderColor: "rgba(0,0,0,0.2)", color: "rgba(26,17,2,0.7)" }}
            >
              ⌘ ↵
            </span>
          </button>
          <div className="font-mono text-[10.5px] text-fg-4 text-center mt-2">
            ~380 Tokens · €0,003 · Möller & Reuss Stimme
          </div>
        </div>
      </div>
    </aside>
  );
}
