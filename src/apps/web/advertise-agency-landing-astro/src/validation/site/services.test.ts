import { expect, it } from "vitest";
import fixture from "@site-data/site/content/pages/services.json";
import { servicesPageSchema } from "./services";

it("validates page copy and rejects duplicates and unrecognized fields", () => {
  expect(servicesPageSchema.parse(fixture)).toEqual(fixture);
  for (const value of [
    { ...fixture, heading: " " },
    { ...fixture, cards: [fixture.cards[0], fixture.cards[0]] },
    {
      ...fixture,
      cards: [
        {
          ...fixture.cards[0],
          name: fixture.cards[0].title,
          title: undefined,
        },
      ],
    },
    { ...fixture, cards: [{ ...fixture.cards[0], extra: true }] },
  ]) {
    expect(servicesPageSchema.safeParse(value).success).toBe(false);
  }
});

it("accepts optional card settings and rejects invalid settings", () => {
  const { variant, layout, actionStyle, ...required } = fixture.cards[0];
  expect(
    servicesPageSchema.safeParse({ ...fixture, cards: [required] }).success,
  ).toBe(true);
  for (const change of [
    { variant: "invalid" },
    { headingLevel: 2 },
    { layout: "invalid" },
    { actionStyle: "invalid" },
  ]) {
    expect(
      servicesPageSchema.safeParse({
        ...fixture,
        cards: [{ ...required, ...change }],
      }).success,
    ).toBe(false);
  }
  expect(
    servicesPageSchema.safeParse({
      ...fixture,
      cards: [{ ...required, variant, layout, actionStyle }],
    }).success,
  ).toBe(true);
});
