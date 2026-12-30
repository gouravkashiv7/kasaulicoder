// The filter for every public article query. An active article with a future
// date stays hidden until that date.
export function publishedBlogs(now = new Date()) {
  return { status: "active" as const, createdAt: { $lte: now } };
}
