import Image from "next/image";
import StubPage from "@/app/components/StubPage";
import { serializeJsonLd } from "@/lib/json-ld";
import { SITE_URL } from "@/lib/site";
import { TEACHERS } from "@/lib/teachers";

function Stars() {
  return (
    <span className="inline-flex gap-0.5 text-amber-400" aria-label="Five stars">
      {Array.from({ length: 5 }, (_, i) => (
        <svg key={i} viewBox="0 0 20 20" fill="currentColor" className="h-4 w-4" aria-hidden="true">
          <path d="M9.05 2.93c.3-.92 1.6-.92 1.9 0l1.07 3.29a1 1 0 00.95.69h3.46c.97 0 1.37 1.24.59 1.81l-2.8 2.03a1 1 0 00-.36 1.12l1.07 3.29c.3.92-.75 1.69-1.54 1.12l-2.8-2.03a1 1 0 00-1.17 0l-2.8 2.03c-.78.57-1.83-.2-1.53-1.12l1.07-3.29a1 1 0 00-.36-1.12L2.98 8.72c-.78-.57-.38-1.81.59-1.81h3.46a1 1 0 00.95-.69l1.07-3.29z" />
        </svg>
      ))}
    </span>
  );
}

export default function OurTeachersPage() {
  const teachersJsonLd = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "Volz Method piano teachers",
    itemListElement: TEACHERS.map((t, i) => ({
      "@type": "ListItem",
      position: i + 1,
      item: {
        "@type": "Person",
        "@id": `${SITE_URL}/our-teachers#${t.slug}`,
        name: t.name,
        jobTitle: "Piano Teacher",
        image: `${SITE_URL}${t.photo}`,
        worksFor: { "@id": `${SITE_URL}/#organization` },
        areaServed: t.cities.map((city) => ({ "@type": "City", name: `${city}, Utah` })),
      },
    })),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(teachersJsonLd) }}
      />
      <StubPage
        badge="Our Teachers"
        title="Meet Some of"
        highlight="Our Teachers"
        description="Every Volz Method teacher drives to your house and trains for three months in the Volz Method. Here are three of them, in their own words."
        primaryCta={{ href: "/schedule-call", label: "Book a Free Call" }}
        body={
          <div className="space-y-16">
            {TEACHERS.map((t) => (
              <article key={t.slug} id={t.slug} className="scroll-mt-28">
                <div className="flex flex-col gap-6 sm:flex-row sm:items-start">
                  <Image
                    src={t.photo}
                    alt={`${t.name}, Volz Method piano teacher`}
                    width={640}
                    height={800}
                    sizes="(min-width: 640px) 176px, 100vw"
                    className="w-full max-w-[240px] shrink-0 rounded-2xl object-cover shadow-md sm:w-44"
                  />
                  <div>
                    <h2 className="text-2xl font-extrabold text-zinc-900">{t.name}</h2>
                    <p className="mt-2 text-sm text-zinc-700">
                      <span className="font-semibold text-zinc-900">Drives to:</span> {t.cities.join(", ")}
                    </p>
                    <p className="mt-4 leading-relaxed text-zinc-700">{t.bio}</p>
                  </div>
                </div>
                <figure className="mt-6 rounded-2xl border border-zinc-200 bg-zinc-50 p-5">
                  <Stars />
                  <blockquote className="mt-2 leading-relaxed text-zinc-700">
                    &ldquo;{t.review.text}&rdquo;
                  </blockquote>
                  <figcaption className="mt-3 text-sm text-zinc-600">
                    {t.review.author}, {t.review.role} &middot;{" "}
                    <a
                      href={t.review.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-semibold text-accent hover:underline"
                    >
                      Read the review on Google
                      <span className="sr-only"> (opens in a new tab)</span>
                    </a>
                  </figcaption>
                </figure>
              </article>
            ))}
            <p className="text-center leading-relaxed text-zinc-700">
              Which teacher you get depends on your city. Book a free 15-minute call and we&rsquo;ll match your child
              with a teacher who drives to you.
            </p>
          </div>
        }
      />
    </>
  );
}
