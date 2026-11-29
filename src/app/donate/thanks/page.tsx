import type { Metadata } from "next";
import Link from "next/link";
import { CheckCircle2 } from "lucide-react";

export const metadata: Metadata = {
  title: "Thank You",
  robots: { index: false, follow: false },
};

export default function ThanksPage() {
  return (
    <section className="container-page py-24 text-center">
      <CheckCircle2 size={56} className="mx-auto text-tulasi" aria-hidden />
      <h1 className="mt-6 text-5xl">Thank you for your offering</h1>
      <p className="mx-auto mt-4 max-w-lg text-teak-soft">
        May Sri Ranganatha bless you and your family. A receipt will be emailed shortly. Bank (ACH) transfers are receipted once the funds clear.
      </p>
      <div className="mt-8 flex justify-center gap-3">
        <Link href="/" className="btn-primary">Back to home</Link>
        <Link href="/calendar" className="btn-secondary">Upcoming events</Link>
      </div>
    </section>
  );
}
