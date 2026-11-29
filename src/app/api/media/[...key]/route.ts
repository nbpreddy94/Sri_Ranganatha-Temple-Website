import { ALLOWED_MEDIA_TYPES, getMediaBucket } from "@/lib/r2";

/** Streams objects from the R2 MEDIA_BUCKET binding. In production, prefer pointing
 *  NEXT_PUBLIC_R2_PUBLIC_URL at a custom domain so media bypasses the Worker entirely. */
export async function GET(_req: Request, ctx: { params: Promise<{ key: string[] }> }) {
  const { key } = await ctx.params;
  const objectKey = key.map(decodeURIComponent).join("/");

  const ext = objectKey.split(".").pop()?.toLowerCase() ?? "";
  const type = ALLOWED_MEDIA_TYPES[ext];
  if (!type || objectKey.includes("..")) return new Response("Not found", { status: 404 });

  const bucket = getMediaBucket();
  if (!bucket) return new Response("Media bucket not configured", { status: 503 });

  const obj = await bucket.get(objectKey);
  if (!obj) return new Response("Not found", { status: 404 });

  return new Response(obj.body, {
    headers: {
      "Content-Type": obj.httpMetadata?.contentType || type,
      "Content-Length": String(obj.size),
      ETag: obj.httpEtag,
      "Cache-Control": "public, max-age=31536000, immutable",
    },
  });
}
