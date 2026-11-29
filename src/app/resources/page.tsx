import type { Metadata } from "next";
import { BookOpen, Clock, FileText, Headphones, Music, ScrollText } from "lucide-react";
import { YouTubeLogo } from "@/components/BrandIcons";
import { PageIntro } from "@/components/ui";

export const metadata: Metadata = {
  title: "Resources – Slokas, Temple Bhajans & Devotional Articles",
  description:
    "Frequently recited slokas with MP3 audio and multi-language PDFs, Sri Ranganatha Temple bhajan sessions and transcripts, and devotional articles.",
  alternates: { canonical: "/resources" },
};

interface SlokaRow {
  name: string;
  audio?: string;
  devanagari?: string;
  english?: string;
  tamil?: string;
  telugu?: string;
  kannada?: string;
  malayalam?: string;
}

const slokaRows: SlokaRow[] = [
  {
    name: "Sri Mahalakshmi Ashtothara Satnamastotram",
    audio: "/resources/slokas/lakshmyashtottaram.mp3",
    devanagari: "/resources/slokas/lakshmyashtottaram-devanagari.pdf",
    english: "https://www.prapatti.com/slokas/english/lakshmyashtottaram.pdf",
    tamil: "/resources/slokas/lakshmyashtottaram-tamil.pdf",
    telugu: "/resources/slokas/lakshmyashtottaram-telugu.pdf",
    kannada: "/resources/slokas/lakshmyashtottaram-kannada.pdf",
  },
  {
    name: "Sri Venkateswara Suprabhatam",
    devanagari: "/resources/slokas/venkatesha-stotram-devanagari.pdf",
    english: "/resources/slokas/venkatesha-suprabhatam-english.pdf",
  },
];

const bhajanRows = [
  {
    name: "Hey Madhava Hey Madhusudhana",
    youtubeUrl: "https://www.youtube.com/watch?v=g9swFuLMpQY",
  },
  {
    name: "Sri Ramachandra Kripalo Bhajo Man",
    youtubeUrl: "https://www.youtube.com/watch?v=uGZ0v8PKGpY&feature=youtu.be",
  },
  {
    name: "Radha Krishan Bhajan",
    youtubeUrl: "https://www.youtube.com/watch?v=g9swFuLMpQY&feature=youtu.be",
  },
];

const devotionalArticles = [
  {
    title: "Sri Ranganatha Mahima",
    body: "Understanding the glory and significance of Lord Ranganatha, the presiding deity in the reclining posture of Lord Vishnu.",
  },
  {
    title: "Divya Prabandham",
    body: "The sacred collection of 4,000 Tamil verses composed by the Alvars, expressing devotion to Lord Vishnu and his various forms.",
  },
  {
    title: "Acharya Parampara",
    body: "Learn about the lineage of great teachers including Sri Ramanuja, Vedanta Desika, and other revered acharyas of our tradition.",
  },
  {
    title: "Daily Worship Practices",
    body: "Guidelines for personal worship, including morning prayers, meditation techniques, and devotional practices for spiritual growth.",
  },
];

function PdfLink({ href, label }: { href?: string; label: string }) {
  if (!href) return <span className="text-teak-soft/60">—</span>;
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="inline-flex items-center gap-1 rounded-md border border-brass/40 bg-brass-soft/50 px-2.5 py-1 text-xs font-semibold text-kumkum transition-colors hover:bg-brass-soft hover:underline"
    >
      <FileText size={12} aria-hidden />
      {label}
    </a>
  );
}

