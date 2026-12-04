import Link from "next/link";

/**
 * "We teach in Utah" box near the top of blog posts. Google's AI answers send
 * most of their Volz traffic to national blog guides (Search Console AI report,
 * Dec 2026), and the only booking prompt sat at the end of the post. This puts
 * the local offer on the first screen or two.
 *
 * It's an <aside> placed after a post's opening paragraph(s), never before
 * them: AI answers quote a page's first paragraph, which should stay the
 * post's own answer. Facts are Mike's confirmed ones; no "in-home" wording.
 */
export default function UtahCallout() {
  const link = "font-semibold text-brand-ink underline underline-offset-2 hover:no-underline";
  return (
    <aside
      aria-label="Piano lessons in Utah"
      className="not-prose my-8 rounded-2xl border border-[#ecdfce] bg-cream p-5 text-base leading-relaxed text-zinc-700 sm:p-6"
    >
      <p className="font-bold text-zinc-900">In Utah? A Volz Method teacher drives to your house.</p>
      <p className="mt-1">
        Weekly piano lessons at home in Salt Lake, Utah and Davis counties and the Ogden area, $29–$52 per student per half hour.
      </p>
      <p className="mt-2 flex flex-wrap items-center gap-x-4">
        <Link href="/areas-we-serve" className={`inline-flex min-h-11 items-center ${link}`}>
          See if we come to you
        </Link>
        <Link href="/piano-lessons-south-jordan-ut" className={`inline-flex min-h-11 items-center ${link}`}>
          South Jordan
        </Link>
        <Link href="/piano-lessons-farmington-ut" className={`inline-flex min-h-11 items-center ${link}`}>
          Farmington
        </Link>
        <Link href="/schedule-call" className={`inline-flex min-h-11 items-center ${link}`}>
          Book a free call
        </Link>
      </p>
    </aside>
  );
}

/**
 * Splits post HTML after its opening paragraphs so the callout can sit between
 * them: after the second top-level </p> (or the first, if the second comes
 * late), within the first ~2,500 characters. Returns null when there is no
 * safe top-level split point, and the caller then puts the callout first.
 */
export function splitAfterIntro(html: string): [string, string] | null {
  // Track nesting in block containers so we only split between top-level blocks.
  const re = /<\/?(div|ul|ol|table|blockquote|section|figure|details|aside|nav)\b[^>]*>|<\/p>/gi;
  let depth = 0;
  let found = 0;
  let lastEnd = -1;
  let m: RegExpExecArray | null;
  while ((m = re.exec(html))) {
    const tag = m[0].toLowerCase();
    if (tag === "</p>") {
      if (depth === 0) {
        found++;
        lastEnd = m.index + m[0].length;
        if (found === 2 || lastEnd > 1200) break;
      }
    } else if (tag.startsWith("</")) {
      depth = Math.max(0, depth - 1);
    } else if (!tag.endsWith("/>")) {
      depth++;
    }
    if (m.index > 2500) break;
  }
  if (lastEnd < 0 || lastEnd > 2500) return null;
  return [html.slice(0, lastEnd), html.slice(lastEnd)];
}
