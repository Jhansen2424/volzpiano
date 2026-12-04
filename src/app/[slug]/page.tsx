import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { sanitizePostHtml } from "@/lib/sanitize";
import { autoParagraphs } from "@/lib/autop";
import AnimatedSection from "@/app/components/AnimatedSection";
import { SERVICE_AREAS } from "@/lib/areas";
import { getAllPublishedSlugs, getPostBySlug, getPublishedPosts } from "@/lib/blog";
import { FOUNDER_NAME } from "@/lib/founder";
import UtahCallout, { splitAfterIntro } from "@/app/components/UtahCallout";

// Re-render at most once per hour. Combined with `dynamicParams = true`,
// scheduled posts go live within an hour of their publishDate without a
// redeploy (Vercel ISR).
export const revalidate = 3600;
export const dynamicParams = true;

export function generateStaticParams() {
  // Pre-render every currently-published post at build time. New posts
  // (publishDate in the future) get rendered on-demand once their date
  // passes — courtesy of dynamicParams = true.
  return getAllPublishedSlugs().map((slug) => ({ slug }));
}

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) notFound();

  // Sanitize server-side before rendering. sanitize-html is bundled normally;
  // see src/lib/sanitize.ts for why this route must not depend on jsdom.
  const sanitizedHtml = sanitizePostHtml(autoParagraphs(post.content));
  // The Utah box goes after the opening paragraph(s), never before them.
  const split = splitAfterIntro(sanitizedHtml);

  // Related posts for internal linking — prefer the same category, then fill
  // with the most recent others. Every post (including the legacy imports that
  // have no in-body links) gets internal links to peers + key pages this way.
  const others = getPublishedPosts().filter((p) => p.slug !== post.slug);
  const related = [
    ...others.filter((p) => p.category === post.category),
    ...others.filter((p) => p.category !== post.category),
  ].slice(0, 3);

  return (
    <main>
      {/* Hero */}
      <section className="relative flex min-h-[45vh] items-center justify-center overflow-hidden bg-zinc-900 pt-24 pb-28">
        <div
          className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 h-72 w-[500px] rounded-full opacity-15 blur-[120px]"
          style={{
            background: "radial-gradient(circle, #6343d4 0%, transparent 70%)",
          }}
        />
        <div className="relative z-[2] text-center px-6">
          <nav
            aria-label="Breadcrumb"
            className="mb-5 flex items-center justify-center gap-2 text-xs font-medium text-white/75"
          >
            <Link href="/" className="-my-3 inline-block py-3 hover:text-white">Home</Link>
            <span aria-hidden>/</span>
            <Link href="/blog" className="-my-3 inline-block py-3 hover:text-white">Blog</Link>
            <span aria-hidden>/</span>
            <span className="text-white" aria-current="page">{post.category}</span>
          </nav>
          <span className="inline-block rounded-full bg-brand/20 px-4 py-1 text-xs font-bold uppercase tracking-wider text-brand mb-6">
            {post.category}
          </span>
          <h1
            className="text-4xl font-extrabold text-white sm:text-5xl lg:text-6xl max-w-4xl mx-auto"
            style={{ textShadow: "0 4px 24px rgba(0,0,0,0.5)" }}
          >
            {post.title}
          </h1>
          <p className="mt-4 text-sm text-white/60">
            By{" "}
            <Link href="/about-us#michael-volz" className="font-semibold text-white/85 hover:text-white hover:underline">
              {FOUNDER_NAME}
            </Link>
            {post.formattedDate && <> &middot; {post.formattedDate}</>}
          </p>
        </div>
        <div className="absolute bottom-0 left-0 w-full h-24 bg-gradient-to-t from-white to-transparent z-[1]" />
      </section>

      {/* Featured Image */}
      {post.image && (
        <div className="relative mx-auto max-w-4xl px-6 -mt-12 z-10 sm:px-12">
          <AnimatedSection>
            <div className="relative overflow-hidden rounded-2xl shadow-2xl h-64 sm:h-80 lg:h-96">
              <Image
                src={post.image}
                alt={`Featured image for ${post.title}`}
                fill
                priority
                sizes="(max-width: 768px) 100vw, (max-width: 1024px) 80vw, 1024px"
                className="object-cover"
              />
            </div>
          </AnimatedSection>
        </div>
      )}

      {/* Content */}
      <section className="bg-white py-16 sm:py-24">
        <div className="mx-auto max-w-3xl px-6 sm:px-12">
          <AnimatedSection>
            <article
              className="prose prose-zinc prose-lg max-w-none
                prose-headings:font-extrabold prose-headings:text-zinc-900
                prose-h2:text-2xl prose-h2:sm:text-3xl prose-h2:mt-12 prose-h2:mb-4 prose-h2:border-l-4 prose-h2:border-brand prose-h2:pl-4
                prose-h3:text-xl prose-h3:mt-8 prose-h3:mb-3
                prose-p:text-zinc-600 prose-p:leading-relaxed
                prose-a:text-brand-ink prose-a:font-semibold prose-a:underline prose-a:underline-offset-2 hover:prose-a:no-underline
                prose-strong:text-zinc-800
                prose-ul:text-zinc-600 prose-ol:text-zinc-600
                prose-li:marker:text-brand
                prose-img:rounded-xl prose-img:shadow-md"
            >
              {split ? (
                <>
                  <div dangerouslySetInnerHTML={{ __html: split[0] }} />
                  <UtahCallout />
                  <div dangerouslySetInnerHTML={{ __html: split[1] }} />
                </>
              ) : (
                <>
                  <UtahCallout />
                  <div dangerouslySetInnerHTML={{ __html: sanitizedHtml }} />
                </>
              )}
            </article>
          </AnimatedSection>

          {/* End-of-article CTA — conversion + internal link on every post */}
          <AnimatedSection delay={0.15}>
            <div className="mt-14 overflow-hidden rounded-2xl bg-zinc-900 p-8 text-center sm:p-10">
              <h2 className="text-2xl font-extrabold text-white sm:text-3xl">
                Ready to get your child started with piano?
              </h2>
              <p className="mx-auto mt-3 max-w-xl text-white/60">
                Volz Method lessons are in-home and one-on-one across Utah. Book a
                free 15-minute call and we&rsquo;ll find the right fit for your family.
              </p>
              <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
                <Link
                  href="/schedule-call"
                  className="inline-flex items-center gap-2 rounded-full bg-cta px-8 py-4 text-base font-bold text-white transition-all hover:bg-cta-hover hover:-translate-y-0.5"
                >
                  Book a Free Call
                  <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M13 7l5 5m0 0l-5 5m5-5H6" />
                  </svg>
                </Link>
                <Link
                  href="/pricing"
                  className="inline-flex min-h-11 items-center text-sm font-bold text-white/70 hover:text-white"
                >
                  See pricing &rarr;
                </Link>
              </div>
              <p className="mt-6 text-sm text-white/75">
                Teachers drive to homes in{" "}
                {SERVICE_AREAS.map((a, i) => (
                  <span key={a.slug}>
                    {i > 0 && (i === SERVICE_AREAS.length - 1 ? " and " : ", ")}
                    <Link href={`/${a.slug}`} className="font-semibold text-white underline underline-offset-2 hover:no-underline">
                      {a.county}
                    </Link>
                  </span>
                ))}
                .{" "}
                <Link href="/areas-we-serve" className="font-semibold text-white underline underline-offset-2 hover:no-underline">
                  See every area we serve
                </Link>
              </p>
            </div>
          </AnimatedSection>

          {/* Related posts — internal linking + engagement */}
          {related.length > 0 && (
            <AnimatedSection delay={0.2} className="mt-16 border-t border-zinc-200 pt-10">
              <h2 className="mb-6 text-xl font-extrabold text-zinc-900">Keep reading</h2>
              <div className="grid gap-4 sm:grid-cols-3">
                {related.map((r) => (
                  <Link
                    key={r.slug}
                    href={`/${r.slug}`}
                    className="group flex flex-col rounded-2xl border border-zinc-200 bg-white p-5 transition-all hover:border-brand/40 hover:shadow-lg hover:-translate-y-0.5"
                  >
                    <span className="mb-2 text-xs font-bold uppercase tracking-wider text-brand-ink">
                      {r.category}
                    </span>
                    <span className="text-sm font-bold leading-snug text-zinc-900 group-hover:text-brand-ink">
                      {r.title}
                    </span>
                  </Link>
                ))}
              </div>
            </AnimatedSection>
          )}

          {/* Back link */}
          <AnimatedSection delay={0.25} className="mt-10">
            <Link
              href="/blog"
              className="inline-flex min-h-11 items-center gap-2 text-sm font-bold text-brand-ink hover:underline"
            >
              <svg className="h-4 w-4 rotate-180" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M13 7l5 5m0 0l-5 5m5-5H6" />
              </svg>
              Back to all articles
            </Link>
          </AnimatedSection>
        </div>
      </section>
    </main>
  );
}
