/**
 * Visit-page content: Temple Directions (#A–#E), Parking, Accommodations, and Nearby Attractions.
 */
export interface Route {
  id: string;
  label: string;
  summary: string;
  steps: string[];
}

export interface Accommodation {
  name: string;
  street: string;
  cityStateZip: string;
  phone?: string;
  phoneHref?: string;
  specialNote?: string;
  website: string;
  websiteLabel: string;
}

export interface Attraction {
  name: string;
  tagline: string;
  address?: string;
  phone?: string;
  phoneHref?: string;
  distance: string;
  driveTime?: string;
  paragraphs: string[];
  directions?: string;
}

export const routes: Route[] = [
  {
    id: "nj-287",
    label: "#A: From New Jersey",
    summary: "Via I-287 North, New York Thruway (Tappan Zee Bridge), and Palisades Parkway North.",
    steps: [
      "Take 287-North all the way to the end. At the end, follow signs to New-York City, Tappan Zee Bridge (New-York Thruway).",
      "Go about 8 miles and take Exit-13-N to Palisades Parkway-North.",
      "On Palisades Parkway-North, go about 7 miles and take Exit-13.",
      "At the end of exit ramp, make a Right and go about 100 yards. At the Traffic Light, make a Right onto 202-West.",
      "At the FOURTH Traffic Light (within 2 miles), make a Right. Go about 50 yards, and at the Stop sign, make a Right onto Ladentown Road.",
      "Go about 50 yards and make a Right onto the Drive-way of the Temple. Come up and park your car ONLY in the parking lot and enter the Temple through the Double-Door on your Left.",
    ],
  },
  {
    id: "nj-gsp",
    label: "#B: From NJ (Garden State Pkwy)",
    summary: "Via Garden State Parkway North to New York Thruway and Palisades Parkway North.",
    steps: [
      "Take Garden State Parkway-North all the way to the end. At the end, follow signs to New-York, Tappan Zee Bridge (New-York Thruway).",
      "Go about 2 miles and take Exit-13-North to Palisades Parkway-North.",
      "On Palisades Parkway-North, go about 7 miles and take Exit-13.",
      "At the end of exit ramp, make a Right and go about 100 yards. At the Traffic Light, make a Right onto 202-West.",
      "At the FOURTH Traffic Light (within 2 miles), make a Right. Go about 50 yards, and at the Stop sign, make a Right onto Ladentown Road.",
      "Go about 50 yards and make a Right onto the Drive-way of the Temple. Come up and park your car ONLY in the parking lot and enter the Temple through the Double-Door on your Left.",
    ],
  },
  {
    id: "nyc",
    label: "#C: From New York City",
    summary: "Via George Washington Bridge Upper Level and Palisades Parkway North.",
    steps: [
      "Take George Washington Bridge Upper level. On the bridge, keep to the right lane, which is exit only to Palisades Parkway.",
      "Go North, about 22 miles and take Exit-13.",
      "At the end of exit ramp, make a Right and go about 100 yards. At the Traffic Light, make a Right onto 202-West.",
      "At the FOURTH Traffic Light (within 2 miles), make a Right. Go about 50 yards, and at the Stop sign, make a Right onto Ladentown Road.",
      "Go about 50 yards and make a Right onto the Drive-way of the Temple. Come up and park your car ONLY in the parking lot and enter the Temple through the Double-Door on your Left.",
    ],
  },
  {
    id: "westchester",
    label: "#D: From Westchester",
    summary: "Via Tappan Zee Bridge, New York Thruway, and Palisades Parkway North.",
    steps: [
      "Cross Tappan Zee bridge and continue on New York Thruway for another 5 miles. Take Exit-13-North to Palisades Parkway-North.",
      "On Palisades Parkway-North, go about 7 miles and take Exit-13.",
      "At the end of exit ramp, make a Right and go about 100 yards. At the Traffic Light, make a Right onto 202-West.",
      "At the FOURTH Traffic Light (within 2 miles), make a Right. Go about 50 yards, and at the Stop sign, make a Right onto Ladentown Road.",
      "Go about 50 yards and make a Right onto the Drive-way of the Temple. Come up and park your car ONLY in the parking lot and enter the Temple through the Double-Door on your Left.",
    ],
  },
  {
    id: "boston-ct",
    label: "#E: From Boston & CT",
    summary: "Via I-95 South, Tappan Zee Bridge, New York Thruway, and Palisades Parkway North.",
    steps: [
      "Take I-95 towards New York City. After you pass all exits in Connecticut, take the exit to Tappan Zee Bridge.",
      "Go about 12 miles and cross the Tappan-Zee Bridge. Continue on New York Thruway for another 5 miles and take Exit-13-North to Palisades Parkway-North.",
      "On Palisades Parkway-North, go about 7 miles and take Exit-13.",
      "At the end of exit ramp, make a Right and go about 100 yards. At the Traffic Light, make a Right onto 202-West.",
      "At the FOURTH Traffic Light (within 2 miles), make a Right. Go about 50 yards, and at the Stop sign, make a Right onto Ladentown Road.",
      "Go about 50 yards and make a Right onto the Drive-way of the Temple. Come up and park your car ONLY in the parking lot and enter the Temple through the Double-Door on your Left.",
    ],
  },
];

