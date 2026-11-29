export interface PoojaList {
  id: string;
  label: string;
  note?: string;
  bring: string[];
  temple: string[];
}

/**
 * Typical pooja item lists. The temple office should review/edit these to match its own practice.
 * (Could be moved to the CMS later — shape is already CMS-friendly.)
 */
export const poojaLists: PoojaList[] = [
  {
    id: "archana",
    label: "Archana / Abhishekam",
    bring: [
      "Fruits (bananas or any seasonal fruit)",
      "Coconut (1–2)",
      "Fresh flowers or a garland",
      "Betel leaves & areca nuts (tambulam)",
      "Name, gotram & nakshatra of each family member, written on paper",
      "For Abhishekam: milk, honey or other items you wish to offer (optional)",
      "Voluntary offering / dakshina (Yatha Shakthi)",
    ],
    temple: [
      "Sankalpam & archana by the priest",
      "Camphor aarti",
      "Teertham & prasadam",
      "Kumkum, turmeric & sacred ash",
      "Plates, trays and pooja vessels",
    ],
  },
  {
    id: "satyanarayana",
    label: "Satyanarayana Pooja",
    bring: [
      "Wheat rava (sooji), sugar, ghee & milk for the prasadam",
      "Ripe bananas (5) and other fruits",
      "Coconuts (2)",
      "Betel leaves (10) & areca nuts",
      "Flowers & garlands",
      "Turmeric, kumkum & rice (1 cup)",
      "A new piece of cloth for the Lord (optional)",
      "Voluntary offering / dakshina (Yatha Shakthi)",
    ],
    temple: [
      "Kalasam setup & pooja by the priest",
      "Katha recitation",
      "Camphor aarti",
      "Teertham & prasadam distribution",
      "Seating and pooja space",
    ],
    note: "For a pooja at your home, please confirm with the office which items the priest will bring.",
  },
  {
    id: "griha",
    label: "Griha Pravesam (Home)",
    bring: [
      "Fresh mango leaves & flower garlands for the entrance",
      "Fruits & coconuts (5)",
      "Betel leaves & areca nuts",
      "Rice, turmeric & kumkum",
      "Milk (to boil in the new kitchen), jaggery/sugar & new vessel",
      "Cow ghee, camphor & oil lamps (diyas)",
      "Gift/clothes for the priest (optional)",
    ],
    temple: [
      "Priest to conduct Ganapathi pooja, punyahavachanam & homam",
      "Mantras & sankalpam",
      "Prasadam guidance",
    ],
    note: "The priest will confirm the exact list once your date is scheduled.",
  },
  {
    id: "vahana",
    label: "Vahana Puja",
    bring: [
      "Your vehicle, parked in the designated area",
      "Coconut (1) & lemons (4)",
      "Flowers or a small garland",
      "Banana or other fruit",
      "Voluntary offering / dakshina (Yatha Shakthi)",
    ],
    temple: [
      "Pooja performed by the priest",
      "Kumkum, turmeric & sacred ash",
      "Camphor aarti",
      "Teertham & prasadam",
    ],
  },
];
