import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getBlogPage } from "@/backend/lib/blogs";
import BlogContent from "@/components/blogs/BlogContent";

// Each post is rendered on first visit, then cached and re-read from the
// database at most once a minute. Superadmins preview inactive posts at
// /blogs/preview/[slug].
export const revalidate = 60;

export function generateStaticParams() {
  return [];
}

export async function generateMetadata(props: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const params = await props.params;
  const blog = (await getBlogPage(params.slug))?.blog;

  if (!blog) {
    return {
      title: "Blog Not Found",
    };
  }

  return {
    title: blog.title,
    description: blog.tagline || blog.description?.substring(0, 160),
    openGraph: {
      title: blog.title,
      description: blog.tagline || blog.description?.substring(0, 160),
      images: blog.mainImageUrl ? [blog.mainImageUrl] : [],
    },
  };
}

export default async function BlogPostPage(props: {
  params: Promise<{ slug: string }>;
}) {
  const params = await props.params;
  const page = await getBlogPage(params.slug);
  if (!page) notFound();

  return (
    <BlogContent
      slug={params.slug}
      blog={page.blog}
      initialComments={page.comments}
    />
  );
}
