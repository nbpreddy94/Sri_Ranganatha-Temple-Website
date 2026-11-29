import { paypalCaptureSchema } from "@/lib/validation";
import { json, parseBody } from "@/lib/api";
import { verifyOrder } from "@/lib/paypal";
import { recordDonation } from "@/lib/donations";

const FUNDS = new Set(["general", "annadanam", "flowers", "capital"]);

/** Called by the browser after PayPal/Venmo capture. We re-verify the order with PayPal's API
 *  so amount/status/fund can't be forged by the client. */
export async function POST(req: Request) {
  const parsed = await parseBody(req, paypalCaptureSchema);
  if ("error" in parsed) return parsed.error;
  const d = parsed.data;

  const order = await verifyOrder(d.orderId);
  if (!order) return json({ ok: false, error: "Could not verify the PayPal order." }, 502);
  if (order.status !== "COMPLETED") return json({ ok: false, error: "Payment not completed." }, 400);

  const fund = order.fund && FUNDS.has(order.fund) ? order.fund : "general";
  const { receiptSent } = await recordDonation({
    provider: "paypal",
    providerRef: order.captureId || order.id,
    fund,
    amount: order.amount,
    name: d.name,
    email: d.email,
    phone: d.phone,
    address: d.address,
    anonymous: d.anonymous,
    status: "paid",
    methodLabel: "PayPal / Venmo",
  });
  return json({ ok: true, receiptSent });
}