export default function ResourcesPage() {
  return (
    <>
      <PageIntro eyebrow="Resources" title="Slokas, Bhajans & Devotional Articles">
        Sacred hymns and stotras, SRT Bhajan Group schedules and transcripts, and devotional teachings from our Sri
        Vaishnava tradition.
      </PageIntro>

      {/* Quick section jumps */}
      <nav aria-label="Resource sections" className="border-b border-line bg-surface">
        <div className="container-page flex flex-wrap gap-2 py-3">
          <a href="#slokas" className="chip hover:bg-brass-soft">
            Slokas
          </a>
          <a href="#bhajans" className="chip hover:bg-brass-soft">
            Temple Bhajans
          </a>
          <a href="#articles" className="chip hover:bg-brass-soft">
            Devotional Articles
          </a>
        </div>
      </nav>

      <div className="container-page space-y-20 pt-12">
        {/* 1. SLOKAS */}
        <section id="slokas" aria-labelledby="slokas-title" className="space-y-8">
          <div>
            <p className="eyebrow">Sacred Recitations</p>
            <h2 id="slokas-title" className="mt-1 flex items-center gap-3 text-4xl">
              <ScrollText size={28} className="text-brass" aria-hidden />
              <span>Slokas</span>
            </h2>
            <p className="mt-2 max-w-3xl text-sm leading-relaxed text-teak-soft sm:text-base">
              Sacred hymns and prayers including Vishnu Sahasranamam, Suprabhatam, and daily recitations.
            </p>
          </div>

          {/* Frequently Recited Slokas Table */}
          <div className="card overflow-hidden shadow-sm">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b-2 border-brass bg-kumkum px-5 py-3.5 text-white">
              <div>
                <h3 className="text-2xl text-white">Frequently Recited Slokas</h3>
                <p className="text-xs text-[#F4EBD3]">Slokas / Stotras · SriRanganathaAshtakam</p>
              </div>
              <span className="rounded-full bg-white/15 px-3 py-1 text-[0.7rem] font-semibold uppercase tracking-wider text-[#F4EBD3]">
                Audio &amp; Multi-Language PDFs
              </span>
            </div>

            <div className="p-5 sm:p-6">
              <p className="mb-4 text-sm text-teak-soft">
                Frequently recited slokas at the temple. Please click on the slokas below to view details:
              </p>

              <div className="overflow-x-auto rounded-xl border border-line">
                <table className="w-full min-w-[44rem] border-collapse text-left text-sm">
                  <thead>
                    <tr className="border-b border-line bg-brass-soft/60 text-xs font-semibold uppercase tracking-wider text-teak">
                      <th className="px-4 py-3">Sloka</th>
                      <th className="px-3 py-3 text-center">Audio</th>
                      <th className="px-3 py-3 text-center">Devanagari</th>
                      <th className="px-3 py-3 text-center">English</th>
                      <th className="px-3 py-3 text-center">Tamil</th>
                      <th className="px-3 py-3 text-center">Telugu</th>
                      <th className="px-3 py-3 text-center">Kannada</th>
                      <th className="px-3 py-3 text-center">Malayalam</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-line bg-white">
                    {slokaRows.map((row) => (
                      <tr key={row.name} className="hover:bg-limestone/60">
                        <td className="px-4 py-3.5 font-semibold text-teak">{row.name}</td>
                        <td className="px-3 py-3.5 text-center">
                          {row.audio ? (
                            <a
                              href={row.audio}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1 rounded-md bg-kumkum px-2.5 py-1 text-xs font-bold uppercase tracking-wider text-white transition-colors hover:bg-kumkum-dark"
                            >
                              <Headphones size={12} aria-hidden />
                              MP3
                            </a>
                          ) : (
                            <span className="text-teak-soft/60">—</span>
                          )}
                        </td>
                        <td className="px-3 py-3.5 text-center">
                          <PdfLink href={row.devanagari} label="Devnagri" />
                        </td>
                        <td className="px-3 py-3.5 text-center">
                          <PdfLink href={row.english} label="English" />
                        </td>
                        <td className="px-3 py-3.5 text-center">
                          <PdfLink href={row.tamil} label="Tamil" />
                        </td>
                        <td className="px-3 py-3.5 text-center">
                          <PdfLink href={row.telugu} label="Telugu" />
                        </td>
                        <td className="px-3 py-3.5 text-center">
                          <PdfLink href={row.kannada} label="Kannada" />
                        </td>
                        <td className="px-3 py-3.5 text-center">
                          <PdfLink href={row.malayalam} label="Malayalam" />
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {/* Built-in MP3 Player */}
              <div className="mt-5 flex flex-col gap-3 rounded-xl border border-brass/40 bg-limestone p-4 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex items-center gap-3">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-kumkum text-white">
                    <Headphones size={18} aria-hidden />
                  </span>
                  <div>
                    <p className="text-sm font-semibold text-teak">Sri Mahalakshmi Ashtothara Satnamastotram</p>
                    <p className="text-xs text-teak-soft">Listen directly or download MP3 audio</p>
                  </div>
                </div>
                <audio controls preload="none" className="w-full sm:max-w-sm">
                  <source src="/resources/slokas/lakshmyashtottaram.mp3" type="audio/mpeg" />
                  Your browser does not support the audio player.
                </audio>
              </div>

              <p className="mt-4 text-xs leading-relaxed text-teak-soft">
                <strong>Please note:</strong> Slokas above are linked from{" "}
                <a
                  href="https://www.prapatti.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold text-kumkum underline-offset-2 hover:underline"
                >
                  prapatti.com
                </a>
                . We gratefully acknowledge prapatti.com for their extensive work in the compilation of all slokas.
              </p>
            </div>
          </div>

          {/* Friday Evenings */}
          <article className="card overflow-hidden">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-line bg-brass-soft/75 px-6 py-4">
              <h3 className="text-2xl text-kumkum">Friday Evenings: Sri Mahalakshmi Special Puja</h3>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-white px-3 py-1 text-xs font-semibold text-teak">
                <Clock size={13} className="text-brass" aria-hidden />
                8:00 PM to 9:00 PM
              </span>
            </div>
            <div className="space-y-6 p-6 text-sm leading-relaxed text-teak">
              <div>
                <h4 className="font-heading text-xl text-teak">
                  1. Stotra: Sri Mahalakshmi AshtotharaSatnamastotram{" "}
                  <span className="text-base font-normal text-teak-soft">(108 names of Sri Mahalakshmi)</span>
                </h4>
                <p className="mt-2 text-teak-soft">
                  Devotees do Mahalakshmi puja while chanting this stotram 11 times. There is NO &ldquo;ticket&rdquo;
                  (it&apos;s all yathasakthi) for this puja and the female devotees are provided a puja plate, lamp,
                  fruits and kumkum. The blessed fruits and kumkum are kept by the devotees and they return the plate
                  and lamp to be used for the next session.
                </p>
              </div>

              <div className="border-t border-line pt-5">
                <h4 className="font-heading text-xl text-teak">2. Stotra: Sri Stuti</h4>
                <div className="mt-2 space-y-3 text-teak-soft">
                  <p>
                    Composed by Swami Vedantadesikan (leading light of Sri Vaishnavism) in praise of Sri Perundevi
                    Thayar (Sri Mahalakshmi, consort of Sri VaradarajaPerumal of Kanchipuram divyadesam).
                  </p>
                  <p>
                    Swami Desikan was approached by a poor brahmachari (bachelor) for money so he could get married.
                    Swami Desikan immediately prayed to Sri Perundevi Thayar and composed and recited the delightful and
                    soul stirring Sri Stuti in Her praise. Sri Mahalakshmi instantly showered gold coins which was
                    collected by the poor bhramachari (and She, thus, further enhanced Swami Desikan&apos;s reputation
                    as one of the greatest of the greatest devotees of the Dhivya Dampathi). Even today, one can see the
                    pictorial depiction of this blessed event in front of Sri Perundevi Thaayar shrine in the
                    Kanchipuram Sri Varadaraja Temple.
                  </p>
                  <p>Sri Stuti is recited by all devotees during the mangalaharathi to Sri Mahalakshmi.</p>
                  <p>
                    After the puja, devotees enjoy <strong>Sayanotsavam</strong> (ceremony putting the Lord to sleep) at
                    9 PM. Melodious and loving lullabies are sung by devotees to the Divya Dampathi, as a priest gently
                    rocks the cradle in which They are sleeping.
                  </p>
                </div>
              </div>
            </div>
          </article>

          {/* Saturday Mornings */}
          <article className="card overflow-hidden">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-line bg-brass-soft/75 px-6 py-4">
              <h3 className="text-2xl text-kumkum">
                Saturday Mornings: Special Prayers to Sri Venkateswara, Sri Mahalakshmi &amp; Lord Sri Ranganatha
              </h3>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-white px-3 py-1 text-xs font-semibold text-teak">
                <Clock size={13} className="text-brass" aria-hidden />
                8:30 AM to 9:30 AM
              </span>
            </div>
            <div className="space-y-6 p-6 text-sm leading-relaxed text-teak-soft">
              <div>
                <h4 className="font-heading text-xl text-teak">
                  1. Stotra: Sri Venkateswara Suprabatham{" "}
                  <span className="text-base font-normal text-teak-soft">(gently waking up Lord Sri Venkateswara)</span>
                </h4>
                <p className="mt-2">
                  Devotees recite Sri Venkateswara Suprabhatam in front of Sri Venkateswara Sannadhi. There are actually
                  4 stotras that are recited in quick succession:
                </p>
                <ul className="mt-2 list-disc space-y-1 pl-6 text-teak">
                  <li>
                    <strong>Sri Venkateswara Suprabhatam</strong> (gently awakening the Lord at dawn)
                  </li>
                  <li>
                    <strong>Sri Venkateswara Stotram</strong> (praising the Lord and His Wonderous Attributes)
                  </li>
                  <li>
                    <strong>Sri Venkateswara Prapatti</strong> (Surrendering to the Lord)
                  </li>
                  <li>
                    <strong>Sri Venkateswara Mangalashasanam</strong> (additional praise and adoration of the Lord)
                  </li>
                </ul>
                <p className="mt-2">
                  In addition, devotees also recite <strong>Sri Srinivasa gadyam</strong> which extols the Wonderous
                  Attributes and Lilas of the Lord.
                </p>
              </div>

              <div className="border-t border-line pt-5">
                <h4 className="font-heading text-xl text-teak">
                  2. Stotra: Sri Mahalakshmi AshtotharaSatnamastotram{" "}
                  <span className="text-base font-normal text-teak-soft">(108 names of Sri Mahalakshmi)</span>
                </h4>
                <h4 className="mt-3 font-heading text-xl text-teak">3. Stotra: Sri KanakadharaStotram</h4>
                <div className="mt-2 space-y-2.5">
                  <p>
                    Stotras 2 and 3 are recited in front of Sri Mahalakshmi Sannadhi. Stotra #2 –
                    AshtotharaSatnamastotram is the same stotram that is recited on Friday evenings.
                  </p>
                  <p>
                    Stotra #3 Kanakadharastotram was composed by Sri Adi Sankara in praise of Sri Mahalakshmi. Similar
                    to the SriStuti, Sri Mahalakshmi responded by showering gold, for the benefit of a poor devotee,
                    whom Sri Adi Sankara wanted to help.
                  </p>
                </div>
              </div>

              <div className="border-t border-line pt-5">
                <h4 className="font-heading text-xl text-teak">
                  4. Stotra: Sri Vishnu Sahasranamam{" "}
                  <span className="text-base font-normal text-teak-soft">
                    (1,000 Names of Sri Mahavishnu, as taught by Sri Bheeshma in Mahabharata)
                  </span>
                </h4>
                <p className="mt-2">
                  Devotees then recite Sri Vishnu Sahasranamam while circling Sri Ranganatha Sannadhi several times
                  (pradakshanam). Devotees get a feeling of Bhuloka Vaikuntam as they lovingly chant the Sri
                  VishnuSahasranama while doing pradakshanam around Sri Mahavishnu reclining on Sri Adiseshan.
                </p>
              </div>

              <div className="border-t border-line pt-5">
                <h4 className="font-heading text-xl text-teak">
                  5. Stotra: Sri Panchaayudha Stotram{" "}
                  <span className="text-base font-normal text-teak-soft">
                    (in praise of the Sacred Weapons of Sri Mahavishnu)
                  </span>
                </h4>
                <h4 className="mt-2 font-heading text-xl text-teak">
                  6. Stotra: Sri Dvadashanamapancharatstotram{" "}
                  <span className="text-base font-normal text-teak-soft">(in praise of Sri Mahavishnu)</span>
                </h4>
                <p className="mt-2">Devotees then stand in front of Sri Ranganatha and recite Stotras 5 and 6.</p>
              </div>

              <div className="border-t border-line pt-5">
                <h4 className="font-heading text-xl text-teak">7. Gadyams: Saranagathi Gadyam</h4>
                <h4 className="mt-1 font-heading text-xl text-teak">8. Gadyams: Sri Ranga Gadyam</h4>
                <h4 className="mt-1 font-heading text-xl text-teak">9. Gadyams: Sri Vaikunta Gadyam</h4>
                <div className="mt-2 space-y-2.5">
                  <p>
                    Devotees stand in front of Sri Ranganatha Sannadhi and recite the holy <strong>Gadya Trayam</strong>{" "}
                    (3 Prose Works) of Bhagavad Ramanujacharya.
                  </p>
                  <p>
                    Bhagavad Ramanujacharya who is considered to be the greatest proponent of Sri Vaishnavism
                    (Visistadvaita philosophy), composed the 3 Gadyams on Panguni Uthiram Day. Panguni Uthiram is a
                    supremely auspicious and joyous event which occurs once every year. It is the birthday of Sri
                    Mahalakshmi and on this day Lord Sri Ranganath and Sri Mahalakshmi are seen together in Sri
                    Mahalakshmi&apos;s Sannadhi.
                  </p>
                  <p>
                    Bhagavad Ramanujacharya was enthralled by this Divine and Joyous Sight of the Divya Dampathi and he
                    first composed the Saranagathi Gadyam which is essentially his total surrender to Sriman Narayana.
                    He first approaches Sri Mahalakshmi and then, getting her blessings to proceed, he then surrenders
                    to Sriman Narayana.
                  </p>
                  <p>
                    In Sri Ranga Gadyam, he eloquently extols the innumerable and magnificent virtues of Lord Sri
                    Ranganatha. In Sri Vaikunta Gadyam, he provides a vivid and delightful description of Sri Vaikuntam,
                    the soul&apos;s journey and it being welcomed by the Nityasuris and the Divya Dampathi.
                  </p>
                  <p>
                    The Gadya Trayams are a special treasure for Sri Vaishnavism and are recited with great fervor and
                    in a spirit of total and absolute surrender to Lord Sriman Narayana.
                  </p>
                  <p className="font-medium text-teak">
                    After all the recitations, the devotees receive thirtham and satari from the main sannadhi of Lord
                    Sri Ranganatha.
                  </p>
                </div>
              </div>
            </div>
          </article>
        </section>

        {/* 2. TEMPLE BHAJANS */}
        <section id="bhajans" aria-labelledby="bhajans-title" className="space-y-8 border-t border-line pt-16">
          <div>
            <p className="eyebrow">Devotional Music</p>
            <h2 id="bhajans-title" className="mt-1 flex items-center gap-3 text-4xl">
              <Music size={28} className="text-brass" aria-hidden />
              <span>Temple Bhajans</span>
            </h2>
            <p className="mt-2 max-w-3xl text-sm leading-relaxed text-teak-soft sm:text-base">
              Devotional songs and kirtans sung during temple ceremonies and special occasions.
            </p>
          </div>

          {/* Bhajan Table */}
          <div className="card overflow-hidden shadow-sm">
            <div className="overflow-x-auto">
              <table className="w-full min-w-[44rem] border-collapse text-left text-sm">
                <thead>
                  <tr className="border-b-2 border-brass bg-kumkum text-xs font-semibold uppercase tracking-wider text-white">
                    <th className="px-4 py-3.5">Bhajan</th>
                    <th className="px-3 py-3.5 text-center">Audio</th>
                    <th className="px-3 py-3.5 text-center">Devanagari</th>
                    <th className="px-3 py-3.5 text-center">English</th>
                    <th className="px-3 py-3.5 text-center">Tamil</th>
                    <th className="px-3 py-3.5 text-center">Telugu</th>
                    <th className="px-3 py-3.5 text-center">Kannada</th>
                    <th className="px-3 py-3.5 text-center">Malayalam</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-line bg-white">
                  {bhajanRows.map((row) => (
                    <tr key={row.name} className="hover:bg-limestone/60">
                      <td className="px-4 py-3.5 font-semibold text-teak">{row.name}</td>
                      <td className="px-3 py-3.5 text-center">
                        <a
                          href={row.youtubeUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 rounded-lg border border-line bg-white px-3 py-1.5 text-xs font-semibold text-teak shadow-xs transition-colors hover:border-brass hover:bg-brass-soft/50 hover:text-kumkum"
                        >
                          <YouTubeLogo size={16} />
                          YouTube
                        </a>
                      </td>
                      <td className="px-3 py-3.5 text-center text-teak-soft/60">—</td>
                      <td className="px-3 py-3.5 text-center text-teak-soft/60">—</td>
                      <td className="px-3 py-3.5 text-center text-teak-soft/60">—</td>
                      <td className="px-3 py-3.5 text-center text-teak-soft/60">—</td>
                      <td className="px-3 py-3.5 text-center text-teak-soft/60">—</td>
                      <td className="px-3 py-3.5 text-center text-teak-soft/60">—</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Bhajans at SRT + Session Timing */}
          <div className="grid gap-6 lg:grid-cols-[1.45fr_1fr]">
            <div className="card space-y-4 p-6 text-sm leading-relaxed text-teak-soft">
              <h3 className="text-2xl text-teak">Bhajans at Sri Ranganatha Temple</h3>
              <p>
                <strong className="text-teak">Singing to the Sweet Adorable Lord:</strong> Srimad Bhagawatham states
                that, in Kali Yuga, singing to Sriman Narayana with love and devotion is a great path to get closer to
                Him. With the Grace of Sriman Narayana and the blessed efforts of some dedicated bhajan leader devotees,
                the SRT Bhajan Group was formed on November 1, 2008 and since then continues to conduct delightful
                bhajan sessions. Several hundred devotees have participated in the Bhajan sessions to make it a Grand
                Success! Please attend the bhajan sessions and use your voice to sing the glory of our Beloved Divya
                Dampathi. You need not have any singing qualifications, since you will be singing in a group. Anyone can
                join!
              </p>
              <div className="border-t border-line pt-4">
                <h4 className="font-heading text-xl text-teak">
                  Transcripts, MP3 Audio files &amp; YouTube Bhajan Videos
                </h4>
                <p className="mt-2">
                  Bhajan transcripts have been posted on the Temple website. In addition there are several MP3 audio
                  files so you can also practice or sing along. We have also added YouTube Bhajan videos to our website
                  – songs sung by SRT Bhajan Group and slideshow from SRT picture gallery. Enjoy! If you want to lead,
                  just show up and let the bhajan leaders know and they will let you co-lead. Musical instruments
                  players are also very welcome! Any questions or to volunteer, please contact SRT Temple Office in
                  person or at{" "}
                  <a href="tel:+18453649790" className="font-semibold text-kumkum hover:underline">
                    (845) 364-9790
                  </a>{" "}
                  or via email at{" "}
                  <a href="mailto:srt.pomona@gmail.com" className="font-semibold text-kumkum hover:underline">
                    srt.pomona@gmail.com
                  </a>
                  .
                </p>
              </div>
            </div>

            <div className="rounded-2xl border border-brass/50 bg-brass-soft p-6">
              <h3 className="flex items-center gap-2 text-2xl text-kumkum">
                <Clock size={20} aria-hidden />
                <span>Session Timing</span>
              </h3>
              <p className="mt-2 text-sm text-teak">SRT Bhajan Sessions are conducted on the following days:</p>
              <ul className="mt-4 divide-y divide-brass/25 rounded-xl bg-white/85 px-4 text-sm">
                <li className="flex items-center justify-between py-3">
                  <span className="font-semibold text-teak">Fridays</span>
                  <span className="font-medium text-kumkum">7:00 PM to 8:00 PM</span>
                </li>
                <li className="flex items-center justify-between py-3">
                  <span className="font-semibold text-teak">Saturdays</span>
                  <span className="font-medium text-kumkum">6:30 PM to 7:30 PM</span>
                </li>
                <li className="flex items-center justify-between py-3">
                  <span className="font-semibold text-teak">Sundays</span>
                  <span className="font-medium text-kumkum">6:30 PM to 7:30 PM</span>
                </li>
              </ul>
              <p className="mt-3 text-xs italic text-teak-soft">
                (Subject to weather conditions and availability of Bhajan leaders)
              </p>
            </div>
          </div>

          {/* Bhajan Transcripts */}
          <div className="space-y-4">
            <h3 className="text-3xl text-teak">Sri Ranganatha Temple Bhajan Transcripts</h3>
            <div className="grid gap-6 md:grid-cols-2">
              <article className="card p-6">
                <h4 className="border-b border-line pb-3 text-2xl text-kumkum">Aaja Murali</h4>
                <div className="mt-4 space-y-4 whitespace-pre-line text-sm leading-relaxed text-teak">
                  <p>{`Aaja Murali Vaale Aaja\nMan Mandir Ka Thu Hai Raaja\nBhakthi Se Bhajan Bhaajun Aaja`}</p>
                  <p>{`Aaja Prem Ke Roop Me Aaja\nAaja Cha Aur Dhoop Mai Aaja\nKaruna Ke Swaroop Me Aaja Aaja`}</p>
                  <p className="font-medium text-kumkum">
                    {`Govinda Mukunda Maadhava Kesava\nVittala Naaraayana\nHare Govinda Mukunda Maadhava Kesava\nVittala Naaraayana`}
                  </p>
                  <p>{`Sudhaama Ke Sakha Aajaa\nPaandavon Ke Bhandhu Aajaa\nDhraupathi Ke Rakshathu Aajaa`}</p>
                  <p>{`Yashodha Ke Pyaare Aajaa\nNanda Ke Yadhuraare Aajaa\nAbla Thuje Pukaare Aajaa Aajaa (Govinda)`}</p>
                  <p>{`Dhaan Na-Maanghoon Dharam Na-Maanghoon\nSona Chaandhi Kucch Na-Maanghoon\nThujse Mai Thuje Ko Maanghoon`}</p>
                  <p>{`Bhakthon Pyaar Bhujaane Aaja\nMoork Kay Raath Hataane Aaja\nGnyaan Dhene Vaale Aaja Aaja (Govinda)`}</p>
                </div>
              </article>

              <article className="card p-6">
                <h4 className="border-b border-line pb-3 text-2xl text-kumkum">Aanaa Sundar Shyaam</h4>
                <div className="mt-4 space-y-4 whitespace-pre-line text-sm leading-relaxed text-teak">
                  <p className="font-medium text-kumkum">
                    {`Aanaa Sundar Shyaam\nHamare Hari Keerthana Me`}
                  </p>
                  <p>{`Aap Bhi Aanaa Sangh\nRadhaji-Ko Laanaa\nAakar Murali Bhajaana\nHamare Hari Keerthana Me (Aanaa)`}</p>
                  <p>{`Aap Bhi Aanaa Sangh\nGopiyon-Ko Laanaa\nAakar Raas Rachaana\nHamare Hari Keerthana Me (Aanaa)`}</p>
                  <p>{`Aap Bhi Aanaa Sangh\nNaaradji-Ko Laanaa\nAakar Veena Bhajaana\nHamare Hari Keerthana Me (Aanaa)`}</p>
                  <p>{`Aap Bhi Aanaa Sangh\nArjunji-Ko Laanaa\nAakar Geeta Sunaana\nHamare Hari Keerthana Me (Aanaa)`}</p>
                  <p>{`Aap Jab Aanaa, Tho,\nVaapas Nahin Jaanaa\nAakar Sukh Shaanthi Dena\nHamare Hari Keerthana Me (Aanaa)`}</p>
                </div>
              </article>
            </div>
          </div>
        </section>

        {/* 3. DEVOTIONAL ARTICLES */}
        <section id="articles" aria-labelledby="articles-title" className="space-y-6 border-t border-line pt-16">
          <div>
            <p className="eyebrow">Spiritual Reading</p>
            <h2 id="articles-title" className="mt-1 flex items-center gap-3 text-4xl">
              <BookOpen size={28} className="text-brass" aria-hidden />
              <span>Devotional Articles</span>
            </h2>
            <p className="mt-2 max-w-3xl text-sm leading-relaxed text-teak-soft sm:text-base">
              Explore spiritual teachings, philosophical insights, and devotional practices from our tradition.
            </p>
          </div>

          <div className="grid gap-5 sm:grid-cols-2">
            {devotionalArticles.map((article) => (
              <article key={article.title} className="card p-6 transition-colors hover:border-brass">
                <h3 className="text-2xl text-kumkum">{article.title}</h3>
                <p className="mt-2.5 text-sm leading-relaxed text-teak-soft">{article.body}</p>
              </article>
            ))}
          </div>
        </section>
      </div>
    </>
  );
}
