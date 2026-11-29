/**
 * Public URL for an R2 object key (safe to import from client components).
 *  - NEXT_PUBLIC_R2_PUBLIC_URL set (custom domain / r2.dev on the bucket) → served straight from R2:
 *    $0 egress and zero Worker invocations (recommended for production).
 *  - Otherwise → streamed through /api/media/<key> via the MEDIA_BUCKET binding.
 */
export function mediaUrl(key: string): string {
  const base = process.env.NEXT_PUBLIC_R2_PUBLIC_URL;
  const clean = key.replace(/^\/+/, "");
  return base ? `${base.replace(/\/$/, "")}/${clean}` : `/api/media/${clean}`;
}
