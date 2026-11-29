import type Stripe from "stripe";
import { json } from "@/lib/api";
import { getStripe, stripeCryptoProvider } from "@/lib/stripe";
import { markDonationFailed, recordDonation } from "@/lib/donations";

export async function POST(req: Request) {
  const stripe = getStripe();
  const secret = process.env.STRIPE_WEBHOOK_SECRET;
  if (!stripe || !secret) return json({ ok: false, error: "Stripe webhook not configured" }, 503);

  const signature = req.headers.get("stripe-signature");
  if (!signature) return json({ ok: false, error: "Missing signature" }, 400);

  // Raw body is required for signature verification.
  const body = await req.text();
  let event: Stripe.Event;
  try {
    event = await stripe.webhooks.constructEventAsync(body, signature, secret, undefined, stripeCryptoProvider());
  } catch (e) {
    console.error("[stripe webhook] signature verification failed", e);
    return json({ ok: false, error: "Invalid signature" }, 400);
  }

  switch (event.type) {
    case "checkout.session.completed":
    case "checkout.session.async_payment_succeeded": {
      const s = event.data.object as Stripe.Checkout.Session;
      // ACH: completed fires with payment_status "unpaid" until funds clear.
      const paid = s.payment_status === "paid";
      await recordDonation({
        provider: "stripe",
        providerRef: typeof s.payment_intent === "string" ? s.payment_intent : s.id,
        fund: s.metadata?.fund || "general",
        amount: (s.amount_total ?? 0) / 100,
        name: s.metadata?.donor_name || s.customer_details?.name || "Friend of the Temple",
        email: s.customer_details?.email || s.customer_email || "",
        phone: s.metadata?.donor_phone,
        address: s.metadata?.donor_address,
        anonymous: s.metadata?.anonymous === "true",
        status: paid ? "paid" : "pending",
        methodLabel: "Stripe (card / wallet / bank)",
      });
      break;
    }
    case "checkout.session.async_payment_failed": {
      const s = event.data.object as Stripe.Checkout.Session;
      await markDonationFailed("stripe", typeof s.payment_intent === "string" ? s.payment_intent : s.id);
      break;
    }
    default:
      break;
  }

  return json({ received: true });
}
