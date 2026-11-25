// The services menu entry follows the visible service aggregate.
import { afterEach, expect, it, vi } from "vitest";
import fixture from "../../tests/fixtures/content/site/settings/site.json";
import navigation from "@site-data/site/settings/navigation.json";
import integrations from "@site-data/site/settings/integrations.json";

afterEach(() => {
  vi.doUnmock("./services");
  vi.doUnmock("./siteMode");
  vi.doUnmock("@site-data/site/settings/integrations.json");
  vi.resetModules();
});

it.each([false, true])(
  "filters service navigation for visibility %s",
  async (visible) => {
    vi.resetModules();
    vi.doMock("./services", () => ({
      visibleServices: visible ? [{ id: "sample" }] : [],
    }));
    const { site } = await import("./site");
    expect(site.menu).toEqual(
      navigation.menu.filter((item) => visible || item.href !== "/#services"),
    );
    expect(site.title).toBe(fixture.title);
  },
);

it.each(["setup", "live"] as const)(
  "applies %s mode to independent map and review flags",
  async (mode) => {
    for (const enabled of [false, true]) {
      vi.resetModules();
      vi.doMock("./siteMode", () => ({ siteMode: mode }));
      vi.doMock("./services", () => ({ visibleServices: [] }));
      vi.doMock("@site-data/site/settings/integrations.json", () => ({
        default: {
          ...integrations,
          yandexMap: { ...integrations.yandexMap, enabled },
          yandexReviews: { ...integrations.yandexReviews, enabled: !enabled },
        },
      }));
      const { site } = await import("./site");
      expect(site.integrations.yandexMap.enabled).toBe(
        mode === "live" && enabled,
      );
      expect(site.integrations.yandexReviews.enabled).toBe(
        mode === "live" && !enabled,
      );
    }
  },
);
