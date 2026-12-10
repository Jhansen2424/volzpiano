/**
 * "Keep reading" links at the end of each post. They used to point every post
 * at the newest three in its category, so a few posts got all the links and
 * over half the site had none pointing at it (Dec 2026 crawl: 154 of 280).
 */
import { getPublishedPosts, getRelatedPosts } from "@/lib/blog";
import { REDIRECTED_SLUGS } from "@/lib/redirects";

describe("getRelatedPosts", () => {
  const posts = getPublishedPosts();

  it("gives every post three other, listed posts", () => {
    for (const post of posts) {
      const related = getRelatedPosts(post);
      expect({ slug: post.slug, n: related.length }).toEqual({ slug: post.slug, n: 3 });
      expect(related.map((r) => r.slug)).not.toContain(post.slug);
      expect(new Set(related.map((r) => r.slug)).size).toBe(3);
      for (const r of related) expect(REDIRECTED_SLUGS.has(r.slug)).toBe(false);
    }
  });

  it("links to every post from at least one other post", () => {
    const linked = new Set(posts.flatMap((p) => getRelatedPosts(p).map((r) => r.slug)));
    const missing = posts.filter((p) => !linked.has(p.slug)).map((p) => p.slug);
    expect(missing).toEqual([]);
  });

  it("prefers posts from the same category", () => {
    const sizes = new Map<string, number>();
    for (const p of posts) sizes.set(p.category, (sizes.get(p.category) ?? 0) + 1);
    const post = posts.find((p) => (sizes.get(p.category) ?? 0) >= 4)!;
    expect(getRelatedPosts(post).every((r) => r.category === post.category)).toBe(true);
  });
});
