import { expect, it } from "vitest";
import {
  cardActionStyleSchema,
  cardLayoutSchema,
  cardTitleSizeSchema,
  cardVariantSchema,
  serviceCatalogCardSchema,
} from "./serviceCard";

it.each([
  [cardVariantSchema, ["dark", "light", "accent", "neutral"], "other"],
  [cardTitleSizeSchema, ["small", "medium", "large"], "other"],
  [
    cardLayoutSchema,
    ["content-bottom", "action-bottom", "action-right"],
    "other",
  ],
  [cardActionStyleSchema, ["filled", "ghost"], "other"],
])("validates shared card settings", (schema, valid, invalid) => {
  for (const value of valid) {
    expect(schema.safeParse(value).success).toBe(true);
  }
  expect(schema.safeParse(invalid).success).toBe(false);
});

it("validates nested catalog card actions and rejects the legacy field", () => {
  const card = {
    id: "service",
    title: "Service",
    description: "Description",
    width: 1,
    height: 1,
  };
  const action = { label: "Details", href: "/service/" };
  for (const change of [
    {},
    { style: "filled" },
    { style: "ghost", ariaLabel: "Details about Service" },
  ]) {
    const value = { ...card, action: { ...action, ...change } };
    expect(serviceCatalogCardSchema.parse(value)).toEqual(value);
  }
  for (const change of [
    { style: "other" },
    { ariaLabel: "" },
    { ariaLabel: "  " },
    { ariaLabel: 42 },
    { extra: true },
  ]) {
    expect(
      serviceCatalogCardSchema.safeParse({
        ...card,
        action: { ...action, ...change },
      }).success,
    ).toBe(false);
  }
  expect(
    serviceCatalogCardSchema.safeParse({
      ...card,
      action,
      actionStyle: "filled",
    }).success,
  ).toBe(false);
});
