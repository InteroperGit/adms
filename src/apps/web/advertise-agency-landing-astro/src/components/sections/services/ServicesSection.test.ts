// @vitest-environment node
import { expect, it, vi } from "vitest";
vi.mock("@/content/settings/siteMode", () => ({ siteMode: "development" }));
import Component from "@/components/sections/services/ServicesSection.astro";
import { services } from "@/content/features/catalog/services";
import { render } from "@tests/helpers/render";

it("renders selected visible services in card order", async () => {
  const selected = services.items.filter((item) =>
    ["vyveski", "neon"].includes(item.id),
  );
  const body = await render(Component, { items: selected });
  expect(body.querySelector(".site-section-action a")).toHaveAttribute(
    "href",
    "/services/",
  );
  const cards = [...body.querySelectorAll(".card")];
  expect(cards).toHaveLength(2);
  const ordered = services.cards.filter((card) =>
    selected.some((item) => item.id === card.id),
  );
  ordered.forEach((card, index) => {
    const service = selected.find((item) => item.id === card.id)!;
    expect(cards[index]).toHaveTextContent(service.name);
    expect(cards[index]).toHaveTextContent(service.description);
    expect(cards[index].querySelector(".action")).toHaveAttribute(
      "href",
      card.action?.href,
    );
    expect(cards[index].querySelector(".action")).toHaveAccessibleName(
      card.action?.ariaLabel ?? card.action!.label,
    );
  });
});

it("keeps the section anchor when the selected collection is empty", async () => {
  const body = await render(Component, { items: [] });
  expect(body.querySelector("section#services")).toBeInTheDocument();
  expect(body.querySelectorAll(".card")).toHaveLength(0);
});

it("renders visible default services", async () => {
  const body = await render(Component, {});
  expect(body.querySelectorAll(".card")).toHaveLength(services.items.length);
});
