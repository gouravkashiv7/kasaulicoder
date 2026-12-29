import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getServerSession } from "@/backend/lib/auth";
import { getBlogPage } from "@/backend/lib/blogs";
import BlogContent from "@/components/blogs/BlogContent";

export const metadata: Metadata = {
  title: "Blog Preview",
  robots: { index: false, follow: false },
};

// Superadmins read a post here before approving it. Everyone else gets a 404.
export default async function BlogPreviewPage(props: {
  params: Promise<{ slug: string }>;
}) {
  const session = await getServerSession();
  if (session?.type !== "admin" || session.role !== "superadmin") notFound();

  const { slug } = await props.params;
  const page = await getBlogPage(slug, true);
  if (!page) notFound();

  return (
    <BlogContent slug={slug} blog={page.blog} initialComments={page.comments} />
  );
}
