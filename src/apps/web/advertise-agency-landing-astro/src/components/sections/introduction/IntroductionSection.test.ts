// @vitest-environment node
import { expect, it } from "vitest";
import { getByRole, getAllByRole } from "@testing-library/dom";
import Component from "@/components/sections/introduction/IntroductionSection.astro";
import {
  introduction,
  visibleIntroductionCards,
} from "@/content/sections/introduction";
import { render } from "@tests/helpers/render";
import { visibleServices } from "@/content/features/catalog/services";

it("renders the introduction actions and one details link per card", async () => {
  const body = await render(Component, {});
  expect(getByRole(body, "heading", { level: 1 })).toBeInTheDocument();
  expect(getAllByRole(body, "link")).toHaveLength(
    2 + visibleIntroductionCards.length,
  );
  expect(
    getByRole(body, "link", { name: introduction.servicesAction.label }),
  ).toHaveAttribute(
    "href",
    introduction.servicesAction.href === "/#services" && !visibleServices.length
      ? "/services/"
      : introduction.servicesAction.href,
  );
  const articles = body.querySelectorAll("article");
  expect(articles).toHaveLength(visibleIntroductionCards.length);
  visibleIntroductionCards.forEach((card, index) => {
    expect(articles[index]).toHaveTextContent(card.title);
    expect(articles[index].querySelector("p.title")).toBeInTheDocument();
    if (card.action) {
      expect(articles[index].querySelector("a")).toHaveAttribute(
        "href",
        card.action.href,
      );
    }
    if (card.image) {
      expect(articles[index].querySelector("img")).toHaveAttribute(
        "src",
        card.image,
      );
    }
  });
});
