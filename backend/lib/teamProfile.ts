import { cache } from "react";
import { publishedBlogs } from "@/backend/lib/publishedBlogs";
import { getShowcaseProjects } from "@/backend/lib/showcase";
import { getPublicTeam, type PublicTeamMember } from "@/backend/lib/team";
import Blog from "@/backend/models/Blog";
import type { ShowcaseProject } from "@/lib/projects";

export interface TeamProfileData {
  member: PublicTeamMember;
  projects: ShowcaseProject[];
  articles: { title: string; slug: string; createdAt: string }[];
}

// A member's public work. Null unless getPublicTeam gives them a profile, so
// links and pages always agree.
export const getTeamProfile = cache(
  async (slug: string): Promise<TeamProfileData | null> => {
    const team = await getPublicTeam();
    const member = team.find((m) => m.profilePath === `/team/${slug}`);
    if (!member) return null;

    const [projects, articles] = await Promise.all([
      getShowcaseProjects({ memberId: member._id }),
      Blog.find({ authorId: member._id, ...publishedBlogs() })
        .select("title slug createdAt")
        .sort({ createdAt: -1 })
        .lean(),
    ]);
    return {
      member,
      projects,
      articles: articles.map((a) => ({
        title: a.title,
        slug: a.slug,
        createdAt: a.createdAt.toISOString(),
      })),
    };
  },
);
