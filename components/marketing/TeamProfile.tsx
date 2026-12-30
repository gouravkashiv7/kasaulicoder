import Image from "next/image";
import Link from "next/link";
import type { TeamProfileData } from "@/backend/lib/teamProfile";
import GlobalFooter from "@/components/layout/GlobalFooter";
import ProjectShowcaseCard from "@/components/projects/ProjectShowcaseCard";
import { Icon, textLink } from "@/components/ui/marketing";
import { canOptimizeImage } from "@/lib/imageHosts";
import { displayHost } from "@/lib/projects";
import { formatDate } from "@/lib/utils";

export default function TeamProfile({
  member,
  projects,
  articles,
}: TeamProfileData) {
  return (
    <div className="min-h-screen bg-background text-foreground font-sans flex flex-col overflow-x-hidden">
      <main className="grow px-4 sm:px-6 pt-32 sm:pt-40 pb-20 sm:pb-28">
        <div className="max-w-7xl mx-auto">
          <Link href="/about" className={`${textLink} mb-10 text-sm`}>
            <Icon name="arrow_back" className="text-lg" />
            About KasauliCoder
          </Link>

          <header className="grid sm:grid-cols-[16rem_1fr] gap-8 lg:gap-12 sm:items-center">
            {member.image && (
              <div className="relative aspect-square w-full max-w-64 rounded-3xl overflow-hidden border border-foreground/10 bg-foreground/5">
                <Image
                  src={member.image}
                  unoptimized={!canOptimizeImage(member.image)}
                  alt={member.name}
                  fill
                  priority
                  sizes="256px"
                  className="object-cover object-top"
                />
              </div>
            )}
            <div>
              <h1 className="font-display text-4xl sm:text-6xl font-black tracking-tight leading-[1.04] text-balance">
                {member.name}
              </h1>
              {member.designation && (
                <p className="font-display text-lg font-semibold text-primary mt-4">
                  {member.designation}
                </p>
              )}
              {member.roleDescription && (
                <p className="text-lg text-foreground/75 leading-relaxed max-w-2xl mt-5">
                  {member.roleDescription}
                </p>
              )}
              {member.website && (
                <a
                  href={member.website}
                  target="_blank"
                  rel="noopener"
                  className={`${textLink} mt-5`}
                >
                  {displayHost(member.website)}
                  <Icon name="open_in_new" className="text-base" />
                  <span className="sr-only">(opens in a new tab)</span>
                </a>
              )}
            </div>
          </header>

          {projects.length > 0 && (
            <section aria-labelledby="projects-heading" className="mt-20">
              <h2
                id="projects-heading"
                className="font-display text-3xl sm:text-4xl font-black tracking-tight mb-8"
              >
                Projects
              </h2>
              <div className="grid md:grid-cols-2 gap-6 lg:gap-8">
                {projects.map((project) => (
                  <ProjectShowcaseCard key={project._id} project={project} />
                ))}
              </div>
            </section>
          )}

          {articles.length > 0 && (
            <section aria-labelledby="articles-heading" className="mt-20">
              <h2
                id="articles-heading"
                className="font-display text-3xl sm:text-4xl font-black tracking-tight mb-8"
              >
                Articles
              </h2>
              <ul className="max-w-3xl">
                {articles.map((article) => (
                  <li
                    key={article.slug}
                    className="border-t border-foreground/15 py-5"
                  >
                    <Link
                      href={`/blogs/${article.slug}`}
                      className="font-display text-xl font-bold hover:text-primary transition-colors"
                    >
                      {article.title}
                    </Link>
                    <p className="text-sm text-foreground/70 mt-1">
                      {formatDate(article.createdAt)}
                    </p>
                  </li>
                ))}
              </ul>
            </section>
          )}
        </div>
      </main>

      <GlobalFooter />
    </div>
  );
}
