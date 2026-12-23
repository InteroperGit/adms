// @vitest-environment node
import { afterEach, expect, it, vi } from "vitest";
import { getByRole } from "@testing-library/dom";
import Component from "@/components/sections/reviews/ReviewsSection.astro";
import { render } from "@tests/helpers/render";
import { reviewsSection } from "@/content/sections/reviews";

const widget = vi.hoisted(() => ({ enabled: false }));

vi.mock("@/content/site", async (importOriginal) => {
  const actual = await importOriginal<typeof import("@/content/site")>();

  return {
    get site() {
      return {
        ...actual.site,
        integrations: {
          ...actual.site.integrations,
          yandexReviews: {
            ...actual.site.integrations.yandexReviews,
            enabled: widget.enabled,
          },
        },
      };
    },
  };
});

afterEach(() => {
  widget.enabled = false;
});

it("renders the configured provider and section heading", async () => {
  const body = await render(Component, {});
  expect(Component).toBeDefined();
  expect(getByRole(body, "heading", { level: 2 })).toBeInTheDocument();
  expect(body.querySelector(".yandex-reviews")).toBeInTheDocument();
  expect(body.querySelector(".yandex-reviews-frame")).toBeNull();
  expect(
    body.querySelector(".yandex-reviews-placeholder-link img"),
  ).toHaveAttribute("alt", reviewsSection.placeholder.alt);
  expect(body.querySelector(".site-section-action a")).toHaveAttribute(
    "target",
    "_blank",
  );
  expect(body.querySelector(".site-section-action a")).toHaveTextContent(
    reviewsSection.section.action.label,
  );
});

it("uses the configured provider when enabled", async () => {
  widget.enabled = true;
  const body = await render(Component, {});

  expect(body.querySelector("#reviews")).toBeInTheDocument();
  expect(
    body.querySelector(".yandex-reviews-frame")?.getAttribute("src"),
  ).toMatch(/maps-reviews-widget\/\d+\?comments$/);
  expect(body.querySelector(".yandex-reviews-placeholder-link")).toBeNull();
  expect(body.querySelector(".site-section-action a")).toHaveAttribute(
    "href",
    reviewsSection.section.action.href,
  );
  expect(body.querySelector(".site-section-action a")).toHaveAttribute(
    "rel",
    "noopener noreferrer",
  );
  expect(body.querySelector(".site-section-action a")).toHaveTextContent(
    "(откроется в новой вкладке)",
  );
});
