/**
 * Approximate daily Panchangam for Pomona, NY.
 *
 * Uses low-precision solar/lunar longitudes (Meeus, abridged) + Lahiri ayanamsa, evaluated at
 * local sunrise. Accurate enough to name the Tithi / Nakshatra / Yoga / Karana at sunrise
 * (can differ from printed almanacs near a boundary). A CMS "Panchangam override" always wins.
 */
import { TZ, easternParts } from "./hours";

const rad = (d: number) => (d * Math.PI) / 180;
const norm = (d: number) => ((d % 360) + 360) % 360;

const LAT = 41.19;
const LON = -74.04;

const TITHIS = [
  "Pratipada", "Dwitiya", "Tritiya", "Chaturthi", "Panchami", "Shashthi", "Saptami", "Ashtami",
  "Navami", "Dashami", "Ekadashi", "Dwadashi", "Trayodashi", "Chaturdashi",
];
const NAKSHATRAS = [
  "Ashwini", "Bharani", "Krittika", "Rohini", "Mrigashira", "Ardra", "Punarvasu", "Pushya", "Ashlesha",
  "Magha", "Purva Phalguni", "Uttara Phalguni", "Hasta", "Chitra", "Swati", "Vishakha", "Anuradha",
  "Jyeshtha", "Mula", "Purva Ashadha", "Uttara Ashadha", "Shravana", "Dhanishta", "Shatabhisha",
  "Purva Bhadrapada", "Uttara Bhadrapada", "Revati",
];
const YOGAS = [
  "Vishkambha", "Priti", "Ayushman", "Saubhagya", "Shobhana", "Atiganda", "Sukarma", "Dhriti", "Shula",
  "Ganda", "Vriddhi", "Dhruva", "Vyaghata", "Harshana", "Vajra", "Siddhi", "Vyatipata", "Variyan",
  "Parigha", "Shiva", "Siddha", "Sadhya", "Shubha", "Shukla", "Brahma", "Indra", "Vaidhriti",
];
const KARANAS = ["Bava", "Balava", "Kaulava", "Taitila", "Gara", "Vanija", "Vishti"];
const VARAS = ["Ravivara (Sun)", "Somavara (Mon)", "Mangalavara (Tue)", "Budhavara (Wed)", "Guruvara (Thu)", "Shukravara (Fri)", "Shanivara (Sat)"];

// 1-based eighth-of-day slot for each weekday (Sun..Sat)
const RAHU = [8, 2, 7, 5, 6, 4, 3];
const YAMA = [5, 4, 3, 2, 1, 7, 6];

function julian(date: Date) {
  return date.getTime() / 86400000 + 2440587.5;
}

function sunLongitude(jd: number) {
  const T = (jd - 2451545) / 36525;
  const L0 = 280.46646 + 36000.76983 * T;
  const M = rad(357.52911 + 35999.05029 * T);
  const C = (1.914602 - 0.004817 * T) * Math.sin(M) + 0.019993 * Math.sin(2 * M) + 0.000289 * Math.sin(3 * M);
  return norm(L0 + C - 0.00569 - 0.00478 * Math.sin(rad(125.04 - 1934.136 * T)));
}

function moonLongitude(jd: number) {
  const T = (jd - 2451545) / 36525;
  const L = 218.3164477 + 481267.88123421 * T;
  const D = rad(297.8501921 + 445267.1114034 * T);
  const M = rad(357.5291092 + 35999.0502909 * T);
  const Mp = rad(134.9633964 + 477198.8675055 * T);
  const F = rad(93.272095 + 483202.0175233 * T);
  const s = Math.sin;
  const corr =
    6.288774 * s(Mp) + 1.274027 * s(2 * D - Mp) + 0.658314 * s(2 * D) + 0.213618 * s(2 * Mp) -
    0.185116 * s(M) - 0.114332 * s(2 * F) + 0.058793 * s(2 * D - 2 * Mp) + 0.057066 * s(2 * D - M - Mp) +
    0.053322 * s(2 * D + Mp) + 0.045758 * s(2 * D - M) - 0.040923 * s(M - Mp) - 0.03472 * s(D) -
    0.030383 * s(M + Mp) + 0.015327 * s(2 * D - 2 * F) - 0.012528 * s(Mp + 2 * F) + 0.01098 * s(Mp - 2 * F);
  return norm(L + corr);
}

function lahiri(jd: number) {
  return 23.857 + 0.013969 * ((jd - 2451545) / 365.25);
}

