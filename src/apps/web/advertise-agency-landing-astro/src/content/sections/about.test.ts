// The about export preserves its versioned fixture content.
import { afterEach, expect, it, vi } from "vitest";
import fixture from "@site-data/site/content/sections/about.json";
import company from "@site-data/site/data/company.json";
import settings from "@site-data/site/settings/about.json";
import { about, aboutCarouselOptions } from "@/content/sections/about";

afterEach(() => {
  vi.doUnmock("@site-data/site/data/aboutMedia.json");
  vi.doUnmock("@site-data/site/settings/about.json");
  vi.resetModules();
});

it("exports the authored descriptions, stats and icon", () => {
  expect(about).toEqual({ ...fixture, stats: company.stats });
  expect(about.description1).toBe(fixture.description1);
  expect(about.description2).toBe(fixture.description2);
  expect(about.stats).toEqual(company.stats);
  expect(about.icon).toBe(fixture.icon);
  expect(aboutCarouselOptions).toEqual(settings.options);
});

it("reports the source of invalid carousel settings", async () => {
  vi.doMock("@site-data/site/settings/about.json", () => ({
    default: { ...settings, options: null },
  }));
  await expect(import("@/content/sections/about")).rejects.toThrow(
    "Invalid content in data/content/data/site/settings/about.json",
  );
});

it("retains media regardless of publication status", async () => {
  const base = {
    enabled: true,
    image: "/a.png",
    imageAlt: "Illustration",
    imageWidth: 1,
    imageHeight: 1,
  };
  vi.doMock("@site-data/site/data/aboutMedia.json", () => ({
    default: [
      { ...base, id: "1", status: "draft" },
      { ...base, id: "2", status: "draft" },
      { ...base, id: "3", status: "published" },
    ],
  }));
  const { aboutMedia } = await import("@/content/sections/about");
  expect(aboutMedia.map((item) => item.id)).toEqual(["1", "2", "3"]);
});

it("reports the source of an invalid disabled record", async () => {
  vi.resetModules();
  vi.doMock("@site-data/site/data/aboutMedia.json", () => ({
    default: [
      {
        id: "1",
        enabled: false,
        image: "//unsafe",
        imageAlt: "",
        imageWidth: 1,
        imageHeight: 1,
        status: "draft",
      },
    ],
  }));
  await expect(import("@/content/sections/about")).rejects.toThrow(
    "Invalid content in data/content/data/site/data/aboutMedia.json",
  );
});
