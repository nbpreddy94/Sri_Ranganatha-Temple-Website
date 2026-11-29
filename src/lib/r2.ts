import { getCloudflareContext } from "@opennextjs/cloudflare";

export { mediaUrl } from "./media-url";

/** Minimal R2 surface we use (avoids pulling in @cloudflare/workers-types globally). */
export interface R2ObjectBodyLike {
  body: ReadableStream;
  httpEtag: string;
  size: number;
  httpMetadata?: { contentType?: string };
}
export interface R2BucketLike {
  get(key: string): Promise<R2ObjectBodyLike | null>;
}

export function getMediaBucket(): R2BucketLike | null {
  try {
    const env = getCloudflareContext().env as unknown as { MEDIA_BUCKET?: R2BucketLike };
    return env.MEDIA_BUCKET ?? null;
  } catch {
    return null;
  }
}

export const ALLOWED_MEDIA_TYPES: Record<string, string> = {
  webp: "image/webp",
  jpg: "image/jpeg",
  jpeg: "image/jpeg",
  png: "image/png",
  avif: "image/avif",
  webm: "video/webm",
  mp4: "video/mp4",
};
