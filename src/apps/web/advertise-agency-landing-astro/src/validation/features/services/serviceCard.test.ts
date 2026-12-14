import { expect, it } from "vitest";
import {
  cardActionStyleSchema,
  cardLayoutSchema,
  cardTitleSizeSchema,
  cardVariantSchema,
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
