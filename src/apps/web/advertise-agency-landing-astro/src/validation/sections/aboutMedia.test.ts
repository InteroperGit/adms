// @vitest-environment node
import { expect, it } from "vitest";
import {
  aboutMediaSchema,
  aboutSettingsSchema,
} from "@/validation/sections/aboutMedia";

it("validates every media record and rejects duplicate ids", () => {
  const item = {
    id: "1",
    enabled: false,
    image: "/a.png",
    imageAlt: "",
    imageWidth: 1,
    imageHeight: 1,
    status: "draft",
  };
  expect(aboutMediaSchema.safeParse([item]).success).toBe(true);
  expect(aboutMediaSchema.safeParse([item, item]).success).toBe(false);
  expect(
    aboutMediaSchema.safeParse([{ ...item, image: "//bad" }]).success,
  ).toBe(false);
  expect(aboutMediaSchema.safeParse([{ ...item, href: "/a" }]).success).toBe(
    false,
  );
  expect(aboutMediaSchema.safeParse([{ ...item, extra: true }]).success).toBe(
    false,
  );
});

it("keeps About carousel settings under their own schema", () => {
  expect(aboutSettingsSchema.safeParse({ options: {} }).success).toBe(true);
  expect(
    aboutSettingsSchema.safeParse({ options: { intervalMs: 4999 } }).success,
  ).toBe(false);
});
