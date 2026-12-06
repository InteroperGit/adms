// @vitest-environment node
import { expect, it } from "vitest";
import fixture from "@site-data/site/content/legal/privacyPolicy.json";
import { expectContentContract } from "../../../tests/helpers/contentContract";
import { legalDocumentSchema } from "@/validation/site/legal";

it("enforces legal document and optional list contracts", () => {
  expectContentContract(legalDocumentSchema, fixture);
  expect(legalDocumentSchema.parse(fixture)).toEqual(fixture);
  expect(
    legalDocumentSchema.safeParse({
      ...fixture,
      sections: [{ heading: "Heading", content: "Body", list: ["Item"] }],
    }).success,
  ).toBe(true);
});

it("rejects malformed sections and unknown fields", () => {
  expect(
    legalDocumentSchema.safeParse({
      ...fixture,
      sections: [{ heading: "Heading", content: "Body", list: [1] }],
    }).success,
  ).toBe(false);
  expect(
    legalDocumentSchema.safeParse({ ...fixture, extra: true }).success,
  ).toBe(false);
});
