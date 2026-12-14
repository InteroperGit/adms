import { afterEach, expect, it, vi } from "vitest";

afterEach(() => {
  vi.unstubAllEnvs();
  vi.resetModules();
});

it.each(["development", "production"] as const)(
  "resolves the explicit %s mode",
  async (mode) => {
    vi.stubEnv("SITE_MODE", mode);
    const { siteMode, resolveSiteMode } =
      await import("@/content/settings/siteMode");
    expect(siteMode).toBe(mode);
    expect(resolveSiteMode(mode)).toBe(mode);
  },
);

it.each([undefined, ""])("rejects missing mode %s", async (mode) => {
  const { resolveSiteMode } = await import("@/content/settings/siteMode");
  expect(() => resolveSiteMode(mode)).toThrow("SITE_MODE is required");
});

it("rejects an invalid mode", async () => {
  const { resolveSiteMode } = await import("@/content/settings/siteMode");
  expect(() => resolveSiteMode("preview")).toThrow("SITE_MODE");
});

it.each([undefined, "", "preview"])(
  "rejects invalid environment mode %s at module load",
  async (mode) => {
    vi.stubEnv("SITE_MODE", mode);
    await expect(import("@/content/settings/siteMode")).rejects.toThrow(
      "SITE_MODE",
    );
  },
);
