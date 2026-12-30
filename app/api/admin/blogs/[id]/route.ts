import { isValidObjectId } from "mongoose";
import { revalidatePath } from "next/cache";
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
    const session = await getServerSession();

    if (!session) {
      return NextResponse.json(
        { error: "Unauthorized. Missing token." },
        { status: 401 },
      );
    }

    if (!session.id || session.role !== "superadmin") {
      return NextResponse.json(
        { error: "Forbidden. Superadmin access required." },
        { status: 403 },
      );
    }

    const { id } = await params;
    if (!isValidObjectId(id)) {
      return NextResponse.json({ error: "Missing blog ID." }, { status: 400 });
    }

    const body = await req.json();
    const { status } = body;

    if (status !== "active" && status !== "inactive") {
      return NextResponse.json(
        { error: "Invalid status. Must be 'active' or 'inactive'." },
        { status: 400 },
      );
    }

    await connectDB();

    if (status === "active") {
      const stored = await Blog.findById(id, "content");
      const problems = findUnsupportedMarkup(stored?.content ?? "");
      if (problems.length > 0) {
        return NextResponse.json(
          { error: `Not published. ${problems.join(" ")}` },
          { status: 400 },
        );
      }
    }

    const blog = await Blog.findByIdAndUpdate(
      id,
      { status },
      { new: true, runValidators: true },
    );

    if (!blog) {
      return NextResponse.json({ error: "Blog not found." }, { status: 404 });
    }

    // Cached pages must show or hide the post straight away
    revalidatePath(`/blogs/${blog.slug}`);
    revalidatePath("/blogs");

    return NextResponse.json(
      {
        message: `Blog status updated to ${status}`,
        blog,
      },
      { status: 200 },
    );
  } catch (error) {
    console.error("Error updating blog status:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 },
    );
  }
}
