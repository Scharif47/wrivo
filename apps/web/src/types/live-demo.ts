export type Step = {
  id: string;
  title: string;
  sub: string;
};

export type LiveDemoPlayback = {
  step: number;
  playing: boolean;
  promptTyped: number;
  storyTyped: number;
  tone: number;
  length: number;
  showVoice: boolean;
  showType: boolean;
  showPrompt: boolean;
  showTune: boolean;
  isStreaming: boolean;
  isDone: boolean;
  restart: () => void;
  togglePlaying: () => void;
  jumpToStep: (i: number) => void;
  skipCurrent: () => void;
};
