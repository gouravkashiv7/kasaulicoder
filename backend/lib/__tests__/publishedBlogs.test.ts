import assert from "node:assert/strict";
import test from "node:test";
import { publishedBlogs } from "../publishedBlogs.ts";

test("only active articles whose date has arrived are public", () => {
  const now = new Date("2027-01-04T03:30:00Z");
  assert.deepEqual(publishedBlogs(now), {
    status: "active",
    createdAt: { $lte: now },
  });
});

test("the date is read on every call, so waiting articles appear", () => {
  const before = Date.now();
  assert.ok(publishedBlogs().createdAt.$lte.getTime() >= before);
});
