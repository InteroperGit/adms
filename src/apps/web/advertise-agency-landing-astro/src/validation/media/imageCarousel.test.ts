// @vitest-environment node
import { describe, expect, it } from "vitest";
import fixtures from "../../../tests/fixtures/content/unitContracts.json";
import {
  carouselContentSchema,
  carouselItemSchema,
  carouselOptionsSchema,
  carouselPresentationSchema,
  carouselTextContrast,
  displayCarouselItemsSchema,
  safeCarouselUrl,
} from "@/validation/media/imageCarousel";

describe("image carousel contracts", () => {
  it("accepts the versioned carousel fixture", () => {
    expect(
      carouselContentSchema.safeParse(fixtures["about-carousel"]).success,
    ).toBe(true);
  });

  it("applies safe defaults and validates interval boundaries", () => {
    expect(carouselOptionsSchema.parse({}).intervalMs).toBe(7000);
    expect(
      carouselOptionsSchema.safeParse({ intervalMs: 2147483647 }).success,
    ).toBe(true);
    expect(
      carouselOptionsSchema.safeParse({ intervalMs: 2147483648 }).success,
    ).toBe(false);
    expect(carouselOptionsSchema.safeParse({ intervalMs: 4999 }).success).toBe(
      false,
    );
  });

  it("requires readable colors with sufficient contrast", () => {
    expect(carouselTextContrast("#ffffff", "dark")).toBe(21);
    expect(carouselTextContrast("#000000", "light")).toBe(21);
    expect(
      carouselPresentationSchema.safeParse({ textColor: "#000000" }).success,
    ).toBe(false);
    expect(
      carouselPresentationSchema.safeParse({ textColor: "#zzzzzz" }).success,
    ).toBe(false);
  });

  it.each([
    "//host",
    "/bad path",
    "/bad\\path",
    " #a",
    "#",
    "javascript:alert(1)",
    "https://u:p@example.test",
    "https://[bad",
  ])("rejects unsafe carousel URL %s", (value) => {
    expect(safeCarouselUrl(value, true)).toBe(false);
  });

  it.each(["/asset", "#a", "https://example.test/a"])(
    "accepts safe carousel URL %s",
    (value) => {
      expect(safeCarouselUrl(value, true)).toBe(true);
    },
  );

  it("allows decorative images but rejects incomplete links", () => {
    const item = {
      id: 1,
      image: "/a.png",
      imageAlt: "",
      imageWidth: 1,
      imageHeight: 1,
    };
    expect(carouselItemSchema.safeParse(item).success).toBe(true);
    expect(carouselItemSchema.safeParse({ ...item, href: "/a" }).success).toBe(
      false,
    );
  });
});

it("checks slide IDs as rendered without changing their values", () => {
  const [slide] = fixtures["about-carousel"].items;
  const first = { ...slide, id: 1 };
  const second = { ...slide, id: "other" };
  const slides = displayCarouselItemsSchema.parse([first, second]);
  expect(slides.map(({ id }) => id)).toEqual([1, "other"]);
  const duplicate = displayCarouselItemsSchema.safeParse([
    first,
    { ...second, id: "1" },
  ]);
  expect(duplicate.error?.issues).toMatchObject([{ path: [1, "id"] }]);
});
