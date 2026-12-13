// @vitest-environment node
import { expect, it } from "vitest";
import { servicePromoCardSchema } from "@/validation/sections/servicePromoCard";

const card = {
  title: "Service",
  variant: "dark",
  description: "Service description",
};

it("accepts a valid service promo card and optional content", () => {
  expect(servicePromoCardSchema.parse(card)).toEqual(card);
  expect(
    servicePromoCardSchema.parse({
      ...card,
      href: "/services/example/",
      image: "/service.png",
      width: 2,
      height: 2,
    }),
  ).toMatchObject({ href: "/services/example/", width: 2 });
});

it("accepts omitted settings and explicit presentation settings", () => {
  expect(
    servicePromoCardSchema.safeParse({
      title: card.title,
      description: card.description,
    }).success,
  ).toBe(true);
  expect(
    servicePromoCardSchema.safeParse({
      ...card,
      cardStyle: "text",
      layout: "action-right",
      actionStyle: "filled",
    }).success,
  ).toBe(true);
});

it.each([
  { title: " " },
  { variant: "unknown" },
  { href: "javascript:alert(1)" },
  { image: "//external.test/image.png" },
  { headingLevel: 2 },
  { cardStyle: "invalid" },
  { layout: "invalid" },
  { actionStyle: "invalid" },
  { extra: true },
])("rejects invalid service promo card data %j", (change) => {
  expect(servicePromoCardSchema.safeParse({ ...card, ...change }).success).toBe(
    false,
  );
});
