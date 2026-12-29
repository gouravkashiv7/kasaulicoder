import mongoose from "mongoose";
import connectDB from "@/backend/lib/db";

// Fixed-window limiter. Counts live in MongoDB so every server instance
// shares them; a TTL index removes finished windows.
type Hit = { _id: string; count: number; resetAt: Date };

let indexReady: Promise<unknown> | null = null;

async function hitsCollection() {
  await connectDB();
  const col = mongoose.connection.collection<Hit>("ratelimits");
  indexReady ??= col
    .createIndex({ resetAt: 1 }, { expireAfterSeconds: 0 })
    .catch((error) => {
      indexReady = null;
      console.error("Rate limit index error:", error);
    });
  await indexReady;
  return col;
}

// Used only when the database can't be reached
const memoryHits = new Map<string, { count: number; resetAt: number }>();

function memoryLimit(key: string, limit: number, windowMs: number): boolean {
  const now = Date.now();
  if (memoryHits.size > 10000) {
    for (const [k, v] of memoryHits) if (v.resetAt < now) memoryHits.delete(k);
  }
  const entry = memoryHits.get(key);
  if (!entry || entry.resetAt < now) {
    memoryHits.set(key, { count: 1, resetAt: now + windowMs });
    return true;
  }
  entry.count++;
  return entry.count <= limit;
}

export function clientIp(req: Request): string {
  return (
    req.headers.get("x-real-ip") ||
    req.headers.get("x-forwarded-for")?.split(",").pop()?.trim() ||
    "unknown"
  );
}

export function rateLimit(
  req: Request,
  name: string,
  limit: number,
  windowMs: number,
): Promise<boolean> {
  return rateLimitKey(name, clientIp(req), limit, windowMs);
}

// Limits by any key, e.g. the email being signed in to, so attempts are
// capped even when the client IP can't be trusted.
export async function rateLimitKey(
  name: string,
  id: string,
  limit: number,
  windowMs: number,
): Promise<boolean> {
  const key = `${name}:${id}`;
  const now = new Date();
  const inWindow = { $gt: ["$resetAt", now] };
  // One atomic step: count up inside the window, or start a new one
  const update = [
    {
      $set: {
        count: { $cond: [inWindow, { $add: ["$count", 1] }, 1] },
        resetAt: {
          $cond: [inWindow, "$resetAt", new Date(now.getTime() + windowMs)],
        },
      },
    },
  ];
  try {
    const col = await hitsCollection();
    const options = { upsert: true, returnDocument: "after" } as const;
    const doc = await col
      .findOneAndUpdate({ _id: key }, update, options)
      // Two first requests at once: one insert loses, so it counts up instead
      .catch(() => col.findOneAndUpdate({ _id: key }, update, options));
    return (doc?.count ?? 1) <= limit;
  } catch (error) {
    console.error("Rate limit store error:", (error as Error)?.name);
    return memoryLimit(key, limit, windowMs);
  }
}
