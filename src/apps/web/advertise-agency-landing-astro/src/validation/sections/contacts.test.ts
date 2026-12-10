// @vitest-environment node
import { expect, it } from "vitest";
import data from "@site-data/site/content/sections/contacts.json";
import { contactsContentSchema } from "@/validation/sections/contacts";
import { parseContent } from "@/validation/core/parseContent";
import { expectContentContract } from "@tests/helpers/contentContract";

it("validates contacts with optional dark fallback media", () => {
  expectContentContract(contactsContentSchema, data, ["subtitle"]);
  expect(contactsContentSchema.parse(data).fallback.darkSrc).toBeUndefined();
  const fallback = { ...data.fallback, darkSrc: "/favicon.svg" };
  expect(contactsContentSchema.parse({ ...data, fallback }).fallback).toEqual(
    fallback,
  );
});

it("requires valid fallback URLs and positive integer dimensions", () => {
  for (const change of [
    { src: "//evil.test/image.png" },
    { src: "https://user:pass@example.test/image.png" },
    { darkSrc: "//evil.test/image.png" },
    { darkSrc: "https://user:pass@example.test/image.png" },
    { darkSrc: "" },
    { darkSrc: 1 },
    { width: 0 },
    { height: 2.5 },
    { unexpected: true },
  ]) {
    expect(
      contactsContentSchema.safeParse({
        ...data,
        fallback: { ...data.fallback, ...change },
      }).success,
    ).toBe(false);
  }
  expect(
    contactsContentSchema.safeParse({ ...data, fallback: undefined }).success,
  ).toBe(false);
});

it("reports the contacts source and invalid fallback field", () => {
  const invalid = () =>
    parseContent(
      contactsContentSchema,
      { ...data, fallback: { ...data.fallback, width: "wide" } },
      "site/content/sections/contacts.json",
    );
  expect(invalid).toThrow("site/content/sections/contacts.json");
  expect(invalid).toThrow(/fallback\.width/);
});
