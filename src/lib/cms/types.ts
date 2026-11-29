export interface Announcement {
  id: string;
  message: string;
  href?: string;
  linkLabel?: string;
}

export type EventCategory = "Festival" | "Utsavam" | "Seva" | "Monthly" | "Community";

export interface TempleEvent {
  id: string;
  title: string;
  /** ISO date (YYYY-MM-DD) or datetime */
  start: string;
  end?: string;
  /** Free-text, e.g. "8:00 AM onwards" */
  timeLabel?: string;
  category: EventCategory;
  description: string;
  /** If set, a "Sponsor" button links to /sevas?seva=<name>#request */
  sponsorable: boolean;
}

export type ScheduleKind = "daily" | "weekend" | "monthly";

export interface ScheduleItem {
  id: string;
  kind: ScheduleKind;
  time: string;
  title: string;
  notes?: string;
}

export interface GalleryItem {
  id: string;
  type: "image" | "video";
  title: string;
  /** R2 object key, e.g. "gallery/brahmotsavam-01.webp". Missing → decorative placeholder tile. */
  key?: string;
  /** Poster image key for videos */
  posterKey?: string;
  /** Direct thumbnail URL (e.g. YouTube video thumbnail) */
  thumbnailUrl?: string;
  /** YouTube video ID for embedded playback */
  youtubeId?: string;
  /** External media source badge */
  source?: "youtube" | "instagram";
  /** ISO publish date */
  publishedAt?: string;
  /** Video sources by extension (R2 keys), e.g. { webm: "...", mp4: "..." } */
  videoKeys?: { webm?: string; mp4?: string };
  width?: number;
  height?: number;
}

export interface PanchangamOverride {
  tithi?: string;
  nakshatra?: string;
  notes?: string;
}

export interface Sourced<T> {
  data: T;
  /** "cms" when from Sanity, "mock" when using built-in sample content */
  source: "cms" | "mock";
}
