"use client";

import Image from "next/image";
import { useCallback, useEffect, useState } from "react";
import { ChevronLeft, ChevronRight, Pause, Play } from "lucide-react";
import type { HeroSlide } from "@/lib/slider";

const INTERVAL_MS = 5500;

export function HeroSlider({ slides }: { slides: HeroSlide[] }) {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  const next = useCallback(() => setIndex((i) => (i + 1) % slides.length), [slides.length]);
  const prev = useCallback(() => setIndex((i) => (i - 1 + slides.length) % slides.length), [slides.length]);

  useEffect(() => {
    if (paused || slides.length <= 1) return;
    const id = setInterval(next, INTERVAL_MS);
    return () => clearInterval(id);
  }, [paused, next, slides.length]);

  return (
    <section
      aria-roledescription="carousel"
      aria-label="Sri Ranganatha Temple highlights"
      className="relative w-full overflow-hidden border-b-2 border-brass/60 bg-[#2A211C]"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div className="relative h-[19rem] w-full sm:h-[28rem] lg:h-[40rem]">
        {slides.map((slide, i) => (
          <div
            key={slide.id}
            aria-hidden={i !== index}
            className={`absolute inset-0 transition-opacity duration-700 ease-in-out ${
              i === index ? "z-10 opacity-100" : "z-0 opacity-0"
            }`}
          >
            {/* Ambient blurred backdrop fills ultra-wide side wings with matching temple tones */}
            <Image
              src={slide.image}
              alt=""
              aria-hidden
              fill
              unoptimized
              sizes="100vw"
              className="scale-110 object-cover object-center opacity-55 blur-2xl"
            />
            <div
              aria-hidden
              className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_35%,rgba(34,22,15,0.68)_100%)]"
            />

            {/* Primary crisp image — fullWidth slides span edge-to-edge; deity close-ups stay uncropped */}
            <Image
              src={slide.image}
              alt={slide.alt}
              fill
              priority={i === 0}
              unoptimized
              sizes="100vw"
              style={slide.fullWidth ? { objectPosition: slide.position ?? "center 45%" } : undefined}
              className={
                slide.fullWidth
                  ? "object-cover"
                  : `object-center drop-shadow-[0_12px_32px_rgba(0,0,0,0.45)] ${
                      slide.mobileCover ? "object-cover sm:object-contain" : "object-contain"
                    }`
              }
            />

            {/* Gentle bottom edge shading solely to keep slide dots legible */}
            <div
              aria-hidden
              className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-[#2A211C]/55 to-transparent"
            />
          </div>
        ))}

        {/* Left / Right carousel arrows */}
        {slides.length > 1 && (
          <>
            <button
              type="button"
              onClick={prev}
              aria-label="Previous slide"
              className="absolute left-3 top-1/2 z-20 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-white/35 bg-[#2A211C]/55 text-white backdrop-blur-xs transition-colors hover:bg-kumkum sm:left-6 sm:h-11 sm:w-11"
            >
              <ChevronLeft size={22} />
            </button>
            <button
              type="button"
              onClick={next}
              aria-label="Next slide"
              className="absolute right-3 top-1/2 z-20 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-white/35 bg-[#2A211C]/55 text-white backdrop-blur-xs transition-colors hover:bg-kumkum sm:right-6 sm:h-11 sm:w-11"
            >
              <ChevronRight size={22} />
            </button>
          </>
        )}

        {/* Slide dots + pause/play */}
        {slides.length > 1 && (
          <div className="absolute bottom-3 left-1/2 z-30 flex -translate-x-1/2 items-center gap-2 rounded-full bg-[#2A211C]/70 px-3 py-1.5 backdrop-blur-xs">
            {slides.map((s, i) => (
              <button
                key={s.id}
                type="button"
                aria-label={`Show slide ${i + 1}: ${s.title}`}
                aria-current={i === index}
                onClick={() => setIndex(i)}
                className={`h-2.5 rounded-full transition-all ${
                  i === index ? "w-7 bg-[#F4EBD3]" : "w-2.5 bg-white/50 hover:bg-white/80"
                }`}
              />
            ))}
            <button
              type="button"
              onClick={() => setPaused((p) => !p)}
              aria-label={paused ? "Resume slideshow" : "Pause slideshow"}
              className="ml-1 rounded-full p-1 text-white/80 hover:text-white"
            >
              {paused ? <Play size={12} /> : <Pause size={12} />}
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
