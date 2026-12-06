import { afterEach, expect, it, vi } from "vitest";

afterEach(() => {
  vi.doUnmock("@site-data/site/data/aboutMedia.json");
  vi.doUnmock("@site-data/site/settings/about.json");
  vi.resetModules();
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
      { ...base, id: "2", status: "demo" },
      { ...base, id: "3", status: "published" },
    ],
  }));
  const { aboutMedia } = await import("@/content/sections/aboutMedia");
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
  await expect(import("@/content/sections/aboutMedia")).rejects.toThrow(
    "Invalid content in data/content/data/site/data/aboutMedia.json",
  );
});
