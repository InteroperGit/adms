// The icon export keeps all configured registry keys and values.
import { afterEach, expect, it, vi } from "vitest";
import fixture from "@site-data/site/settings/icons.json";
import { icons } from "@/content/media/icons";

afterEach(() => {
  vi.doUnmock("@site-data/site/settings/icons.json");
  vi.resetModules();
});

it("exports the configured top-level and nested icon keys", () => {
  expect(icons).toEqual(fixture);
  expect(Object.keys(icons)).toEqual(
    expect.arrayContaining([
      "phone",
      "email",
      "address",
      "clock",
      "arrow",
      "butterfly",
      "sparkles",
      "mail",
      "menu",
      "social",
    ]),
  );
  expect(Object.keys(icons.menu)).toEqual(
    expect.arrayContaining(["open", "close"]),
  );
  expect(Object.keys(icons.social)).toEqual(
    expect.arrayContaining(["youtube", "telegram", "vk"]),
  );
});

it("reports the source of invalid icon settings", async () => {
  vi.doMock("@site-data/site/settings/icons.json", () => ({
    default: { ...fixture, menu: null },
  }));
  await expect(import("@/content/media/icons")).rejects.toThrow(
    "Invalid content in data/content/data/site/settings/icons.json",
  );
});
