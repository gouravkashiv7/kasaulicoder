import type { Metadata } from "next";
import { getShowcaseProjectsSafe } from "@/backend/lib/showcase";
import { getPublicTeamSafe } from "@/backend/lib/team";
import HomeVisionHero from "@/components/home/HomeVisionHero";

export const metadata: Metadata = {
  title: {
    absolute: "KasauliCoder | Custom Software & SaaS Development",
  },
  description:
    "KasauliCoder designs and develops SaaS products, custom software and web applications, with business automation, SEO, UI/UX, cloud infrastructure and technical support for businesses.",
  alternates: { canonical: "/" },
};

// Cached and re-read from the database at most once a minute, so new or
// edited projects appear within a minute without hitting the DB per visit.
export const revalidate = 60;

export default async function Home() {
  const [projects, team] = await Promise.all([
    getShowcaseProjectsSafe({ limit: 3 }),
    getPublicTeamSafe(),
  ]);
  return <HomeVisionHero projects={projects} team={team} />;
}
