import { expect, it } from "vitest";
import fixture from "@site-data/site/content/pages/services.json";
import { servicesPageSchema } from "./services";

it("validates page status and strict card settings", () => {
  expect(servicesPageSchema.parse(fixture)).toEqual(fixture);
  expect(
    servicesPageSchema.safeParse({ ...fixture, status: "published" }).success,
  ).toBe(true);
  for (const value of [
    { ...fixture, status: undefined },
    { ...fixture, status: "other" },
    { ...fixture, copyApproved: true },
    { ...fixture, cards: [fixture.cards[0], fixture.cards[0]] },
    ...[
      { width: 0 },
      { width: 13 },
      { width: 1.5 },
      { height: 0 },
      { actionStyle: "ghost" },
      { action: { label: "Details", href: "javascript:alert(1)" } },
      { title: "old" },
      { copyApproved: true },
      { action: {} },
    ].map((change) => ({
      ...fixture,
      cards: [{ ...fixture.cards[0], ...change }],
    })),
  ]) {
    expect(servicesPageSchema.safeParse(value).success).toBe(false);
  }
});
