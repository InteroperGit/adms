import { z } from "astro/zod";
import type {
  CardActionStyle,
  CardLayout,
  CardStyle,
  CardTitleSize,
  CardVariant,
} from "@/types/features/services/servicePromoCard";
import type { AssertContract, SameContract } from "@/validation/core/shared";

export const cardVariantSchema = z.enum(["dark", "light", "accent", "neutral"]);
export const cardTitleSizeSchema = z.enum(["small", "medium", "large"]);
export const cardStyleSchema = z.enum(["text", "link"]);
export const cardLayoutSchema = z.enum([
  "content-bottom",
  "action-bottom",
  "action-right",
]);
export const cardActionStyleSchema = z.enum(["filled", "ghost"]);

export type CardVariantContract = AssertContract<
  SameContract<z.output<typeof cardVariantSchema>, CardVariant>
>;
export type CardTitleSizeContract = AssertContract<
  SameContract<z.output<typeof cardTitleSizeSchema>, CardTitleSize>
>;
export type CardStyleContract = AssertContract<
  SameContract<z.output<typeof cardStyleSchema>, CardStyle>
>;
export type CardLayoutContract = AssertContract<
  SameContract<z.output<typeof cardLayoutSchema>, CardLayout>
>;
export type CardActionStyleContract = AssertContract<
  SameContract<z.output<typeof cardActionStyleSchema>, CardActionStyle>
>;
