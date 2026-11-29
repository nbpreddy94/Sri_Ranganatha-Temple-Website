import Stripe from "stripe";

let stripe: Stripe | null | undefined;

/** Workers have no Node http module — use the fetch-based client + SubtleCrypto for webhooks. */
export function getStripe(): Stripe | null {
  if (stripe !== undefined) return stripe;
  const key = process.env.STRIPE_SECRET_KEY;
  stripe = key ? new Stripe(key, { httpClient: Stripe.createFetchHttpClient() }) : null;
  return stripe;
}

export const stripeCryptoProvider = () => Stripe.createSubtleCryptoProvider();
