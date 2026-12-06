// @vitest-environment node
import { expect, it } from "vitest";
import fixture from "../../../tests/fixtures/content/site/content/about.json";
import company from "../../../tests/fixtures/content/site/data/company.json";
import { expectContentContract } from "../../../tests/helpers/contentContract";
import { aboutSchema } from "@/validation/sections/about";

it("enforces the about content contract", () => {
  const content = { ...fixture, stats: company.stats };
  expectContentContract(aboutSchema, content, ["introduction"]);
  expect(aboutSchema.parse(content)).toEqual(content);
});

it("rejects malformed statistics and unknown fields", () => {
  expect(
    aboutSchema.safeParse({
      ...fixture,
      stats: [{ value: 1, label: "x" }],
    }).success,
  ).toBe(false);
  expect(aboutSchema.safeParse({ ...fixture, extra: true }).success).toBe(
    false,
  );
});
