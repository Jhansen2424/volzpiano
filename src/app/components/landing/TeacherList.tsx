import Image from "next/image";
import Link from "next/link";
import type { Teacher } from "@/lib/teachers";

/**
 * Compact teacher cards for county and city pages, each linking to the full
 * bio on /our-teachers (Mike asked, Dec 4 2026, for every teacher to be linked
 * from the pages for the cities they cover).
 */
export default function TeacherList({ teachers, heading }: { teachers: Teacher[]; heading: string }) {
  if (!teachers.length) return null;
  return (
    <div className="mt-12">
      <h3 className="text-2xl font-bold text-zinc-900">{heading}</h3>
      <ul className="mt-6 grid gap-5 sm:grid-cols-2">
        {teachers.map((t) => (
          <li key={t.slug} className="flex gap-4 rounded-2xl border border-zinc-200 bg-white p-4">
            <Image
              src={t.photo}
              alt={`${t.name}, Volz Method piano teacher`}
              width={640}
              height={800}
              sizes="80px"
              className="h-24 w-20 shrink-0 rounded-xl object-cover"
            />
            <div className="min-w-0">
              <p className="font-bold text-zinc-900">{t.name}</p>
              <p className="mt-1 text-sm leading-snug text-zinc-700">
                Drives to {t.cities.slice(0, 5).join(", ")}
                {t.cities.length > 5 ? ` and ${t.cities.length - 5} more` : ""}
              </p>
              <Link
                href={`/our-teachers#${t.slug}`}
                className="mt-1 inline-flex min-h-11 items-center text-sm font-semibold text-brand-ink underline underline-offset-2 hover:no-underline"
              >
                Read {t.name.split(" ")[0]}&rsquo;s bio
              </Link>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
