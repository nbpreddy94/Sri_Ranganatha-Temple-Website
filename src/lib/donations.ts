import { funds } from "@/lib/site";
import { donationReceiptHtml, sendEmail } from "@/lib/email";
import { getSupabase } from "@/lib/supabase";

export interface DonationRecord {
  provider: "stripe" | "paypal" | "venmo";
  providerRef: string;
  fund: string;
  amount: number; // dollars
  name: string;
  email: string;
  phone?: string;
  address?: string;
  anonymous?: boolean;
  status: "paid" | "pending" | "failed";
  methodLabel: string;
}

const fundLabel = (id: string) => funds.find((f) => f.id === id)?.label ?? id;

/**
 * Idempotently records a donation and sends the 501(c)(3) receipt exactly once.
 * Safe to call repeatedly for the same provider reference (webhook retries).
 */
export async function recordDonation(r: DonationRecord): Promise<{ receiptSent: boolean }> {
  const db = getSupabase();
  let alreadyPaid = false;

  if (db) {
    const { data: existing } = await db
      .from("donations")
      .select("id,status")
      .eq("provider", r.provider)
      .eq("provider_ref", r.providerRef)
      .maybeSingle();

    alreadyPaid = existing?.status === "paid";
    const row = {
      provider: r.provider,
      provider_ref: r.providerRef,
      fund: r.fund,
      amount_cents: Math.round(r.amount * 100),
      currency: "usd",
      donor_name: r.name,
      donor_email: r.email,
      donor_phone: r.phone || null,
      donor_address: r.address || null,
      anonymous: r.anonymous ?? false,
      status: r.status,
    };
    const { error } = existing
      ? alreadyPaid
        ? { error: null }
        : await db.from("donations").update({ status: r.status }).eq("id", existing.id)
      : await db.from("donations").insert(row);
    if (error) console.error("[donations] db write failed", error.message);
  } else {
    console.warn("[donations] Supabase not configured — donation not stored");
  }

  if (r.status !== "paid" || alreadyPaid) return { receiptSent: false };

  const sent = await sendEmail({
    to: r.email,
    subject: "Your donation receipt – Sri Ranganatha Temple",
    html: donationReceiptHtml({
      name: r.name,
      email: r.email,
      amount: r.amount,
      fundLabel: fundLabel(r.fund),
      provider: r.methodLabel,
      reference: r.providerRef,
      date: new Date(),
    }),
  });
  if (sent && db) {
    await db
      .from("donations")
      .update({ receipt_sent_at: new Date().toISOString() })
      .eq("provider", r.provider)
      .eq("provider_ref", r.providerRef);
  }
  return { receiptSent: sent };
}

export async function markDonationFailed(provider: DonationRecord["provider"], ref: string) {
  const db = getSupabase();
  if (!db) return;
  await db.from("donations").update({ status: "failed" }).eq("provider", provider).eq("provider_ref", ref);
}
