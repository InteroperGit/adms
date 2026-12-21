// @vitest-environment node
import { expect, it } from "vitest";
import fixture from "@site-data/site/content/sections/offers.json";
import Component from "@/components/sections/offers-carousel/OffersCarouselView.astro";
import { render } from "@tests/helpers/render";

const presentation = {
  fontSizeRem: 1.25,
  textColor: "#ffffff",
  overlay: "dark" as const,
  horizontal: "left" as const,
  vertical: "bottom" as const,
  focalPoint: { x: 50, y: 50 },
};
const items = Array.from({ length: 10 }, (_, index) => ({
  id: index + 1,
  image: {
    desktop: {
      href: `/image-${index}.webp`,
      alt: `Slide ${index + 1}`,
      width: 800,
      height: 600,
    },
  },
  enabled: true,
  description: `Offer ${index + 1}`,
  href: "/#contacts",
  linkLabel: "Contact us",
  presentation,
}));

it.each([0, 1, 2, 3, 10])("renders %i slides exactly once", async (count) => {
  const body = await render(Component, {
    items: items.slice(0, count),
    labels: fixture.labels,
    options: {},
  });
  expect(body.querySelectorAll("[data-cylinder-slide]")).toHaveLength(count);
  expect(body.querySelectorAll(".offers-track-card")).toHaveLength(count);
});

it("keeps preview controls independently configurable", async () => {
  const body = await render(Component, {
    items,
    labels: fixture.labels,
    options: { autoplay: false, arrows: false, circles: false },
  });
  const carousel = body.querySelector("cylinder-carousel");
  expect(carousel).toHaveAttribute("data-autoplay", "false");
  expect(body.querySelector("[data-cylinder-prev]")).toBeNull();
  expect(body.querySelector("[data-cylinder-next]")).toBeNull();
  expect(body.querySelectorAll(".carousel-dot")).toHaveLength(0);
});

it("renders the configured carousel labels", async () => {
  const labels = {
    label: "Special offers",
    previousLabel: "Earlier offer",
    nextLabel: "Later offer",
    dotsLabel: "Choose an offer",
    slideLabel: "Open offer",
    announcementTemplate: "Offer {current} of {total}",
  };
  const body = await render(Component, { items, options: {}, labels });
  expect(body.querySelector("cylinder-carousel")).toHaveAttribute(
    "aria-label",
    labels.label,
  );
  expect(body.querySelector("[data-cylinder-prev]")).toHaveAttribute(
    "aria-label",
    labels.previousLabel,
  );
  expect(body.querySelector("[data-cylinder-next]")).toHaveAttribute(
    "aria-label",
    labels.nextLabel,
  );
  expect(body.querySelector(".positions")).toHaveAttribute(
    "aria-label",
    labels.dotsLabel,
  );
  expect(body.querySelector("button[data-index]")).toHaveAttribute(
    "aria-label",
    "Open offer 1",
  );
  expect(body.querySelector("cylinder-carousel")).toHaveAttribute(
    "data-announcement",
    labels.announcementTemplate,
  );
});
