import { useState, useEffect } from "react";
import { PROMPT, STEPS, STORY } from "./constants";
import type { LiveDemoPlayback } from "@/types/live-demo";
export type { LiveDemoPlayback } from "@/types/live-demo";

export function useLiveDemoPlayback(): LiveDemoPlayback {
  const [step, setStep] = useState(0);
  const [playing, setPlaying] = useState(true);
  const [promptTyped, setPromptTyped] = useState(0);
  const [storyTyped, setStoryTyped] = useState(0);
  const [tone, setTone] = useState(1);
  const [length, setLength] = useState(40);

  useEffect(() => {
    if (!playing || step >= STEPS.length - 1) return;
    const timings = [3500, 3500, 3000, 0, 4000, 0, 6000];
    const dur = timings[step];
    if (!dur) return;
    const t = setTimeout(() => setStep((s) => Math.min(STEPS.length - 1, s + 1)), dur);
    return () => clearTimeout(t);
  }, [step, playing]);

  useEffect(() => {
    if (step !== 3 || !playing) return;
    if (promptTyped >= PROMPT.length) {
      const t = setTimeout(() => setStep(4), 800);
      return () => clearTimeout(t);
    }
    const t = setTimeout(() => setPromptTyped((c) => Math.min(PROMPT.length, c + 2)), 22);
    return () => clearTimeout(t);
  }, [step, promptTyped, playing]);

  useEffect(() => {
    if (step !== 4 || !playing) return;
    const t1 = setTimeout(() => setTone(0), 800);
    const t2 = setTimeout(() => setLength(55), 1600);
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
    };
  }, [step, playing]);

  useEffect(() => {
    if (step !== 5 || !playing) return;
    if (storyTyped >= STORY.length) {
      const t = setTimeout(() => setStep(6), 1200);
      return () => clearTimeout(t);
    }
    const t = setTimeout(() => setStoryTyped((c) => Math.min(STORY.length, c + 4)), 18);
    return () => clearTimeout(t);
  }, [step, storyTyped, playing]);

  const restart = (): void => {
    setStep(0);
    setPromptTyped(0);
    setStoryTyped(0);
    setTone(1);
    setLength(40);
    setPlaying(true);
  };

  const togglePlaying = (): void => setPlaying((p) => !p);

  const jumpToStep = (i: number): void => {
    setStep(i);
    if (i < 3) setPromptTyped(0);
    if (i < 5) setStoryTyped(0);
  };

  const skipCurrent = (): void => {
    if (step === 3) setPromptTyped(PROMPT.length);
    else if (step === 5) setStoryTyped(STORY.length);
    else setStep((s) => Math.min(STEPS.length - 1, s + 1));
  };

  return {
    step,
    playing,
    promptTyped,
    storyTyped,
    tone,
    length,
    showVoice: step >= 1,
    showType: step >= 2,
    showPrompt: step >= 3,
    showTune: step >= 4,
    isStreaming: step === 5,
    isDone: step >= 6,
    restart,
    togglePlaying,
    jumpToStep,
    skipCurrent,
  };
}
