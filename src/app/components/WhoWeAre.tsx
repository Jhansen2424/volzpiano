import Link from "next/link";
import { ORG_SUMMARY } from "@/lib/founder";

/**
 * Homepage band right under the hero: the one plain paragraph that says who
 * Volz is, where it teaches and what it costs, so AI tools and searchers get a
 * quotable answer without scrolling past the animated sections.
 */
export default function WhoWeAre() {
  return (
    <section aria-labelledby="who-we-are" className="bg-white py-12 sm:py-16">
      <div className="mx-auto max-w-3xl px-6 text-center">
        <h2 id="who-we-are" className="text-2xl font-extrabold tracking-tight text-zinc-900 sm:text-3xl">
          Who we are
        </h2>
        <p className="mt-4 text-lg leading-relaxed text-zinc-700">{ORG_SUMMARY}</p>
        <p className="mt-3">
          <Link
            href="/about-us"
            className="inline-flex min-h-11 items-center font-semibold text-brand-ink underline underline-offset-2 hover:no-underline"
          >
            Meet the founder and our teachers
          </Link>
        </p>
      </div>
    </section>
  );
}
