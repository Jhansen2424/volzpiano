import type { Metadata } from "next";
import { OG_IMAGES } from "@/lib/site";

const TITLE = "About Us";
const DESCRIPTION =
  "Volz Method Piano Lessons was founded in 2018 by Michael Volz, who taught piano privately for 15 years. His teachers drive to Utah families' homes and teach the four-pillar Volz Method.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: "/about-us" },
  openGraph: {
    title: `${TITLE} | Volz Method Piano Lessons`,
    description: DESCRIPTION,
    url: "/about-us",
    type: "website",
    images: OG_IMAGES,
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
