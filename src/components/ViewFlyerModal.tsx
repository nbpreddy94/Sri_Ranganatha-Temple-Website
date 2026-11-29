"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { Bell, CalendarDays, Download, MapPin, Phone, X } from "lucide-react";

const brahmotsavamSchedule = [
  { dateTime: "Friday, July 31, 2026 · 10:00 AM", event: "Brahmotsavam Begins – Ankurarpanam" },
  { dateTime: "Saturday, August 1, 2026 · 10:00 AM", event: "Dhwajarohanam and Sesha Vahanam" },
  { dateTime: "Saturday, August 1, 2026 · 6:00 PM", event: "Gaja Vahanam" },
  { dateTime: "Sunday, August 2, 2026 · 10:00 AM", event: "Garuda Vahanam" },
  { dateTime: "Sunday, August 2, 2026 · 5:00 PM", event: "Hanumantha Vahanam" },
  { dateTime: "Friday, August 7, 2026 · 5:00 PM", event: "Sri Ranganatha Thirukkalyana Mahotsavam" },
  { dateTime: "Saturday, August 8, 2026 · 12:00 PM", event: "Rathotsavam" },
  { dateTime: "Saturday, August 8, 2026 · 5:00 PM", event: "Kalpa Vriksha Vahanam" },
  { dateTime: "Sunday, August 9, 2026 · 10:00 AM", event: "Chakra Snanam & Brahmotsavam Ends" },
];

export function ViewFlyerModal() {
  const ref = useRef<HTMLDialogElement>(null);
  const [showNotice, setShowNotice] = useState(true);

  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    const onClick = (e: MouseEvent) => {
      if (e.target === d) d.close();
    };
    d.addEventListener("click", onClick);
    return () => d.removeEventListener("click", onClick);
  }, []);

  const openModal = () => {
    setShowNotice(true);
    ref.current?.showModal();
  };

  const closeModal = () => {
    ref.current?.close();
  };

  return (
    <>
      <button
        type="button"
        onClick={openModal}
        className="rounded-lg bg-kumkum px-2.5 py-2 text-[0.65rem] font-bold uppercase tracking-wider text-white transition-colors hover:bg-kumkum-dark xl:px-3 xl:text-[0.68rem]"
      >
        View Flyer
      </button>

      <dialog
        ref={ref}
        aria-labelledby="temple-flyer-title"
        className="m-auto max-h-[90vh] w-[min(94vw,52rem)] overflow-hidden whitespace-normal rounded-2xl border border-brass/50 bg-white p-0 text-teak shadow-2xl backdrop:bg-black/55"
      >
        <div className="flex max-h-[90vh] flex-col">
          {/* Header */}
          <div className="flex shrink-0 items-center justify-between border-b-2 border-brass bg-kumkum px-5 py-3.5 text-white">
            <div>
              <h2 id="temple-flyer-title" className="text-2xl text-white">
                Temple Flyers
              </h2>
              <p className="text-xs text-[#F4EBD3]">
                20th Brahmotsavam · July 31 – August 9, 2026
              </p>
            </div>
            <button
              type="button"
              onClick={closeModal}
              aria-label="Close flyer dialog"
              className="rounded-full p-1 text-white/90 transition-colors hover:bg-white/10 hover:text-white"
            >
              <X size={20} aria-hidden />
            </button>
          </div>

          {/* Scrollable Content */}
          <div className="space-y-5 overflow-y-auto overflow-x-hidden p-5 sm:p-6">
            {/* Warm Notification Banner */}
            {showNotice && (
              <div
                role="status"
                aria-live="polite"
                className="flex items-start gap-3 rounded-xl border border-brass/60 bg-brass-soft/80 px-4 py-3.5 text-sm text-teak shadow-sm"
              >
                <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-kumkum text-white">
                  <Bell size={16} aria-hidden />
                </span>
                <div className="min-w-0 flex-1 break-words leading-relaxed">
                  <p className="font-semibold text-kumkum">
                    No New Event Flyers at the Moment
                  </p>
                  <p className="mt-0.5 text-xs text-teak-soft sm:text-sm">
                    We don&apos;t have any new flyers right now — we&apos;ll update this space as soon as upcoming
                    temple flyers are available. In the meantime, please view our <strong>20th Brahmotsavam</strong>{" "}
                    flyer and schedule below.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setShowNotice(false)}
                  aria-label="Dismiss notice"
                  className="shrink-0 rounded-full p-1 text-teak-soft transition-colors hover:bg-brass/15 hover:text-teak"
                >
                  <X size={16} aria-hidden />
                </button>
              </div>
            )}

            {/* Flyer Image */}
            <div className="overflow-hidden rounded-xl border border-brass/35 bg-limestone shadow-sm">
              <Image
                src="/images/flyers/brahmotsavam-2026.jpg"
                alt="Sri Ranganatha Temple 20th Brahmotsavam flyer (July 31 to August 9, 2026) with event schedule"
                width={1617}
                height={907}
                className="h-auto w-full object-contain"
                priority={false}
              />
            </div>

            {/* Structured Schedule Details */}
            <div className="overflow-hidden rounded-xl border border-line bg-limestone/60">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-line bg-brass-soft/70 px-4 py-2.5">
                <h3 className="flex items-center gap-2 text-lg text-kumkum">
                  <CalendarDays size={18} aria-hidden />
                  <span>20th Brahmotsavam Schedule</span>
                </h3>
                <span className="text-xs font-semibold uppercase tracking-wider text-teak-soft">
                  July 31 – August 9, 2026
                </span>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full border-collapse text-left text-sm">
                  <thead>
                    <tr className="border-b border-line bg-white/70 text-xs font-semibold uppercase tracking-wider text-teak-soft">
                      <th className="px-4 py-2.5">Date / Time</th>
                      <th className="px-4 py-2.5">Events / Vahana Sevas</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-line/80 bg-white">
                    {brahmotsavamSchedule.map((row) => (
                      <tr key={`${row.dateTime}-${row.event}`} className="hover:bg-limestone/50">
                        <td className="whitespace-nowrap px-4 py-2.5 font-medium text-teak">
                          {row.dateTime}
                        </td>
                        <td className="px-4 py-2.5 text-teak">{row.event}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <p className="border-t border-line bg-brass-soft/45 px-4 py-2.5 text-center text-xs font-medium italic text-teak sm:text-sm">
                Prasadam will be served all days of the events and vahana sevas.
              </p>
            </div>
          </div>

          {/* Footer */}
          <div className="flex shrink-0 flex-col gap-3 border-t border-line bg-limestone px-5 py-3.5 text-xs text-teak-soft sm:flex-row sm:items-center sm:justify-between">
            <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
              <span className="inline-flex items-center gap-1">
                <MapPin size={13} className="text-kumkum" aria-hidden />
                8 Ladentown Road, Pomona, NY 10970
              </span>
              <a href="tel:8453649790" className="inline-flex items-center gap-1 hover:text-kumkum">
                <Phone size={13} className="text-kumkum" aria-hidden />
                845-364-9790
              </a>
            </div>
            <a
              href="/images/flyers/brahmotsavam-2026.jpg"
              download="Sri-Ranganatha-Temple-20th-Brahmotsavam-2026.jpg"
              className="inline-flex shrink-0 items-center justify-center gap-1.5 self-start rounded-lg bg-kumkum px-3.5 py-2 text-center text-[0.7rem] font-bold uppercase tracking-wider text-white transition-colors hover:bg-kumkum-dark sm:self-auto"
            >
              <Download size={14} aria-hidden />
              <span>Download Flyer</span>
            </a>
          </div>
        </div>
      </dialog>
    </>
  );
}
