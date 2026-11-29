const base = () => (process.env.PAYPAL_ENV === "sandbox" ? "https://api-m.sandbox.paypal.com" : "https://api-m.paypal.com");

async function accessToken(): Promise<string | null> {
  const id = process.env.NEXT_PUBLIC_PAYPAL_CLIENT_ID;
  const secret = process.env.PAYPAL_CLIENT_SECRET;
  if (!id || !secret) return null;
  const res = await fetch(`${base()}/v1/oauth2/token`, {
    method: "POST",
    headers: { Authorization: `Basic ${btoa(`${id}:${secret}`)}`, "Content-Type": "application/x-www-form-urlencoded" },
    body: "grant_type=client_credentials",
  });
  if (!res.ok) return null;
  return ((await res.json()) as { access_token: string }).access_token;
}

export interface VerifiedPayPalOrder {
  id: string;
  status: string;
  amount: number;
  fund?: string;
  captureId?: string;
  payerEmail?: string;
}

interface PayPalOrderResponse {
  id: string;
  status: string;
  payer?: { email_address?: string };
  purchase_units?: Array<{
    custom_id?: string;
    payments?: { captures?: Array<{ id: string; status: string; amount: { value: string } }> };
  }>;
}

/** Server-side verification — never trust the amount/status reported by the browser. */
export async function verifyOrder(orderId: string): Promise<VerifiedPayPalOrder | null> {
  const token = await accessToken();
  if (!token) return null;
  const res = await fetch(`${base()}/v2/checkout/orders/${encodeURIComponent(orderId)}`, {
    headers: { Authorization: `Bearer ${token}` },
  });
  if (!res.ok) return null;
  const o = (await res.json()) as PayPalOrderResponse;
  const pu = o.purchase_units?.[0];
  const cap = pu?.payments?.captures?.find((c) => c.status === "COMPLETED");
  return {
    id: o.id,
    status: cap ? "COMPLETED" : o.status,
    amount: cap ? Number(cap.amount.value) : 0,
    fund: pu?.custom_id,
    captureId: cap?.id,
    payerEmail: o.payer?.email_address,
  };
}
