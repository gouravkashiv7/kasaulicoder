export function teamSlug(name: string): string {
  return (
    name
      // Drop accents: "José" becomes "jose"
      .normalize("NFKD")
      .replace(/\p{M}/gu, "")
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-+|-+$/g, "")
  );
}

/**
 * Profile page path by member id. Members need public work to have a page, and
 * a name whose slug is empty or shared by two members gets none.
 */
export function profilePaths(
  members: { _id: string; name: string }[],
  idsWithWork: Set<string>,
): Map<string, string> {
  const slugs = members.map((member) => teamSlug(member.name));
  const paths = new Map<string, string>();
  members.forEach((member, i) => {
    const slug = slugs[i];
    const isUnique = slugs.filter((s) => s === slug).length === 1;
    if (slug && isUnique && idsWithWork.has(member._id)) {
      paths.set(member._id, `/team/${slug}`);
    }
  });
  return paths;
}
