import { fullAddress, temple } from "./site";

const RESEND_URL = "https://api.resend.com/emails";

export const officeEmail = () => process.env.OFFICE_EMAIL || temple.email;
const fromAddress = () => process.env.RESEND_FROM || "Sri Ranganatha Temple <onboarding@resend.dev>";

export const esc = (s: string) =>
  s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#39;");

interface SendArgs {
  to: string | string[];
  subject: string;
  html: string;
  replyTo?: string;
}

/** Sends via Resend's REST API. Never throws — email failure must not fail a booking/donation. */
export async function sendEmail({ to, subject, html, replyTo }: SendArgs): Promise<boolean> {
  const key = process.env.RESEND_API_KEY;
  if (!key) {
    console.warn(`[email] RESEND_API_KEY not set — skipped "${subject}"`);
    return false;
  }
  try {
    const res = await fetch(RESEND_URL, {
      method: "POST",
      headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
      body: JSON.stringify({ from: fromAddress(), to, subject, html, reply_to: replyTo }),
    });
    if (!res.ok) console.error("[email] Resend error", res.status, await res.text());
    return res.ok;
  } catch (e) {
    console.error("[email] send failed", e);
    return false;
  }
}

/* ---------- Templates (inline-styled, email-client safe) ---------- */

function shell(title: string, body: string) {
  return `<!doctype html><html><body style="margin:0;background:#F9F6F0;font-family:Arial,Helvetica,sans-serif;color:#2A211C">
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0"><tr><td align="center" style="padding:24px">
    <table role="presentation" width="560" cellpadding="0" cellspacing="0" style="max-width:560px;background:#fff;border:1px solid #E6DFD3;border-radius:12px">
      <tr><td style="padding:24px 28px;border-bottom:3px solid #B8860B">
        <div style="font-family:Georgia,serif;font-size:22px;color:#9B2226">Sri Ranganatha Temple</div>
        <div style="font-size:12px;color:#6b5d52">${esc(fullAddress)}</div>
      </td></tr>
      <tr><td style="padding:24px 28px;font-size:15px;line-height:1.6">
        <h1 style="font-family:Georgia,serif;font-size:22px;margin:0 0 12px">${esc(title)}</h1>
        ${body}
      </td></tr>
      <tr><td style="padding:16px 28px;background:#F9F6F0;font-size:12px;color:#6b5d52;border-radius:0 0 12px 12px">
        ${esc(temple.phone)} · ${esc(temple.email)}<br/>No ticket system • Yatha Shakthi — all offerings are voluntary.
      </td></tr>
    </table></td></tr></table></body></html>`;
}

const row = (k: string, v?: string | number) =>
  v === undefined || v === "" ? "" : `<tr><td style="padding:4px 12px 4px 0;color:#6b5d52;vertical-align:top">${esc(k)}</td><td style="padding:4px 0"><strong>${esc(String(v))}</strong></td></tr>`;

export interface BookingEmailData {
  name: string;
  email: string;
  phone: string;
  requestType: string;
  sevaName: string;
  preferredDate: string;
  preferredTime?: string;
  address?: string;
  attendees?: number;
  notes?: string;
}

export function bookingConfirmationHtml(b: BookingEmailData) {
  return shell(
    "We received your request",
    `<p>Namaskaram ${esc(b.name)},</p>
     <p>Thank you for your request. The temple office will contact you to confirm the priest, time and any preparations. This message is an acknowledgment — your seva is confirmed only after the office replies.</p>
     <table role="presentation" cellpadding="0" cellspacing="0" style="margin:12px 0">
       ${row("Request", b.sevaName)}${row("Type", b.requestType)}${row("Preferred date", b.preferredDate)}${row("Preferred time", b.preferredTime)}${row("Address", b.address)}${row("Guests", b.attendees)}
     </table>
     <p>Questions? Reply to this email or call ${esc(temple.phone)}.</p>`,
  );
}

export function bookingOfficeHtml(b: BookingEmailData) {
  return shell(
    "New booking request",
    `<table role="presentation" cellpadding="0" cellspacing="0">
       ${row("Name", b.name)}${row("Email", b.email)}${row("Phone", b.phone)}${row("Type", b.requestType)}${row("Seva", b.sevaName)}${row("Date", b.preferredDate)}${row("Time", b.preferredTime)}${row("Address", b.address)}${row("Guests", b.attendees)}${row("Notes", b.notes)}
     </table>`,
  );
}

export interface ReceiptData {
  name: string;
  email: string;
  amount: number; // dollars
  fundLabel: string;
  provider: string;
  reference: string;
  date: Date;
  anonymous?: boolean;
}

export function donationReceiptHtml(r: ReceiptData) {
  const date = r.date.toLocaleDateString("en-US", { timeZone: "America/New_York", year: "numeric", month: "long", day: "numeric" });
  return shell(
    "Thank you for your offering",
    `<p>Namaskaram ${esc(r.name)},</p>
     <p>Thank you for your generous contribution to Sri Ranganatha Temple. Please keep this receipt for your tax records.</p>
     <table role="presentation" cellpadding="0" cellspacing="0" style="margin:12px 0">
       ${row("Amount", `$${r.amount.toFixed(2)} USD`)}${row("Fund", r.fundLabel)}${row("Date", date)}${row("Payment method", r.provider)}${row("Reference", r.reference)}${row("Organization EIN", temple.ein || "On file with the temple office")}
     </table>
     <p style="font-size:13px;color:#6b5d52;border-top:1px solid #E6DFD3;padding-top:12px">
       Sri Ranganatha Temple is a tax-exempt organization under Section 501(c)(3) of the Internal Revenue Code. No goods or services were provided in exchange for this contribution. Your gift is tax-deductible to the extent allowed by law.
     </p>`,
  );
}
