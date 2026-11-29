"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";
import { X } from "lucide-react";

const items = [
  "Jaggery",
  "Ghee (cow ghee only)",
  "Raisins (dry golden ones)",
  "Cashew nuts",
  "Peanuts",
  "Almonds",
  "Sugar",
  "Dals (Toor Dal, Moong Dal, Urad Dal, etc. — No Masur Dal)",
];

export function AnnadanamFlyer() {
  const ref = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    const onClick = (e: MouseEvent) => {
      if (e.target === d) d.close();
    };
    d.addEventListener("click", onClick);
    return () => d.removeEventListener("click", onClick);
  }, []);

  return (
    <>
      <button
        type="button"
        onClick={() => ref.current?.showModal()}
        className="rounded-lg bg-kumkum px-2.5 py-2 text-[0.65rem] font-bold uppercase tracking-wider text-white transition-colors hover:bg-kumkum-dark xl:px-3 xl:text-[0.68rem]"
      >
        Annadanam Donation Items
      </button>
      <dialog
        ref={ref}
        aria-labelledby="annadanam-flyer-title"
        className="m-auto w-[min(92vw,30rem)] whitespace-normal rounded-2xl border border-brass/50 bg-white p-0 text-teak shadow-2xl backdrop:bg-black/50"
      >
        <div className="flex items-start justify-between border-b-2 border-brass bg-kumkum px-5 py-3.5 text-white">
          <h2 id="annadanam-flyer-title" className="text-2xl text-white">Annadanam Donation Items</h2>
          <button
            type="button"
            onClick={() => ref.current?.close()}
            aria-label="Close"
            className="rounded-full p-1 text-white/90 hover:text-white"
          >
            <X size={20} aria-hidden />
          </button>
        </div>
        <ul className="list-disc space-y-1.5 py-5 pl-10 pr-6 text-sm leading-relaxed marker:text-brass">
          {items.map((i) => (
            <li key={i}>{i}</li>
          ))}
        </ul>
        <div className="border-t border-line px-5 py-4 text-center">
          <Link
            href="/donate?fund=annadanam"
            className="inline-block rounded-lg bg-kumkum px-4 py-2 text-xs font-bold uppercase tracking-wider text-white hover:bg-kumkum-dark"
          >
            Donate to Annadanam
          </Link>
          <p className="mt-2 text-xs text-teak-soft">No Ticket System • Yatha Shakthi</p>
        </div>
      </dialog>
    </>
  );
}
