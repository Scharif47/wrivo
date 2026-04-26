import type { JSX, ReactNode } from "react";
import { ChevronDown, Command, Sparkles } from "lucide-react";
import { ContentBadge } from "@/components/ui/content-badge";
import { PROMPT, TONES } from "./constants";

type AIPanelProps = {
  step: number;
  showVoice: boolean;
  showType: boolean;
  showPrompt: boolean;
  showTune: boolean;
  promptTyped: number;
  tone: number;
  length: number;
  isStreaming: boolean;
  isDone: boolean;
};

export function AIPanel({
  step,
  showVoice,
  showType,
  showPrompt,
  showTune,
  promptTyped,
  tone,
  length,
  isStreaming,
  isDone,
}: Readonly<AIPanelProps>): JSX.Element {
  let generateLabel = "Generieren";
  if (isStreaming) generateLabel = "Generiert…";
  else if (isDone) generateLabel = "Erneut generieren";

  let lengthLabel = "Lang";
  if (length < 30) lengthLabel = "Kurz";
  else if (length < 65) lengthLabel = "Mittel";

  return (
    <aside className="flex flex-col bg-surface-1">
      <div className="flex items-center gap-2 h-10 px-4.5 border-b border-border">
        <Sparkles size={14} className="text-accent" />
        <span className="text-[13px] font-medium">Generieren</span>
      </div>
      <div className="flex-1 overflow-auto p-4.5 flex flex-col gap-4">
        <VoiceField showVoice={showVoice} />

        <div>
          <PanelLabel>Inhaltstyp</PanelLabel>
          <div
            className={`flex items-center gap-2 h-8.5 px-3 rounded-lg text-[13px]${showType ? " demo-step" : ""}`}
            style={{
              border: showType ? "1px solid var(--border)" : "1px dashed var(--border-strong)",
              background: showType ? "var(--surface-2)" : "transparent",
              color: showType ? "var(--fg)" : "var(--fg-3)",
            }}
          >
            {showType ? <ContentBadge type="Blogbeitrag" /> : <span>Inhaltstyp wählen…</span>}
            <div className="flex-1" />
            {showType && <ChevronDown size={12} className="text-fg-3" />}
          </div>
        </div>

        <PromptField step={step} showPrompt={showPrompt} promptTyped={promptTyped} />

        <ToneGrid showTune={showTune} tone={tone} />

        <div style={{ opacity: showTune ? 1 : 0.45 }}>
          <div className="flex items-baseline mb-1.5">
            <PanelLabel className="mb-0">Länge</PanelLabel>
            <div className="flex-1" />
            <span className="font-mono text-[11px] text-fg-2">
              {lengthLabel} · ~{Math.round(length * 14)} Wörter
            </span>
          </div>
          <div className="relative h-3.5">
            <div className="absolute left-0 right-0 top-1.5 bottom-1.5 rounded-xs bg-surface-3" />
            <div
              className="absolute top-1.5 bottom-1.5 left-0 rounded-xs transition-[width] duration-600 ease-[cubic-bezier(.2,.7,.3,1)]"
              style={{ width: `${length}%`, background: "var(--accent)" }}
            />
            <div
              className="absolute top-0 w-3.5 h-3.5 rounded-full transition-[left] duration-600 ease-[cubic-bezier(.2,.7,.3,1)]"
              style={{
                left: `calc(${length}% - 7px)`,
                background: "var(--fg)",
                boxShadow: "0 2px 4px rgba(0,0,0,0.5)",
              }}
            />
          </div>
        </div>

        <div className="flex-1" />

        <button
          type="button"
          className={`w-btn w-btn-primary w-full h-10 text-[13.5px] relative overflow-hidden transition-opacity${step === 4 ? " demo-ping" : ""}`}
          style={{ opacity: step < 4 ? 0.55 : 1 }}
        >
          <Sparkles size={14} />
          {generateLabel}
          <div className="flex-1" />
          <span
            className="w-kbd"
            style={{ background: "rgba(0,0,0,0.15)", borderColor: "rgba(0,0,0,0.2)", color: "rgba(26,17,2,0.7)" }}
          >
            <Command size={9} className="inline mr-0.5" /> ↵
          </span>
        </button>
        <div className="font-mono text-[10.5px] text-center text-fg-4">~380 Tokens · €0,003</div>
      </div>
    </aside>
  );
}

