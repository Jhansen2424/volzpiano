import Image from "next/image";
import Link from "next/link";
import StubPage from "@/app/components/StubPage";
import { serializeJsonLd } from "@/lib/json-ld";
import {
  FOUNDER_ANCHOR,
  FOUNDER_BIO,
  FOUNDER_NAME,
  FOUNDER_PERSON,
  FOUNDER_PHOTO,
  FOUNDER_QUOTE,
  FOUNDING_YEAR,
  ORG_SUMMARY,
} from "@/lib/founder";

export default function AboutUsPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(FOUNDER_PERSON) }}
      />
      <StubPage
        badge="About Us"
        title="In-Home Piano Lessons,"
        highlight="Built Around Your Child"
        description={`Founded in ${FOUNDING_YEAR} by ${FOUNDER_NAME}, Volz Method Piano Lessons sends teachers to homes across Utah and tailors every lesson to how your child naturally learns.`}
        body={
          <div className="prose prose-zinc max-w-none">
            <p className="text-lg leading-relaxed text-zinc-800">{ORG_SUMMARY}</p>
            <p className="text-zinc-600 leading-relaxed mt-4">
              We started Volz Piano because we believe there&apos;s no single
              &ldquo;right&rdquo; way to learn music. Some kids thrive on reading
              sheet music. Others learn best by ear, by inventing their own
              songs, or by reworking music they already love. The <strong>Volz Method</strong> is built around
              those four pillars — Reading, Composing, Hearing, and Arranging —
              and every teacher we hire is trained for three months in the method.
            </p>
            <p className="text-zinc-600 leading-relaxed mt-4">
              Our teachers drive to your house, so lessons happen at your child&apos;s
              own piano. No carpool. No waiting room. Just
              your child, their teacher, and the music they actually want to
              play.
            </p>

            <section id={FOUNDER_ANCHOR} aria-labelledby="founder-heading" className="not-prose mt-14 scroll-mt-28">
              <div className="flex flex-col items-center gap-6 sm:flex-row sm:items-start">
                <Image
                  src={FOUNDER_PHOTO}
                  alt={`${FOUNDER_NAME}, founder of Volz Method Piano Lessons`}
                  width={480}
                  height={480}
                  sizes="176px"
                  className="h-40 w-40 shrink-0 rounded-full object-cover shadow-md sm:h-44 sm:w-44"
                />
                <div>
                  <h2 id="founder-heading" className="text-2xl font-extrabold text-zinc-900">
                    {FOUNDER_NAME}, founder
                  </h2>
                  {FOUNDER_BIO.map((p) => (
                    <p key={p.slice(0, 24)} className="mt-4 leading-relaxed text-zinc-700">
                      {p}
                    </p>
                  ))}
                </div>
              </div>

              <h3 className="mt-10 text-xl font-bold text-zinc-900">How it started</h3>
              <p className="mt-3 leading-relaxed text-zinc-700">
                In 2013, when the business was still called Fun Piano Lessons, Michael kept hearing from people who had
                quit piano because they dreaded practicing or their teacher was too strict. He wrote down the goal that
                still guides every Volz Method lesson:
              </p>
              <blockquote className="mt-4 border-l-4 border-accent pl-5 text-lg italic leading-relaxed text-zinc-800">
                &ldquo;{FOUNDER_QUOTE}&rdquo;
              </blockquote>
            </section>

            <p className="text-zinc-600 leading-relaxed mt-10">
              <Link href="/our-teachers" className="font-semibold text-accent hover:underline">
                Meet some of our teachers
              </Link>
              , in their own words.
            </p>
          </div>
        }
      />
    </>
  );
}
