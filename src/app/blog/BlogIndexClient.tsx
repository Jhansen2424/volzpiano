"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef, useState, type ReactNode } from "react";
import { useInView } from "@/lib/use-in-view";
import { BLOG_GRID_ID, BLOG_POSTS_PER_PAGE, blogPagePath } from "@/lib/blog-pages";

export type IndexPost = {
  slug: string;
  title: string;
  excerpt: string;
  tag: string;
  image: string;
};

/**
 * One pagination control. With no search or tag filter the pages are real
 * URLs (/blog/page/N), so it's a link that crawlers can follow. While a
 * filter is on, the pages only exist in this component, so it's a button.
 */
function PageControl({
  target,
  linked,
  onGo,
  disabled,
  current,
  label,
  className,
  children,
}: {
  target: number;
  linked: boolean;
  onGo: (page: number) => void;
  disabled?: boolean;
  current?: boolean;
  label?: string;
  className: string;
  children: ReactNode;
}) {
  if (disabled) {
    return (
      <span aria-disabled="true" className={`${className} pointer-events-none opacity-30`}>
        {children}
      </span>
    );
  }
  const common = { "aria-label": label, "aria-current": current ? ("page" as const) : undefined, className };
  return linked ? (
    <Link href={`${blogPagePath(target)}#${BLOG_GRID_ID}`} {...common}>
      {children}
    </Link>
  ) : (
    <button type="button" onClick={() => onGo(target)} {...common}>
      {children}
    </button>
  );
}

function PostCard({ post, index }: { post: IndexPost; index: number }) {
  const [ref, visible] = useInView<HTMLDivElement>({ threshold: 0.15 });

  return (
    <div
      ref={ref}
      style={{
        opacity: visible ? 1 : 0,
        transform: visible ? "translateY(0)" : "translateY(28px)",
        transition: `all 0.6s ease-out ${index * 0.12}s`,
      }}
    >
      <Link
        href={`/${post.slug}`}
        className="group block overflow-hidden rounded-2xl border border-zinc-200 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
      >
        {post.image && (
          <div className="relative h-48 w-full overflow-hidden">
            <Image
              src={post.image}
              alt={post.title}
              fill
              // One, two or three columns inside a max-w-5xl container with
              // px-6 / sm:px-12 padding and a 2rem gap.
              sizes="(max-width: 640px) calc(100vw - 48px), (max-width: 1024px) calc(50vw - 64px), 288px"
              className="object-cover transition-transform duration-300 group-hover:scale-105"
            />
          </div>
        )}
        <div className="p-8">
          <span className="inline-block rounded-full bg-brand/10 px-3 py-1 text-xs font-bold uppercase tracking-wider text-brand-ink">
            {post.tag}
          </span>
          <h2 className="mt-4 text-xl font-extrabold text-zinc-900 transition-colors duration-200 group-hover:text-brand-ink sm:text-2xl">
            {post.title}
          </h2>
          <p className="mt-3 line-clamp-3 text-sm leading-relaxed text-zinc-500 sm:text-base">
            {post.excerpt}
          </p>
          <span className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-brand-ink">
            Read article
            <svg
              className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2.5}
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="M13 7l5 5m0 0l-5 5m5-5H6" />
            </svg>
          </span>
        </div>
      </Link>
    </div>
  );
}

