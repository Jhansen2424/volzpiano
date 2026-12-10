import type { Metadata } from "next";
import { notFound, permanentRedirect } from "next/navigation";
import BlogIndexClient from "../../BlogIndexClient";
import { getIndexPosts } from "../../index-posts";
import { blogPageCount, blogPagePath } from "@/lib/blog-pages";
import { OG_IMAGES } from "@/lib/site";

// Same hourly refresh as /blog, so pages shift as scheduled posts go live.
export const revalidate = 3600;
export const dynamicParams = true;

export function generateStaticParams() {
  const pages = blogPageCount(getIndexPosts().length);
  return Array.from({ length: pages - 1 }, (_, i) => ({ page: String(i + 2) }));
}

/** "2" → 2; anything else (0, 1.5, 02, abc) → null. */
function parsePage(raw: string): number | null {
  return /^[1-9]\d*$/.test(raw) ? Number(raw) : null;
}

export async function generateMetadata({ params }: { params: Promise<{ page: string }> }): Promise<Metadata> {
  const n = parsePage((await params).page);
  if (!n) return {};
  // Absolute: the blog layout's plain "Blog" title stops the site's title
  // template from reaching this segment.
  const title = `Blog, page ${n} | Volz Method Piano Lessons`;
  const description = `Page ${n} of the Volz Piano blog: tips and guides for parents on piano lessons, practice and motivation.`;
  const path = blogPagePath(n);
  return {
    title: { absolute: title },
    description,
    // Each page is its own page of links, so it's canonical to itself, not /blog.
    alternates: { canonical: path },
    openGraph: { title, description, url: path, type: "website", images: OG_IMAGES },
    twitter: { card: "summary_large_image", title, description },
  };
}

export default async function BlogIndexPageN({ params }: { params: Promise<{ page: string }> }) {
  const n = parsePage((await params).page);
  if (!n) notFound();
  if (n === 1) permanentRedirect("/blog");
  const posts = getIndexPosts();
  if (n > blogPageCount(posts.length)) notFound();
  return <BlogIndexClient posts={posts} initialPage={n} />;
}
