"use client";

import { type JSX, useCallback } from "react";
import { ChevronRight, Check, Share } from "lucide-react";
import { useGenerationStream } from "@/hooks/generation-stream";
import { StreamingText } from "./streaming-text";
import { GenerationPanel } from "./generation-panel";

const FINISHED_BODY =
  "Der Geruch ist das Erste, was auffällt. Eiche, frisch gehobelt, riecht nicht nach Holz im abstrakten Sinne — sie riecht nach Erde, nach Zeit, nach etwas, das länger gewartet hat, als wir zuhören können.";

export function EditorClient(): JSX.Element {
  const { streamedText, isStreaming, generate, stop } = useGenerationStream();

  const copyShareLink = useCallback(async () => {
    await navigator.clipboard.writeText(globalThis.location.href);
  }, []);

  return (
    <main className="flex-1 flex flex-col min-w-0">
      <header className="h-13 shrink-0 flex items-center gap-3 px-5 border-b border-border">
        <div className="flex items-center gap-1.5 text-[12.5px] text-fg-3">
          <span>Dokumente</span>
          <ChevronRight size={10} className="text-fg-4" />
          <span className="text-fg">Blog — Warum Eiche langsam altert</span>
          <div className="w-1.5 h-1.5 rounded-full bg-fg-4 mx-1" />
          <span className="font-mono text-[11px]">Entwurf</span>
        </div>
        <div className="flex-1" />
        <div className="font-mono text-[11px] text-fg-3 flex items-center gap-1.5">
          <div className="w-1.25 h-1.25 rounded-full bg-success" />
          Gespeichert · 12:04
        </div>
        <div className="w-px h-4.5 bg-border mx-1" />
        <div className="flex gap-1">
          <div className="w-5.5 h-5.5 rounded-full bg-[#3F3F46] text-fg grid place-items-center text-[10px] font-semibold">
            LW
          </div>
          <div
            className="w-5.5 h-5.5 rounded-full grid place-items-center text-[10px] font-semibold text-[#1A1102]"
            style={{ background: "var(--accent)" }}
          >
            TS
          </div>
        </div>
        <button onClick={copyShareLink} className="w-btn flex items-center gap-1.5">
          <Share size={13} />
          Teilen
          <Check size={11} className="text-fg-3" />
        </button>
      </header>

      <div className="flex-1 flex min-h-0">
        <StreamingText
          finishedBody={FINISHED_BODY}
          streamedText={streamedText}
          isStreaming={isStreaming}
          onStop={stop}
        />
        <GenerationPanel isStreaming={isStreaming} generate={generate} stop={stop} />
      </div>
    </main>
  );
}
