/**
 * WordPress-style "autop" for imported blog posts.
 *
 * About 140 of the posts imported from WordPress store their paragraphs as
 * plain text separated by blank lines, with no <p> tags (WordPress added those
 * at render time). Rendered as-is, a whole post ran together into one block of
 * text: hard to read, and no clean paragraphs for Google's AI answers to quote
 * (the top page in the Search Console AI report was one of them, Dec 2026).
 *
 * This wraps each blank-line-separated chunk of loose text in <p>, leaving
 * anything that already starts with a block element alone, and never wraps
 * text that sits inside an open list, table, quote or div.
 */
const BLOCK_START =
  /^<(h[1-6]|p|ul|ol|li|dl|dt|dd|div|table|thead|tbody|tfoot|tr|td|th|blockquote|figure|figcaption|pre|section|hr|details|summary|iframe|img|nav|aside|form|!--)\b/i;
const CONTAINER = /<(\/?)(ul|ol|dl|table|blockquote|div|figure|details|pre)\b[^>]*>/gi;

export function autoParagraphs(html: string): string {
  if (!/\n\s*\n/.test(html)) return html;
  let depth = 0;
  return html
    .split(/\n\s*\n/)
    .map((chunk) => {
      const t = chunk.trim();
      if (!t) return "";
      const wrap = depth === 0 && !BLOCK_START.test(t);
      // Update container depth with this chunk's own open/close tags.
      for (const m of t.matchAll(CONTAINER)) depth = Math.max(0, depth + (m[1] ? -1 : 1));
      return wrap ? `<p>${t}</p>` : t;
    })
    .join("\n\n");
}
