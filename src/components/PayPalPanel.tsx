"use client";

import { useState } from "react";
import { FUNDING, PayPalButtons, PayPalScriptProvider } from "@paypal/react-paypal-js";
import type { DonorForm } from "./DonateHub";

const clientId = process.env.NEXT_PUBLIC_PAYPAL_CLIENT_ID;

export function PayPalPanel({
  amount,
  fundId,
  fundLabel,
  donor,
  validate,
}: {
  amount: number;
  fundId: string;
  fundLabel: string;
  donor: DonorForm;
  validate: () => string | null;
}) {
  const [message, setMessage] = useState<{ type: "error" | "success"; text: string } | null>(null);

  if (!clientId) {
    return (
      <p className="rounded-xl border border-line bg-limestone p-4 text-sm text-teak-soft">
        PayPal &amp; Venmo are not enabled yet. Please choose Card / bank or Zelle.
      </p>
    );
  }

  const buttonProps = (fundingSource: typeof FUNDING.PAYPAL | typeof FUNDING.VENMO) => ({
    fundingSource,
    style: { layout: "horizontal" as const, height: 46, shape: "pill" as const, tagline: false },
    forceReRender: [amount, fundId],
    onClick: (_data: unknown, actions: { resolve: () => Promise<void>; reject: () => Promise<void> }) => {
      const err = validate();
      if (err) {
        setMessage({ type: "error", text: err });
        return actions.reject();
      }
      setMessage(null);
      return actions.resolve();
    },
    createOrder: (_data: unknown, actions: { order: { create: (o: unknown) => Promise<string> } }) =>
      actions.order.create({
        intent: "CAPTURE",
        purchase_units: [
          {
            amount: { currency_code: "USD", value: amount.toFixed(2) },
            description: `Donation – ${fundLabel} – Sri Ranganatha Temple`,
            custom_id: fundId,
          },
        ],
      }),
    onApprove: async (data: { orderID: string }, actions: { order?: { capture: () => Promise<unknown> } }) => {
      try {
        await actions.order?.capture();
        const res = await fetch("/api/donations/paypal", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            orderId: data.orderID,
            name: donor.name,
            email: donor.email,
            phone: donor.phone,
            address: donor.address,
            anonymous: donor.anonymous,
          }),
        });
        if (!res.ok) throw new Error("record failed");
        window.location.href = "/donate/thanks?provider=paypal";
      } catch {
        setMessage({
          type: "error",
          text: "Your payment may have gone through, but we couldn't confirm it. Please email the temple office before retrying.",
        });
      }
    },
    onError: () => setMessage({ type: "error", text: "PayPal reported a problem. Please try again or use another method." }),
  });

  return (
    <PayPalScriptProvider
      options={{ clientId, currency: "USD", intent: "capture", components: "buttons", "enable-funding": "venmo" }}
    >
      <div className="space-y-3">
        <PayPalButtons {...(buttonProps(FUNDING.PAYPAL) as object)} />
        <PayPalButtons {...(buttonProps(FUNDING.VENMO) as object)} />
        <p className="text-xs text-teak-soft">Venmo appears for US devices where it is available (usually mobile).</p>
        {message && (
          <p role={message.type === "error" ? "alert" : "status"} className="rounded-xl border border-kumkum/30 bg-red-50 px-4 py-3 text-sm text-kumkum">
            {message.text}
          </p>
        )}
      </div>
    </PayPalScriptProvider>
  );
}
