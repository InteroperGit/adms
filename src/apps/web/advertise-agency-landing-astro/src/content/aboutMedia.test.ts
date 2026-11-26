import { afterEach, expect, it, vi } from "vitest";
import { visibleAboutMedia } from "./aboutMedia";
it("withholds unconfirmed fixture media", () => {
  expect(visibleAboutMedia).toEqual([]);
});

afterEach(() => {
  vi.doUnmock("@site-data/site/data/aboutMedia.json");
  vi.doUnmock("@site-data/site/settings/about.json");
  vi.resetModules();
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
  await expect(import("./aboutMedia")).rejects.toThrow(
    "Invalid content in data/content/data/site/data/aboutMedia.json",
  );
});

