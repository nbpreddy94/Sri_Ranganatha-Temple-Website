/**
 * Sanity schema definitions for the temple CMS.
 *
 * These are plain schema objects (identical in shape to `defineType()` output) so the Next.js app
 * has no dependency on the `sanity` package. In your Studio project:
 *
 *   import { schemaTypes } from "../ranganatha-web/sanity";
 *   export default defineConfig({ ..., schema: { types: schemaTypes } });
 *
 * The Next.js app reads them via the GROQ queries in src/lib/cms/index.ts.
 */

const eventCategories = ["Festival", "Utsavam", "Seva", "Monthly", "Community"];

export const eventType = {
  name: "event",
  title: "Event / Festival",
  type: "document",
  fields: [
    { name: "title", type: "string", validation: (r: any) => r.required() },
    { name: "start", title: "Start date", type: "date", validation: (r: any) => r.required() },
    { name: "end", title: "End date (optional)", type: "date" },
    { name: "timeLabel", title: "Time (display text)", type: "string", description: 'e.g. "8:00 AM onwards"' },
    { name: "category", type: "string", options: { list: eventCategories }, initialValue: "Festival" },
    { name: "description", type: "text", rows: 3 },
    { name: "sponsorable", title: "Show Sponsor button", type: "boolean", initialValue: true },
  ],
  orderings: [{ title: "Date", name: "dateAsc", by: [{ field: "start", direction: "asc" }] }],
};

export const announcementType = {
  name: "announcement",
  title: "Announcement Banner",
  type: "document",
  fields: [
    { name: "message", type: "string", validation: (r: any) => r.required().max(180) },
    { name: "href", title: "Link (optional)", type: "string" },
    { name: "linkLabel", type: "string" },
    { name: "active", type: "boolean", initialValue: true },
    { name: "expiresAt", title: "Hide after", type: "datetime" },
  ],
};

export const scheduleItemType = {
  name: "scheduleItem",
  title: "Schedule Item (Daily / Weekend / Monthly)",
  type: "document",
  fields: [
    { name: "kind", type: "string", options: { list: ["daily", "weekend", "monthly"] }, validation: (r: any) => r.required() },
    { name: "time", type: "string", description: 'e.g. "8:00 AM" or "2nd Saturday, 10:00 AM"', validation: (r: any) => r.required() },
    { name: "title", type: "string", validation: (r: any) => r.required() },
    { name: "notes", type: "string" },
    { name: "order", type: "number" },
  ],
};

export const galleryItemType = {
  name: "galleryItem",
  title: "Gallery Photo / Clip",
  type: "document",
  fields: [
    { name: "title", type: "string", validation: (r: any) => r.required() },
    { name: "type", type: "string", options: { list: ["image", "video"] }, initialValue: "image" },
    { name: "key", title: "R2 key (image .webp)", type: "string", description: 'e.g. "gallery/gopuram.webp" — upload to the R2 bucket first' },
    { name: "posterKey", title: "R2 key (video poster .webp)", type: "string" },
    { name: "videoWebmKey", title: "R2 key (.webm)", type: "string" },
    { name: "videoMp4Key", title: "R2 key (.mp4)", type: "string" },
    { name: "width", type: "number" },
    { name: "height", type: "number" },
  ],
};

export const panchangamOverrideType = {
  name: "panchangamOverride",
  title: "Panchangam Override (per day)",
  type: "document",
  fields: [
    { name: "date", type: "date", validation: (r: any) => r.required() },
    { name: "tithi", type: "string" },
    { name: "nakshatra", type: "string" },
    { name: "notes", type: "string" },
  ],
};

export const schemaTypes = [eventType, announcementType, scheduleItemType, galleryItemType, panchangamOverrideType];
