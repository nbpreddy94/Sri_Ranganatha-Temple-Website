import type { Metadata } from "next";
import Image from "next/image";
import { PageIntro } from "@/components/ui";

export const metadata: Metadata = {
  title: "Deities – Sri Ranganatha & Sri Lakshmi Nrisimha",
  description:
    "The deities of Sri Ranganatha Temple, Pomona, NY: Sri Ranganayaki Sametha Sri Ranganatha, Sri Bhumi Neela Sametha Sri Lakshmi Nrisimha, and the Utsava Vigrahas.",
  alternates: { canonical: "/deities" },
};

const deities = [
  {
    id: "ranganatha",
    name: "Sri Ranganayaki Sametha Sri Ranganatha",
    body: "Sri Ranganatha with Sri Ranganayaki is the presiding deity of the temple — the Lord who rests on Adisesha and whom devotees approach in absolute surrender (Saranagati).",
    image: "/images/slider/slide-2-ranganatha.jpg",
    alt: "Lord Sri Ranganatha reclining on Adisesha",
  },
  {
    id: "lakshmi-nrisimha",
    name: "Sri Bhumi Neela Sametha Sri Lakshmi Nrisimha",
    body: "Sri Lakshmi Nrisimha graces the temple together with Sri Bhumi Devi and Sri Neela Devi.",
    image: null,
    alt: "",
  },
  {
    id: "utsava",
    name: "Utsava Vigrahas",
    body: "The Utsava Vigrahas of Sri Ranganatha, Sri Devi, Bhu Devi, Mahalakshmi and Andal had their prana pratishtha performed at the Dasavatharam Sannidhi in Srirangam, India, in the presence of the 44th Jeeyar of Sri Ahobila Mutt, and were air-lifted to New York.",
    image: "/images/slider/slide-3-utsava.jpg",
    alt: "Utsava murtis under the golden Prabhavali arch",
  },
];

export default function DeitiesPage() {
  return (
    <>
      <PageIntro eyebrow="Sri Ranganatha Temple · Pomona, New York" title="Our Deities">
        <p>Om Namo Narayanaya — the sacred forms who bless every devotee at the temple.</p>
      </PageIntro>

      <div className="container-page space-y-10 pb-16 sm:space-y-14 sm:pb-20">
        {deities.map((d, i) => (
          <section
            key={d.id}
            id={d.id}
            aria-labelledby={`${d.id}-title`}
            className="scroll-mt-20 overflow-hidden rounded-2xl border border-line bg-white"
          >
            <div className={`grid items-center gap-0 ${d.image ? "md:grid-cols-2" : ""}`}>
              {d.image && (
                <div className={`relative aspect-[4/3] w-full ${i % 2 ? "md:order-2" : ""}`}>
                  <Image src={d.image} alt={d.alt} fill unoptimized sizes="(min-width: 768px) 50vw, 100vw" className="object-cover" />
                </div>
              )}
              <div className="p-6 sm:p-10">
                <h2 id={`${d.id}-title`} className="text-3xl">{d.name}</h2>
                <p className="mt-3 leading-relaxed text-teak-soft">{d.body}</p>
              </div>
            </div>
          </section>
        ))}
      </div>
    </>
  );
}
