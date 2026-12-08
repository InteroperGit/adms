import { z } from "astro/zod";
import type { ArticleReveal, YandexMapConfig } from "@/types/site/site";
import type { AssertContract, SameContract } from "@/validation/core/shared";
import { actionRailConfigSchema } from "@/validation/site/actionRail";
import { mediaSource } from "@/validation/core/shared";

const DEFAULT_ARTICLE_REVEAL_DELAY_MS = 200;

export const imageSchema = z
  .object({
    src: mediaSource,
    alt: z.string(),
    width: z.number().int().positive(),
    height: z.number().int().positive(),
  })
  .strict();

export const sectionSchema = z
  .object({
    title: z.string(),
    subtitle: z.string().optional(),
  })
  .strict();

export const linkSchema = z
  .object({
    label: z.string(),
    href: z.string(),
  })
  .strict();

export const siteSettingsSchema = z
  .object({
    articleReveal: z
      .object({
        effect: z.enum(["fade", "slide-up", "off"]).default("fade"),
        delayMs: z
          .number()
          .int()
          .nonnegative()
          .default(DEFAULT_ARTICLE_REVEAL_DELAY_MS),
      })
      .strict()
      .default({ effect: "fade", delayMs: DEFAULT_ARTICLE_REVEAL_DELAY_MS }),
    outputCatalog: z
      .string()
      .min(1)
      .refine(
        (value) =>
          !value.startsWith("/") &&
          !value.includes("\\") &&
          value !== "." &&
          !value.split("/").includes(".."),
        "Must be a relative directory within the project",
      ),
    titleTemplate: z.string().min(1),
    actionRails: actionRailConfigSchema,
    imageGallery: z
      .object({ carouselThreshold: z.number().int().positive() })
      .strict(),
  })
  .strict();

export const seoSchema = z
  .object({ title: z.string(), description: z.string() })
  .strict();

export const companyDataSchema = z
  .object({
    stats: z.array(z.object({ value: z.string(), label: z.string() }).strict()),
    logoText: z.string(),
    contacts: z
      .object({
        phone: z.string(),
        email: z.string(),
        address: z.string(),
        workHours: z.string(),
        workHoursWeekend: z.string(),
      })
      .strict(),
  })
  .strict();

export const navigationSchema = z
  .object({
    menu: z.array(
      linkSchema.extend({
        icon: z
          .enum(["users", "tools", "projects", "star", "location"])
          .optional(),
      }),
    ),
    legal: z.array(linkSchema),
  })
  .strict();

export const integrationsSchema = z
  .object({
    yandexMap: z
      .object({ enabled: z.boolean(), src: z.string(), fallback: imageSchema })
      .strict(),
    yandexReviews: z
      .object({
        enabled: z.boolean(),
        organizationId: z.string(),
        placeholder: imageSchema.extend({
          src: z.union([
            mediaSource.transform((src) => ({ light: src, dark: src })),
            z.object({ light: mediaSource, dark: mediaSource }).strict(),
          ]),
        }),
      })
      .strict(),
    orderFormSubmission: z
      .object({
        enabled: z.boolean(),
        endpoint: z.string(),
        timeoutMs: z.number(),
      })
      .strict(),
  })
  .strict();

export const footerSchema = z
  .object({
    footer: z
      .object({ description: z.string(), copyright: z.string() })
      .strict(),
  })
  .strict();

const homeSectionIds = [
  "offers",
  "introduction",
  "about",
  "services",
  "projects",
  "pricing",
  "orderingProcess",
  "productionAndGuarantees",
  "reviews",
  "faq",
  "businessSolutions",
  "contacts",
  "orderInquiry",
] as const;

export const homeSchema = z
  .object({
    sections: z
      .array(
        z
          .object({
            id: z.enum(homeSectionIds),
            enabled: z.boolean(),
            transition: z.enum(["crest", "wave", "diagonal", "none"]),
            surface: z.enum(["light", "soft"]),
          })
          .strict(),
      )
      .length(homeSectionIds.length)
      .superRefine((sections, context) => {
        const seen = new Set<string>();
        sections.forEach((section, index) => {
          if (seen.has(section.id)) {
            context.addIssue({
              code: "custom",
              path: [index, "id"],
              message: `Duplicate section id: ${section.id}`,
            });
          }
          seen.add(section.id);
        });
      }),
  })
  .strict();

const siteConfigInputSchema = z
  .object({
    settings: siteSettingsSchema,
    seo: seoSchema,
    company: companyDataSchema,
    navigation: navigationSchema,
    integrations: integrationsSchema,
    footer: footerSchema,
  })
  .strict();

export const siteConfigSchema = siteConfigInputSchema.transform(
  ({ settings, seo, company, navigation, integrations, footer }) => ({
    ...settings,
    ...seo,
    company: { contacts: company.contacts },
    logoText: company.logoText,
    ...navigation,
    integrations: {
      yandexMap: integrations.yandexMap,
      yandexReviews: integrations.yandexReviews,
    },
    ...footer,
  }),
);

export type ArticleRevealSchemaContract = AssertContract<
  SameContract<
    z.output<typeof siteSettingsSchema>["articleReveal"],
    ArticleReveal
  >
>;

export type YandexMapFallbackSchemaContract = AssertContract<
  SameContract<
    z.output<typeof integrationsSchema>["yandexMap"]["fallback"],
    YandexMapConfig["fallback"]
  >
>;
