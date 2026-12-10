/**
 * Blog index pagination, shared by the server routes and the client index.
 * Kept apart from src/lib/blog.ts so the client bundle doesn't pull in the
 * post content JSON.
 *
 * Page 1 is /blog; page N is /blog/page/N. These are real URLs with real links
 * so search engines can reach every post from the index, not just the first
 * twelve (Dec 2026: 154 of 280 pages had no links to them before this).
 */
export const BLOG_POSTS_PER_PAGE = 12;

/** The grid's id, so page links land on the posts rather than the hero. */
export const BLOG_GRID_ID = "posts";

export function blogPagePath(page: number): string {
  return page <= 1 ? "/blog" : `/blog/page/${page}`;
}

export function blogPageCount(postCount: number): number {
  return Math.max(1, Math.ceil(postCount / BLOG_POSTS_PER_PAGE));
}
