import type { Metadata } from "next";
import { serializeJsonLd } from "@/lib/json-ld";
import { SITE_URL, OG_IMAGES } from "@/lib/site";
import { SERVICE_AREAS } from "@/lib/areas";
import { PRICING_FAQS } from "./pricingFaqs";
const TITLE = "How It Works & Pricing";
const DESCRIPTION =
  "How Volz Method piano lessons at your house work and what they cost: $29–$52 per student per half hour, multi-student discounts, and no long-term contract.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: "/pricing" },
  openGraph: {
    title: `${TITLE} | Volz Method Piano Lessons`,
    description: DESCRIPTION,
    url: "/pricing",
    type: "article",
    images: OG_IMAGES,
  },
  twitter: {
    card: "summary_large_image",
    title: `${TITLE} | Volz Method Piano Lessons`,
    description: DESCRIPTION,
  },
};

// Built from the same list the page renders, so markup and page always match.
const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: PRICING_FAQS.map((f) => ({
    "@type": "Question",
    name: f.q,
    acceptedAnswer: { "@type": "Answer", text: f.a },
  })),
};

const serviceJsonLd = {
  "@context": "https://schema.org",
  "@type": "Service",
  serviceType: "In-home piano lessons",
  provider: { "@id": `${SITE_URL}/#organization` },
  areaServed: [
    { "@type": "State", name: "Utah" },
    ...SERVICE_AREAS.map((a) => ({ "@type": "AdministrativeArea", name: `${a.county}, Utah` })),
  ],
  offers: {
    "@type": "AggregateOffer",
    priceCurrency: "USD",
    lowPrice: "29",
    highPrice: "52",
    offerCount: "1",
    description: "Half-hour in-home piano lesson",
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(faqJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(serviceJsonLd) }}
      />
      {children}
    </>
  );
}
