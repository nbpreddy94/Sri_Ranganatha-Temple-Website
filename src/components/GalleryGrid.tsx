"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight, ExternalLink, Play, X } from "lucide-react";
import { YouTubeLogo } from "@/components/BrandIcons";
import type { GalleryItem } from "@/lib/cms/types";
import { mediaUrl } from "@/lib/media-url";

type Filter = "all" | "image" | "video";

function Placeholder({ title, video }: { title: string; video?: boolean }) {
  return (
    <div className="flex h-full w-full flex-col items-center justify-center gap-3 bg-gradient-to-b from-brass-soft to-white p-4 text-center">
      <svg viewBox="0 0 48 48" className="h-12 w-12 text-brass" aria-hidden>
        <path d="M6 44V22C6 11 14 4 24 4s18 7 18 18v22z" fill="none" stroke="currentColor" strokeWidth="2" />
        {video ? <path d="M20 17l12 7-12 7z" fill="currentColor" /> : <path d="M24 17c3 3.500 4.500 6 4.500 8.500a4.500 4.500 0 0 1-9 0c0-2.500 1.500-5 4.500-8.500z" fill="currentColor" />}
      </svg>
      <span className="text-sm font-medium text-teak-soft">{title}</span>
    </div>
  );
}

function Tile({ item }: { item: GalleryItem }) {
  const thumbKey = item.type === "video" ? item.posterKey : item.key;
  const imgSrc = item.thumbnailUrl || (thumbKey ? mediaUrl(thumbKey) : null);

  return (
    <div className="flex h-full flex-col text-left">
      <div className="relative aspect-[16/10] w-full overflow-hidden bg-limestone">
        {imgSrc ? (
          <Image
            src={imgSrc}
            alt={item.title}
            fill
            unoptimized
            sizes="(min-width: 1024px) 33vw, 50vw"
            className="object-cover transition-transform duration-500 group-hover:scale-105"
            loading="lazy"
          />
        ) : (
          <Placeholder title={item.title} video={item.type === "video"} />
        )}
        {item.source === "youtube" && (
          <span className="absolute left-2.5 top-2.5 inline-flex items-center gap-1 rounded-md bg-white/95 px-2 py-1 text-[0.65rem] font-semibold text-teak shadow-xs">
            <YouTubeLogo size={14} />
            YouTube
          </span>
        )}
        {item.type === "video" && (
          <span className="absolute bottom-3 right-3 flex h-10 w-10 items-center justify-center rounded-full bg-white/95 text-kumkum shadow transition-transform group-hover:scale-105">
            <Play size={18} fill="currentColor" aria-hidden />
          </span>
        )}
      </div>
      {imgSrc && (
        <div className="p-3">
          <p className="line-clamp-2 text-sm font-medium leading-snug text-teak group-hover:text-kumkum">
            {item.title}
          </p>
        </div>
      )}
    </div>
  );
}

