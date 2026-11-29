import { NextResponse } from "next/server";
import type { ZodType } from "zod";

export function json(data: unknown, status = 200) {
  return NextResponse.json(data, { status, headers: { "Cache-Control": "no-store" } });
}

/** Parse + validate a JSON body. Returns either the data or a ready-to-return 400 response. */
export async function parseBody<T>(req: Request, schema: ZodType<T>): Promise<{ data: T } | { error: NextResponse }> {
  let raw: unknown;
  try {
    raw = await req.json();
  } catch {
    return { error: json({ ok: false, error: "Invalid request body" }, 400) };
  }
  const parsed = schema.safeParse(raw);
  if (!parsed.success) {
    const first = parsed.error.issues[0];
    return { error: json({ ok: false, error: first?.message || "Invalid input", field: first?.path.join(".") }, 400) };
  }
  return { data: parsed.data };
}

export function isBot(data: { website?: string }) {
  return Boolean(data.website && data.website.trim().length > 0);
}

export function origin(req: Request) {
  return (process.env.NEXT_PUBLIC_SITE_URL || new URL(req.url).origin).replace(/\/$/, "");
}
