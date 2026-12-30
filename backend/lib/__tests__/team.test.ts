import assert from "node:assert/strict";
import { test } from "node:test";
import { profilePaths, teamSlug } from "../../../lib/team.ts";

test("teamSlug makes a readable URL part from a name", () => {
  assert.equal(teamSlug("Gourav Kashiv"), "gourav-kashiv");
  assert.equal(teamSlug("  A. B  Thakur "), "a-b-thakur");
  assert.equal(teamSlug("José Núñez"), "jose-nunez");
  assert.equal(teamSlug(""), "");
});

test("only members with public work get a profile", () => {
  const members = [
    { _id: "1", name: "Asha Rao" },
    { _id: "2", name: "No Work" },
  ];
  assert.deepEqual(
    [...profilePaths(members, new Set(["1", "someone-else"]))],
    [["1", "/team/asha-rao"]],
  );
});

test("members whose names make the same or an empty slug get no profile", () => {
  const members = [
    { _id: "1", name: "Asha Rao" },
    { _id: "2", name: "asha  rao" },
    { _id: "3", name: "आशा" },
  ];
  assert.equal(profilePaths(members, new Set(["1", "2", "3"])).size, 0);
  // Even when only one of them has work, the URL would be ambiguous
  assert.equal(profilePaths(members, new Set(["1"])).size, 0);
});
