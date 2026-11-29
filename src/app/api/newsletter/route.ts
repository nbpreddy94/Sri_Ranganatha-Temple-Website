import { newsletterSchema } from "@/lib/validation";
import { isBot, json, parseBody } from "@/lib/api";
import { insertRow } from "@/lib/supabase";

export async function POST(req: Request) {
  const parsed = await parseBody(req, newsletterSchema);
  if ("error" in parsed) return parsed.error;
  const n = parsed.data;
  if (isBot(n)) return json({ ok: true });

  const fullName = `${n.firstName} ${n.lastName}`.trim();
  let db = await insertRow("newsletter_subscribers", {
    email: n.email,
    name: fullName || null,
    first_name: n.firstName,
    last_name: n.lastName,
    phone: n.phone || null,
  });

  // Fallback for existing databases that haven't added first_name/last_name/phone columns yet.
  if (!db.ok && !db.duplicate && /column .* does not exist|schema cache/i.test(db.error)) {
    db = await insertRow("newsletter_subscribers", { email: n.email, name: fullName || null });
  }

  // Already subscribed → treat as success (don't leak who is subscribed).
  if (!db.ok && !db.duplicate) return json({ ok: false, error: "We couldn't subscribe you right now. Please try again." }, 500);

  return json({ ok: true, demo: db.ok ? db.demo : false });
}
