import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { getArea } from "@/lib/areas";
import { getCityPage, type CityPage as CityData } from "@/lib/cities";
import { TEACHERS } from "@/lib/teachers";
import { OG_IMAGES } from "@/lib/site";
import { FAQS } from "@/app/lp/_components/lpData";
import LandingPage, { LandingSection } from "./LandingPage";
import DirectAnswer from "./DirectAnswer";
import TeacherList from "./TeacherList";

/** Shared questions every city page answers after its local ones. */
const SHARED_FAQ_QUESTIONS = ["Is there a contract?", "My child has never played piano. Is that okay?", "What happens on the free call?"];

export function cityMetadata(slug: string): Metadata {
  const page = getCityPage(slug);
  return {
    title: { absolute: page.metaTitle },
    description: page.metaDescription,
    alternates: { canonical: `/${page.slug}` },
    openGraph: { title: page.metaTitle, description: page.metaDescription, url: `/${page.slug}`, type: "website", images: OG_IMAGES },
    twitter: { card: "summary_large_image", title: page.metaTitle, description: page.metaDescription },
  };
}

/** First couple of sentences of a long review, so the card stays short. */
function shortQuote(text: string, max = 260): string {
  if (text.length <= max) return text;
  const cut = text.slice(0, max);
  const end = Math.max(cut.lastIndexOf(". "), cut.lastIndexOf("! "));
  return (end > 80 ? cut.slice(0, end + 1) : cut.trimEnd()) + " …";
}

export default function CityPage({ slug }: { slug: string }) {
  const page: CityData = getCityPage(slug);
  const area = getArea(page.areaSlug);
  const teacher = TEACHERS.find((t) => t.slug === page.teacherSlug)!;
  const nearby = teacher.cities.filter((c) => c !== page.city);
  const faqs = [...page.faqs, ...FAQS.filter((f) => SHARED_FAQ_QUESTIONS.includes(f.q)).map((f) => ({ q: f.q, a: f.a }))];
  const link = "font-semibold text-brand-ink underline underline-offset-2 hover:no-underline";

  return (
    <LandingPage
      path={`/${page.slug}`}
      eyebrow={`We drive to you · ${page.city}, UT`}
      title="Piano Lessons in"
      highlight={`${page.city}, Utah`}
      intro={page.heroLine}
      crumbs={[
        { name: "Areas we serve", href: "/areas-we-serve" },
        { name: area.label, href: `/${area.slug}` },
        { name: page.city, href: `/${page.slug}` },
      ]}
      serviceName={`Piano lessons at home in ${page.city}, Utah`}
      areaServed={[
        { type: "City", name: `${page.city}, Utah` },
        ...nearby.map((c) => ({ type: "City" as const, name: `${c}, Utah` })),
      ]}
      faqs={faqs}
      faqHeading={`Piano lessons in ${page.city}: common questions`}
    >
      <section className="bg-white py-16 sm:py-24">
        <div className="mx-auto max-w-5xl px-6">
          <DirectAnswer>
            Volz Method Piano Lessons sends a teacher to your house in {page.city}, Utah, for weekly private piano
            lessons. {teacher.name} covers {page.city} and nearby {page.neighbors.slice(0, -1).join(", ")} and{" "}
            {page.neighbors.at(-1)}.
            Lessons are $29–$52 per student per half hour, and books and recital fees are separate. Book a free
            15-minute call to get started.
          </DirectAnswer>
          <h2 className="text-3xl font-extrabold tracking-tight text-zinc-900 sm:text-4xl">
            Your teacher in {page.city}
          </h2>
          <div className="mt-8 flex flex-col gap-6 rounded-3xl border border-zinc-200 bg-cream p-6 sm:flex-row sm:items-start sm:p-8">
            <Image
              src={teacher.photo}
              alt={`${teacher.name}, Volz Method piano teacher in ${page.city}`}
              width={640}
              height={800}
              sizes="(min-width: 640px) 160px, 70vw"
              className="w-full max-w-[220px] shrink-0 rounded-2xl object-cover shadow-md sm:w-40"
            />
            <div>
              <h3 className="text-2xl font-extrabold text-zinc-900">{teacher.name}</h3>
              <p className="mt-2 text-zinc-700">
                <span className="font-semibold text-zinc-900">Drives to:</span> {teacher.cities.join(", ")}
              </p>
              <blockquote className="mt-4 border-l-4 border-accent pl-4 italic leading-relaxed text-zinc-700">
                &ldquo;{shortQuote(teacher.review.text)}&rdquo;
                <footer className="mt-2 text-sm not-italic text-zinc-600">
                  {teacher.review.author}, {teacher.review.role}, on Google
                </footer>
              </blockquote>
              <p className="mt-4">
                <Link href={`/our-teachers#${teacher.slug}`} className={`inline-flex min-h-11 items-center ${link}`}>
                  Read {teacher.name.split(" ")[0]}&rsquo;s full bio
                </Link>
              </p>
            </div>
          </div>
          <p className="mt-6 text-sm text-zinc-600">
            Which teacher comes to your house depends on your street and your weekly time slot; we confirm it on the free call.
          </p>
          <TeacherList
            heading={`Also teaching in ${page.city}`}
            teachers={TEACHERS.filter((t) => t.slug !== teacher.slug && t.cities.includes(page.city))}
          />
        </div>
      </section>

      <LandingSection heading={`What lessons look like in ${page.city}`} tone="cream">
        {page.local.map((p) => (
          <p key={p.slice(0, 32)}>{p}</p>
        ))}
        <p>
          Nearby? The same teacher also drives to {nearby.slice(0, -1).join(", ")} and {nearby.at(-1)}. See every city
          in{" "}
          <Link href={`/${area.slug}`} className={link}>
            {area.county}
          </Link>
          , or{" "}
          <Link href="/pricing" className={link}>
            how lessons and pricing work
          </Link>
          .
        </p>
      </LandingSection>
    </LandingPage>
  );
}
