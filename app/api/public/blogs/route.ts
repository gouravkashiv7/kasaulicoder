export const dynamic = "force-dynamic";

import { NextResponse } from "next/server";
import connectDB from "@/backend/lib/db";
import { publishedBlogs } from "@/backend/lib/publishedBlogs";
import { staffImageUrl } from "@/backend/lib/staffImage";
import Blog from "@/backend/models/Blog";
import "@/backend/models/Staff";

export async function GET() {
  try {
    await connectDB();

    // Only fetch active blogs for the public, sorted by newest
    const blogs = await Blog.find(publishedBlogs())
      .sort({ createdAt: -1 })
      .select("-content")
      .populate("authorId", "name image")
      .lean();

    // Author photos go out as cacheable URLs, not the base64 in the database
    for (const blog of blogs) {
      const author = blog.authorId as unknown as {
        _id: unknown;
        image?: string;
      } | null;
      if (author) author.image = staffImageUrl(author._id, author.image);
    }

    return NextResponse.json({ blogs }, { status: 200 });
  } catch (error) {
    console.error("Error fetching public blogs:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 },
    );
  }
}
