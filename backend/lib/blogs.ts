import { cache } from "react";
import connectDB from "@/backend/lib/db";
import { publishedBlogs } from "@/backend/lib/publishedBlogs";
import { staffImageUrl } from "@/backend/lib/staffImage";
import { getPublicTeam } from "@/backend/lib/team";
import Blog from "@/backend/models/Blog";
import Comment from "@/backend/models/Comment";
import "@/backend/models/Staff";
import type { BlogType, CommentType } from "@/components/blogs/BlogContent";

// One post with its approved comments, as plain JSON for the client
// component. Only live posts unless `includeInactive` is set (superadmin
// preview). cache() lets generateMetadata and the page share the queries.
export const getBlogPage = cache(
  async (
    slug: string,
    includeInactive = false,
  ): Promise<{ blog: BlogType; comments: CommentType[] } | null> => {
    await connectDB();
    const blog = await Blog.findOne(
      includeInactive ? { slug } : { slug, ...publishedBlogs() },
    )
      .populate("authorId", "name image designation roleDescription isActive")
      .lean();
    if (!blog) return null;

    const comments = await Comment.find({
      blogId: blog._id,
      status: "approved",
    })
      .select("userName content createdAt")
      .sort({ createdAt: -1 })
      .lean();

    // Plain JSON so ObjectIds and Dates can cross into the client component.
    const plainBlog: BlogType = JSON.parse(JSON.stringify(blog));
    if (plainBlog.authorId) {
      const author = blog.authorId as unknown as {
        _id: unknown;
        image?: string;
        isActive?: boolean;
      };
      // Keep a former member's byline, but their photo is no longer served
      plainBlog.authorId.image =
        author.isActive === false
          ? undefined
          : staffImageUrl(author._id, author.image);
      const team = await getPublicTeam();
      plainBlog.authorId.profilePath = team.find(
        (m) => m._id === String(author._id),
      )?.profilePath;
    }
    return {
      blog: plainBlog,
      comments: JSON.parse(JSON.stringify(comments)) as CommentType[],
    };
  },
);
