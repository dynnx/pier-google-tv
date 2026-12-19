export type DvrSession = {
  id: string;
  outputPath: string;
  channelName: string;
  programTitle: string | null;
  startedAtMs: number;
  plannedDurationSec: number;
  bytesWritten: number;
  elapsedSec: number;
  state: "recording" | "done" | "error";
  error: string | null;
};

export type DvrStartArgs = {
  url: string;
  outputDir: string;
  filename: string;
  durationSec: number;
  channelName: string;
  programTitle: string | null;
  /** What the channel wants to be asked with. Only used on a TV. */
  headers?: Record<string, string>;
};

/** A show that will be recorded when it starts. Only on a TV. */
export type DvrPlan = {
  id: string;
  startMs: number;
  endMs: number;
  show: DvrStartArgs;
  /** Why it was not recorded, once that is certain. */
  missed?: string | null;
};