export default function BlogIndexClient({
  posts,
  initialPage = 1,
}: {
  posts: IndexPost[];
  /** The page this URL shows: 1 for /blog, N for /blog/page/N. */
  initialPage?: number;
}) {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedTag, setSelectedTag] = useState<string | null>(null);
  const [page, setPage] = useState(initialPage);
  const gridRef = useRef<HTMLDivElement>(null);

  const allTags = Array.from(new Set(posts.map((p) => p.tag))).sort();

  const filtered = posts.filter((post) => {
    const matchesSearch =
      !searchTerm ||
      post.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      post.excerpt.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesTag = !selectedTag || post.tag === selectedTag;
    return matchesSearch && matchesTag;
  });

  const totalPages = Math.ceil(filtered.length / BLOG_POSTS_PER_PAGE);
  const paged = filtered.slice((page - 1) * BLOG_POSTS_PER_PAGE, page * BLOG_POSTS_PER_PAGE);
  // Unfiltered pages have their own URLs; filtered ones only exist here.
  const linked = !searchTerm && !selectedTag;

  // React 19 derived-state pattern: reset page 1 when filters change
  const [prevFilters, setPrevFilters] = useState({ searchTerm, selectedTag });
  if (prevFilters.searchTerm !== searchTerm || prevFilters.selectedTag !== selectedTag) {
    setPage(1);
    setPrevFilters({ searchTerm, selectedTag });
  }

  const goToPage = (p: number) => {
    setPage(p);
    gridRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <main>
      {/* Hero */}
      <section className="relative flex min-h-[45vh] items-center justify-center overflow-hidden bg-zinc-900 pt-24 pb-28">
        <div
          className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 h-72 w-[500px] rounded-full opacity-15 blur-[120px]"
          style={{ background: "radial-gradient(circle, #6343d4 0%, transparent 70%)" }}
        />
        <div className="relative z-[2] px-6 text-center">
          <h1
            className="text-4xl font-extrabold text-white sm:text-5xl md:text-6xl lg:text-7xl"
            style={{
              textShadow: "0 4px 24px rgba(0,0,0,0.5)",
            }}
          >
            The Volz <span className="text-brand">Blog</span>
          </h1>
          <p
            className="mx-auto mt-6 max-w-2xl text-lg text-white/60 sm:text-xl"
          >
            Tips, insights, and guides for parents navigating their child&apos;s piano journey.
          </p>
        </div>
        <div className="absolute bottom-0 left-0 z-[1] h-24 w-full bg-gradient-to-t from-white to-transparent" />
      </section>

      {/* Filter bar */}
      <section className="bg-white pb-4 pt-12">
        <div className="mx-auto max-w-5xl px-6 sm:px-12">
          <div className="flex flex-col items-start gap-4 sm:flex-row sm:items-center">
            <label htmlFor="blog-search" className="sr-only">
              Search articles
            </label>
            <input
              id="blog-search"
              type="search"
              placeholder="Search articles..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full rounded-lg border border-zinc-200 px-4 py-2.5 text-base text-zinc-700 placeholder:text-zinc-500 focus:border-accent sm:w-72 sm:py-2 sm:text-sm"
            />
            {/* Phones: one swipeable row instead of ~13 wrapped rows of chips. */}
            <div className="-mx-6 flex w-[calc(100%+3rem)] gap-2 overflow-x-auto px-6 pb-2 sm:mx-0 sm:w-auto sm:flex-wrap sm:overflow-visible sm:px-0 sm:pb-0">
              <button
                onClick={() => setSelectedTag(null)}
                aria-pressed={!selectedTag}
                className={`min-h-9 shrink-0 whitespace-nowrap rounded-full px-3 py-1 text-xs font-bold uppercase tracking-wider transition-colors sm:min-h-0 ${
                  !selectedTag
                    ? "bg-brand text-zinc-900"
                    : "bg-zinc-100 text-zinc-600 hover:bg-zinc-200"
                }`}
              >
                All
              </button>
              {allTags.map((tag) => (
                <button
                  key={tag}
                  onClick={() => setSelectedTag(tag === selectedTag ? null : tag)}
                  aria-pressed={selectedTag === tag}
                  className={`min-h-9 shrink-0 whitespace-nowrap rounded-full px-3 py-1 text-xs font-bold uppercase tracking-wider transition-colors sm:min-h-0 ${
                    tag === selectedTag
                      ? "bg-brand text-zinc-900"
                      : "bg-zinc-100 text-zinc-600 hover:bg-zinc-200"
                  }`}
                >
                  {tag}
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Posts Grid */}
      <section id={BLOG_GRID_ID} ref={gridRef} className="scroll-mt-8 bg-white py-8 sm:py-16">
        <div className="mx-auto max-w-5xl px-6 sm:px-12">
          <p className="sr-only" aria-live="polite">
            {`${filtered.length} ${filtered.length === 1 ? "article" : "articles"} found.`}
          </p>
          {filtered.length === 0 && (
            <p className="py-12 text-center text-zinc-600">No articles found.</p>
          )}
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {paged.map((post, i) => (
              <PostCard key={post.slug} post={post} index={i} />
            ))}
          </div>

          {totalPages > 1 && (
            <nav aria-label="Blog pages" className="mt-12 flex items-center justify-center gap-1 sm:gap-2">
              <PageControl
                target={page - 1}
                linked={linked}
                onGo={goToPage}
                disabled={page === 1}
                className="whitespace-nowrap rounded-lg px-2 py-2.5 text-sm font-semibold text-zinc-500 transition-colors hover:bg-zinc-100 sm:px-3 sm:py-2"
              >
                <span aria-hidden="true">← </span>Prev
              </PageControl>
              {Array.from({ length: totalPages }, (_, i) => i + 1)
                .filter((p) => p === 1 || p === totalPages || Math.abs(p - page) <= 2)
                .reduce<(number | "dots")[]>((acc, p, idx, arr) => {
                  if (idx > 0 && p - (arr[idx - 1] as number) > 1) acc.push("dots");
                  acc.push(p);
                  return acc;
                }, [])
                .map((item, idx) =>
                  item === "dots" ? (
                    <span key={`dots-${idx}`} aria-hidden="true" className="px-1 text-zinc-500">
                      …
                    </span>
                  ) : (
                    <PageControl
                      key={item}
                      target={item}
                      linked={linked}
                      onGo={goToPage}
                      label={`Page ${item}`}
                      current={item === page}
                      className={`min-w-10 rounded-lg px-2 py-2.5 text-center text-sm font-semibold transition-colors sm:min-w-[2.25rem] sm:px-3 sm:py-2 ${
                        item === page
                          ? "bg-brand text-zinc-900 shadow-sm"
                          : "text-zinc-600 hover:bg-zinc-100"
                      }`}
                    >
                      {item}
                    </PageControl>
                  )
                )}
              <PageControl
                target={page + 1}
                linked={linked}
                onGo={goToPage}
                disabled={page === totalPages}
                className="whitespace-nowrap rounded-lg px-2 py-2.5 text-sm font-semibold text-zinc-500 transition-colors hover:bg-zinc-100 sm:px-3 sm:py-2"
              >
                Next<span aria-hidden="true"> →</span>
              </PageControl>
            </nav>
          )}
        </div>
      </section>
    </main>
  );
}
