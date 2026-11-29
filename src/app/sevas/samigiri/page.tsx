import type { Metadata } from "next";
import { SamigiriChecklist } from "@/components/SamigiriChecklist";
import { PageIntro } from "@/components/ui";

export const metadata: Metadata = {
  title: "Pooja Samigiri Checklist",
  description:
    "Interactive, printable checklist of items to bring for temple poojas — and what Sri Ranganatha Temple provides.",
  alternates: { canonical: "/sevas/samigiri" },
};

export default function SamigiriPage() {
  return (
    <>
      <div className="no-print">
        <PageIntro eyebrow="Pooja Samigiri" title="What to bring — and what we provide">
          Choose your pooja, tick items as you pack, and print the list for the day. Your progress is saved on this device.
        </PageIntro>
      </div>
      <div className="container-page pt-10">
        <SamigiriChecklist />
      </div>
    </>
  );
}
