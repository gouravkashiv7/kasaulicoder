import type { Metadata } from "next";
import { unstable_cache } from "next/cache";
import { headers } from "next/headers";
import { notFound } from "next/navigation";
import { getShowcaseProjects } from "@/backend/lib/showcase";
import ServiceDetail from "@/components/marketing/ServiceDetail";
import { currencyForCountry } from "@/lib/pricing";
import type { ShowcaseProject } from "@/lib/projects";
import { serviceDetails } from "@/lib/serviceDetails";
import { serviceGroups } from "@/lib/services";

const baseUrl = "https://www.kasaulicoder.com";

// The page itself is rendered per visit to pick the currency, so the projects
// are cached separately and re-read at most once a minute.
const getCachedProjects = unstable_cache(
  () => getShowcaseProjects(),
  ["service-page-projects"],
  { revalidate: 60 },
);

async function getRelatedProjects(slugs: string[]): Promise<ShowcaseProject[]> {
  try {
    const projects = await getCachedProjects();
    // Projects that are no longer public are skipped
    return slugs.flatMap((slug) => projects.find((p) => p.slug === slug) ?? []);
  } catch (error) {
    console.error("Failed to load related projects", error);
    return [];
  }
}

const findService = (slug: string) =>
  serviceGroups.find((group) => group.id === slug);

export async function generateMetadata(props: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const service = findService((await props.params).slug);
  if (!service) return { title: "Service Not Found" };
  return {
    title: service.title,
    description: service.summary,
    alternates: { canonical: `/services/${service.id}` },
  };
}

export default async function ServicePage(props: {
  params: Promise<{ slug: string }>;
}) {
  const service = findService((await props.params).slug);
  if (!service) notFound();

  const details = serviceDetails[service.id];
  const h = await headers();
  const country = h.get("x-vercel-ip-country") ?? h.get("cf-ipcountry");
  const serviceJsonLd = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: service.title,
    description: service.summary,
    url: `${baseUrl}/services/${service.id}`,
    provider: { "@type": "Organization", name: "KasauliCoder", url: baseUrl },
  };

  return (
    <>
      <script
        type="application/ld+json"
        // biome-ignore lint/security/noDangerouslySetInnerHtml: static JSON-LD built from constants
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(serviceJsonLd).replace(/</g, "\\u003c"),
        }}
      />
      <ServiceDetail
        service={service}
        details={details}
        projects={await getRelatedProjects(details.projectSlugs)}
        currency={currencyForCountry(country)}
      />
    </>
  );
}
