import Image from "next/image";

export function DressCodeNotice({ compact = false }: { compact?: boolean }) {
  return (
    <aside
      aria-labelledby="appeal-title"
      className={`rounded-2xl border border-brass/50 bg-brass-soft ${compact ? "p-5" : "p-6 sm:p-8"}`}
    >
      <div className="flex flex-col items-center gap-5 sm:flex-row sm:items-center">
        <div className="flex-1">
          <h2 id="appeal-title" className="text-2xl text-teak">Appeal to Devotees</h2>
          <p className="mt-2 text-sm leading-relaxed text-teak">
            Devotees participating in <strong>Kanyadhanam</strong> and <strong>Santhana Gopalakrishna Pooja</strong> are
            kindly requested to wear traditional attire — <strong>sarees for women</strong>, and{" "}
            <strong>dhotis &amp; angavastrams for men</strong>. Thank you for helping preserve the sanctity of these
            sacred ceremonies.
          </p>
        </div>
        <figure className={`shrink-0 overflow-hidden rounded-xl border border-brass/40 bg-[#F4EBD3] shadow-sm ${compact ? "w-28 sm:w-32" : "w-36 sm:w-40"}`}>
          <Image
            src="/images/traditional-attire.jpg"
            alt="Traditional temple attire example: man in white dhoti and angavastram, woman in silk saree"
            width={600}
            height={804}
            className="h-auto w-full object-cover"
          />
        </figure>
      </div>
    </aside>
  );
}
