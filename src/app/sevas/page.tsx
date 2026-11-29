import type { Metadata } from "next";
import Link from "next/link";
import { DressCodeNotice } from "@/components/DressCodeNotice";
import { SevaRequest } from "@/components/SevaRequest";
import { VolunteerForm } from "@/components/VolunteerForm";
import { PageIntro } from "@/components/ui";
import { requestTypeLabels, sevas, type RequestType } from "@/lib/sevas";
import { temple } from "@/lib/site";

export const metadata: Metadata = {
  title: "Temple Sevas, Vahana Puja & Home Priest",
  description:
    "Browse temple sevas, Vahana Puja and home priest services at Sri Ranganatha Temple, Pomona NY. Send a booking request online — offerings are voluntary (Yatha Shakthi).",
  alternates: { canonical: "/sevas" },
};

type SP = Promise<{ seva?: string; type?: string }>;

export default async function SevasPage({ searchParams }: { searchParams: SP }) {
  const { seva, type } = await searchParams;
  const initialType = type === "hall" ? "hall-rental" : type && type in requestTypeLabels ? (type as RequestType) : undefined;
  const initialSeva = seva?.slice(0, 120) ?? "";
  // A sponsor link from the events list defaults to a temple seva unless it matches a known category.
  const known = sevas.find((s) => s.name === initialSeva);
  const resolvedType = initialType ?? (initialSeva && !known ? "temple-seva" : undefined);

  return (
    <>
      <PageIntro eyebrow="Sevas" title="Temple Sevas & Home Priest Services">
        Offer a seva at the temple, bless a new vehicle, or invite a priest to your home. There are no tickets and no fixed
        fees — offerings are <strong>Yatha Shakthi</strong>, given as you are able.
      </PageIntro>

      <SevaRequest initialSeva={initialSeva} initialType={resolvedType} />

      <section className="container-page grid gap-6 pt-16 lg:grid-cols-2">
        <DressCodeNotice compact />
        <div className="card p-6 sm:p-8">
          <p className="eyebrow">Preparing for your pooja</p>
          <h2 className="mt-1 text-3xl">Pooja Samigiri checklist</h2>
          <p className="mt-2 text-sm leading-relaxed text-teak-soft">
            See what to bring and what the temple provides. Tick items off and print it for the day.
          </p>
          <Link href="/sevas/samigiri" className="btn-primary mt-5">Open the checklist</Link>
        </div>
      </section>

      <section id="volunteer" className="container-page pt-16" aria-labelledby="volunteer-title">
        <div className="card mx-auto max-w-3xl p-6 sm:p-9">
          <p className="eyebrow">Volunteer</p>
          <h2 id="volunteer-title" className="mt-1 text-4xl">Join the volunteer family</h2>
          <p className="mb-7 mt-3 text-sm leading-relaxed text-teak-soft">
            Hosting a celebration? Hall rental inquiries can be sent through the request form above, or call{" "}
            <a href={temple.phoneHref} className="font-semibold text-kumkum">{temple.phone}</a>.
          </p>
          <VolunteerForm />
        </div>
      </section>
    </>
  );
}
