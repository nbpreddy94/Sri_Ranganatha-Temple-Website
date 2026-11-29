import { volunteerSchema } from "@/lib/validation";
import { isBot, json, parseBody } from "@/lib/api";
import { insertRow } from "@/lib/supabase";
import { esc, officeEmail, sendEmail } from "@/lib/email";

export async function POST(req: Request) {
  const parsed = await parseBody(req, volunteerSchema);
  if ("error" in parsed) return parsed.error;
  const v = parsed.data;
  if (isBot(v)) return json({ ok: true });

  const db = await insertRow("volunteers", {
    name: v.name,
    email: v.email,
    phone: v.phone,
    interests: v.interests,
    availability: v.availability || null,
    notes: v.notes || null,
  });
  if (!db.ok) return json({ ok: false, error: "We couldn't save your signup. Please call the temple office." }, 500);

  await sendEmail({
    to: officeEmail(),
    subject: `New volunteer signup: ${v.name}`,
    replyTo: v.email,
    html: `<p><strong>${esc(v.name)}</strong> (${esc(v.email)}, ${esc(v.phone)}) wants to volunteer.</p>
           <p>Interests: ${esc(v.interests.join(", ") || "—")}<br/>Availability: ${esc(v.availability || "—")}<br/>Notes: ${esc(v.notes || "—")}</p>`,
  });

  return json({ ok: true, demo: db.demo });
}
