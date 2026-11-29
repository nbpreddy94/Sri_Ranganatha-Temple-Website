/** Single source of truth for temple facts and navigation. Edit here, not in components. */

export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || "https://ranganatha.org").replace(/\/$/, "");

export const temple = {
  name: "Sri Ranganatha Temple",
  shortName: "Sri Ranganatha Temple",
  tagline: "Pomona, New York",
  street: "8 Ladentown Road",
  city: "Pomona",
  state: "NY",
  zip: "10970",
  phone: "(845) 364-9790",
  phoneHref: "tel:+18453649790",
  email: "contactus@ranganatha.org",
  ein: process.env.NEXT_PUBLIC_TEMPLE_EIN || "13-3447854",
  geo: { lat: 41.1906, lng: -74.0435 },
} as const;

export const fullAddress = `${temple.street}, ${temple.city}, ${temple.state} ${temple.zip}`;

export const mapsDirectionsUrl = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(fullAddress)}`;
export const mapsEmbedUrl = `https://www.google.com/maps?q=${encodeURIComponent(fullAddress)}&output=embed`;

const instagramHandle = (process.env.NEXT_PUBLIC_INSTAGRAM_HANDLE || "").replace(/^@/, "").trim();

export const social = {
  facebook: "https://www.facebook.com/SRTPomona",
  youtube: "https://www.youtube.com/@sriranganathatemple",
  instagram: instagramHandle
    ? `https://www.instagram.com/${instagramHandle}`
    : "https://www.instagram.com/sriranganatha_temple?avpt=YXUycDRxeDgxb2hn",
} as const;

export const zelle = {
  email: process.env.NEXT_PUBLIC_ZELLE_EMAIL || temple.email,
  phone: process.env.NEXT_PUBLIC_ZELLE_PHONE || temple.phone,
  qrImage: process.env.NEXT_PUBLIC_ZELLE_QR_URL || "",
} as const;

export const funds = [
  { id: "general", label: "General Fund", blurb: "Daily poojas, utilities and temple upkeep." },
  { id: "annadanam", label: "Annadanam", blurb: "Prasadam and meals offered to all devotees." },
  { id: "flowers", label: "Flowers & Tulsi", blurb: "Garlands, flowers and tulasi for the deities." },
  { id: "capital", label: "Capital Improvements", blurb: "Building, parking and sacred architecture projects." },
] as const;

export type FundId = (typeof funds)[number]["id"];

export interface NavChild {
  label: string;
  href: string;
  description?: string;
  icon?: "youtube" | "facebook" | "instagram";
  external?: boolean;
}

export interface NavGroup {
  label: string;
  href: string;
  /** Route prefixes that mark this top-level nav item active. */
  activePaths?: string[];
  children?: NavChild[];
}

