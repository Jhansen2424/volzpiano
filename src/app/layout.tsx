import type { Metadata } from "next";
import { Inter } from "next/font/google";
import Script from "next/script";
import { preconnect } from "react-dom";
import "./globals.css";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import { MOTION_INIT_SCRIPT } from "@/lib/motion-init";
import { serializeJsonLd } from "@/lib/json-ld";
import { SERVICE_AREAS } from "@/lib/areas";
import { FOUNDER_REF, FOUNDING_YEAR } from "@/lib/founder";
import {
  SITE_URL,
  OG_IMAGE,
  OG_IMAGES,
  RATING,
  REVIEW_COUNT,
  GA_ID,
  SOCIAL_PROFILES,
} from "@/lib/site";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Volz Method Piano Lessons | We Drive to You",
    template: "%s | Volz Method Piano Lessons",
  },
  // Wording from Mike Volz (Dec 1, 2026): keep "in-home piano lessons" out of
  // the Google listing so families see right away that we drive to them.
  description:
    "We drive to your house to teach your kids piano. We serve families across Salt Lake, Utah, and Davis counties. From $29 per half hour.",
  applicationName: "Volz Method Piano Lessons",
  authors: [{ name: "Volz Method Piano Lessons" }],
  generator: "Next.js",
  keywords: [
    "in-home piano lessons",
    "piano lessons Utah",
    "piano lessons Salt Lake County",
    "piano lessons Utah County",
    "kids piano lessons",
    "piano teacher comes to you",
    "Volz Method",
    "mobile piano lessons",
    "private piano lessons",
    "Utah Fits All Scholarship piano",
  ],
  category: "Education",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: SITE_URL,
    siteName: "Volz Method Piano Lessons",
    title: "Volz Method Piano Lessons | We Drive to You",
    description:
      "We drive to your house to teach your kids piano. We serve families across Salt Lake, Utah, and Davis counties. From $29 per half hour.",
    images: OG_IMAGES,
  },
  twitter: {
    card: "summary_large_image",
    title: "Volz Method Piano Lessons | We Drive to You",
    description:
      "We drive to your house to teach your kids piano. We serve families across Salt Lake, Utah, and Davis counties. From $29 per half hour.",
    images: [OG_IMAGE.url],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  icons: {
    icon: "/icon.svg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const organizationJsonLd = {
    "@context": "https://schema.org",
    "@type": ["MusicSchool", "LocalBusiness"],
    "@id": `${SITE_URL}/#organization`,
    name: "Volz Method Piano Lessons",
    alternateName: "Volz Piano",
    url: SITE_URL,
    logo: `${SITE_URL}/icon.svg`,
    foundingDate: FOUNDING_YEAR,
    founder: FOUNDER_REF,
    image: `${SITE_URL}${OG_IMAGE.url}`,
    description:
      "In-home piano lessons across Utah. The Volz Method tailors every lesson to how each child naturally learns — reading, composing, hearing, and arranging.",
    areaServed: [
      { "@type": "State", name: "Utah" },
      ...SERVICE_AREAS.map((a) => ({ "@type": "AdministrativeArea", name: `${a.county}, Utah` })),
    ],
    serviceType: "In-home piano lessons",
    priceRange: "$29–$52 per half hour",
    makesOffer: {
      "@type": "Offer",
      priceCurrency: "USD",
      priceSpecification: {
        "@type": "PriceSpecification",
        minPrice: "29",
        maxPrice: "52",
        priceCurrency: "USD",
        unitText: "per half hour",
      },
      description:
        "In-home piano lesson, half hour. Multi-student discounts available.",
    },
    sameAs: SOCIAL_PROFILES.map((p) => p.url),
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: RATING,
      bestRating: "5",
      ratingCount: REVIEW_COUNT,
    },
  };

  // The Google Ads tag (below) contacts these on every page; warming the
  // connections early saves ~0.25-0.3s on mobile (Lighthouse, Oct 2026).
  preconnect("https://www.googletagmanager.com");
  preconnect("https://googleads.g.doubleclick.net");
  preconnect("https://www.google.com");

  return (
    // suppressHydrationWarning: MOTION_INIT_SCRIPT sets data-motion on <html>
    // before React hydrates, on purpose. This silences only <html>'s own
    // attributes; mismatches anywhere else still warn.
    <html lang="en" suppressHydrationWarning>
      <body className={`${inter.variable} antialiased`}>
        {/* Apply the saved / OS reduced-motion preference before first paint. */}
        <script dangerouslySetInnerHTML={{ __html: MOTION_INIT_SCRIPT }} />
        {/* WCAG 2.4.1: first focusable element lets keyboard users jump past the nav. */}
        <a href="#main-content" className="skip-link">
          Skip to main content
        </a>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: serializeJsonLd(organizationJsonLd) }}
        />
        <Navbar />
        <div id="main-content" tabIndex={-1}>
          {children}
        </div>
        <Footer />
        {/* Google Ads base tag — must load on EVERY page, not just /thank-you.
            Ad clicks land on the homepage or /ppc-b-test with a ?gclid= param;
            the base tag stores it in the _gcl_aw cookie. Without that capture
            the conversion fired later on /thank-you has nothing to attribute
            to, which is exactly how tracking silently died in April 2026. */}
        <Script
          src="https://www.googletagmanager.com/gtag/js?id=AW-755139969"
          strategy="afterInteractive"
        />
        <Script id="google-ads-base" strategy="afterInteractive">
          {`window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('js', new Date());
gtag('config', 'AW-755139969');${
            GA_ID ? `\ngtag('config', '${GA_ID}');` : ""
          }`}
        </Script>
      </body>
    </html>
  );
}