/** NOAA sunrise/sunset approximation. Returns UTC Dates. */
function sunTimes(year: number, month: number, day: number) {
  const dayOfYear = Math.floor((Date.UTC(year, month - 1, day) - Date.UTC(year, 0, 0)) / 86400000);
  const g = ((2 * Math.PI) / 365) * (dayOfYear - 1 + (12 - 12) / 24);
  const eqTime =
    229.18 * (0.000075 + 0.001868 * Math.cos(g) - 0.032077 * Math.sin(g) - 0.014615 * Math.cos(2 * g) - 0.040849 * Math.sin(2 * g));
  const decl =
    0.006918 - 0.399912 * Math.cos(g) + 0.070257 * Math.sin(g) - 0.006758 * Math.cos(2 * g) +
    0.000907 * Math.sin(2 * g) - 0.002697 * Math.cos(3 * g) + 0.00148 * Math.sin(3 * g);
  const cosHa = Math.cos(rad(90.833)) / (Math.cos(rad(LAT)) * Math.cos(decl)) - Math.tan(rad(LAT)) * Math.tan(decl);
  const ha = (Math.acos(Math.max(-1, Math.min(1, cosHa))) * 180) / Math.PI;
  const base = Date.UTC(year, month - 1, day);
  return {
    sunrise: new Date(base + (720 - 4 * (LON + ha) - eqTime) * 60000),
    sunset: new Date(base + (720 - 4 * (LON - ha) - eqTime) * 60000),
  };
}

const timeFmt = new Intl.DateTimeFormat("en-US", { timeZone: TZ, hour: "numeric", minute: "2-digit" });
const fmt = (d: Date) => timeFmt.format(d);

export interface Panchangam {
  dateLabel: string;
  vara: string;
  tithi: string;
  paksha: "Shukla" | "Krishna";
  nakshatra: string;
  yoga: string;
  karana: string;
  sunrise: string;
  sunset: string;
  rahuKalam: string;
  yamagandam: string;
  abhijit: string;
  isEkadashi: boolean;
  approximate: true;
}

export function getPanchangam(now: Date = new Date()): Panchangam {
  const t = easternParts(now);
  const { sunrise, sunset } = sunTimes(t.year, t.month, t.day);
  const jd = julian(sunrise);
  const sun = sunLongitude(jd);
  const moon = moonLongitude(jd);
  const ay = lahiri(jd);

  const diff = norm(moon - sun);
  const tithiIdx = Math.floor(diff / 12); // 0..29
  const paksha = tithiIdx < 15 ? "Shukla" : "Krishna";
  const within = tithiIdx % 15;
  const tithiName = within === 14 ? (paksha === "Shukla" ? "Purnima" : "Amavasya") : TITHIS[within];

  const sidMoon = norm(moon - ay);
  const sidSun = norm(sun - ay);
  const nakSize = 360 / 27;
  const nak = Math.floor(sidMoon / nakSize);
  const pada = Math.floor((sidMoon % nakSize) / (nakSize / 4)) + 1;
  const yoga = Math.floor(norm(sidMoon + sidSun) / nakSize);

  const k = Math.floor(diff / 6); // 0..59
  const karana =
    k === 0 ? "Kimstughna" : k >= 57 ? ["Shakuni", "Chatushpada", "Naga"][k - 57] : KARANAS[(k - 1) % 7];

  const dayMs = sunset.getTime() - sunrise.getTime();
  const slot = (n: number) => {
    const s = new Date(sunrise.getTime() + (dayMs / 8) * (n - 1));
    const e = new Date(sunrise.getTime() + (dayMs / 8) * n);
    return `${fmt(s)} – ${fmt(e)}`;
  };
  const noon = sunrise.getTime() + dayMs / 2;

  return {
    dateLabel: new Intl.DateTimeFormat("en-US", { timeZone: TZ, weekday: "long", month: "long", day: "numeric", year: "numeric" }).format(now),
    vara: VARAS[t.weekday],
    tithi: tithiName,
    paksha,
    nakshatra: `${NAKSHATRAS[nak]} (Pada ${pada})`,
    yoga: YOGAS[yoga],
    karana,
    sunrise: fmt(sunrise),
    sunset: fmt(sunset),
    rahuKalam: slot(RAHU[t.weekday]),
    yamagandam: slot(YAMA[t.weekday]),
    abhijit: `${fmt(new Date(noon - dayMs / 30))} – ${fmt(new Date(noon + dayMs / 30))}`,
    isEkadashi: within === 10,
    approximate: true,
  };
}