type VoiceFieldProps = {
  showVoice: boolean;
};

function VoiceField({ showVoice }: Readonly<VoiceFieldProps>): JSX.Element {
  return (
    <div>
      <PanelLabel>Markenstimme</PanelLabel>
      <div
        className={`flex items-center gap-2.5 px-3 py-2.5 rounded-2.5${showVoice ? " demo-step" : ""}`}
        style={{
          border: showVoice ? "1px solid var(--border)" : "1px dashed var(--border-strong)",
          background: showVoice ? "var(--surface-2)" : "transparent",
        }}
      >
        {showVoice ? (
          <>
            <div
              className="w-5.5 h-5.5 rounded-md grid place-items-center font-bold text-[10px] text-[#1A1102]"
              style={{ background: "linear-gradient(135deg, #F5A524, #D97706)" }}
            >
              MR
            </div>
            <div className="flex-1 min-w-0">
              <div className="text-[12.5px] font-medium">Möller &amp; Reuss</div>
              <div className="text-[11px] text-fg-3">Reflektiv · handwerklich · de-DE</div>
            </div>
          </>
        ) : (
          <span className="text-[12.5px] text-fg-3">Stimme auswählen…</span>
        )}
      </div>
    </div>
  );
}

type PromptFieldProps = {
  step: number;
  showPrompt: boolean;
  promptTyped: number;
};

function PromptField({ step, showPrompt, promptTyped }: Readonly<PromptFieldProps>): JSX.Element {
  return (
    <div>
      <PanelLabel>Prompt</PanelLabel>
      <div
        className="min-h-23 p-3 rounded-2.5 text-[13px] leading-[1.55] transition-shadow"
        style={{
          border: step === 3 ? "1px solid var(--accent)" : "1px solid var(--border)",
          background: "var(--surface-2)",
          boxShadow: step === 3 ? "0 0 0 3px rgba(245,165,36,0.10)" : "none",
          color: "var(--fg)",
        }}
      >
        {showPrompt ? (
          <>
            {step === 3 ? PROMPT.slice(0, promptTyped) : PROMPT}
            {step === 3 && promptTyped < PROMPT.length && (
              <span
                className="demo-caret inline-block w-0.5 align-text-bottom ml-px"
                style={{ height: "1em", background: "var(--fg-3)" }}
              />
            )}
          </>
        ) : (
          <span className="text-fg-4">Beschreiben Sie, was Sie schreiben möchten…</span>
        )}
      </div>
    </div>
  );
}

type ToneGridProps = {
  showTune: boolean;
  tone: number;
};

function ToneGrid({ showTune, tone }: Readonly<ToneGridProps>): JSX.Element {
  return (
    <div>
      <PanelLabel>Tonalität</PanelLabel>
      <div
        className="grid grid-cols-4 gap-1 p-0.5 rounded-lg border border-border bg-surface-2"
        style={{ opacity: showTune ? 1 : 0.45 }}
      >
        {TONES.map((t, i) => {
          const on = showTune && i === tone;
          return (
            <div
              key={t}
              className="h-7 grid place-items-center rounded-md text-[11.5px] transition-all"
              style={{
                background: on ? "var(--surface-3)" : "transparent",
                boxShadow: on ? "inset 0 0 0 1px var(--border-strong)" : "none",
                color: on ? "var(--fg)" : "var(--fg-2)",
                fontWeight: on ? 500 : 400,
              }}
            >
              {t}
            </div>
          );
        })}
      </div>
    </div>
  );
}

function PanelLabel({
  children,
  className = "mb-1.5",
}: Readonly<{ children: ReactNode; className?: string }>): JSX.Element {
  return <div className={`font-mono text-[10.5px] tracking-[0.5px] uppercase text-fg-3 ${className}`}>{children}</div>;
}
