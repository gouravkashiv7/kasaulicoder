import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getTeamProfile } from "@/backend/lib/teamProfile";
import TeamProfile from "@/components/marketing/TeamProfile";

const baseUrl = "https://www.kasaulicoder.com";

// Cached and re-read from the database at most once a minute, like the
// project and blog pages.
export const revalidate = 60;

export function generateStaticParams() {
  return [];
}

export async function generateMetadata(props: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await props.params;
  const profile = await getTeamProfile(slug);
  if (!profile) return { title: "Team Member Not Found" };

  const { name, designation } = profile.member;
  const work = [
    profile.projects.length > 0 && "projects",
    profile.articles.length > 0 && "articles",
  ]
    .filter(Boolean)
    .join(" and ");
  return {
    title: name,
    description: `${name}${designation ? `, ${designation}` : ""} at KasauliCoder. See their ${work}.`,
    alternates: { canonical: `/team/${slug}` },
  };
}

export default async function TeamMemberPage(props: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await props.params;
  const profile = await getTeamProfile(slug);
  if (!profile) notFound();

  const { member } = profile;
  const personJsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: member.name,
    jobTitle: member.designation,
    url: `${baseUrl}/team/${slug}`,
    sameAs: member.website ? [member.website] : undefined,
    worksFor: { "@type": "Organization", name: "KasauliCoder", url: baseUrl },
  };

  return (
    <>
      <script
        type="application/ld+json"
        // biome-ignore lint/security/noDangerouslySetInnerHtml: JSON-LD with "<" escaped
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(personJsonLd).replace(/</g, "\\u003c"),
        }}
      />
      <TeamProfile {...profile} />
    </>
  );
}
