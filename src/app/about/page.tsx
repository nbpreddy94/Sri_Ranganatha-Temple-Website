import type { Metadata } from "next";
import Link from "next/link";
import { Award, Briefcase, Building2, Download, FileText, Landmark, Mail, ShieldCheck, Sparkles, Users } from "lucide-react";
import { PageIntro, SectionHeading } from "@/components/ui";
import { boardMembers, coordinatingMembers, importantDocuments, priestApplicationDoc } from "@/lib/about";

export const metadata: Metadata = {
  title: "About Us – History, Board & Financial Statements",
  description:
    "History of Sri Ranganatha Temple (Pomona, NY), founded September 28, 1998 under Tax ID #13-3447854, Board of Trustees, Coordinating Committee, Audited Financial Statements, and Priest Opportunities.",
  alternates: { canonical: "/about" },
};

const milestones = [
  { year: "Aug 1985", label: "The Divine Command from the 44th Jeeyar of Sri Ahobila Mutt" },
  { year: "Oct 8, 1987", label: "Sri Ranganatha Seva Samithi registered in NY & Utsava Vigrahas consecrated in Srirangam" },
  { year: "1997 – 1998", label: "5 acres acquired in Pomona, NY · Temple registered Sept 28, 1998" },
  { year: "1999 – 2001", label: "10 Stapathis from India craft the traditional Pranavakara Vimanam" },
  { year: "Apr 3–5, 2003", label: "Debt-free Three-Day Maha Kumbhabhishekam Consecration Ceremony" },
  { year: "Oct 11, 2014", label: "16 ft Dhwaja Stambham & 12 ft Deepa Stambham installed at 11:11 AM" },
];

