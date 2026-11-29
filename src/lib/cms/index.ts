import { easternParts } from "../hours";
import { mockAnnouncement, mockEvents, mockGallery, mockSchedule } from "./mock";
import type {
  Announcement,
  GalleryItem,
  PanchangamOverride,
  ScheduleItem,
  Sourced,
  TempleEvent,
} from "./types";

const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID;
const dataset = process.env.NEXT_PUBLIC_SANITY_DATASET || "production";
const apiVersion = process.env.SANITY_API_VERSION || "2025-01-01";

export const cmsConfigured = Boolean(projectId);

/** Minimal GROQ-over-HTTP client (no SDK needed). Returns null when unconfigured or on error. */
async function groq<T>(query: string): Promise<T | null> {
  if (!projectId) return null;
  const host = process.env.SANITY_API_TOKEN ? "api" : "apicdn";
  const url = `https://${projectId}.${host}.sanity.io/v${apiVersion}/data/query/${dataset}?query=${encodeURIComponent(query)}`;
  try {
    const res = await fetch(url, {
      headers: process.env.SANITY_API_TOKEN ? { Authorization: `Bearer ${process.env.SANITY_API_TOKEN}` } : undefined,
      next: { revalidate: 300 },
    });
    if (!res.ok) return null;
    const json = (await res.json()) as { result: T };
    return json.result;
  } catch {
    return null;
  }
}

export async function getAnnouncement(): Promise<Announcement | null> {
  if (!cmsConfigured) return mockAnnouncement;
  const r = await groq<Announcement | null>(
    `*[_type=="announcement" && active==true && (!defined(expiresAt) || expiresAt > now())] | order(_updatedAt desc)[0]{"id":_id,message,href,linkLabel}`,
  );
  return r ?? null; // configured but none active → no bar (do not show mock)
}

export async function getEvents(): Promise<Sourced<TempleEvent[]>> {
  const r = await groq<TempleEvent[]>(
    `*[_type=="event" && coalesce(end,start) >= string::split(string(now()),"T")[0]] | order(start asc){"id":_id,title,start,end,timeLabel,category,description,"sponsorable":coalesce(sponsorable,false)}`,
  );
  if (r) return { data: r, source: "cms" };
  const t = easternParts(new Date());
  const today = `${t.year}-${String(t.month).padStart(2, "0")}-${String(t.day).padStart(2, "0")}`;
  const upcoming = mockEvents.filter((e) => (e.end ?? e.start) >= today).sort((a, b) => a.start.localeCompare(b.start));
  return { data: upcoming, source: "mock" };
}

export async function getSchedule(): Promise<Sourced<ScheduleItem[]>> {
  const r = await groq<ScheduleItem[]>(
    `*[_type=="scheduleItem"] | order(order asc, time asc){"id":_id,kind,time,title,notes}`,
  );
  return r && r.length ? { data: r, source: "cms" } : { data: mockSchedule, source: "mock" };
}

export async function getGallery(): Promise<Sourced<GalleryItem[]>> {
  const r = await groq<GalleryItem[]>(
    `*[_type=="galleryItem"] | order(_createdAt desc){"id":_id,type,title,key,posterKey,"videoKeys":{"webm":videoWebmKey,"mp4":videoMp4Key},width,height}`,
  );
  return r && r.length ? { data: r, source: "cms" } : { data: mockGallery, source: "mock" };
}

export async function getPanchangamOverride(): Promise<PanchangamOverride | null> {
  return groq<PanchangamOverride | null>(
    `*[_type=="panchangamOverride" && date==string::split(string(now()),"T")[0]][0]{tithi,nakshatra,notes}`,
  );
}
