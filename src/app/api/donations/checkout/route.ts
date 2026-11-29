import { funds } from "@/lib/site";
import { donorSchema } from "@/lib/validation";
import { json, origin, parseBody } from "@/lib/api";
import { getStripe } from "@/lib/stripe";

/** Creates a Stripe Checkout Session. Payment methods (cards, Apple/Google Pay, ACH) are
 *  controlled from the Stripe Dashboard → Settings → Payment methods. */
export async function POST(req: Request) {
  const stripe = getStripe();
  if (!stripe) return json({ ok: false, error: "Card payments are not configured yet. Please use PayPal/Venmo or Zelle." }, 503);

  const parsed = await parseBody(req, donorSchema);
  if ("error" in parsed) return parsed.error;
  const d = parsed.data;
  const fund = funds.find((f) => f.id === d.fund)!;
  const base = origin(req);

  try {
    const session = await stripe.checkout.sessions.create({
      mode: "payment",
      customer_email: d.email,
      submit_type: "donate",
      line_items: [
        {
          quantity: 1,
          price_data: {
            currency: "usd",
            unit_amount: Math.round(d.amount * 100),
            product_data: { name: `Donation – ${fund.label}`, description: "Sri Ranganatha Temple (501(c)(3))" },
          },
        },
      ],
      metadata: {
        fund: d.fund,
        donor_name: d.name,
        donor_phone: d.phone,
        donor_address: d.address,
        anonymous: String(d.anonymous),
      },
      payment_intent_data: { description: `Donation – ${fund.label}`, metadata: { fund: d.fund } },
      success_url: `${base}/donate/thanks?provider=stripe`,
      cancel_url: `${base}/donate?fund=${d.fund}&canceled=1`,
    });
    return json({ ok: true, url: session.url });
  } catch (e) {
    console.error("[stripe] create session failed", e);
    return json({ ok: false, error: "We couldn't start the secure checkout. Please try again." }, 502);
  }
}
