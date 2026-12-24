import { expect, it } from "vitest";
import fixture from "@site-data/site/settings/cookies.json";
import { cookieInventorySchema } from "./cookies";

it("validates cookie entries and their checked state", () => {
  expect(cookieInventorySchema.parse(fixture)).toEqual(fixture);
  expect(cookieInventorySchema.parse({ entries: [] })).toEqual({
    entries: [],
  });
  for (const entry of fixture.entries) {
    expect(entry.name).toBeTruthy();
    expect(entry.purpose).toBeTruthy();
    expect(entry.provider).toBeTruthy();
    expect(entry.retention).toBeTruthy();
    expect(entry.category).toBeTruthy();
    expect(typeof entry.alwaysChecked).toBe("boolean");
  }
  expect(
    cookieInventorySchema.safeParse({
      entries: [{ ...fixture.entries[0], category: "" }],
    }).success,
  ).toBe(false);
  expect(
    cookieInventorySchema.safeParse({
      entries: [{ name: "_missing" }],
    }).success,
  ).toBe(false);
  expect(
    cookieInventorySchema.safeParse({
      entries: [{ ...fixture.entries[0], alwaysChecked: "yes" }],
    }).success,
  ).toBe(false);
});
