// Site navigation retains the configured entries independently of services.
import { afterEach, expect, it, vi } from "vitest";
import fixture from "@site-data/site/settings/site.json";
import navigation from "@site-data/site/settings/navigation.json";
import integrations from "@site-data/site/settings/integrations.json";

afterEach(() => {
  vi.doUnmock("@/content/features/catalog/services");
  vi.doUnmock("@/content/settings/siteMode");
  vi.doUnmock("@site-data/site/settings/navigation.json");
  vi.doUnmock("@site-data/site/settings/integrations.json");
  vi.doUnmock("@site-data/site/settings/site.json");
  vi.resetModules();
});

it("reports the site settings source when validation fails", async () => {
  vi.doMock("@site-data/site/settings/site.json", () => ({
    default: { ...fixture, title: null },
  }));
  await expect(import("@/content/site")).rejects.toThrow(
    "Invalid content in data/content/data/site/settings/site.json",
  );
});

it.each([false, true])(
  "retains service navigation for visibility %s",
  async (visible) => {
    vi.resetModules();
    vi.doMock("@/content/features/catalog/services", () => ({
      visibleServices: visible ? [{ id: "sample" }] : [],
    }));
    const menu = [...navigation.menu, { label: "Услуги", href: "/#services" }];
    vi.doMock("@site-data/site/settings/navigation.json", () => ({
      default: { ...navigation, menu },
    }));
    const { site } = await import("@/content/site");
    expect(site.menu).toEqual(menu);
    expect(site.title).toBe(fixture.title);
    expect(site.description).toBe(fixture.description);
  },
);

it.each(["development", "production"] as const)(
  "applies %s mode to independent map and review flags",
  async (mode) => {
    for (const enabled of [false, true]) {
      vi.resetModules();
      vi.doMock("@/content/settings/siteMode", () => ({ siteMode: mode }));
      vi.doMock("@/content/features/catalog/services", () => ({
        visibleServices: [],
      }));
      vi.doMock("@site-data/site/settings/integrations.json", () => ({
        default: {
          ...integrations,
          yandexMap: { ...integrations.yandexMap, enabled },
          yandexReviews: { ...integrations.yandexReviews, enabled: !enabled },
        },
      }));
      const { site } = await import("@/content/site");
      expect(site.integrations.yandexMap.enabled).toBe(
        mode === "production" && enabled,
      );
      expect(site.integrations.yandexReviews.enabled).toBe(
        mode === "production" && !enabled,
      );
    }
  },
);

it("reports the navigation source when validation fails", async () => {
  vi.resetModules();
  vi.doMock("@site-data/site/settings/navigation.json", () => ({
    default: { ...navigation, menu: null },
  }));
  await expect(import("@/content/site")).rejects.toThrow(
    "site/settings/navigation.json",
  );
});
