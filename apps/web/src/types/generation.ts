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
