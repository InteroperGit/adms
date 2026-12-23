import { z } from "astro/zod";
import type { ArticleReveal } from "@/types/site/site";
import type { AssertContract, SameContract } from "@/validation/core/shared";
import { actionRailConfigSchema } from "@/validation/site/actionRail";
import { mediaSource, safeLink, text } from "@/validation/core/shared";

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

const breadcrumbLinkSchema = z.object({ label: text, href: safeLink }).strict();

const footerSocialLinkSchema = linkSchema.extend({
  href: z.url({ protocol: /^https$/ }),
});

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
    title: z.string(),
    description: z.string(),
    articleDraftNotice: z.string(),
    breadcrumbs: z.record(text, breadcrumbLinkSchema),
    titleTemplate: z.string().min(1),
    actionRails: actionRailConfigSchema,
    imageGallery: z
      .object({ carouselThreshold: z.number().int().positive() })
      .strict(),
    sitemap: z
      .object({
        itemsPerGroup: z.number().int().positive().default(10),
      })
      .strict()
      .default({ itemsPerGroup: 10 }),
    footer: z
      .object({
        description: z.string(),
        copyright: z.string(),
        servicesTitle: z.string().min(1),
        agencyTitle: z.string().min(1),
        contactsTitle: z.string().min(1),
        legalLabel: z.string().min(1),
        cookieSettingsLabel: z.string().min(1),
        sitemapLabel: z.string().min(1),
        socialsLabel: z.string().min(1),
        disclaimer: z.string().min(1),
        socials: z
          .object({
            vk: footerSocialLinkSchema,
            max: footerSocialLinkSchema,
            telegram: footerSocialLinkSchema,
          })
          .strict(),
      })
      .strict(),
  })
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
        icon: z.string().min(1).optional(),
      }),
    ),
    bottomMenu: z.array(
      linkSchema.extend({
        icon: z.string().min(1).optional(),
      }),
    ),
    legal: z.array(linkSchema),
  })
  .strict();

export const integrationsSchema = z
  .object({
    yandexMap: z.object({ enabled: z.boolean(), src: z.string() }).strict(),
    yandexReviews: z
      .object({
        enabled: z.boolean(),
        organizationId: z.string(),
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
    company: companyDataSchema,
    navigation: navigationSchema,
    integrations: integrationsSchema,
  })
  .strict();

export const siteConfigSchema = siteConfigInputSchema.transform(
  ({ settings, company, navigation, integrations }) => ({
    ...settings,
    company: { contacts: company.contacts },
    logoText: company.logoText,
    ...navigation,
    integrations: {
      yandexMap: integrations.yandexMap,
      yandexReviews: integrations.yandexReviews,
    },
  }),
);

export type ArticleRevealSchemaContract = AssertContract<
  SameContract<
    z.output<typeof siteSettingsSchema>["articleReveal"],
    ArticleReveal
  >
>;
