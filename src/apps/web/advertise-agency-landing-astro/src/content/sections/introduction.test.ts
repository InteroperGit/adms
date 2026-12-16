// Validate the introduction boundary and its shared card builder input.
import { afterEach, expect, it, vi } from "vitest";
import fixture from "@site-data/site/content/sections/introduction.json";

const build = vi.hoisted(() => vi.fn(() => []));
vi.mock("@/content/features/catalog/services", () => ({
  buildServiceCards: build,
}));

afterEach(() => {
  vi.doUnmock("@site-data/site/content/sections/introduction.json");
  vi.resetModules();
  build.mockClear();
});

it("exports introduction copy and delegates ordered card settings", async () => {
  const result = await import("./introduction");
  expect(result.introduction.cards).toEqual(fixture.cards);
  expect(result.visibleIntroductionCards).toEqual([]);
  expect(build).toHaveBeenCalledWith(
    fixture.cards,
    "data/content/data/site/content/sections/introduction.json",
  );
});

it("rejects an unsupported action at the export boundary", async () => {
  vi.doMock("@site-data/site/content/sections/introduction.json", () => ({
    default: {
      ...fixture,
      action: { ...fixture.action, href: "javascript:alert(1)" },
    },
  }));
  await expect(import("./introduction")).rejects.toThrow("Invalid content");
});
