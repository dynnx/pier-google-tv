import type { StreamingService } from "@/lib/settings";

/**
 * How Studio's Home draws a catalog row: "posters" for most of them, "big" with the first
 * title as one wide picture, "wide" with every title as one, "episodes" as wide pictures with the
 * newest episode under them, and "days" as small posters beside the day they come out.
 */
export type BpRowMix = "posters" | "big" | "wide" | "episodes" | "days";

const MIX: ReadonlyMap<string, BpRowMix> = new Map([
  ["tmdb-popular-movies", "big"],
  ["tmdb-popular-tv", "big"],
  ["cm-popular", "big"],
  ["anime-new", "episodes"],
  ["anime-upcoming", "days"],
]);

export function bpRowMix(key: string): BpRowMix {
  return MIX.get(key) ?? "posters";
}

export const CHRISTMAS_ROW = "christmas-picks";

/** The tab Streaming opens on: the one used last while it is still on, else the first. */
export function bpStreamingTab(
  services: readonly StreamingService[],
  last: StreamingService | null,
): StreamingService | null {
  if (last && services.includes(last)) return last;
  return services[0] ?? null;
}
