import { expect, it } from "vitest";
import {
  cardActionStyleSchema,
  cardLayoutSchema,
  cardStyleSchema,
  cardTitleSizeSchema,
  cardVariantSchema,
} from "./servicePromoCard";

it.each([
  [cardVariantSchema, ["dark", "light", "accent", "neutral"], "other"],
  [cardTitleSizeSchema, ["small", "medium", "large"], "other"],
  [cardStyleSchema, ["text", "link"], "other"],
  [
    cardLayoutSchema,
    ["content-bottom", "action-bottom", "action-right"],
    "other",
  ],
  [cardActionStyleSchema, ["filled", "text"], "other"],
])("validates shared card settings", (schema, valid, invalid) => {
  for (const value of valid) {
    expect(schema.safeParse(value).success).toBe(true);
  }
  expect(schema.safeParse(invalid).success).toBe(false);
});
