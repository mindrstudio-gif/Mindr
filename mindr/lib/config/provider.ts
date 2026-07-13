/**
 * Provider-neutral video generation configuration.
 *
 * Phase 1 does NOT connect to any live service. These placeholders exist so a
 * video-generation provider can be plugged in later (behind a backend adapter)
 * without touching any customer-facing page or component.
 *
 * Customer-facing copy must always say "AI video-generation system",
 * "video-generation service", or "MindR video engine" — never a vendor name.
 */
export const videoEngineConfig = {
  provider: process.env.VIDEO_PROVIDER ?? "",
  apiKey: process.env.VIDEO_API_KEY ?? "",
  model: process.env.VIDEO_MODEL ?? "",
  durationSeconds: Number(process.env.VIDEO_DURATION_SECONDS ?? 10),
  aspectRatio: process.env.VIDEO_ASPECT_RATIO ?? "9:16",
  /** Phase 1: nothing is connected. */
  enabled: false,
} as const;
