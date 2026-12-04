/**
 * The /pricing questions. One list feeds both the FAQPage markup (layout.tsx)
 * and the visible answers (PricingQuestions.tsx), so the markup can never list
 * a question the page doesn't show. Google requires FAQ markup to match the
 * visible page; before Dec 2026, 5 of the 7 marked-up questions were missing.
 *
 * Facts are Mike's confirmed ones (Dec 2, 2026): $29–$52 per student for a
 * 30-minute lesson, books and recital fees separate, Utah only, month-to-month
 * with 30 days' notice, Utah Fits All accepted.
 *
 * `onPage: "section"` questions are answered in their own section above the
 * FAQ list (keep the wording there in step); the rest render in the list.
 */
export type PricingFaq = { q: string; a: string; onPage: "section" | "list" };

export const PRICING_FAQS: PricingFaq[] = [
  {
    q: "How much is a 30-minute piano lesson?",
    a: "A 30-minute Volz Method lesson at your house costs $29–$52 per student, depending on your city and how many students are in your home. Families with more than one student get a multi-student discount. Books and recital fees are separate from tuition.",
    onPage: "section",
  },
  {
    q: "Are 30-minute piano lessons worth it?",
    a: "For most kids, yes. A focused, engaging 30-minute lesson beats a 60-minute session that loses a child halfway through, and every Volz Method lesson ends with a practice plan for the week.",
    onPage: "section",
  },
  {
    q: "Where do your teachers drive?",
    a: "Our teachers drive to students' homes in Salt Lake, Utah and Davis counties in Utah, plus Roy and Hooper in Weber County. Our county pages list the cities teachers currently cover, and we don't teach in Idaho.",
    onPage: "list",
  },
  {
    q: "Are there any long-term contracts?",
    a: "No. Lessons are month-to-month with no long-term contract. We only ask for 30 days' notice if your family decides to stop.",
    onPage: "list",
  },
  {
    q: "Are books and recital fees included?",
    a: "No. Books and recital fees are separate from tuition, so the $29–$52 per half hour covers the lesson itself.",
    onPage: "list",
  },
  {
    q: "How do I get started?",
    a: "Book a free 15-minute call. We answer your questions, give you an exact price for your city and number of students, and if you're ready, match your child with a teacher who drives to you.",
    onPage: "list",
  },
  {
    q: "Do you accept the Utah Fits All Scholarship?",
    a: "Yes. Volz Method Piano Lessons accepts the Utah Fits All Scholarship, which can help eligible families pay for lessons.",
    onPage: "list",
  },
];
