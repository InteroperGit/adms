import { z } from "astro/zod";
import type { SiteMode } from "../types/site";
import type { AssertContract, SameContract } from "./shared";

export const imageSchema = z
  .object({
    src: z.string(),
    alt: z.string(),
    width: z.number(),
    height: z.number(),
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
    mode: z.enum(["setup", "live"]).default("live"),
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
  })
  .strict();

export const seoSchema = z
  .object({ title: z.string(), description: z.string() })
  .strict();

export const contactsDataSchema = z
  .object({
    phone: z.string(),
    email: z.string(),
    address: z.string(),
    workHours: z.string(),
    workHoursWeekend: z.string(),
  })
  .strict();

export const companyDataSchema = z
  .object({
    stats: z.array(z.object({ value: z.string(), label: z.string() }).strict()),
    logoText: z.string(),
  })
  .strict();

export const navigationSchema = z
  .object({
    menu: z.array(linkSchema),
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
        placeholder: imageSchema,
      })
      .strict(),
    submission: z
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

export const homeSchema = z
  .object({
    sections: z
      .object({
        about: sectionSchema,
        projects: sectionSchema,
        reviews: sectionSchema,
        contacts: sectionSchema.extend({ panelTitle: z.string() }).strict(),
      })
      .strict(),
  })
  .strict();

const siteConfigInputSchema = z
  .object({
    settings: siteSettingsSchema,
    seo: seoSchema,
    contacts: contactsDataSchema,
    company: companyDataSchema,
    navigation: navigationSchema,
    integrations: integrationsSchema,
    footer: footerSchema,
  })
  .strict();

export const siteConfigSchema = siteConfigInputSchema.transform(
  ({ settings, seo, contacts, company, navigation, integrations, footer }) => ({
    ...settings,
    ...seo,
    contacts,
    logoText: company.logoText,
    ...navigation,
    integrations: {
      yandexMap: integrations.yandexMap,
      yandexReviews: integrations.yandexReviews,
    },
    ...footer,
  }),
);

export type SiteModeSchemaContract = AssertContract<
  SameContract<z.output<typeof siteSettingsSchema>["mode"], SiteMode>
>;
