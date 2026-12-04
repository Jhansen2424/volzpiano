/**
 * City landing pages. Mike asked (Dec 2, 2026) to aim student marketing only
 * at South Jordan and Farmington, where teachers have open spots, so these two
 * cities get their own pages (Search Console showed no visibility there at
 * all). Facts come only from the owner: price, training, billing, Utah Fits
 * All, and each teacher's own city list (src/lib/teachers.ts). Don't add
 * claims he hasn't confirmed.
 *
 * Wording note: Mike prefers "we drive to your house" over "in-home piano
 * lessons" in anything Google shows, so titles and descriptions avoid it.
 */
import type { AreaFaq } from "@/lib/areas";

export type CityPage = {
  slug: string;
  city: string;
  county: string;
  /** The county page this city belongs to. */
  areaSlug: string;
  /** Teacher featured on the page (slug in src/lib/teachers.ts). */
  teacherSlug: string;
  /** Closest cities the same teacher covers, for the short answer (max 4). */
  neighbors: string[];
  metaTitle: string;
  metaDescription: string;
  heroLine: string;
  local: string[];
  faqs: AreaFaq[];
};

const PRICE_LINE =
  "Lessons are $29–$52 per student for a 30-minute lesson, depending on how many children take lessons. Books and recital fees are separate from tuition, billing is month-to-month, and we accept the Utah Fits All Scholarship.";

export const CITY_PAGES: CityPage[] = [
  {
    slug: "piano-lessons-south-jordan-ut",
    city: "South Jordan",
    county: "Salt Lake County",
    areaSlug: "piano-lessons-salt-lake-county",
    teacherSlug: "ava-collette",
    neighbors: ["Riverton", "West Jordan", "Herriman", "Bluffdale"],
    metaTitle: "South Jordan Piano Lessons | We Drive to You | Volz Piano",
    metaDescription:
      "A Volz Method piano teacher drives to your house in South Jordan and nearby Riverton, Herriman, Bluffdale and West Jordan. From $29 per half hour.",
    heroLine:
      "A Volz Method teacher drives to your house in South Jordan every week, so your child learns on the piano they practice on every day. No studio, no waiting room.",
    local: [
      "South Jordan families don't have to drive anywhere for piano. Your teacher comes to your house at the same time each week, whether you live in Daybreak or anywhere else in the city. If two or more children take lessons, they can go back-to-back in one visit, and multi-student discounts apply.",
      "Lessons follow the Volz Method. Every child learns to read music, and the teacher builds on what your child does best: reading, composing, playing by ear, or arranging the songs they already love. Every Volz Method teacher trains for three months in the method, and your child keeps the same teacher week after week.",
      PRICE_LINE,
    ],
    faqs: [
      {
        q: "Do you offer piano lessons in South Jordan?",
        a: "Yes. A Volz Method teacher drives to homes in South Jordan, including Daybreak, as well as nearby Riverton, Herriman, Bluffdale and West Jordan. Book a free 15-minute call to find a weekly time that works for your family.",
      },
      {
        q: "Who teaches piano in South Jordan?",
        a: "Ava Collette teaches Volz Method lessons in South Jordan and the cities around it. Ava's bio, written by Ava, and a parent's Google review are on our teachers page.",
      },
      {
        q: "How much are piano lessons in South Jordan?",
        a: "$29–$52 per student for a 30-minute lesson, depending on how many children take lessons. Books and recital fees are separate from tuition. You'll get your exact price on the free call.",
      },
      {
        q: "Can we use the Utah Fits All Scholarship?",
        a: "Yes. Volz Method accepts the Utah Fits All Scholarship. Mention it on your call and we'll walk you through what you need.",
      },
    ],
  },
  {
    slug: "piano-lessons-farmington-ut",
    city: "Farmington",
    county: "Davis County",
    areaSlug: "piano-lessons-davis-county",
    teacherSlug: "mason-hare",
    neighbors: ["Kaysville", "Centerville", "Fruit Heights", "Bountiful"],
    metaTitle: "Farmington, UT Piano Lessons | We Drive to You | Volz Piano",
    metaDescription:
      "A Volz Method piano teacher drives to your house in Farmington and nearby Kaysville, Centerville, Fruit Heights and Layton. From $29 per half hour.",
    heroLine:
      "A Volz Method teacher drives to your house in Farmington every week, so your child learns on the piano they practice on every day. No studio, no waiting room.",
    local: [
      "Farmington families don't have to fit a studio drive into the week. Your teacher comes to your house at the same time each week, and the same teacher also covers Kaysville, Centerville, Fruit Heights, Bountiful and Layton. If two or more children take lessons, they can go back-to-back in one visit, and multi-student discounts apply.",
      "Lessons follow the Volz Method. Every child learns to read music, and the teacher builds on what your child does best: reading, composing, playing by ear, or arranging the songs they already love. Every Volz Method teacher trains for three months in the method, and your child keeps the same teacher week after week.",
      PRICE_LINE,
    ],
    faqs: [
      {
        q: "Do you offer piano lessons in Farmington, Utah?",
        a: "Yes. A Volz Method teacher drives to homes in Farmington, plus nearby Kaysville, Centerville, Fruit Heights, Bountiful and Layton. Book a free 15-minute call to find a weekly time that works for your family.",
      },
      {
        q: "Who teaches piano in Farmington?",
        a: "Mason Hare teaches Volz Method lessons in Farmington and across Davis County. Mason's bio, written by Mason, and a parent's Google review are on our teachers page.",
      },
      {
        q: "How much are piano lessons in Farmington?",
        a: "$29–$52 per student for a 30-minute lesson, depending on how many children take lessons. Books and recital fees are separate from tuition. You'll get your exact price on the free call.",
      },
      {
        q: "Can we use the Utah Fits All Scholarship?",
        a: "Yes. Volz Method accepts the Utah Fits All Scholarship. Mention it on your call and we'll walk you through what you need.",
      },
    ],
  },
];

export function getCityPage(slug: string): CityPage {
  const page = CITY_PAGES.find((c) => c.slug === slug);
  if (!page) throw new Error(`Unknown city page: ${slug}`);
  return page;
}

/** The city page for a city name, if one exists (used to link city lists). */
export function cityPageFor(city: string): CityPage | undefined {
  return CITY_PAGES.find((c) => c.city === city);
}