export const parking = [
  "Park your car ONLY in the temple parking lot and enter the Temple through the Double-Door on your Left.",
  "On major festival days, arrive early and follow the directions of the parking volunteers.",
  "Please drive slowly on Ladentown Road and be considerate of neighbors.",
  "Seniors and visitors needing assistance may ask a volunteer at the entrance.",
];

export const accommodations: Accommodation[] = [
  {
    name: "Days Inn",
    street: "367 Route 59",
    cityStateZip: "Nanuet, NY 10954",
    phone: "(845) 608-0770",
    phoneHref: "tel:+18456080770",
    specialNote:
      'Brahmotsavam special pricing: Please consult Amy Supariwala (845) 608-0770 and ask for discounted pricing for "Brahmotsavam Ranganatha Temple".',
    website: "https://www.wyndhamhotels.com/days-inn/nanuet-new-york/days-inn-nanuet/overview",
    websiteLabel: "Hotel Website",
  },
  {
    name: "Crowne Plaza Suffern-Mahwah",
    street: "3 Executive Blvd",
    cityStateZip: "Suffern, NY 10901",
    phone: "(877) 863-4780",
    phoneHref: "tel:+18778634780",
    website: "https://www.ihg.com/crowneplaza/hotels/us/en/suffern/sufny/hoteldetail",
    websiteLabel: "Visit Hotel Website",
  },
  {
    name: "Sonesta Suites",
    street: "20 Overlook Blvd",
    cityStateZip: "Nanuet, NY 10954",
    phone: "(845) 371-4445",
    phoneHref: "tel:+18453714445",
    website: "https://www.sonesta.com/sonesta-simply-suites/ny/nanuet/sonesta-simply-suites-nanuet",
    websiteLabel: "Hotel Website",
  },
  {
    name: "DoubleTree by Hilton Hotel Nanuet",
    street: "425 E. Route 59",
    cityStateZip: "Nanuet, NY 10954",
    phone: "(845) 623-6000",
    phoneHref: "tel:+18456236000",
    website: "https://www.hilton.com/en/hotels/ewrnndt-doubletree-nanuet/",
    websiteLabel: "Hotel Website",
  },
];

export const nearbyHighlights = [
  "Perkins Memorial Drive",
  "Woodbury Factory Outlets",
  "Seven Lakes Drive",
  "Hook Mountain / Nyack State Park",
];

export const attractions: Attraction[] = [
  {
    name: "Perkins Tower/Observatory – Perkins Memorial Drive",
    tagline: "Scenic and stunning views of Hudson Valley and Bear Mountain",
    distance: "14 miles North of Temple",
    driveTime: "Approx. 22 min",
    paragraphs: [
      "The Perkins Memorial Drive is a scenic road to the summit of Bear Mountain. At the summit, the 40 feet (12 m) Perkins Memorial Tower provides a view of four states. If you are travelling with your family including infants or elders and have concerns, please note that there is no walking or hiking required. You drive up till the summit of the mountain and the tower in your car.",
      "Once at the top, you are rewarded with spectacular panoramic views in the lower half of the Hudson Valley, Hudson River and Bear Mountain. Appreciating the gorgeous scenery and tranquility of the mountain landscape, you can spend some good time at the summit. A trip at any time of the year to the tower is rewarding, but the views are especially breathtaking in autumn (mid to late October) when the entire valley is bustling with a plethora of bright colors.",
    ],
    directions:
      "On your GPS you can key in Perkins Memorial Observatory, Perkins Memorial Drive, New York 10980. Simple directions – From the temple take Palisades Parkway North; on Palisades Interstate Parkway take Exit-19 towards Perkins Memorial Dr/Bear Mountain Park and drive on; take a sharp left onto Perkins Memorial Drive (there is a sign board); then drive all the way to the top of the mountain.",
  },
  {
    name: "Woodbury Common Premium Outlets",
    tagline: "Shopping Outlet Center",
    address: "498 Red Apple Court, Central Valley, NY 10917",
    phone: "(845) 928-4000",
    phoneHref: "tel:+18459284000",
    distance: "9 miles North-West of Temple",
    paragraphs: [
      "Woodbury Common Premium Outlets is an outlet center located in Central Valley, New York. The center has about 220 stores and it is one of the largest contiguous outlet centers.",
    ],
  },
  {
    name: "Hook Mountain – Nyack Beach State Park",
    tagline: "Scenic views of Hudson River",
    address: "Hook Mountain State Park, Valley Cottage, NY",
    distance: "15 miles South-East of Temple",
    driveTime: "Approx. 30 min",
    paragraphs: [
      "Hook Mountain State Park is part of the Palisades Interstate Park system. Hook Mountain is the site of a 676-acre undeveloped park stretching through almost seven miles of waterfront and cliff slopes. At 730 feet, its summit offers spectacular views of Rockland Lake and the Hudson River valley. It is also a prime location for watching various types of hawks: sharp-shinned, Cooper's, Northern Goshawks, Red-shouldered, Broad-winged, Red-tailed. The Audubon Society estimates that an average of more than 12,000 hawks fly by Hook Mountain each Fall.",
      "Hook Mountain/Nyack Beach Bikeway is a very scenic trail along the Hudson River in Rockland County. The southern half of this trail is flat and runs right along the river at sea level. The northern half of the trail is hilly, narrow and quite rocky. It runs along the cliffs and should only be ridden by experienced bicyclists riding bikes in good condition. Great views of the Hudson River and Palisades Cliffs rock formations are available from either trail segment.",
    ],
  },
];
