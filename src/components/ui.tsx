export function SectionHeading({
  eyebrow,
  title,
  children,
  center = false,
  as: Tag = "h2",
}: {
  eyebrow?: string;
  title: string;
  children?: React.ReactNode;
  center?: boolean;
  as?: "h1" | "h2";
}) {
  return (
    <div className={center ? "mx-auto max-w-2xl text-center" : "max-w-2xl"}>
      {eyebrow && <p className="eyebrow">{eyebrow}</p>}
      <Tag className="mt-2 text-4xl text-teak sm:text-5xl">{title}</Tag>
      {children && <div className="mt-4 text-base leading-relaxed text-teak-soft">{children}</div>}
    </div>
  );
}

export function PageIntro({ eyebrow, title, children }: { eyebrow: string; title: string; children?: React.ReactNode }) {
  return (
    <section className="stone-bg border-b border-line">
      <div className="container-page py-12 sm:py-16">
        <SectionHeading as="h1" eyebrow={eyebrow} title={title}>
          {children}
        </SectionHeading>
      </div>
    </section>
  );
}

export function Ornament({ className = "" }: { className?: string }) {
  return (
    <div className={`flex items-center justify-center gap-3 text-brass ${className}`} aria-hidden="true">
      <span className="h-px w-16 bg-brass/50" />
      <svg width="14" height="14" viewBox="0 0 14 14" fill="currentColor">
        <path d="M7 0l2 5 5 2-5 2-2 5-2-5-5-2 5-2z" />
      </svg>
      <span className="h-px w-16 bg-brass/50" />
    </div>
  );
}

export function YathaShakthiBadge({ className = "" }: { className?: string }) {
  return (
    <span
      className={`inline-flex items-center gap-2 rounded-full border border-brass bg-brass-soft px-4 py-1.5 text-xs font-bold uppercase tracking-[0.14em] text-teak ${className}`}
    >
      <span className="h-1.5 w-1.5 rounded-full bg-brass" aria-hidden />
      No Ticket System • Yatha Shakthi
    </span>
  );
}
