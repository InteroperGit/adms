// @vitest-environment node
import { expect, it } from "vitest";
import ServicesCardGrid from "@/components/sections/services/ServicesCardGrid.astro";
import { render } from "@tests/helpers/render";

const items = Array.from({ length: 8 }, (_, index) => ({
  id: index === 0 ? "vyveski" : `service-${index}`,
  name: `Service ${index}`,
  description: "Description",
  href: `/services/service-${index}/`,
}));

const presentation = {
  vyveski: {
    width: 2,
    height: 1,
    variant: "dark" as const,
    titleSize: "small" as const,
  },
  "service-1": {
    width: 1,
    height: 1,
    variant: "light" as const,
    titleSize: "large" as const,
  },
  "service-2": { width: 1, height: 1, variant: "accent" as const },
  "service-3": { width: 1, height: 1, variant: "neutral" as const },
  "service-4": { width: 1, height: 1, variant: "dark" as const },
  "service-5": { width: 1, height: 1, variant: "light" as const },
  "service-6": { width: 1, height: 1, variant: "accent" as const },
  "service-7": {
    width: 4,
    height: 1,
    variant: "dark" as const,
    action: "filled" as const,
  },
};

it("renders the content matrix and keeps the filled action on the wide card", async () => {
  const body = await render(ServicesCardGrid, {
    items,
    presentation,
    actionLabel: "TEST_CARD_ACTION_LABEL",
  });
  const cards = [...body.querySelectorAll(".service-grid-item")];

  expect(cards).toHaveLength(8);
  expect(cards[0]).toHaveClass("service-card--w2", "service-card--h1");
  expect(cards[0].querySelector(".title")).toHaveClass("title--small");
  expect(cards[1].querySelector(".title")).toHaveClass("title--large");
  expect(cards[1]).toHaveClass("service-card--w1", "service-card--h1");
  expect(cards[7]).toHaveClass("service-card--w4", "service-card--h1");
  expect(body.querySelectorAll(".action--filled")).toHaveLength(1);
  expect(cards[7].querySelector(".action--filled")).toBeInTheDocument();
  expect(cards[7].querySelector(".action--filled")).toHaveTextContent(
    "TEST_CARD_ACTION_LABEL",
  );
  expect(body.querySelectorAll(".card--dark")).toHaveLength(3);
});

it("uses optional presentation settings in the section", async () => {
  const body = await render(ServicesCardGrid, {
    items: [items[0]],
    presentation: {
      vyveski: {
        width: 2,
        height: 1,
        cardStyle: "text",
        layout: "action-right",
        actionStyle: "filled",
      },
    },
    actionLabel: "Details",
  });
  expect(body.querySelector("article")).toHaveClass("card--dark");
  expect(body.querySelector("h3")).toHaveTextContent("Service 0");
  expect(body.querySelector(".card-link")).toBeNull();
  expect(
    body.querySelector(".content--action-right .action--filled"),
  ).toHaveTextContent("Details");
});

it("preserves source order for the narrow one-column layout", async () => {
  const body = await render(ServicesCardGrid, {
    items,
    presentation,
    actionLabel: "TEST_CARD_ACTION_LABEL",
  });
  const cards = [...body.querySelectorAll(".service-grid-item")];

  expect(
    cards.map((card) => card.querySelector(".title")?.textContent),
  ).toEqual(items.map((item) => item.name));
  expect(body.querySelector(".services-grid-container")).toBeInTheDocument();
});
