import type { Metadata } from "next";
import { DonateHub } from "@/components/DonateHub";
import { PageIntro, YathaShakthiBadge } from "@/components/ui";
import { funds, type FundId } from "@/lib/site";

export const metadata: Metadata = {
  title: "Donate – 501(c)(3) Giving Hub",
  description:
    "Give to Sri Ranganatha Temple: General Fund, Annadanam, Flowers & Tulsi or Capital Improvements. Card, Apple Pay, Google Pay, ACH, PayPal, Venmo and Zelle. Tax-deductible.",
  alternates: { canonical: "/donate" },
};

type SP = Promise<{ fund?: string; canceled?: string }>;

export default async function DonatePage({ searchParams }: { searchParams: SP }) {
  const { fund, canceled } = await searchParams;
  const initialFund = (funds.find((f) => f.id === fund)?.id ?? "general") as FundId;

  return (
    <>
      <PageIntro eyebrow="Donate" title="Offer your seva">
        <p>
          Every gift sustains daily worship, annadanam and the upkeep of the temple. Giving is always voluntary.
        </p>
        <YathaShakthiBadge className="mt-5" />
      </PageIntro>
      <div className="container-page pt-10">
        <DonateHub initialFund={initialFund} canceled={canceled === "1"} />
      </div>
    </>
  );
}
