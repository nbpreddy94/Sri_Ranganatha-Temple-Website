import Image from "next/image";
import { mediaUrl } from "@/lib/media-url";

const heroKey = process.env.NEXT_PUBLIC_HERO_IMAGE_KEY;

/** Arch-framed (rounded-t-full) hero image. Uses an R2 photo if configured, else the placeholder illustration. */
export function HeroArch() {
  const src = heroKey ? mediaUrl(heroKey) : "/images/temple-hero.svg";
  return (
    <div className="relative mx-auto w-full max-w-[22rem] lg:max-w-md">
      <div aria-hidden className="absolute inset-0 translate-x-3 translate-y-3 rounded-t-full border-2 border-brass/70" />
      <div className="relative aspect-[3/4] rounded-t-full border border-line bg-white p-2 shadow-[0_24px_60px_-30px_rgba(42,33,28,0.35)]">
        <div className="relative h-full w-full overflow-hidden rounded-t-full">
          <Image
            src={src}
            alt={heroKey ? "Sri Ranganatha Temple in Pomona, New York" : "Illustration of the temple gopuram"}
            fill
            priority
            unoptimized
            sizes="(min-width: 1024px) 28rem, 22rem"
            className="object-cover"
          />
        </div>
      </div>
    </div>
  );
}
