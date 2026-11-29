import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, FileText, Mail } from "lucide-react";
import { importantDocuments, priestApplicationDoc } from "@/lib/about";

const allDocs = [...importantDocuments, priestApplicationDoc];

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const doc = allDocs.find((d) => d.slug === slug);
  return {
    title: doc ? doc.title : "Temple Document",
    robots: { index: false },
  };
}

/**
 * Fallback route when a PDF file has not yet been copied into `public/documents/<slug>`.
 * As soon as a matching `.pdf` is placed in `public/documents/`, Next.js serves the PDF file directly.
 */
export default async function DocumentFallbackPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const doc = allDocs.find((d) => d.slug === slug);
  if (!doc) notFound();

  const contactEmail = doc.kind === "application" ? "Chairman@ranganatha.org" : "bot@ranganatha.org";

  return (
    <section className="py-16 sm:py-24">
      <div className="container-page">
        <div className="card mx-auto max-w-2xl p-6 sm:p-10">
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-brass-soft text-kumkum">
            <FileText size={24} aria-hidden />
          </div>
          <p className="eyebrow mt-4">Sri Ranganatha Temple · Official Records</p>
          <h1 className="mt-1 text-3xl sm:text-4xl">{doc.title}</h1>
          <p className="mt-3 text-sm leading-relaxed text-teak-soft sm:text-base">
            This PDF document is being migrated to our online archive. To receive a copy right away, please email{" "}
            <a href={`mailto:${contactEmail}?subject=${encodeURIComponent(doc.title)}`} className="font-semibold text-kumkum underline">
              {contactEmail}
            </a>
            .
          </p>

          <div className="mt-6 flex flex-wrap items-center gap-3">
            <a href={`mailto:${contactEmail}?subject=${encodeURIComponent(`Request: ${doc.title}`)}`} className="btn-primary">
              <Mail size={16} aria-hidden />
              Request via {contactEmail}
            </a>
            <Link href="/about#documents" className="btn-secondary">
              <ArrowLeft size={16} aria-hidden />
              Back to About Us
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