export default function AboutPage() {
  return (
    <>
      <PageIntro eyebrow="Established September 28, 1998 · Pomona, New York" title="About Sri Ranganatha Temple">
        <p>
          Sri Ranganatha Temple is registered as an Indian Hindu Religious Temple non-profit organization with Tax ID{" "}
          <strong className="font-semibold text-teak">#13-3447854</strong>.
        </p>
        <div className="mt-5 flex flex-wrap items-center gap-2.5 text-xs font-semibold">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-brass/60 bg-brass-soft px-3.5 py-1.5 text-teak">
            <ShieldCheck size={14} className="text-kumkum" aria-hidden />
            501(c)(3) Non-Profit · Tax ID #13-3447854
          </span>
          <a href="#history" className="rounded-full border border-line bg-white px-3.5 py-1.5 text-teak hover:border-brass">
            Temple History
          </a>
          <a href="#leadership" className="rounded-full border border-line bg-white px-3.5 py-1.5 text-teak hover:border-brass">
            Board &amp; Committee
          </a>
          <a href="#documents" className="rounded-full border border-line bg-white px-3.5 py-1.5 text-teak hover:border-brass">
            Important Documents
          </a>
          <a href="#careers" className="rounded-full border border-line bg-white px-3.5 py-1.5 text-teak hover:border-brass">
            Job Opportunity
          </a>
        </div>
      </PageIntro>

      {/* 1. TEMPLE HISTORY & MILESTONES */}
      <section id="history" className="scroll-mt-20 border-b border-line py-14 sm:py-20" aria-label="History and Milestones">
        <div className="container-page">
          <SectionHeading eyebrow="September 28, 1998 · Sacred Heritage" title="History & Milestones">
            From a sacred command in 1985 to a debt-free Sri Vaishnava sanctuary in the hills of Pomona, New York.
          </SectionHeading>

          {/* Key timeline strip */}
          <div className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {milestones.map((m) => (
              <div key={m.year} className="rounded-2xl border border-brass/45 bg-brass-soft/55 p-4">
                <p className="text-xs font-bold uppercase tracking-[0.14em] text-kumkum">{m.year}</p>
                <p className="mt-1 text-sm font-medium leading-snug text-teak">{m.label}</p>
              </div>
            ))}
          </div>

          {/* Narrative chapters */}
          <div className="mt-10 grid gap-6 lg:grid-cols-2">
            {/* The Divine Command */}
            <article className="card p-6 sm:p-8">
              <div className="flex items-center gap-2.5 text-kumkum">
                <Sparkles size={20} className="text-brass" aria-hidden />
                <h3 className="text-2xl sm:text-3xl">The Divine Command</h3>
              </div>
              <p className="mt-4 text-sm leading-relaxed text-teak-soft sm:text-base">
                The idea of having an exclusive place of worship in the USA for Sriman Narayana had taken shape in
                August, 1985 at the birthday celebrations of the 44th Jeeyar of Sri Ahobila Mutt (His Holiness, Sri
                Mukkur Azhagiyasingar). Our beloved Founder Acharya commanded Poorvasramam Dr. Venkat Kanumalla to build
                an exclusive temple in the USA for Shri Ranganayaki and Lord Sri Ranganatha to propagate the concept of
                Saranagati – Absolute Surrender to Lord Sriman Narayana.
              </p>
            </article>

            {/* Recent Milestones */}
            <article className="card p-6 sm:p-8">
              <div className="flex items-center gap-2.5 text-kumkum">
                <Award size={20} className="text-brass" aria-hidden />
                <h3 className="text-2xl sm:text-3xl">Recent Milestones</h3>
              </div>
              <div className="mt-4 space-y-4 text-sm leading-relaxed text-teak-soft sm:text-base">
                <p>
                  On the auspicious day of Oct 11, 2014, exactly at 11:11 AM, the 16 feet tall Dhwaja Stambham and the
                  12 feet tall Deepa Stambham were installed at the temple grounds. These towering landmarks will stand
                  as testimony to the labor of love exhibited by the devotees and serve as reminders to devotees of the
                  purpose and importance of the Temple.
                </p>
                <p>
                  The Founder Acharya of SRT, His Holiness Mukkur Azhagiyasingar attained Acharyan Thiruvadi on December
                  15, 2011 (Bhogi day), Margazhi month, Punarvasu Star, at around 4 PM, aged 85. May his blessings and
                  guidance continue to show us the path. Our sincere prayer is that he will continue to guide us from
                  Srivaikuntam.
                </p>
              </div>
            </article>

            {/* A Labor of Love */}
            <article className="card p-6 sm:p-8">
              <div className="flex items-center gap-2.5 text-kumkum">
                <Landmark size={20} className="text-brass" aria-hidden />
                <h3 className="text-2xl sm:text-3xl">A Labor of Love</h3>
              </div>
              <div className="mt-4 space-y-3.5 text-sm leading-relaxed text-teak-soft sm:text-base">
                <p>
                  Sri Ranganatha Seva Samithi was registered in the state of NY on Oct 8, 1987. Soon after, Utsava
                  Vigrahas of the present Sri Ranganatha, Sri Devi, Bhu Devi, Mahalakshmi and Andal prana pratishtha was
                  performed at the Dasavatharam Sannidhi in Srirangam, India in the presence of the 44th Jeeyar. These
                  Vigrahas were air lifted to New York.
                </p>
                <p>
                  For the next 12 years, the Divya Mangala Vigrahas blessed Poorvasramam Venkat Kanumalla at his
                  residence by having Daily Aradhana. During these 12 years, Poorvasramam Venkat swamin and several
                  dedicated volunteers reached out to the devotees to raise the much needed funds for the construction
                  work to begin.
                </p>
                <p>
                  5 acres of land in Pomona, New York was acquired for building the temple. Ground breaking ceremony was
                  performed in 1997 and the first phase of construction was started.
                </p>
                <p>
                  In May, 1999, 10 skilled Stapathis were flown in from India and they worked for 20 months until
                  January 2001, to complete all the traditional temple art work, including the beautiful Pranavakara
                  Vimanam.
                </p>
                <p>
                  As the construction was proceeding, devotees and Sri Vaishnava organizations from all over the US
                  continued to support this project. The second phase of the construction required a fresh infusion of
                  funds. Many devotees took out second mortgages on their homes or borrowed from their retirement or
                  personal savings to help with the temple construction.
                </p>
                <p className="font-semibold text-teak">
                  By May 2003, the last bank loan was paid off, and the Sri Ranganatha Temple was completely debt-free,
                  just in time for Kumbhabhishekam.
                </p>
              </div>
            </article>

            {/* Consecration Ceremony (Kumbhabhishekam) */}
            <article className="card p-6 sm:p-8">
              <div className="flex items-center gap-2.5 text-kumkum">
                <Building2 size={20} className="text-brass" aria-hidden />
                <h3 className="text-2xl sm:text-3xl">Consecration Ceremony (Kumbhabhishekam)</h3>
              </div>
              <div className="mt-4 space-y-3.5 text-sm leading-relaxed text-teak-soft sm:text-base">
                <p>
                  The Three-day Kumbhabhishekam Consecration Ceremony was celebrated during the auspicious period of
                  April 3-5, 2003. Religious scholars and temple officials from India were brought to the US to
                  participate in the ceremony. Agnikundams were set up to conduct the various homams. The
                  Kumbhabhishekam was witnessed by thousands of devotees from USA, Canada and India.
                </p>
                <p>
                  The ceremonies started on April 3rd 2003 and concluded on the early morning of April 5th, at which
                  time the sacred water from the kalasams was offered to the Moolavar deities, Utsava deities and other
                  deities in the Sannidhi.
                </p>
                <p>
                  Immediately following this auspicious event, the Founder Acharya His Holiness Sri Mukkur
                  Azhagiyasingar performed the Samashrayanam (Pancha Samskara) ceremony where Samashraya tapanam
                  (branding) was done on the shoulders of hundreds of devotees along with teaching them about the
                  principles of Sri Vaishnavam and the sanctity of Saranagati to Sri Ranganatha.
                </p>
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* 2. BOARD MEMBERS & COORDINATING MEMBERS */}
      <section
        id="leadership"
        className="stone-bg scroll-mt-20 border-b border-line py-14 sm:py-20"
        aria-label="Board and Coordinating Members"
      >
        <div className="container-page space-y-12">
          <div>
            <SectionHeading eyebrow="Temple Governance" title="Board Members">
              Our dedicated board members work tirelessly to serve the temple community and uphold our sacred traditions.
            </SectionHeading>

            <div className="card mt-6 overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full min-w-[34rem] border-collapse text-left text-sm">
                  <thead>
                    <tr className="border-b-2 border-brass bg-kumkum text-xs font-bold uppercase tracking-wider text-white">
                      <th scope="col" className="px-5 py-3.5">Name</th>
                      <th scope="col" className="px-5 py-3.5">Title</th>
                      <th scope="col" className="px-5 py-3.5">Email</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-line bg-white">
                    {boardMembers.map((member) => (
                      <tr key={member.name} className="transition-colors hover:bg-brass-soft/35">
                        <td className="px-5 py-3.5 font-semibold text-teak">{member.name}</td>
                        <td className="px-5 py-3.5">
                          <span
                            className={`inline-flex rounded-full px-2.5 py-0.5 text-xs font-semibold ${
                              member.title !== "Board Member"
                                ? "border border-brass/60 bg-brass-soft text-kumkum"
                                : "bg-limestone text-teak-soft"
                            }`}
                          >
                            {member.title}
                          </span>
                        </td>
                        <td className="px-5 py-3.5">
                          <a
                            href={`mailto:${member.email}`}
                            className="inline-flex items-center gap-1.5 font-medium text-kumkum hover:underline"
                          >
                            <Mail size={14} className="text-brass" aria-hidden />
                            {member.email}
                          </a>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>

          <div>
            <div className="max-w-2xl">
              <p className="eyebrow flex items-center gap-1.5">
                <Users size={14} aria-hidden /> Advisory &amp; Operations
              </p>
              <h2 className="mt-2 text-3xl sm:text-4xl">Coordinating Members</h2>
              <p className="mt-3 text-base leading-relaxed text-teak-soft">
                Our coordinating members provide specialized services and expertise to support temple operations.
              </p>
            </div>

            <div className="card mt-6 overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full min-w-[26rem] border-collapse text-left text-sm">
                  <thead>
                    <tr className="border-b-2 border-brass bg-kumkum text-xs font-bold uppercase tracking-wider text-white">
                      <th scope="col" className="px-5 py-3.5">Name</th>
                      <th scope="col" className="px-5 py-3.5">Title</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-line bg-white">
                    {coordinatingMembers.map((member) => (
                      <tr key={member.name} className="transition-colors hover:bg-brass-soft/35">
                        <td className="px-5 py-3.5 font-semibold text-teak">{member.name}</td>
                        <td className="px-5 py-3.5 text-teak-soft">{member.title}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. IMPORTANT DOCUMENTS */}
      <section
        id="documents"
        className="scroll-mt-20 border-b border-line py-14 sm:py-20"
        aria-label="Important Documents"
      >
        <div className="container-page">
          <SectionHeading eyebrow="Transparency & Governance" title="Important Documents">
            Access our financial statements and important temple documents.
          </SectionHeading>

          <h3 className="mt-8 text-2xl text-teak">Other Financial Statements</h3>

          <div className="mt-4 grid gap-3.5 sm:grid-cols-2 lg:grid-cols-3">
            {importantDocuments.map((doc) => (
              <div
                key={doc.slug}
                className="card flex items-center justify-between gap-3 p-4 transition-colors hover:border-brass"
              >
                <div className="flex min-w-0 items-start gap-3">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-brass-soft text-kumkum">
                    <FileText size={18} aria-hidden />
                  </div>
                  <div className="min-w-0">
                    <p className="text-sm font-semibold leading-snug text-teak">{doc.title}</p>
                    <p className="mt-0.5 text-xs text-teak-soft">
                      {doc.kind === "bylaws" ? "Governing Document · PDF" : `Annual Audit (${doc.year}) · PDF`}
                    </p>
                  </div>
                </div>
                <Link
                  href={`/documents/${doc.slug}`}
                  className="inline-flex shrink-0 items-center gap-1.5 rounded-lg border border-brass bg-brass-soft/70 px-3 py-2 text-xs font-bold text-kumkum transition-colors hover:bg-kumkum hover:text-white"
                >
                  <Download size={13} aria-hidden />
                  Download PDF
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. JOB OPPORTUNITY */}
      <section id="careers" className="stone-bg scroll-mt-20 py-14 sm:py-20" aria-labelledby="careers-title">
        <div className="container-page">
          <div className="card mx-auto max-w-4xl border-brass/60 p-6 sm:p-10">
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.16em] text-brass">
              <Briefcase size={15} aria-hidden />
              <span>Temple Seva Careers</span>
            </div>
            <h2 id="careers-title" className="mt-2 text-3xl sm:text-4xl">
              Job Opportunity
            </h2>
            <p className="mt-4 text-base leading-relaxed text-teak-soft">
              Sri Ranganatha Temple is committed to having the best team of priests to serve the devotees and the
              community. For opportunities and open positions within the temple, please contact the Temple Chairman.
            </p>

            <div className="mt-6 rounded-xl border border-brass/50 bg-brass-soft/60 p-4 sm:p-5">
              <p className="text-xs font-bold uppercase tracking-wider text-teak-soft">Contact</p>
              <a
                href="mailto:Chairman@ranganatha.org"
                className="mt-1 inline-flex items-center gap-2 text-base font-bold text-kumkum hover:underline sm:text-lg"
              >
                <Mail size={18} className="text-brass" aria-hidden />
                Chairman@ranganatha.org
              </a>
            </div>

            <p className="mt-6 text-sm font-medium text-teak">
              Download the application form below and email it to the Temple Chairman:
            </p>
            <div className="mt-3">
              <Link href={`/documents/${priestApplicationDoc.slug}`} className="btn-primary">
                <Download size={16} aria-hidden />
                Download Priest Application Form
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
