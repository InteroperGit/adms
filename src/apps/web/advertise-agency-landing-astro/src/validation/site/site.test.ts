// @vitest-environment node
import { expect, it } from "vitest";
import settings from "@site-data/site/settings/site.json";
import company from "@site-data/site/data/company.json";
import navigation from "@site-data/site/settings/navigation.json";
import integrations from "@site-data/site/settings/integrations.json";
import home from "@site-data/site/settings/home.json";
import { expectContentContract } from "@tests/helpers/contentContract";
import { parseContent } from "@/validation/core/parseContent";
import {
  companyDataSchema,
  homeSchema,
  integrationsSchema,
  navigationSchema,
  siteConfigSchema,
  siteSettingsSchema,
} from "@/validation/site/site";

const physical = {
  settings: siteSettingsSchema.parse(settings),
  company: companyDataSchema.parse(company),
  navigation: navigationSchema.parse(navigation),
  integrations: integrationsSchema.parse(integrations),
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
  expect(fixture.title).toBe(settings.title);
  expect(fixture.description).toBe(settings.description);
  expect(fixture.integrations.yandexMap).toEqual(integrations.yandexMap);
  expect(
    siteConfigSchema.safeParse({
      ...physical,
      settings: { ...physical.settings, outputCatalog: "@/validation/outside" },
    }),
  ).toMatchObject({ success: false });
});

it("validates mobile bottom navigation icon identifiers", () => {
  expect(navigationSchema.parse(navigation).bottomMenu).toHaveLength(4);
  expect(
    navigationSchema.safeParse({
      ...navigation,
      bottomMenu: navigation.bottomMenu.map((item, index) =>
        index === 0 ? { ...item, icon: "custom:briefcase" } : item,
      ),
    }).success,
  ).toBe(true);
  expect(
    navigationSchema.safeParse({
      ...navigation,
      bottomMenu: navigation.bottomMenu.map((item, index) =>
        index === 0 ? { ...item, icon: "" } : item,
      ),
    }).success,
  ).toBe(false);
});

it("validates article reveal modes and defaults older settings to fade", () => {
  expect(
    siteSettingsSchema.parse({ ...settings, articleReveal: undefined })
      .articleReveal,
  ).toEqual({ effect: "fade", delayMs: 200 });
  expect(
    siteSettingsSchema.parse({ ...settings, articleReveal: { delayMs: 0 } })
      .articleReveal.delayMs,
  ).toBe(0);
  expect(
    siteSettingsSchema.safeParse({
      ...settings,
      articleReveal: { delayMs: -1 },
    }).success,
  ).toBe(false);
  for (const effect of ["fade", "slide-up", "off"]) {
    expect(
      siteSettingsSchema.parse({ ...settings, articleReveal: { effect } })
        .articleReveal.effect,
    ).toBe(effect);
  }
  expect(
    siteSettingsSchema.safeParse({
      ...settings,
      articleReveal: { effect: "zoom" },
    }).success,
  ).toBe(false);
});

it("validates breadcrumb labels and destinations", () => {
  const home = { label: "Start", href: "/start/" };
  expect(
    siteSettingsSchema.parse({
      ...settings,
      breadcrumbs: { ...settings.breadcrumbs, customPage: home },
    }).breadcrumbs.customPage,
  ).toEqual(home);

  for (const invalid of [
    { label: " ", href: "/" },
    { label: "Start", href: "javascript:alert(1)" },
    { label: "Start", href: "//example.test/" },
    { label: "Start" },
  ]) {
    expect(
      siteSettingsSchema.safeParse({
        ...settings,
        breadcrumbs: { ...settings.breadcrumbs, home: invalid },
      }).success,
    ).toBe(false);
  }
});

it("validates the sitemap page size and defaults older settings", () => {
  expect(
    siteSettingsSchema.parse({ ...settings, sitemap: undefined }).sitemap,
  ).toEqual({ itemsPerGroup: 10 });
  expect(
    siteSettingsSchema.parse({
      ...settings,
      sitemap: { itemsPerGroup: 24 },
    }).sitemap.itemsPerGroup,
  ).toBe(24);

  for (const itemsPerGroup of [0, -1, 1.5]) {
    expect(
      siteSettingsSchema.safeParse({
        ...settings,
        sitemap: { itemsPerGroup },
      }).success,
    ).toBe(false);
  }
});

it("validates homepage transition and surface settings", () => {
  const section = physical.sections.sections[0];
  for (const transition of ["crest", "wave", "diagonal", "none"]) {
    expect(
      homeSchema.parse({
        ...home,
        sections: home.sections.map((item, index) =>
          index === 0 ? { ...item, transition } : item,
        ),
      }).sections[0].transition,
    ).toBe(transition);
  }
  for (const surface of ["light", "soft"]) {
    expect(
      homeSchema.parse({
        ...home,
        sections: home.sections.map((item, index) =>
          index === 0 ? { ...item, surface } : item,
        ),
      }).sections[0].surface,
    ).toBe(surface);
  }
  expect(
    homeSchema.safeParse({
      ...home,
      sections: home.sections.map((item, index) =>
        index === 0 ? { ...item, transition: "unknown" } : item,
      ),
    }).success,
  ).toBe(false);
  expect(
    homeSchema.safeParse({
      ...home,
      sections: home.sections.map((item, index) =>
        index === 0 ? { ...item, surface: "bright" } : item,
      ),
    }).success,
  ).toBe(false);
  expect(section.surface).toBe("light");
  const repeated = home.sections.map((item, index) =>
    index === 1 ? { ...item, id: home.sections[0].id } : item,
  );
  const result = homeSchema.safeParse({ ...home, sections: repeated });
  expect(result.success).toBe(false);
  if (!result.success) {
    expect(result.error.issues).toContainEqual(
      expect.objectContaining({ path: ["sections", 1, "id"] }),
    );
  }
});

it("rejects legacy map fallback settings", () => {
  expect(
    integrationsSchema.safeParse({
      ...integrations,
      yandexMap: { ...integrations.yandexMap, fallback: {} },
    }).success,
  ).toBe(false);
});

it("keeps review integration settings independent from section media", () => {
  expect(integrationsSchema.parse(integrations).yandexReviews).toEqual({
    enabled: false,
    organizationId: "1",
  });
});

it("requires string SEO fields in site settings", () => {
  for (const field of ["title", "description"]) {
    for (const value of [undefined, 42]) {
      expect(() =>
        parseContent(
          siteSettingsSchema,
          { ...settings, [field]: value },
          "site/settings/site.json",
        ),
      ).toThrow("site/settings/site.json");
    }
  }
});
