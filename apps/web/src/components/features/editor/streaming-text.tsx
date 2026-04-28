"use client";

import type { JSX } from "react";

function PulsingDot({ delayMs }: Readonly<{ delayMs: number }>): JSX.Element {
  return (
    <span
      className="inline-block w-1 h-1 rounded-full bg-current"
      style={{ animation: `wrivoPulse 1.2s ease-in-out ${delayMs}ms infinite` }}
    />
  );
}

type Props = Readonly<{
  finishedBody: string;
  streamedText: string;
  isStreaming: boolean;
  onStop: () => void;
}>;

export function StreamingText({ finishedBody, streamedText, isStreaming, onStop }: Props): JSX.Element {
  const totalChars = finishedBody.length + streamedText.length;
  const wordCount = (finishedBody + streamedText).split(/\s+/).filter(Boolean).length;
  const readMinutes = Math.max(1, Math.ceil(totalChars / 1000));
  const progressPct = isStreaming
    ? Math.round((streamedText.length / Math.max(streamedText.length + 80, 200)) * 100)
    : 0;

  return (
    <section className="flex-1 flex flex-col min-w-0 border-r border-border">
      <div className="h-11 flex items-center gap-0.5 px-6 border-b border-border">
        <button className="w-iconbtn w-8">
          <span className="font-mono text-[11px] font-semibold tracking-[-0.3px]">H1</span>
        </button>
        <button className="w-iconbtn w-8">
          <span className="font-mono text-[11px] font-semibold tracking-[-0.3px]">H2</span>
        </button>
        <div className="w-px h-4 bg-border mx-1.5" />
        <button className="w-iconbtn" aria-label="Bold">
          <svg viewBox="0 0 16 16" width="14" height="14" fill="none">
            <path
              d="M4 3h4.5a2.5 2.5 0 010 5H4V3zM4 8h5a2.5 2.5 0 010 5H4V8z"
              stroke="currentColor"
              strokeWidth="1.4"
              strokeLinejoin="round"
            />
          </svg>
        </button>
        <button className="w-iconbtn" aria-label="Italic">
          <svg viewBox="0 0 16 16" width="14" height="14" fill="none">
            <path d="M10 3H6m4 10H4m3-10l-2 10" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
          </svg>
        </button>
        <div className="w-px h-4 bg-border mx-1.5" />
        <button className="w-iconbtn" aria-label="Bullet list">
          <svg viewBox="0 0 16 16" width="14" height="14" fill="none">
            <circle cx="3" cy="4" r="0.9" fill="currentColor" />
            <circle cx="3" cy="8" r="0.9" fill="currentColor" />
            <circle cx="3" cy="12" r="0.9" fill="currentColor" />
            <path d="M6 4h7M6 8h7M6 12h7" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
          </svg>
        </button>
        <button className="w-iconbtn" aria-label="Ordered list">
          <svg viewBox="0 0 16 16" width="14" height="14" fill="none">
            <path
              d="M2 3h1v2.5M2 5.5h2M2 10h1.5a.5.5 0 010 1H2l1.5 1.5M6 4h7M6 8h7M6 12h7"
              stroke="currentColor"
              strokeWidth="1.2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </button>
        <button className="w-iconbtn" aria-label="Quote">
          <svg viewBox="0 0 16 16" width="14" height="14" fill="none">
            <path
              d="M3 9c0-2 1.5-4 3.5-4M3 9v3h3V9H3zM9 9c0-2 1.5-4 3.5-4M9 9v3h3V9H9z"
              stroke="currentColor"
              strokeWidth="1.2"
            />
          </svg>
        </button>
        <div className="flex-1" />
        <div className="font-mono text-[11px] text-fg-3">
          {wordCount} Wörter · {readMinutes} Min. Lesezeit
        </div>
      </div>

      <div className="flex-1 overflow-auto flex justify-center">
        <article className="w-full max-w-160 px-10 pt-14 pb-20">
          <div className="font-mono text-[11px] text-fg-3 uppercase tracking-[0.5px] mb-3.5">
            Blogbeitrag · Markenstimme Möller & Reuss
          </div>
          <h1 className="font-serif text-[42px] font-normal tracking-[-0.8px] leading-[1.08] m-0 mb-4.5 text-fg">
            Warum Eiche langsam altert
          </h1>
          <p className="font-sans text-[15px] text-fg-2 leading-[1.6] m-0 mb-9">
            Ein Essay über Zeit, Material und den Wert dessen, was nicht gedrängt werden kann.
          </p>

          <div aria-live="polite" aria-label="Generated content">
            <p className="font-serif text-[19px] leading-[1.72] text-fg m-0 mb-5.5">
              {finishedBody}
              <span>{streamedText}</span>
              {isStreaming && <span className="w-cursor" style={{ height: "1.1em", verticalAlign: "middle" }} />}
            </p>
          </div>

          {isStreaming && (
            <div
              className="w-in inline-flex items-center gap-2 px-2.5 py-1.25 rounded-full font-mono text-[11px] text-accent"
              style={{ background: "var(--accent-dim)" }}
            >
              <span className="inline-flex gap-0.5">
                <PulsingDot delayMs={0} />
                <PulsingDot delayMs={160} />
                <PulsingDot delayMs={320} />
              </span>
              Generiert · {progressPct}%
              <button
                onClick={onStop}
                className="bg-transparent border-none text-current cursor-pointer font-mono text-[11px] opacity-70 hover:opacity-100 transition-opacity"
              >
                Stopp
              </button>
            </div>
          )}
        </article>
      </div>
    </section>
  );
}
