import type { Announcement, GalleryItem, ScheduleItem, TempleEvent } from "./types";

/**
 * Built-in SAMPLE content so the site runs with zero configuration.
 * Replace by publishing documents in Sanity (see /sanity and README). Dates/times below are
 * placeholders — the temple office should confirm and publish the real schedule in the CMS.
 */

export const mockAnnouncement: Announcement = {
  id: "welcome-2026",
  message: "Welcome to Sri Ranganatha Temple. No tickets — all offerings are voluntary (Yatha Shakthi).",
  href: "/timings",
  linkLabel: "See today's schedule",
};

export const mockEvents: TempleEvent[] = [
  {
    id: "dhanurmasa-2026",
    title: "Dhanurmasa Begins – Early Morning Tiruppavai Recitation",
    start: "2026-12-16",
    timeLabel: "Sample time – confirm with office",
    category: "Utsavam",
    description: "A month of devotional Tiruppavai recitation and special early offerings.",
    sponsorable: true,
  },
  {
    id: "vaikunta-ekadasi-2026",
    title: "Vaikuntha Ekadashi",
    start: "2026-12-20",
    timeLabel: "Sample time – confirm with office",
    category: "Festival",
    description: "Paramapada Vasal darshan and special alankaram for Sri Ranganatha.",
    sponsorable: true,
  },
  {
    id: "new-year-2027",
    title: "New Year Special Archana",
    start: "2027-01-01",
    timeLabel: "8:00 AM – 8:00 PM",
    category: "Community",
    description: "Begin the year with sankalpa archana and darshan. Open all day.",
    sponsorable: false,
  },
  {
    id: "sankranti-2027",
    title: "Makara Sankranti",
    start: "2027-01-15",
    timeLabel: "Sample time – confirm with office",
    category: "Festival",
    description: "Harvest festival with special pooja and prasadam.",
    sponsorable: true,
  },
  {
    id: "thirumanjanam-monthly",
    title: "Monthly Thirumanjanam (Sample)",
    start: "2026-12-12",
    timeLabel: "Sample time – confirm with office",
    category: "Monthly",
    description: "Sacred bathing ceremony (Thirumanjanam) of the utsava murtis.",
    sponsorable: true,
  },
  {
    id: "annadanam-weekend",
    title: "Weekend Annadanam",
    start: "2026-12-05",
    timeLabel: "Afternoon – confirm with office",
    category: "Seva",
    description: "Prasadam offered to all devotees. Sponsor a meal in honor of a loved one.",
    sponsorable: true,
  },
];

export const mockSchedule: ScheduleItem[] = [
  // Daily
  { id: "d1", kind: "daily", time: "8:00 AM", title: "Suprabhatam & Nitya Aradhana", notes: "Temple opens" },
  { id: "d2", kind: "daily", time: "9:00 AM – 11:30 AM", title: "Archana & Individual Sankalpa Poojas", notes: "Offered on request at the office" },
  { id: "d3", kind: "daily", time: "11:30 AM", title: "Maha Mangala Harathi", notes: "Followed by teertham & prasadam; temple closes at 12:00 PM on weekdays" },
  { id: "d4", kind: "daily", time: "4:00 PM", title: "Evening Opening & Darshan", notes: "Weekdays reopen at 4:00 PM" },
  { id: "d5", kind: "daily", time: "7:30 PM", title: "Evening Harathi & Prasadam", notes: "Temple closes at 8:00 PM" },
  // Weekend
  { id: "w1", kind: "weekend", time: "8:00 AM", title: "Suprabhatam & Nitya Aradhana" },
  { id: "w2", kind: "weekend", time: "10:00 AM", title: "Weekend Special Archana & Sahasranama Parayanam" },
  { id: "w3", kind: "weekend", time: "12:00 PM", title: "Maha Naivedyam & Harathi", notes: "Temple stays open through the afternoon" },
  { id: "w4", kind: "weekend", time: "6:00 PM", title: "Sandhya Aradhana & Bhajans" },
  { id: "w5", kind: "weekend", time: "7:30 PM", title: "Final Harathi", notes: "Temple closes at 8:00 PM" },
  // Monthly
  { id: "m1", kind: "monthly", time: "Sample: 2nd Saturday, 10:00 AM", title: "Thirumanjanam (Sacred Abhishekam)", notes: "Confirm dates in the Events calendar" },
  { id: "m2", kind: "monthly", time: "Each Ekadashi", title: "Ekadashi Special Alankaram & Bhajan" },
  { id: "m3", kind: "monthly", time: "Each Shravana Nakshatra", title: "Sri Venkateswara Special Archana" },
];

export const mockGallery: GalleryItem[] = [];
