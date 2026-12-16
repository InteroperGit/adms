import { expect, it } from "vitest";
import {
  cardActionStyleSchema,
  cardLayoutSchema,
  cardTitleSizeSchema,
  cardVariantSchema,
  serviceCardConfigSchema,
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

it("validates strict card configuration and dimensions", () => {
  const card = { id: "service", width: 1, height: 1 };
  const action = {
    label: "Read",
    href: "/custom/",
    ariaLabel: "Read about service",
    style: "ghost",
  };
  expect(serviceCardConfigSchema.parse({ ...card, action })).toEqual({
    ...card,
    action,
  });
  for (const change of [
    { width: 0 },
    { width: 5 },
    { width: 1.5 },
    { height: 0 },
    { height: 1.5 },
    { actionStyle: "ghost" },
    { action: { ...action, style: "other" } },
    { action: { ...action, href: "javascript:alert(1)" } },
    { action: { ...action, label: " " } },
    { action: { ...action, extra: true } },
    { title: "Old" },
    { description: "Old" },
  ]) {
    expect(
      serviceCardConfigSchema.safeParse({ ...card, ...change }).success,
    ).toBe(false);
  }
});
