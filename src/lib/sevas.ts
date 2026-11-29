export type RequestType = "temple-seva" | "vahana-puja" | "home-priest" | "hall-rental";
export type SevaCategory = "temple" | "vahana" | "home";

export interface Seva {
  name: string;
  category: SevaCategory;
  description: string;
  /** Show the traditional-attire appeal when requested */
  traditionalAttire?: boolean;
}

export const categoryLabels: Record<SevaCategory, string> = {
  temple: "Temple Sevas",
  vahana: "Vahana Puja",
  home: "Home Priest",
};

export const categoryToRequestType: Record<SevaCategory, RequestType> = {
  temple: "temple-seva",
  vahana: "vahana-puja",
  home: "home-priest",
};

export const requestTypeLabels: Record<RequestType, string> = {
  "temple-seva": "Temple Seva",
  "vahana-puja": "Vahana Puja",
  "home-priest": "Home Priest Visit",
  "hall-rental": "Hall Rental Inquiry",
};

/** Edit this list to match the temple's offerings. */
export const sevas: Seva[] = [
  { name: "Archana (Sankalpa)", category: "temple", description: "Personal archana in your name and nakshatra, offered to Sri Ranganatha." },
  { name: "Sahasranama Archana", category: "temple", description: "Recitation of the thousand sacred names with offerings." },
  { name: "Abhishekam / Thirumanjanam", category: "temple", description: "Sacred bathing of the deity with milk, honey, sandal and other offerings." },
  { name: "Kalyanotsavam", category: "temple", description: "Celestial wedding ceremony of the Lord and Divine Consorts." },
  { name: "Santhana Gopalakrishna Pooja", category: "temple", description: "Pooja performed for the blessing of children.", traditionalAttire: true },
  { name: "Kanyadhanam", category: "temple", description: "Sacred wedding ritual of giving away the bride, performed at the temple.", traditionalAttire: true },
  { name: "Annaprasana & Aksharabhyasam", category: "temple", description: "First-rice and first-letters ceremonies for little ones." },
  { name: "Namakaranam", category: "temple", description: "Traditional naming ceremony for a newborn." },
  { name: "Vahana Puja (New Vehicle)", category: "vahana", description: "Blessing for a new car or vehicle before you drive it for the first time." },
  { name: "Vahana Puja (Annual / Pre-Journey)", category: "vahana", description: "Protective pooja before a long journey or on an anniversary of purchase." },
  { name: "Griha Pravesam (House Warming)", category: "home", description: "A priest conducts Ganapathi pooja, punyahavachanam and homam at your new home." },
  { name: "Satyanarayana Pooja at Home", category: "home", description: "The popular family vratam, performed at your residence." },
  { name: "Ganapathi Homam at Home", category: "home", description: "Auspicious fire ritual to remove obstacles." },
  { name: "Other Home Ceremony", category: "home", description: "Tell us what you need — we will arrange a suitable priest." },
];

export const traditionalAttireSevas = sevas.filter((s) => s.traditionalAttire).map((s) => s.name);

export const volunteerAreas = [
  "Annadanam / Kitchen",
  "Flower Garlands",
  "Festival Setup",
  "Parking & Guest Services",
  "Youth & Cultural Programs",
  "Photography / Media",
  "Gardening & Maintenance",
  "Hall Rental Support",
];
