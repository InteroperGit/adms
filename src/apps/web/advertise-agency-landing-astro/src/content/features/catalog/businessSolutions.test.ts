import { afterEach, expect, it, vi } from "vitest";
import fixture from "@site-data/site/data/businessSolutions.json";
import { businessSolutions } from "@/content/features/catalog/businessSolutions";

afterEach(() => {
  vi.doUnmock("@site-data/site/data/businessSolutions.json");
  vi.doUnmock("@site-data/site/content/sections/businessSolutions.json");
  vi.resetModules();
});

it("preserves authored business solution copy and media", () => {
  expect(businessSolutions.map(({ id }) => id)).toEqual(
    fixture.map(({ id }) => id),
  );
  expect(businessSolutions[0]?.carousel).toEqual(fixture[0]?.carousel);
  expect(businessSolutions[0]?.attribution).toEqual(fixture[0]?.attribution);
});

it.each([
  [
    "@site-data/site/data/businessSolutions.json",
    "site/data/businessSolutions.json",
  ],
  [
    "@site-data/site/content/sections/businessSolutions.json",
    "site/content/sections/businessSolutions.json",
  ],
])("reports the invalid source path for %s", async (modulePath, sourcePath) => {
  vi.resetModules();
  vi.doMock(modulePath, () => ({ default: null }));
  await expect(
    import("@/content/features/catalog/businessSolutions"),
  ).rejects.toThrow(sourcePath);
});
