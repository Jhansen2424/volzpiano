import CityPage, { cityMetadata } from "@/app/components/landing/CityPage";

const SLUG = "piano-lessons-south-jordan-ut";

export const metadata = cityMetadata(SLUG);

export default function Page() {
  return <CityPage slug={SLUG} />;
}
