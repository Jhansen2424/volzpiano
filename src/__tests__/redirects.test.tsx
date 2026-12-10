/**
 * Guards the permanent redirects in src/lib/redirects.ts (wired up in
 * next.config.ts).
 *
 * Next.js runs redirects before it looks at pages, so a redirect whose source
 * matches a live route would silently replace that page. These tests make sure
 * every redirect points at a real page, never shadows one, and that posts folded
 * into a landing page drop out of the blog listings.
 */
import fs from "fs";
import path from "path";
import csvPosts from "@/content/blog-posts.json";
import extraPosts from "@/content/blog-posts-extra.json";
import { getPublishedPosts } from "@/lib/blog";
import {
  CONSOLIDATED_POST_REDIRECTS,
  DUPLICATE_POST_REDIRECTS,
  GOOGLE_REVIEW_URL,
  LEGACY_CITY_REDIRECTS,
  LEGACY_PAGE_REDIRECTS,
  nextRedirects,
} from "@/lib/redirects";

const APP_DIR = path.join(process.cwd(), "src", "app");

function routeExists(urlPath: string): boolean {
  if (urlPath === "/") return fs.existsSync(path.join(APP_DIR, "page.tsx"));
  return fs.existsSync(path.join(APP_DIR, urlPath.replace(/^\//, ""), "page.tsx"));
}

const allPostSlugs = new Set(
  [...(csvPosts as { slug: string }[]), ...(extraPosts as { slug: string }[])].map((p) => p.slug)
);

describe("permanent redirects", () => {
  const redirects = nextRedirects();

  it("internal redirects are permanent and point at a page that exists", () => {
    const listed = new Set(getPublishedPosts().map((p) => `/${p.slug}`));
    for (const r of redirects.filter((x) => x.destination.startsWith("/"))) {
      expect(r.permanent).toBe(true);
      const ok = routeExists(r.destination) || listed.has(r.destination);
      expect({ source: r.source, ok }).toEqual({ source: r.source, ok: true });
    }
  });

  it("/review is a temporary redirect to the Google review form", () => {
    const review = redirects.find((r) => r.source === "/review");
    expect(review?.permanent).toBe(false);
    expect(review?.destination).toBe(GOOGLE_REVIEW_URL);
    expect(GOOGLE_REVIEW_URL).toMatch(/^https:\/\/search\.google\.com\/local\/writereview\?placeid=ChIJ/);
    // The only redirect that leaves the site.
    expect(redirects.filter((r) => !r.destination.startsWith("/"))).toHaveLength(1);
  });

  it("never shadow a live page route", () => {
    for (const r of redirects) {
      if (r.source.includes(":")) continue; // pattern sources (/job/:path*) have no page dir
      expect({ source: r.source, shadows: routeExists(r.source) }).toEqual({ source: r.source, shadows: false });
    }
  });

  it("only shadow blog posts that were deliberately consolidated", () => {
    const consolidated = new Set([
      ...Object.keys(CONSOLIDATED_POST_REDIRECTS),
      ...Object.keys(DUPLICATE_POST_REDIRECTS),
    ]);
    const legacy = [...Object.keys(LEGACY_CITY_REDIRECTS), ...Object.keys(LEGACY_PAGE_REDIRECTS)];
    for (const slug of legacy) expect({ slug, isPost: allPostSlugs.has(slug) }).toEqual({ slug, isPost: false });
    for (const slug of consolidated) expect({ slug, isPost: allPostSlugs.has(slug) }).toEqual({ slug, isPost: true });
  });

  // 23 legacy WordPress city URLs: 22 redirect to their county page, and
  // /piano-lessons-south-jordan-ut is a live city page again (Dec 2026).
  it("cover the 22 legacy WordPress city pages that don't have their own page", () => {
    expect(Object.keys(LEGACY_CITY_REDIRECTS)).toHaveLength(22);
    expect(LEGACY_CITY_REDIRECTS).not.toHaveProperty("piano-lessons-south-jordan-ut");
  });

  it("hide consolidated posts from the blog index and related posts", () => {
    const listed = new Set(getPublishedPosts().map((p) => p.slug));
    for (const slug of Object.keys(CONSOLIDATED_POST_REDIRECTS)) {
      expect({ slug, listed: listed.has(slug) }).toEqual({ slug, listed: false });
    }
  });

  it("send each WordPress \"-2\" duplicate post to its original", () => {
    expect(Object.keys(DUPLICATE_POST_REDIRECTS)).toHaveLength(4);
    const listed = new Set(getPublishedPosts().map((p) => p.slug));
    for (const [dup, dest] of Object.entries(DUPLICATE_POST_REDIRECTS)) {
      expect(dup).toBe(`${dest.slice(1)}-2`);
      expect({ dup, listed: listed.has(dup) }).toEqual({ dup, listed: false });
      expect({ dest, listed: listed.has(dest.slice(1)) }).toEqual({ dest, listed: true });
    }
  });
});
