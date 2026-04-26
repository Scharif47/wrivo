import type { JSX } from "react";
import { FileText } from "lucide-react";
import { STORY } from "./constants";

type EditorPaneProps = {
  step: number;
  showType: boolean;
  storyTyped: number;
  isStreaming: boolean;
  isDone: boolean;
};

export function EditorPane({ step, showType, storyTyped, isStreaming, isDone }: Readonly<EditorPaneProps>): JSX.Element {
  let placeholderText = "Bereit zum Generieren.";
  if (step < 3) placeholderText = "Beginnen Sie mit einem Prompt rechts →";
  else if (step === 3) placeholderText = "Wrivo wartet auf Ihre Beschreibung…";

  return (
    <div className="flex flex-col min-w-0 border-r border-border">
      <div className="flex items-center gap-2.5 h-10 px-4.5 border-b border-border text-[12px] text-fg-3">
        <FileText size={14} className="text-fg-3" />
        Dokumente · Eiche-Blog
        <div className="flex-1" />
        <span className="font-mono text-[10.5px]">Entwurf</span>
      </div>
      <div className="flex-1 overflow-auto px-11 pt-10 pb-8 min-h-0">
        <div className="font-mono text-[10.5px] tracking-[0.5px] uppercase mb-3 text-fg-3">
          {showType ? "Blogbeitrag · Möller & Reuss" : "Neues Dokument"}
        </div>
        <h1
          className="font-serif text-[32px] font-normal tracking-[-0.6px] leading-[1.1] mb-5.5"
          style={{ color: showType ? "var(--fg)" : "var(--fg-3)" }}
        >
          {showType ? "Warum Eiche langsam altert" : "Ohne Titel"}
        </h1>
        {step < 5 && !isDone && (
          <div className="font-serif text-[17px] leading-[1.7] text-fg-4">{placeholderText}</div>
        )}
        {(isStreaming || isDone) && (
          <p className="font-serif text-[17px] leading-[1.72] m-0 text-fg">
            {STORY.slice(0, isDone ? STORY.length : storyTyped)}
            {isStreaming && storyTyped < STORY.length && (
              <span
                className="demo-caret inline-block w-0.5 align-text-bottom ml-px"
                style={{ height: "1.05em", background: "var(--accent)" }}
              />
            )}
          </p>
        )}
        {isStreaming && (
          <div
            className="demo-step inline-flex items-center gap-2 mt-4.5 py-1.25 pl-2 pr-2.5 rounded-full font-mono text-[11px] text-accent"
            style={{ background: "var(--accent-dim)" }}
          >
            <DotPulse />
            Generierung · {Math.round((storyTyped / STORY.length) * 100)}%
          </div>
        )}
      </div>
      {isDone && (
        <div className="demo-step shrink-0 border-t border-border flex flex-wrap gap-2 items-center px-5 py-3 bg-surface-1">
          <span className="font-mono text-[10.5px] tracking-[0.4px] uppercase mr-1 text-fg-3">Nächster Schritt:</span>
          {["In LinkedIn umwandeln", "Caption erstellen", "Newsletter-Teaser", "Kürzen"].map((a) => (
            <button key={a} type="button" className="w-btn h-6.5 text-[11.5px]">
              {a}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

function DotPulse(): JSX.Element {
  return (
    <span className="inline-flex gap-0.75">
      {[0, 160, 320].map((d) => (
        <span
          key={d}
          className="w-1 h-1 rounded-xs bg-current"
          style={{ animation: `wrivoPulse 1.2s ease-in-out ${d}ms infinite` }}
        />
      ))}
    </span>
  );
}
