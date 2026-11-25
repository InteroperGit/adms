// @vitest-environment node
import { expect, it } from "vitest";
import seo from "../../tests/fixtures/content/site/content/seo.json";
import settings from "../../tests/fixtures/content/site/settings/site.json";
import contacts from "../../tests/fixtures/content/site/data/contacts.json";
import company from "../../tests/fixtures/content/site/data/company.json";
import navigation from "@site-data/site/content/navigation.json";
import integrations from "@site-data/site/settings/integrations.json";
import footer from "../../tests/fixtures/content/site/content/footer.json";
import home from "../../tests/fixtures/content/site/content/home.json";
import { expectContentContract } from "../../tests/helpers/contentContract";
import { parseContent } from "./parseContent";
import {
  companyDataSchema,
  contactsDataSchema,
  footerSchema,
  homeSchema,
  integrationsSchema,
  navigationSchema,
  siteConfigSchema,
  siteSettingsSchema,
  seoSchema,
} from "./site";

const physical = {
  settings: siteSettingsSchema.parse(settings),
  seo: seoSchema.parse(seo),
  contacts: contactsDataSchema.parse(contacts),
  company: companyDataSchema.parse(company),
  navigation: navigationSchema.parse(navigation),
  integrations: integrationsSchema.parse(integrations),
  footer: footerSchema.parse(footer),
  sections: homeSchema.parse(home),
};
const { sections: _sections, ...sitePhysical } = physical;
const fixture = siteConfigSchema.parse(sitePhysical);

it("validates each physical site JSON node and the assembled config", () => {
  for (const [name, value] of Object.entries(physical)) {
    expect(value, name).toBeDefined();
  }
  expectContentContract(homeSchema, physical.sections);
  expect(siteConfigSchema.parse(sitePhysical)).toEqual(fixture);
  expect(fixture.title).toBe(seo.title);
  expect(fixture.integrations.yandexMap).toEqual(integrations.yandexMap);
  expect(
    siteConfigSchema.safeParse({
      ...physical,
      settings: { ...physical.settings, outputCatalog: "../outside" },
    }),
  ).toMatchObject({ success: false });
});

it("validates the mode and defaults older settings to live", () => {
  expect(siteSettingsSchema.parse({ ...settings, mode: undefined }).mode).toBe(
    "live",
  );
  expect(siteSettingsSchema.parse({ ...settings, mode: "setup" }).mode).toBe(
    "setup",
  );
  expect(
    siteSettingsSchema.safeParse({ ...settings, mode: "demo" }).success,
  ).toBe(false);
});

it("reports the source when a physical site node is invalid", () => {
  const invalid = () =>
    parseContent(
      integrationsSchema,
      {
        ...integrations,
        yandexMap: {
          ...integrations.yandexMap,
          fallback: { ...integrations.yandexMap.fallback, width: "wide" },
        },
      },
      "data/content/data/site/settings/integrations.json",
    );
  expect(invalid).toThrow(
    `Invalid content in data/content/data/site/settings/integrations.json`,
  );
  expect(invalid).toThrow(/yandexMap\.fallback\.width/);
});
