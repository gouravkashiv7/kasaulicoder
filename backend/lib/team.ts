import { cache } from "react";
import connectDB from "@/backend/lib/db";
import { publishedBlogs } from "@/backend/lib/publishedBlogs";
import { staffImageUrl } from "@/backend/lib/staffImage";
import Blog from "@/backend/models/Blog";
import Project from "@/backend/models/Project";
import Staff from "@/backend/models/Staff";
import { profilePaths } from "@/lib/team";

export interface PublicTeamMember {
  _id: string;
  name: string;
  designation?: string;
  roleDescription?: string;
  website?: string;
  image?: string;
  role: string;
  /** Set only when the member has a profile page */
  profilePath?: string;
}

// Active admins and superadmins with a photo, superadmins first. Photos are
// returned as cacheable URLs, not the base64 stored in the database.
export const getPublicTeam = cache(async (): Promise<PublicTeamMember[]> => {
  await connectDB();
  const [members, projectMembers, authors] = await Promise.all([
    Staff.find({
      isActive: { $ne: false },
      role: { $in: ["admin", "superadmin"] },
      image: { $exists: true, $ne: null },
    })
      .select("name designation roleDescription website image role")
      .sort({ role: -1 })
      .lean(),
    // Same rule as getShowcaseProjects: public projects have a screenshot
    Project.distinct("members", { "media.type": "image" }),
    Blog.distinct("authorId", publishedBlogs()),
  ]);

  const team = members.map((m) => ({
    _id: String(m._id),
    name: m.name,
    designation: m.designation,
    roleDescription: m.roleDescription,
    website: m.website,
    image: staffImageUrl(m._id, m.image),
    role: m.role,
  }));
  const paths = profilePaths(
    team,
    new Set([...projectMembers, ...authors].map(String)),
  );
  return team.map((m) => ({ ...m, profilePath: paths.get(m._id) }));
});

// Same as getPublicTeam, but logs and returns an empty list on database
// errors so marketing pages still render without the team section.
export async function getPublicTeamSafe() {
  try {
    return await getPublicTeam();
  } catch (error) {
    console.error("Failed to load team", error);
    return [];
  }
}
