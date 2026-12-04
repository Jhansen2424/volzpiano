import type { Metadata } from "next";
import { OG_IMAGES } from "@/lib/site";

const TITLE = "Our Piano Teachers";
const DESCRIPTION =
  "Meet the Volz Method piano teachers who drive to your house in Salt Lake, Davis and Utah counties and the Ogden area. Bios in their own words, plus Google reviews.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: "/our-teachers" },
  openGraph: {
    title: `${TITLE} | Volz Method Piano Lessons`,
    description: DESCRIPTION,
    url: "/our-teachers",
    type: "website",
    images: OG_IMAGES,
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
