import { RATING, REVIEW_COUNT, SITE_URL } from "@/lib/site";

/**
 * The founder, Michael Volz. Bio, origin story and headshot are his own, sent
 * by email on Dec 2, 2026 for the About page and as the byline on blog posts.
 * Keep the bio verbatim; ask him before editing it.
 *
 * FOUNDER_PERSON is the one schema.org Person for him: the About page renders
 * it in full, the business schema names him as founder, and every blog post
 * names him as author, all by the same @id so Google ties them together.
 */
export const FOUNDER_NAME = "Michael Volz";
export const FOUNDING_YEAR = "2018";
export const FOUNDER_ANCHOR = "michael-volz";
export const FOUNDER_URL = `${SITE_URL}/about-us#${FOUNDER_ANCHOR}`;
export const FOUNDER_ID = FOUNDER_URL;

/** 480×480 square crop of the portrait from his piano photo shoot (sent Dec 2,
 *  replacing the small LinkedIn headshot). New filename so image caches can't
 *  keep serving the old one. */
export const FOUNDER_PHOTO = "/michael-volz-portrait.jpg";

export const FOUNDER_BIO: string[] = [
  "Michael Volz taught piano privately for 15 years before founding Volz Method Piano Lessons in 2018. A classically trained pianist and accompanist, he began exploring what his students could do beyond reading sheet music. Some could hear a favorite song and pick it out on the keys. Others had a gift for composing their own melodies. Still others excelled at arranging songs, changing the chords or rhythm to make a familiar tune their own. When Michael built lessons around what each student did best, he saw them improve much faster at the piano. That discovery became the foundation of the Volz Method.",
  "Today, Michael trains teachers across Utah to recognize those strengths. They drive to each family’s house, teach every student to read music, and help kids play the songs they love.",
];

/** From a script he wrote in 2013, when the business was Fun Piano Lessons. */
export const FOUNDER_QUOTE =
  "I want to make piano lessons fun for all, so that every student is motivated to practice.";

/**
 * Who Volz is, in one quotable paragraph (~55 words) for the homepage and the
 * About page. AI answers describe a business from text like this; keep it to
 * confirmed facts only.
 */
export const ORG_SUMMARY = `Volz Method Piano Lessons is a Utah piano school founded in ${FOUNDING_YEAR} by ${FOUNDER_NAME}. Our teachers drive to families' homes in Salt Lake, Utah and Davis counties and the Ogden area for weekly private lessons built on the Volz Method: reading, composing, playing by ear and arranging. Lessons are $29–$52 per student per half hour, rated ${RATING} stars across ${REVIEW_COUNT} Google reviews.`;

/** Short reference used wherever a page names him (author, founder). */
export const FOUNDER_REF = {
  "@type": "Person",
  "@id": FOUNDER_ID,
  name: FOUNDER_NAME,
  url: FOUNDER_URL,
} as const;

/** The full Person, rendered once, on the About page. */
export const FOUNDER_PERSON = {
  "@context": "https://schema.org",
  ...FOUNDER_REF,
  jobTitle: "Founder",
  image: `${SITE_URL}${FOUNDER_PHOTO}`,
  description: FOUNDER_BIO[0],
  worksFor: { "@id": `${SITE_URL}/#organization` },
  knowsAbout: ["Piano", "Piano teaching", "Music composition", "Music arranging", "Playing by ear"],
};
