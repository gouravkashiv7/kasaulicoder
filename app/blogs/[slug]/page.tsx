import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getBlogPage } from "@/backend/lib/blogs";
import BlogContent, { type BlogType } from "@/components/blogs/BlogContent";

const baseUrl = "https://www.kasaulicoder.com";

const summaryOf = (blog: BlogType) =>
  (blog.description || blog.tagline).slice(0, 160);
const authorOf = (blog: BlogType) => blog.authorId?.name || blog.writtenBy;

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
    description: summaryOf(blog),
    openGraph: {
      type: "article",
      publishedTime: blog.createdAt,
      authors: [authorOf(blog)],
      title: blog.title,
      description: summaryOf(blog),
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

  const { blog } = page;
  const blogPostingJsonLd = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: blog.title,
    description: summaryOf(blog),
    image: new URL(blog.mainImageUrl, baseUrl).href,
    datePublished: blog.createdAt,
    dateModified: blog.updatedAt,
    author: {
      "@type": "Person",
      name: authorOf(blog),
      ...(blog.authorId?.profilePath && {
        url: baseUrl + blog.authorId.profilePath,
      }),
    },
    publisher: {
      "@type": "Organization",
      name: "KasauliCoder",
      logo: { "@type": "ImageObject", url: `${baseUrl}/logo.png` },
    },
    mainEntityOfPage: `${baseUrl}/blogs/${blog.slug}`,
  };

  return (
    <>
      <script
        type="application/ld+json"
        // biome-ignore lint/security/noDangerouslySetInnerHtml: JSON-LD with "<" escaped
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(blogPostingJsonLd).replace(/</g, "\\u003c"),
        }}
      />
      <BlogContent
        slug={params.slug}
        blog={blog}
        initialComments={page.comments}
      />
    </>
  );
}
