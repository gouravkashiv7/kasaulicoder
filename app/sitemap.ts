import type { MetadataRoute } from "next";
import connectDB from "@/backend/lib/db";
import { publishedBlogs } from "@/backend/lib/publishedBlogs";
import { getPublicTeam } from "@/backend/lib/team";
import Blog from "@/backend/models/Blog";
import Project from "@/backend/models/Project";
import { serviceGroups } from "@/lib/services";

// Rebuilt at most once an hour so new and removed posts and projects show up
// without a redeploy.
export const revalidate = 3600;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = "https://www.kasaulicoder.com";
  const lastModified = new Date();

  await connectDB();

  // Static routes
  const staticRoutes = [
    "",
    "/services",
    ...serviceGroups.map((group) => `/services/${group.id}`),
    "/projects",
    "/projects/recent-projects",
    "/projects/active-projects",
    "/about",
    "/pricing",
    "/contact",
    "/blogs",
    "/privacy",
    "/terms",
  ].map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified,
    changeFrequency: "monthly" as const,
    priority: route === "" ? 1 : 0.8,
  }));

  // Dynamic Project Routes (Active). Only projects with a screenshot are
  // listed publicly, so only those are included here.
  const activeProjects = await Project.find(
    { status: "active", "media.type": "image" },
    "slug updatedAt",
  );
  const activeProjectRoutes = activeProjects.map((p) => ({
    url: `${baseUrl}/projects/active-projects/${p.slug}`,
    lastModified: p.updatedAt || lastModified,
    changeFrequency: "weekly" as const,
    priority: 0.7,
  }));

  // Dynamic Project Routes (Recent/Past)
  const recentProjects = await Project.find(
    { status: "past", "media.type": "image" },
    "slug updatedAt",
  );
  const recentProjectRoutes = recentProjects.map((p) => ({
    url: `${baseUrl}/projects/recent-projects/${p.slug}`,
    lastModified: p.updatedAt || lastModified,
    changeFrequency: "monthly" as const,
    priority: 0.6,
  }));

  // Dynamic Blog Routes
  const blogs = await Blog.find(publishedBlogs(), "slug updatedAt");
  const blogRoutes = blogs.map((b) => ({
    url: `${baseUrl}/blogs/${b.slug}`,
    lastModified: b.updatedAt || lastModified,
    changeFrequency: "weekly" as const,
    priority: 0.7,
  }));

  // Team members with public work
  const teamRoutes = (await getPublicTeam())
    .filter((member) => member.profilePath)
    .map((member) => ({
      url: `${baseUrl}${member.profilePath}`,
      lastModified,
      changeFrequency: "monthly" as const,
      priority: 0.5,
    }));

  return [
    ...staticRoutes,
    ...activeProjectRoutes,
    ...recentProjectRoutes,
    ...blogRoutes,
    ...teamRoutes,
  ];
}
