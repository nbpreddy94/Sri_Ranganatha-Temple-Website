import { bookingSchema } from "@/lib/validation";
import { isBot, json, parseBody } from "@/lib/api";
import { insertRow } from "@/lib/supabase";
import { bookingConfirmationHtml, bookingOfficeHtml, officeEmail, sendEmail } from "@/lib/email";

export async function POST(req: Request) {
  const parsed = await parseBody(req, bookingSchema);
  if ("error" in parsed) return parsed.error;
  const b = parsed.data;
  if (isBot(b)) return json({ ok: true }); // silently drop bots

  const db = await insertRow("bookings", {
    name: b.name,
    email: b.email,
    phone: b.phone,
    request_type: b.requestType,
    seva_name: b.sevaName,
    preferred_date: b.preferredDate,
    preferred_time: b.preferredTime || null,
    address: b.address || null,
    attendees: b.attendees ?? null,
    notes: b.notes || null,
    status: "new",
  });
  if (!db.ok) return json({ ok: false, error: "We couldn't save your request. Please call the temple office." }, 500);

  const emailData = { ...b };
  const [officeSent] = await Promise.all([
    sendEmail({
      to: officeEmail(),
      subject: `New booking request: ${b.sevaName} — ${b.name}`,
      html: bookingOfficeHtml(emailData),
      replyTo: b.email,
    }),
    sendEmail({
      to: b.email,
      subject: "We received your request – Sri Ranganatha Temple",
      html: bookingConfirmationHtml(emailData),
      replyTo: officeEmail(),
    }),
  ]);

  return json({ ok: true, demo: db.demo, officeNotified: officeSent });
}
