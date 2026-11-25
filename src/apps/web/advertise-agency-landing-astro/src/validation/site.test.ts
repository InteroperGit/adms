// @vitest-environment node
import { expect, it } from "vitest";
import settings from "../../tests/fixtures/content/site/settings/site.json";
import contacts from "../../tests/fixtures/content/site/data/contacts.json";
import company from "../../tests/fixtures/content/site/data/company.json";
import navigation from "@site-data/site/settings/navigation.json";
import integrations from "@site-data/site/settings/integrations.json";
import footer from "../../tests/fixtures/content/site/content/footer.json";
import home from "../../tests/fixtures/content/site/content/home.json";
import { expectContentContract } from "../../tests/helpers/contentContract";
import { parseContent } from "./parseContent";
import { siteSchema } from "./site";

const fixture = {
  ...settings,
  ...contacts,
  logoText: company.logoText,
  ...navigation,
  ...footer,
  ...home,
  mapEnabled: integrations.yandexMap.enabled,
  mapFallback: integrations.yandexMap.fallback,
  mapSrc: integrations.yandexMap.src,
  yandexReviews: integrations.yandexReviews,
};

it("enforces the site settings contract", () => {
  expectContentContract(siteSchema, fixture, ["mode"]);
  expect(siteSchema.parse(fixture)).toEqual(fixture);
  expect(
    siteSchema.safeParse({ ...fixture, outputCatalog: "../outside" }),
  ).toMatchObject({ success: false });
});

it("validates the mode and defaults older settings to live", () => {
  expect(siteSchema.parse({ ...fixture, mode: undefined }).mode).toBe("live");
  expect(siteSchema.parse({ ...fixture, mode: "setup" }).mode).toBe("setup");
  expect(siteSchema.safeParse({ ...fixture, mode: "demo" }).success).toBe(
    false,
  );
});

it("reports the source when nested site settings are invalid", () => {
  const invalid = () =>
    parseContent(
      siteSchema,
      { ...fixture, mapFallback: { ...fixture.mapFallback, width: "wide" } },
      "data/content/data/site/settings/site.json",
    );
  expect(invalid).toThrow(
    /Invalid content in data\/content\/data\/site\/settings\/site\.json/,
  );
  expect(invalid).toThrow(/mapFallback\.width/);
});
