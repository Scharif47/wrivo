"use client";

import { useState, useRef } from "react";
import type { GenerateParams, GenerationStream } from "@/types/generation";
export type { GenerateParams, GenerationStream } from "@/types/generation";

function parseSSEToken(data: string): string | null {
  try {
    const parsed = JSON.parse(data) as { text?: string };
    return parsed.text ?? null;
  } catch {
    return null;
  }
}

async function readGenerationStream(body: ReadableStream<Uint8Array>, onToken: (text: string) => void): Promise<void> {
  const reader = body.getReader();
  const decoder = new TextDecoder();

  while (true) {
    const { done, value } = await reader.read();
    if (done) break;

    const chunk = decoder.decode(value, { stream: true });
    for (const line of chunk.split("\n")) {
      if (!line.startsWith("data: ")) continue;
      const data = line.slice(6).trim();
      if (data === "[DONE]") return;
      const token = parseSSEToken(data);
      if (token) onToken(token);
    }
  }
}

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

      await readGenerationStream(response.body, (token) => {
        setStreamedText((prev) => prev + token);
      });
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
