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
  const { variant, titleSize, layout, ...required } = fixture.cards[0];
  expect(
    servicesPageSchema.safeParse({ ...fixture, cards: [required] }).success,
  ).toBe(true);
  for (const change of [
    { variant: "invalid" },
    { titleSize: "invalid" },
    { headingLevel: 2 },
    { layout: "invalid" },
    { actionStyle: "filled" },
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
      cards: [{ ...required, variant, titleSize, layout }],
    }).success,
  ).toBe(true);
});

it("validates nested page card actions and rejects the legacy field", () => {
  const { action: _action, ...card } = fixture.cards[0];
  const action = { label: "Details", href: "/service/" };
  const withAction = (change: object) => ({
    ...fixture,
    cards: [{ ...card, action: { ...action, ...change } }],
  });
  for (const change of [
    {},
    { style: "filled" },
    { style: "ghost", ariaLabel: "Details about Service" },
  ]) {
    expect(servicesPageSchema.parse(withAction(change))).toEqual(
      withAction(change),
    );
  }
  for (const change of [
    { style: "other" },
    { ariaLabel: "" },
    { ariaLabel: "  " },
    { ariaLabel: 42 },
    { extra: true },
  ]) {
    expect(servicesPageSchema.safeParse(withAction(change)).success).toBe(
      false,
    );
  }
  expect(
    servicesPageSchema.safeParse({
      ...fixture,
      cards: [{ ...card, action, actionStyle: "filled" }],
    }).success,
  ).toBe(false);
});
