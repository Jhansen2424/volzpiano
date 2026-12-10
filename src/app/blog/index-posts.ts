import type { IndexPost } from "./BlogIndexClient";
import { getPublishedPosts } from "@/lib/blog";

/** The cards the blog index shows, shared by /blog and /blog/page/N. */
export function getIndexPosts(): IndexPost[] {
  return getPublishedPosts().map((p) => ({
    slug: p.slug,
    title: p.title,
    excerpt: p.description,
    tag: p.category,
    image: p.image,
  }));
}
