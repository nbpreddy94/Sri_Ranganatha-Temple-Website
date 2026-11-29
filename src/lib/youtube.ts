import { cached } from "./cache";
import { social } from "./site";

export interface YouTubeVideo {
  id: string;
  title: string;
  publishedAt: string;
  thumbnailUrl: string;
  isLive: boolean;
}

export interface YouTubeFeed {
  configured: boolean;
  live: YouTubeVideo | null;
  videos: YouTubeVideo[];
}

const API = "https://www.googleapis.com/youtube/v3";
const HANDLE = "sriranganathatemple";
const DEFAULT_CHANNEL_ID = "UC1tUystgKmirC5nF-I6V-1g";

function decodeXmlEntities(input: string): string {
  return input
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&#39;|&apos;/g, "'")
    .replace(/&#x([0-9a-fA-F]+);/g, (_, hex: string) => String.fromCodePoint(parseInt(hex, 16)))
    .replace(/&#(\d+);/g, (_, dec: string) => String.fromCodePoint(parseInt(dec, 10)));
}

async function yt<T>(path: string, params: Record<string, string>): Promise<T> {
  const qs = new URLSearchParams({ ...params, key: process.env.YOUTUBE_API_KEY! });
  const res = await fetch(`${API}/${path}?${qs}`);
  if (!res.ok) throw new Error(`YouTube ${path} ${res.status}`);
  return (await res.json()) as T;
}

async function loadFromApi(): Promise<YouTubeFeed> {
  // Quota-friendly: channels (1) → playlistItems (1) → videos (1) = 3 units per refresh.
  const ch = await yt<{ items?: Array<{ contentDetails: { relatedPlaylists: { uploads: string } } }> }>("channels", {
    part: "contentDetails",
    forHandle: process.env.YOUTUBE_CHANNEL_HANDLE || HANDLE,
  });
  const uploads = ch.items?.[0]?.contentDetails.relatedPlaylists.uploads;
  if (!uploads) return { configured: true, live: null, videos: [] };

  const pl = await yt<{ items: Array<{ contentDetails: { videoId: string; videoPublishedAt?: string }; snippet: { title: string; publishedAt: string } }> }>(
    "playlistItems",
    { part: "snippet,contentDetails", playlistId: uploads, maxResults: "15" },
  );
  const ids = pl.items.map((i) => i.contentDetails.videoId);
  if (!ids.length) return { configured: true, live: null, videos: [] };

  const details = await yt<{
    items: Array<{ id: string; liveStreamingDetails?: { actualStartTime?: string; actualEndTime?: string } }>;
  }>("videos", { part: "liveStreamingDetails", id: ids.join(",") });
  const liveSet = new Set(
    details.items.filter((d) => d.liveStreamingDetails?.actualStartTime && !d.liveStreamingDetails.actualEndTime).map((d) => d.id),
  );

  const videos = pl.items
    .filter((i) => i.snippet.title !== "Private video" && i.snippet.title !== "Deleted video")
    .map((i) => ({
      id: i.contentDetails.videoId,
      title: i.snippet.title,
      publishedAt: i.contentDetails.videoPublishedAt || i.snippet.publishedAt,
      thumbnailUrl: `https://i.ytimg.com/vi/${i.contentDetails.videoId}/hqdefault.jpg`,
      isLive: liveSet.has(i.contentDetails.videoId),
    }));
  return { configured: true, live: videos.find((v) => v.isLive) ?? null, videos };
}

async function loadFromRss(): Promise<YouTubeFeed> {
  const channelId = process.env.YOUTUBE_CHANNEL_ID || DEFAULT_CHANNEL_ID;
  const res = await fetch(`https://www.youtube.com/feeds/videos.xml?channel_id=${encodeURIComponent(channelId)}`, {
    headers: { Accept: "application/atom+xml, application/xml, text/xml" },
  });
  if (!res.ok) throw new Error(`YouTube RSS ${res.status}`);
  const xml = await res.text();

  const entries = xml.match(/<entry>[\s\S]*?<\/entry>/g) ?? [];
  const videos: YouTubeVideo[] = [];

  for (const entry of entries) {
    const id = entry.match(/<yt:videoId>([^<]+)<\/yt:videoId>/)?.[1]?.trim();
    const rawTitle = entry.match(/<title>([\s\S]*?)<\/title>/)?.[1]?.trim();
    if (!id || !rawTitle) continue;
    const title = decodeXmlEntities(rawTitle);
    if (title === "Private video" || title === "Deleted video") continue;
    const publishedAt = entry.match(/<published>([^<]+)<\/published>/)?.[1]?.trim() ?? "";
    const thumb =
      entry.match(/<media:thumbnail[^>]+url="([^"]+)"/)?.[1] ??
      `https://i.ytimg.com/vi/${id}/hqdefault.jpg`;

    videos.push({
      id,
      title,
      publishedAt,
      thumbnailUrl: thumb,
      isLive: false,
    });
  }

  return { configured: true, live: null, videos };
}

async function load(): Promise<YouTubeFeed> {
  if (process.env.YOUTUBE_API_KEY) {
    try {
      const apiFeed = await loadFromApi();
      if (apiFeed.videos.length > 0) return apiFeed;
    } catch (e) {
      console.error("[youtube:api]", e);
    }
  }
  return loadFromRss();
}

/** Server-cached for 10 minutes. Uses YouTube Data API when configured, otherwise public channel RSS. */
export async function getYouTubeFeed(): Promise<YouTubeFeed> {
  try {
    return await cached("youtube-feed", 600, load);
  } catch (e) {
    console.error("[youtube]", e);
    return { configured: true, live: null, videos: [] };
  }
}

export const channelUrl = social.youtube;