/** Primary header navigation with dropdowns: Home, Sevas, Services, Festivals & Events, Media, Resources, About Us, Help (+ Donate button). */
export const navMenu: NavGroup[] = [
  { label: "Home", href: "/", activePaths: ["/"] },
  {
    label: "Sevas",
    href: "/sevas",
    activePaths: ["/sevas"],
    children: [
      { label: "Archana & Daily Poojas", href: "/sevas", description: "Daily & weekend deity offerings — Yatha Shakthi" },
      { label: "Abhishekam & Kalyanotsavam", href: "/sevas#request", description: "Sacred bathing & celestial wedding sevas" },
      { label: "Monthly Thirumanjanam", href: "/timings#monthly", description: "Scheduled monthly abhishekam & Ekadashi" },
      { label: "Annadanam & Flowers", href: "/donate?fund=annadanam", description: "Offer prasadam meals or fresh garlands" },
      { label: "Pooja Samigiri Checklist", href: "/sevas/samigiri", description: "Interactive printable list of items to bring" },
    ],
  },
  {
    label: "Services",
    href: "/sevas#request",
    children: [
      { label: "Express Booking", href: "/sevas#request", description: "Request a temple or priest service online" },
      { label: "Services at the Temple", href: "/sevas", description: "In-temple samskaras, homams & archanas" },
      { label: "Services Outside the Temple", href: "/sevas?type=home-priest#request", description: "Home Priest for Griha Pravesam, Satyanarayana & Homam" },
      { label: "Vahana Puja", href: "/sevas?type=vahana-puja#request", description: "Blessings for new & family vehicles" },
      { label: "Hall Rentals", href: "/sevas?type=hall#request", description: "Inquire about hosting family celebrations" },
      { label: "Volunteer Services", href: "/sevas#volunteer", description: "Join the temple volunteer family" },
    ],
  },
  {
    label: "Festivals & Events",
    href: "/calendar",
    activePaths: ["/calendar", "/timings"],
    children: [
      { label: "Festival Calendar", href: "/calendar", description: "Upcoming utsavams & Google Calendar sync" },
      { label: "Daily & Weekend Timings", href: "/timings", description: "Temple hours, pooja schedule & Panchangam" },
      { label: "Monthly Thirumanjanam", href: "/timings#monthly", description: "Sacred abhishekam & Ekadashi observances" },
      { label: "Sponsor an Event", href: "/sevas#request", description: "Yatha Shakthi festival sponsorship" },
    ],
  },
  {
    label: "Media",
    href: "/media",
    activePaths: ["/media"],
    children: [
      { label: "Live Darshan & YouTube", href: "/media", description: "Watch live streams and festival recordings", icon: "youtube" },
      { label: "Facebook", href: social.facebook, description: "Temple updates, announcements & photos", icon: "facebook", external: true },
      { label: "Instagram", href: social.instagram, description: "Daily darshan photos & utsavam highlights", icon: "instagram", external: true },
      { label: "Photo & Video Gallery", href: "/media#gallery-title", description: "Moments from the temple courtyard & utsavams" },
    ],
  },
  {
    label: "Resources",
    href: "/resources",
    activePaths: ["/resources"],
    children: [
      { label: "Slokas", href: "/resources#slokas", description: "Sacred hymns, audio & multi-language PDFs" },
      { label: "Temple Bhajans", href: "/resources#bhajans", description: "SRT Bhajan Group schedule, lyrics & YouTube videos" },
      { label: "Devotional Articles", href: "/resources#articles", description: "Spiritual teachings, Divya Prabandham & practices" },
    ],
  },
  {
    label: "About Us",
    href: "/about",
    activePaths: ["/about"],
    children: [
      { label: "Temple History & Milestones", href: "/about", description: "Est. Sept 28, 1998 · Divine Command & Kumbhabhishekam" },
      { label: "Board & Coordinating Members", href: "/about#leadership", description: "Board of Trustees & advisory committee" },
      { label: "Important Documents", href: "/about#documents", description: "Audited Financial Statements (2012–2024) & By-Laws" },
      { label: "Job Opportunity", href: "/about#careers", description: "Priest openings & application form" },
    ],
  },
  {
    label: "Help",
    href: "/visit",
    activePaths: ["/visit"],
    children: [
      { label: "Temple Directions & Parking", href: "/visit#directions", description: "Routes from NJ, NYC, Westchester, Boston & CT" },
      { label: "Accommodations", href: "/visit#accommodations", description: "Hotels & Brahmotsavam rates near the temple" },
      { label: "Nearby Attractions", href: "/visit#attractions", description: "Perkins Tower, Woodbury Common & Hook Mountain" },
      { label: "Call Office: (845) 364-9790", href: temple.phoneHref, description: "Speak directly with the temple office" },
    ],
  },
];

/** Compact links used in the footer. */
export const nav = [
  { href: "/about", label: "About Us" },
  { href: "/timings", label: "Timings" },
  { href: "/sevas", label: "Sevas" },
  { href: "/calendar", label: "Calendar" },
  { href: "/media", label: "Media" },
  { href: "/visit", label: "Visit" },
] as const;

export const primaryTitle = "Sri Ranganatha Temple – Pomona, NY";
