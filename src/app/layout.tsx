import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import "./globals.css";
import { AnnouncementBar } from "@/components/AnnouncementBar";
import { HoursBar } from "@/components/HoursBar";
import { TempleMasthead } from "@/components/TempleMasthead";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { MobileActionBar } from "@/components/MobileActionBar";
import { getAnnouncement } from "@/lib/cms";
import { SITE_URL, fullAddress, primaryTitle, social, temple } from "@/lib/site";

const cormorant = localFont({
  src: "./fonts/cormorant-garamond.woff2",
  weight: "400 700",
  style: "normal",
  variable: "--font-cormorant",
  display: "swap",
});

const jakarta = localFont({
  src: "./fonts/plus-jakarta-sans.woff2",
  weight: "400 800",
  style: "normal",
  variable: "--font-jakarta",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: primaryTitle, template: "%s | Sri Ranganatha Temple, Pomona NY" },
  description:
    "Sri Ranganatha Temple in Pomona, New York. Daily darshan, poojas, home priest services, festivals and online giving. No ticket system — Yatha Shakthi.",
  applicationName: "Sri Ranganatha Temple",
  alternates: { canonical: "/" },
  icons: {
    icon: "/images/logo.png?v=2",
    shortcut: "/images/logo.png?v=2",
    apple: "/images/logo.png?v=2",
  },
  openGraph: {
    type: "website",
    siteName: "Sri Ranganatha Temple",
    title: primaryTitle,
    description: "Daily darshan, poojas, festivals and online giving. No ticket system — Yatha Shakthi.",
    url: SITE_URL,
    locale: "en_US",
  },
  twitter: { card: "summary", title: primaryTitle },
  formatDetection: { telephone: true, address: true, email: true },
};

export const viewport: Viewport = {
  themeColor: "#F9F6F0",
  width: "device-width",
  initialScale: 1,
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "HinduTemple",
  name: "Sri Ranganatha Temple",
  url: SITE_URL,
  telephone: temple.phone,
  email: temple.email,
  address: {
    "@type": "PostalAddress",
    streetAddress: temple.street,
    addressLocality: temple.city,
    addressRegion: temple.state,
    postalCode: temple.zip,
    addressCountry: "US",
  },
  geo: { "@type": "GeoCoordinates", latitude: temple.geo.lat, longitude: temple.geo.lng },
  openingHoursSpecification: [
    { "@type": "OpeningHoursSpecification", dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"], opens: "08:00", closes: "12:00" },
    { "@type": "OpeningHoursSpecification", dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"], opens: "16:00", closes: "20:00" },
    { "@type": "OpeningHoursSpecification", dayOfWeek: ["Saturday", "Sunday"], opens: "08:00", closes: "20:00" },
  ],
  sameAs: [social.facebook, social.youtube, social.instagram].filter(Boolean),
  hasMap: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(fullAddress)}`,
};

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const announcement = await getAnnouncement();

  return (
    <html lang="en" className={`${cormorant.variable} ${jakarta.variable}`}>
      <body className="pb-20 md:pb-0">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-3 focus:top-3 focus:z-[100] focus:rounded-lg focus:bg-white focus:px-4 focus:py-2"
        >
          Skip to content
        </a>
        {announcement && <AnnouncementBar announcement={announcement} />}
        <HoursBar />
        <TempleMasthead />
        <SiteHeader />
        <main id="main">{children}</main>
        <SiteFooter />
        <MobileActionBar />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      </body>
    </html>
  );
}
