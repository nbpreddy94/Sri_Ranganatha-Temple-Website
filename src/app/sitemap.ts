import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/site";

const routes: Array<{ path: string; priority: number; changeFrequency: "daily" | "weekly" | "monthly" }> = [
  { path: "/", priority: 1, changeFrequency: "weekly" },
  { path: "/about", priority: 0.8, changeFrequency: "monthly" },
  { path: "/deities", priority: 0.7, changeFrequency: "monthly" },
  { path: "/timings", priority: 0.9, changeFrequency: "daily" },
  { path: "/sevas", priority: 0.8, changeFrequency: "monthly" },
  { path: "/sevas/samigiri", priority: 0.6, changeFrequency: "monthly" },
  { path: "/calendar", priority: 0.8, changeFrequency: "weekly" },
  { path: "/donate", priority: 0.8, changeFrequency: "monthly" },
  { path: "/media", priority: 0.6, changeFrequency: "weekly" },
  { path: "/resources", priority: 0.7, changeFrequency: "monthly" },
  { path: "/visit", priority: 0.8, changeFrequency: "monthly" },
];

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();
  return routes.map((r) => ({ url: `${SITE_URL}${r.path}`, lastModified, changeFrequency: r.changeFrequency, priority: r.priority }));
}
