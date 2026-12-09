// @vitest-environment node
import { expect, it } from "vitest";
import settings from "@site-data/site/settings/site.json";
import company from "@site-data/site/data/company.json";
import navigation from "@site-data/site/settings/navigation.json";
import integrations from "@site-data/site/settings/integrations.json";
import footer from "@site-data/site/content/footer.json";
import home from "@site-data/site/settings/home.json";
import { expectContentContract } from "@tests/helpers/contentContract";
import { parseContent } from "@/validation/core/parseContent";
import {
  companyDataSchema,
  footerSchema,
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

it("requires valid site image URLs and positive integer dimensions", () => {
  for (const change of [
    { src: "//evil.test/image.png" },
    { src: "https://user:pass@example.test/image.png" },
    { width: 0 },
    { height: 2.5 },
  ]) {
    expect(
      siteConfigSchema.safeParse({
        ...sitePhysical,
        integrations: {
          ...integrations,
          yandexMap: {
            ...integrations.yandexMap,
            fallback: { ...integrations.yandexMap.fallback, ...change },
          },
        },
      }).success,
    ).toBe(false);
  }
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

it("normalizes legacy review images and validates both theme sources", () => {
  const placeholder = integrations.yandexReviews.placeholder;
  const legacy = integrationsSchema.parse({
    ...integrations,
    yandexReviews: {
      ...integrations.yandexReviews,
      placeholder: { ...placeholder, src: "/legacy.svg" },
    },
  });
  expect(legacy.yandexReviews.placeholder.src).toEqual({
    light: "/legacy.svg",
    dark: "/legacy.svg",
  });
  expect(
    integrationsSchema.safeParse({
      ...integrations,
      yandexReviews: {
        ...integrations.yandexReviews,
        placeholder: { ...placeholder, src: { light: "/light.svg", dark: "" } },
      },
    }).success,
  ).toBe(false);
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
