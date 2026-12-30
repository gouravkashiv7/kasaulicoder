export const dynamic = "force-dynamic";

import { isValidObjectId } from "mongoose";
import { NextResponse } from "next/server";
import { getServerSession } from "@/backend/lib/auth";
import connectDB from "@/backend/lib/db";
import Blog from "@/backend/models/Blog";
import { findUnsupportedMarkup } from "@/lib/blogMarkup";

export async function PATCH(
  req: Request,
  { params }: { params: Promise<{ id: string }> },
) {
  try {
    const { id } = await params;
    const session = await getServerSession();

    if (!session) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    if (!session.id) {
      return NextResponse.json({ error: "Invalid token" }, { status: 401 });
    }

    const body = await req.json();
    const {
      title,
      mainImageUrl,
      tagline,
      description,
      content,
      slug: userSlug,
    } = body;

    if (!isValidObjectId(id)) {
      return NextResponse.json({ error: "Blog not found" }, { status: 404 });
    }
    const textFields = [title, mainImageUrl, tagline, description, content];
    if (
      textFields.some((v) => v !== undefined && typeof v !== "string") ||
      (userSlug !== undefined && typeof userSlug !== "string")
    ) {
      return NextResponse.json(
        { error: "Blog fields must be text" },
        { status: 400 },
      );
    }

    await connectDB();

    const blog = await Blog.findById(id);

    if (!blog) {
      return NextResponse.json({ error: "Blog not found" }, { status: 404 });
    }

    // Security check: Only the author can edit their own blog
    // Use String() for comparison as blog.authorId is an ObjectId
    if (String(blog.authorId) !== session.id) {
      return NextResponse.json(
        { error: "Forbidden. You can only edit your own blogs." },
        { status: 403 },
      );
    }

    // Fetch the staff member to get their official name
    const Staff = (await import("@/backend/models/Staff")).default;
    const staff = await Staff.findById(session.id);
    if (!staff) {
      return NextResponse.json({ error: "Staff not found." }, { status: 404 });
    }

    // Function to create slug
    const createSlug = (title: string) => {
      return title
        .toLowerCase()
        .trim()
        .replace(/[^\w\s-]/g, "") // Remove all non-word chars
        .replace(/[\s_-]+/g, "-") // Replace spaces and underscores with hyphens
        .replace(/^-+|-+$/g, ""); // Remove trailing hyphens
    };

    // Strip <p> tags from content to prevent nested <p> hydration errors in MDX
    const stripParagraphTags = (text: string) => {
      return text
        .replace(/<p[^>]*>/gi, "")
        .replace(/<\/p>/gi, "\n")
        .replace(/\n{3,}/g, "\n\n")
        .trim();
    };

    // Update fields
    if (title !== undefined) {
      blog.title = title;
      blog.markModified("title");
    }
    if (mainImageUrl !== undefined) {
      blog.mainImageUrl = mainImageUrl;
      blog.markModified("mainImageUrl");
    }
    if (tagline !== undefined) {
      blog.tagline = tagline;
      blog.markModified("tagline");
    }
    if (description !== undefined) {
      blog.description = description;
      blog.markModified("description");
    }
    if (content !== undefined) {
      const cleaned = stripParagraphTags(content);
      blog.content = cleaned;
      blog.markModified("content");
    }

    // Slug update logic
    let finalSlug = blog.slug;
    if (userSlug?.trim()) {
      finalSlug = createSlug(userSlug);
    } else if (userSlug === "" || !blog.slug) {
      // Auto-generate if slug is empty or missing
      finalSlug = createSlug(blog.title);
    }
    // Titles with no latin letters or digits slugify to ""
    if (!finalSlug) finalSlug = `blog-${blog._id.toString().slice(-6)}`;

    // Only check for duplicates if the slug has actually changed
    if (finalSlug !== blog.slug) {
      let existingBlog = await Blog.findOne({ slug: finalSlug });
      let counter = 1;
      const originalSlug = finalSlug;
      while (existingBlog) {
        finalSlug = `${originalSlug}-${counter}`;
        existingBlog = await Blog.findOne({ slug: finalSlug });
        counter++;
      }
      blog.slug = finalSlug;
    }

    // An approved post goes back for review when its author edits it, so
    // edits can't publish unreviewed content. Superadmins approve blogs
    // themselves, so their edits stay live.
    if (staff.role !== "superadmin") {
      blog.status = "inactive";
    }

    if (blog.status === "active") {
      const problems = findUnsupportedMarkup(blog.content);
      if (problems.length > 0) {
        return NextResponse.json(
          { error: `Not saved. ${problems.join(" ")}` },
          { status: 400 },
        );
      }
    }

    // Always use the official name from DB
    blog.writtenBy = staff.name;

    // Ensure authorId is set (for older blogs being edited)
    blog.authorId = session.id;

    await blog.save();

    const response = NextResponse.json({
      message:
        blog.status === "active"
          ? "Blog updated successfully. Changes are live!"
          : "Blog updated successfully. Awaiting approval.",
      blog,
    });

    // Disable caching for these responses
    response.headers.set(
      "Cache-Control",
      "no-store, max-age=0, must-revalidate",
    );
    return response;
  } catch (error) {
    console.error("Error updating member blog:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 },
    );
  }
}
