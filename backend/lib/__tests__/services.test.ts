import assert from "node:assert/strict";
import { test } from "node:test";
import { serviceDetails } from "../../../lib/serviceDetails.ts";
import { serviceGroups } from "../../../lib/services.ts";

test("every service has the content its page needs", () => {
  const ids = serviceGroups.map((group) => group.id);
  assert.equal(new Set(ids).size, ids.length);
  assert.deepEqual(Object.keys(serviceDetails).sort(), [...ids].sort());
  for (const id of ids) {
    const detail = serviceDetails[id];
    assert.ok(detail.notNeeded.length >= 2, id);
    assert.ok(detail.questions.length >= 3, id);
    assert.ok(detail.projectSlugs.length >= 2, id);
  }
});

test("service answers never retype a price", () => {
  for (const { questions } of Object.values(serviceDetails))
    for (const { a } of questions) assert.doesNotMatch(a, /[₹$]\s?\d/);
});
