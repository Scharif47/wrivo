"use client";

import { useState, useRef } from "react";

export type GenerateParams = {
  prompt: string;
  contentType: string;
  tone: string;
  lengthWords: number;
  brandVoiceId: string;
  insertMode: "cursor" | "replace";
};

export type GenerationStream = {
  streamedText: string;
  isStreaming: boolean;
  generate: (params: GenerateParams) => Promise<void>;
  stop: () => void;
};

export function useGenerationStream(): GenerationStream {
  const [streamedText, setStreamedText] = useState("");
  const [isStreaming, setIsStreaming] = useState(false);
  const abortRef = useRef<AbortController | null>(null);

  const generate = async (params: GenerateParams): Promise<void> => {
    abortRef.current?.abort();
    const abort = new AbortController();
    abortRef.current = abort;

    setIsStreaming(true);
    setStreamedText("");

    try {
      const response = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(params),
        signal: abort.signal,
      });

      if (!response.ok || !response.body) {
        throw new Error(`Generation failed: ${response.status}`);
      }

      const reader = response.body.getReader();
      const decoder = new TextDecoder();

      while (true) {
        const { done, value } = await reader.read();
        if (done) break;

        const chunk = decoder.decode(value, { stream: true });
        for (const line of chunk.split("\n")) {
          if (!line.startsWith("data: ")) continue;
          const data = line.slice(6).trim();
          if (data === "[DONE]") {
            setIsStreaming(false);
            return;
          }
          try {
            const parsed = JSON.parse(data) as { text?: string };
            if (parsed.text) setStreamedText((prev) => prev + parsed.text);
          } catch {
            // Malformed SSE chunk — skip
          }
        }
      }
    } catch (error) {
      if (error instanceof Error && error.name === "AbortError") return;
      console.error("Generation stream error:", error);
    } finally {
      setIsStreaming(false);
    }
  };

  const stop = (): void => {
    abortRef.current?.abort();
    setIsStreaming(false);
  };

  return { streamedText, isStreaming, generate, stop };
}
