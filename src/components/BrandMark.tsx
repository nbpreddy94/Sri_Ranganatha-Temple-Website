import Image from "next/image";

/**
 * Temple logo mark rendered in the header and footer.
 * Replace `public/images/logo.png` with your own logo image — both this mark and the browser tab icon update automatically.
 */
export function BrandMark({ className = "" }: { className?: string }) {
  return (
    <Image
      src="/images/logo.png?v=2"
      alt="Sri Ranganatha Temple"
      width={48}
      height={48}
      unoptimized
      priority
      className={`rounded-t-full border border-brass/70 object-cover ${className}`}
    />
  );
}
