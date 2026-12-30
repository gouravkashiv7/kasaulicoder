import assert from "node:assert/strict";
import { test } from "node:test";
import { type Company, organizationFacts } from "../../../lib/company.ts";

const empty: Company = {
  legalName: null,
  address: null,
  email: null,
  phone: null,
  governingLaw: null,
  registration: null,
};

test("unknown company facts are left out of structured data", () => {
  assert.deepEqual(organizationFacts(empty), {});
  assert.deepEqual(organizationFacts({ ...empty, email: "a@b.co" }), {
    email: "a@b.co",
  });
});

test("known facts use schema.org names; law and registration are not included", () => {
  assert.deepEqual(
    organizationFacts({
      legalName: "Example",
      address: "1 Road",
      email: "a@b.co",
      phone: "+91 1",
      governingLaw: "India",
      registration: "GSTIN 1",
    }),
    {
      legalName: "Example",
      address: "1 Road",
      email: "a@b.co",
      telephone: "+91 1",
    },
  );
});
