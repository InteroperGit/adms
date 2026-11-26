import { afterEach, expect, it, vi } from "vitest";

afterEach(() => {
  vi.doUnmock("@site-data/site/settings/site.json");
  vi.resetModules();
});

it.each([
  [undefined, "live"],
  ["setup", "setup"],
  ["live", "live"],
])("loads mode %s as %s", async (input, expected) => {
  vi.doMock("@site-data/site/settings/site.json", () => ({
    default: { mode: input },
  }));
  expect((await import("./siteMode")).siteMode).toBe(expected);
});

it("rejects an invalid mode at the content boundary", async () => {
  vi.doMock("@site-data/site/settings/site.json", () => ({
    default: { mode: "demo" },
  }));
  await expect(import("./siteMode")).rejects.toThrow(/site\.json:mode/);
});

