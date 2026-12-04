// Site navigation retains the configured entries independently of services.
import { afterEach, expect, it, vi } from "vitest";
import fixture from "../../tests/fixtures/content/site/content/seo.json";
import navigation from "@site-data/site/content/navigation.json";
import integrations from "@site-data/site/settings/integrations.json";

afterEach(() => {
  vi.doUnmock("./catalog/services");
  vi.doUnmock("./siteMode");
  vi.doUnmock("@site-data/site/content/navigation.json");
  vi.doUnmock("@site-data/site/settings/integrations.json");
  vi.resetModules();
});

it.each([false, true])(
  "retains service navigation for visibility %s",
  async (visible) => {
    vi.resetModules();
    vi.doMock("./catalog/services", () => ({
      visibleServices: visible ? [{ id: "sample" }] : [],
    }));
    const menu = [...navigation.menu, { label: "Услуги", href: "/#services" }];
    vi.doMock("@site-data/site/content/navigation.json", () => ({
      default: { ...navigation, menu },
    }));
    const { site } = await import("./site");
    expect(site.menu).toEqual(menu);
    expect(site.title).toBe(fixture.title);
  },
);

it.each(["development", "production"] as const)(
  "applies %s mode to independent map and review flags",
  async (mode) => {
    for (const enabled of [false, true]) {
      vi.resetModules();
      vi.doMock("./siteMode", () => ({ siteMode: mode }));
      vi.doMock("./catalog/services", () => ({ visibleServices: [] }));
      vi.doMock("@site-data/site/settings/integrations.json", () => ({
        default: {
          ...integrations,
          yandexMap: { ...integrations.yandexMap, enabled },
          yandexReviews: { ...integrations.yandexReviews, enabled: !enabled },
        },
      }));
      const { site } = await import("./site");
      expect(site.integrations.yandexMap.enabled).toBe(
        mode === "production" && enabled,
      );
      expect(site.integrations.yandexReviews.enabled).toBe(
        mode === "production" && !enabled,
      );
    }
  },
);
