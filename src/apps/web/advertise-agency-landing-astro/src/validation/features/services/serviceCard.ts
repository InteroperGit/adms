import { z } from "astro/zod";
import { mediaSource, text } from "@/validation/core/shared";
import type { ServiceCatalogItem } from "@/types/features/services/serviceCatalog";
import type {
  CardActionStyle,
  CardLayout,
  CardTitleSize,
  CardVariant,
} from "@/types/features/services/serviceCard";
import type { AssertContract, SameContract } from "@/validation/core/shared";

export const cardVariantSchema = z.enum(["dark", "light", "accent", "neutral"]);
export const cardTitleSizeSchema = z.enum(["small", "medium", "large"]);
export const cardLayoutSchema = z.enum([
  "content-bottom",
  "action-bottom",
  "action-right",
]);
export const cardActionStyleSchema = z.enum(["filled", "ghost"]);
export const serviceCardActionSchema = z
  .object({
    href: text,
    label: text,
    ariaLabel: text.optional(),
    style: cardActionStyleSchema.optional(),
  })
  .strict();

export const serviceCatalogCardSchema = z
  .object({
    id: text,
    title: text,
    description: text,
    width: z.number().int().min(1).max(4),
    height: z.number().int().positive(),
    variant: cardVariantSchema.optional(),
    titleSize: cardTitleSizeSchema.optional(),
    layout: cardLayoutSchema.optional(),
    action: serviceCardActionSchema.optional(),
    image: mediaSource.optional(),
  })
  .strict();

export type ServiceCatalogCardContract = AssertContract<
  SameContract<z.output<typeof serviceCatalogCardSchema>, ServiceCatalogItem>
>;

export type CardVariantContract = AssertContract<
  SameContract<z.output<typeof cardVariantSchema>, CardVariant>
>;
export type CardTitleSizeContract = AssertContract<
  SameContract<z.output<typeof cardTitleSizeSchema>, CardTitleSize>
>;
export type CardLayoutContract = AssertContract<
  SameContract<z.output<typeof cardLayoutSchema>, CardLayout>
>;
export type CardActionStyleContract = AssertContract<
  SameContract<z.output<typeof cardActionStyleSchema>, CardActionStyle>
>;
