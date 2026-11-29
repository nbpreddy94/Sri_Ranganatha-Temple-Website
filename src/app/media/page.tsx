import type { Metadata } from "next";
import { ArrowUpRight } from "lucide-react";
import { FacebookLogo, InstagramLogo, YouTubeLogo } from "@/components/BrandIcons";
import { GalleryGrid } from "@/components/GalleryGrid";
import { PageIntro } from "@/components/ui";
import { getGallery } from "@/lib/cms";
import type { GalleryItem } from "@/lib/cms/types";
import { social } from "@/lib/site";
import { getYouTubeFeed } from "@/lib/youtube";

export const metadata: Metadata = {
  title: "Live Darshan, Videos & Photo Gallery",
  description: "Watch Sri Ranganatha Temple live and recorded events on YouTube, follow us on Facebook and Instagram, and browse photos from the temple.",
  alternates: { canonical: "/media" },
};

export const revalidate = 600;

export default async function MediaPage() {
  const [feed, galleryRes] = await Promise.all([getYouTubeFeed(), getGallery()]);

  const youtubeItems: GalleryItem[] = feed.videos.map((v) => ({
    id: `yt-${v.id}`,
    type: "video",
    title: v.title,
    youtubeId: v.id,
    thumbnailUrl: v.thumbnailUrl,
    source: "youtube",
    publishedAt: v.publishedAt,
  }));

  const baseGallery =
    galleryRes.source === "mock" && youtubeItems.length > 0
      ? galleryRes.data.filter((item) => item.type !== "video")
      : galleryRes.data;

  const combinedGallery: GalleryItem[] = [...youtubeItems, ...baseGallery];

  return (
    <>
      <PageIntro eyebrow="Media" title="Live Darshan, Videos & Photos">
        Join live celebrations from anywhere, follow temple updates on social media, and browse moments from the temple.
      </PageIntro>

      <div className="container-page space-y-16 pt-10">
        <section aria-labelledby="social-channels-title">
          <h2 id="social-channels-title" className="sr-only">Temple Social Media Channels</h2>
          <div className="grid gap-4 sm:grid-cols-3">
            <a
              href={social.youtube}
              target="_blank"
              rel="noopener noreferrer"
              className="card group flex items-center gap-4 p-5 transition-colors hover:border-brass hover:bg-brass-soft/35"
            >
              <span className="shrink-0">
                <YouTubeLogo size={44} />
              </span>
              <div className="min-w-0 flex-1">
                <p className="flex items-center gap-1 font-heading text-2xl text-teak group-hover:text-kumkum">
                  YouTube
                  <ArrowUpRight size={16} className="text-teak-soft transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-kumkum" aria-hidden />
                </p>
                <p className="truncate text-xs text-teak-soft">Live darshan &amp; festival streams</p>
              </div>
            </a>

            <a
              href={social.facebook}
              target="_blank"
              rel="noopener noreferrer"
              className="card group flex items-center gap-4 p-5 transition-colors hover:border-brass hover:bg-brass-soft/35"
            >
              <span className="shrink-0">
                <FacebookLogo size={44} />
              </span>
              <div className="min-w-0 flex-1">
                <p className="flex items-center gap-1 font-heading text-2xl text-teak group-hover:text-kumkum">
                  Facebook
                  <ArrowUpRight size={16} className="text-teak-soft transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-kumkum" aria-hidden />
                </p>
                <p className="truncate text-xs text-teak-soft">@SRTPomona · Updates &amp; photos</p>
              </div>
            </a>

            <a
              href={social.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="card group flex items-center gap-4 p-5 transition-colors hover:border-brass hover:bg-brass-soft/35"
            >
              <span className="shrink-0">
                <InstagramLogo size={44} />
              </span>
              <div className="min-w-0 flex-1">
                <p className="flex items-center gap-1 font-heading text-2xl text-teak group-hover:text-kumkum">
                  Instagram
                  <ArrowUpRight size={16} className="text-teak-soft transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-kumkum" aria-hidden />
                </p>
                <p className="truncate text-xs text-teak-soft">@sriranganatha_temple · Highlights</p>
              </div>
            </a>
          </div>
        </section>

        <section aria-labelledby="gallery-title">
          <h2 id="gallery-title" className="mb-6 text-4xl">Photos &amp; Videos</h2>
          <GalleryGrid items={combinedGallery} />
        </section>
      </div>
    </>
  );
}