export function GalleryGrid({ items }: { items: GalleryItem[] }) {
  const [filter, setFilter] = useState<Filter>("all");
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);

  const visible = useMemo(() => items.filter((i) => filter === "all" || i.type === filter), [items, filter]);
  const current = openIndex !== null ? visible[openIndex] : null;

  useEffect(() => {
    const d = dialogRef.current;
    if (!d) return;
    if (current && !d.open) d.showModal();
    if (!current && d.open) d.close();
  }, [current]);

  const step = (dir: 1 | -1) => setOpenIndex((i) => (i === null ? null : (i + dir + visible.length) % visible.length));

  const filters: Array<{ id: Filter; label: string }> = [
    { id: "all", label: "All" },
    { id: "image", label: "Photos" },
    { id: "video", label: "Videos" },
  ];

  return (
    <div>
      <div role="group" aria-label="Filter gallery" className="flex flex-wrap gap-2">
        {filters.map((f) => (
          <button key={f.id} type="button" className="chip" aria-pressed={filter === f.id} onClick={() => setFilter(f.id)}>
            {f.label}
          </button>
        ))}
      </div>

      {visible.length > 0 ? (
        <ul className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {visible.map((item, i) => (
            <li key={item.id}>
              <button
                type="button"
                onClick={() => setOpenIndex(i)}
                className="group card block h-full w-full overflow-hidden transition-colors hover:border-brass"
                aria-label={`Open ${item.type === "video" ? "video" : "photo"}: ${item.title}`}
              >
                <Tile item={item} />
              </button>
            </li>
          ))}
        </ul>
      ) : (
        <div className="card mt-6 p-8 text-center">
          <p className="font-heading text-2xl text-teak">
            {filter === "image" ? "Photos Coming Soon" : filter === "video" ? "Videos Coming Soon" : "Gallery Coming Soon"}
          </p>
          <p className="mt-2 text-sm text-teak-soft">
            {filter === "image"
              ? "Temple photos will be added here as soon as they are available."
              : "New temple media will be shared here as soon as it is available."}
          </p>
        </div>
      )}

      <dialog
        ref={dialogRef}
        onClose={() => setOpenIndex(null)}
        onClick={(e) => e.target === dialogRef.current && setOpenIndex(null)}
        className="m-auto w-[min(94vw,60rem)] max-w-none overflow-hidden rounded-2xl border border-line bg-white p-0 text-teak shadow-2xl backdrop:bg-teak/75"
        aria-label={current?.title ?? "Gallery viewer"}
      >
        {current && (
          <div className="relative">
            <div className="flex items-center justify-between gap-3 border-b border-line px-4 py-3 sm:px-5">
              <p className="min-w-0 flex-1 truncate font-heading text-xl">{current.title}</p>
              <div className="flex shrink-0 items-center gap-1.5">
                {visible.length > 1 && (
                  <>
                    <button
                      type="button"
                      onClick={() => step(-1)}
                      aria-label="Previous"
                      className="rounded-full p-2 text-teak hover:bg-brass-soft"
                    >
                      <ChevronLeft size={18} />
                    </button>
                    <button
                      type="button"
                      onClick={() => step(1)}
                      aria-label="Next"
                      className="rounded-full p-2 text-teak hover:bg-brass-soft"
                    >
                      <ChevronRight size={18} />
                    </button>
                  </>
                )}
                {current.youtubeId && (
                  <a
                    href={`https://www.youtube.com/watch?v=${current.youtubeId}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hidden items-center gap-1 rounded-full border border-line px-3 py-1.5 text-xs font-semibold text-teak hover:border-brass hover:text-kumkum sm:inline-flex"
                  >
                    Watch on YouTube <ExternalLink size={12} aria-hidden />
                  </a>
                )}
                <button type="button" onClick={() => setOpenIndex(null)} aria-label="Close" className="rounded-full p-2 hover:bg-brass-soft">
                  <X size={20} />
                </button>
              </div>
            </div>
            <div className="relative flex max-h-[78vh] min-h-64 items-center justify-center bg-black/95">
              {current.youtubeId ? (
                <iframe
                  key={current.youtubeId}
                  src={`https://www.youtube-nocookie.com/embed/${current.youtubeId}?autoplay=1&rel=0`}
                  title={current.title}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  allowFullScreen
                  className="aspect-video w-full"
                />
              ) : current.type === "video" && (current.videoKeys?.webm || current.videoKeys?.mp4) ? (
                <video controls playsInline preload="none" poster={current.posterKey ? mediaUrl(current.posterKey) : undefined} className="max-h-[75vh] w-full">
                  {current.videoKeys?.webm && <source src={mediaUrl(current.videoKeys.webm)} type="video/webm" />}
                  {current.videoKeys?.mp4 && <source src={mediaUrl(current.videoKeys.mp4)} type="video/mp4" />}
                </video>
              ) : current.key ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={mediaUrl(current.key)} alt={current.title} className="max-h-[75vh] w-auto max-w-full object-contain" />
              ) : (
                <div className="aspect-[4/3] w-full bg-limestone"><Placeholder title={current.title} video={current.type === "video"} /></div>
              )}
            </div>
          </div>
        )}
      </dialog>
    </div>
  );
}
