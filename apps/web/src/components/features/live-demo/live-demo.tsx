"use client";

import type { JSX } from "react";
import Link from "next/link";
import { ArrowRight, Check, ChevronRight, Pause, Play, RotateCcw, Sparkles } from "lucide-react";
import { STEPS } from "./constants";
import { useLiveDemoPlayback } from "./live-demo-playback";
import { EditorPane } from "./editor-pane";
import { AIPanel } from "./ai-panel";

export function LiveDemo(): JSX.Element {
  const {
    step,
    playing,
    promptTyped,
    storyTyped,
    tone,
    length,
    showVoice,
    showType,
    showPrompt,
    showTune,
    isStreaming,
    isDone,
    restart,
    togglePlaying,
    jumpToStep,
    skipCurrent,
  } = useLiveDemoPlayback();

  return (
    <div
      className="min-h-screen grid grid-rows-[auto_1fr_auto] text-fg"
      style={{
        background:
          "radial-gradient(ellipse 1200px 600px at 50% -200px, rgba(245,165,36,0.06), transparent 60%), #0A0A0B",
      }}
    >
      <header
        className="sticky top-0 z-10 flex items-center gap-4 px-8 py-4 border-b border-border backdrop-blur"
        style={{ background: "rgba(10,10,11,0.6)" }}
      >
        <Link href="/" className="flex items-center gap-2 no-underline text-fg">
          <Sparkles size={20} className="text-accent" />
          <span className="text-[15px] font-semibold tracking-[-0.3px]">Wrivo</span>
          <span className="font-mono ml-1.5 text-[10.5px] px-1.75 py-0.5 rounded border border-border bg-surface-2 text-fg-3">
            LIVE-DEMO
          </span>
        </Link>
        <div className="flex-1" />
        <span className="font-mono text-[11px] text-fg-3">
          {String(step + 1).padStart(2, "0")} / {String(STEPS.length).padStart(2, "0")}
        </span>
        <button type="button" onClick={togglePlaying} className="w-btn h-7.5 text-[12.5px] gap-1.5">
          {playing ? (
            <>
              <Pause size={11} /> Pause
            </>
          ) : (
            <>
              <Play size={11} /> Weiter
            </>
          )}
        </button>
        <button type="button" onClick={restart} className="w-btn h-7.5 text-[12.5px] gap-1.5">
          <RotateCcw size={11} /> Neustart
        </button>
        <Link href="/pricing" className="w-btn w-btn-primary h-7.5 text-[12.5px] no-underline">
          Kostenlos starten
        </Link>
      </header>

      <main className="grid grid-cols-[320px_1fr] min-h-0">
        <aside className="flex flex-col gap-1 py-8 pl-8 pr-6 border-r border-border">
          <div className="font-mono text-[10.5px] tracking-[0.5px] uppercase mb-3.5 text-accent">Geführte Tour</div>
          {STEPS.map((s, i) => {
            const done = i < step;
            const active = i === step;

            let indicatorBg = "var(--surface-2)";
            if (done) indicatorBg = "var(--accent)";
            else if (active) indicatorBg = "transparent";

            let indicatorBorder = "1px solid var(--border)";
            if (active) indicatorBorder = "1.5px solid var(--accent)";
            else if (done) indicatorBorder = "none";

            let indicatorColor = "var(--fg-3)";
            if (done) indicatorColor = "#1A1102";
            else if (active) indicatorColor = "var(--accent)";

            return (
              <button
                key={s.id}
                type="button"
                onClick={() => jumpToStep(i)}
                className="grid grid-cols-[24px_1fr] gap-3 px-2 py-2.5 rounded-lg text-left transition-colors"
                style={{ background: active ? "var(--surface-2)" : "transparent" }}
              >
                <div
                  className={`w-5.5 h-5.5 rounded-full grid place-items-center text-[10.5px] font-mono font-semibold mt-0.5 relative${active ? " demo-ping" : ""}`}
                  style={{ background: indicatorBg, border: indicatorBorder, color: indicatorColor }}
                >
                  {done ? <Check size={11} strokeWidth={2.4} /> : i + 1}
                </div>
                <div className="min-w-0">
                  <div
                    className="text-[13px] leading-[1.3]"
                    style={{
                      fontWeight: active ? 500 : 400,
                      color: active || done ? "var(--fg)" : "var(--fg-2)",
                    }}
                  >
                    {s.title}
                  </div>
                  {active && <div className="text-[11.5px] leading-normal mt-1 text-fg-3">{s.sub}</div>}
                </div>
              </button>
            );
          })}

          <div className="flex-1" />

          <div className="mt-6 px-4 py-3.5 rounded-2.5 border border-border bg-surface-1">
            <div className="font-mono text-[10px] tracking-[0.5px] uppercase mb-1.5 text-fg-3">Tipp</div>
            <div className="text-[12.5px] leading-normal text-fg-2">
              Möchten Sie selbst schreiben?{" "}
              <Link href="/pricing" className="no-underline text-accent">
                Kostenlos testen →
              </Link>
            </div>
          </div>
        </aside>

        <section className="flex flex-col gap-4.5 p-8 min-w-0">
          <div className="demo-step" key={step + "-title"}>
            <div className="text-[22px] font-medium tracking-[-0.4px]">{STEPS[step].title}</div>
            <div className="text-[14px] mt-1 max-w-145 text-fg-2">{STEPS[step].sub}</div>
          </div>

          <div
            className="flex-1 grid grid-cols-[1fr_380px] rounded-3.5 border border-border overflow-hidden min-h-0"
            style={{
              background: "var(--surface-1)",
              boxShadow: "0 24px 60px rgba(0,0,0,0.5)",
            }}
          >
            <EditorPane
              step={step}
              showType={showType}
              storyTyped={storyTyped}
              isStreaming={isStreaming}
              isDone={isDone}
            />
            <AIPanel
              step={step}
              showVoice={showVoice}
              showType={showType}
              showPrompt={showPrompt}
              showTune={showTune}
              promptTyped={promptTyped}
              tone={tone}
              length={length}
              isStreaming={isStreaming}
              isDone={isDone}
            />
          </div>
        </section>
      </main>

      <footer className="px-8 pt-3.5 pb-4.5 border-t border-border">
        <div className="relative h-0.75 rounded-xs overflow-hidden mb-2.5 bg-surface-3">
          <div
            className="absolute inset-0 origin-left transition-transform duration-300 ease-out bg-accent"
            style={{ transform: `scaleX(${(step + 1) / STEPS.length})` }}
          />
        </div>
        <div className="flex items-center gap-3.5">
          <button
            type="button"
            onClick={() => jumpToStep(Math.max(0, step - 1))}
            disabled={step === 0}
            className="w-btn h-7.5 text-[12px]"
            style={{ opacity: step === 0 ? 0.4 : 1 }}
          >
            <ChevronRight size={12} className="rotate-180" /> Zurück
          </button>
          <span className="font-mono text-[11px] text-fg-3">{STEPS[step].title}</span>
          <div className="flex-1" />
          {isDone ? (
            <Link href="/pricing" className="w-btn w-btn-primary h-8 text-[12.5px] no-underline">
              14 Tage kostenlos testen <ArrowRight size={12} />
            </Link>
          ) : (
            <button type="button" onClick={skipCurrent} className="w-btn h-7.5 text-[12px]">
              Überspringen <ArrowRight size={12} />
            </button>
          )}
        </div>
      </footer>
    </div>
  );
}
