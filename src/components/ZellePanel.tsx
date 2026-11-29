"use client";

import { QRCodeSVG } from "qrcode.react";
import { CopyButton } from "./CopyButton";
import { zelle } from "@/lib/site";

export function ZellePanel({ memo }: { memo: string }) {
  return (
    <div className="grid gap-6 sm:grid-cols-[auto_1fr] sm:items-start">
      <figure className="mx-auto w-44 shrink-0 text-center sm:mx-0">
        <div className="rounded-2xl border border-line bg-white p-3">
          {zelle.qrImage ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={zelle.qrImage} alt="Zelle QR code for Sri Ranganatha Temple" width={152} height={152} />
          ) : (
            <QRCodeSVG value={zelle.email} size={152} fgColor="#2A211C" bgColor="#FFFFFF" level="M" title="QR code containing the temple's Zelle email" />
          )}
        </div>
        <figcaption className="mt-2 text-xs text-teak-soft">
          {zelle.qrImage ? "Scan in your bank app" : "Placeholder QR (email). Replace with the bank-issued Zelle QR."}
        </figcaption>
      </figure>

      <div className="space-y-4">
        <ol className="list-decimal space-y-1.5 pl-5 text-sm leading-relaxed">
          <li>Open your bank app and choose <strong>Send with Zelle®</strong>.</li>
          <li>Send to the email or phone below (or scan the QR).</li>
          <li>Add the memo shown so we can credit the right fund.</li>
        </ol>

        <div className="space-y-2.5">
          <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-line p-3">
            <div className="min-w-0">
              <p className="text-xs text-teak-soft">Zelle email</p>
              <p className="break-all text-sm font-semibold sm:text-base">{zelle.email}</p>
            </div>
            <CopyButton value={zelle.email} label="Copy email" className="btn-secondary shrink-0 !min-h-9 !px-3.5 text-xs" />
          </div>
          <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-line p-3">
            <div className="min-w-0">
              <p className="text-xs text-teak-soft">Zelle phone</p>
              <p className="text-sm font-semibold sm:text-base">{zelle.phone}</p>
            </div>
            <CopyButton value={zelle.phone} label="Copy phone" className="btn-secondary shrink-0 !min-h-9 !px-3.5 text-xs" />
          </div>
          <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-brass/50 bg-brass-soft p-3">
            <div className="min-w-0">
              <p className="text-xs text-teak-soft">Memo</p>
              <p className="break-words text-sm font-semibold sm:text-base">{memo}</p>
            </div>
            <CopyButton value={memo} label="Copy memo" className="btn-secondary shrink-0 !min-h-9 !px-3.5 text-xs" />
          </div>
        </div>

        <p className="text-xs leading-relaxed text-teak-soft">
          Zelle has no fees for the temple. For a 501(c)(3) tax receipt, email your name, amount and date to the temple office
          after sending — Zelle transfers cannot be receipted automatically.
        </p>
      </div>
    </div>
  );
}
