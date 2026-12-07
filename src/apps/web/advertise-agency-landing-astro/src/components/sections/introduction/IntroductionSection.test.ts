// @vitest-environment node
import { expect, it } from "vitest";
import { getByRole, getAllByRole } from "@testing-library/dom";
import Component from "@/components/sections/introduction/IntroductionSection.astro";
import { introduction } from "@/content/sections/introduction";
import { render } from "@tests/helpers/render";

it("renders cards without actions when labels are absent", async () => {
  const body = await render(Component, {});
  expect(getByRole(body, "heading", { level: 1 })).toBeInTheDocument();
  expect(getAllByRole(body, "link")).toHaveLength(2);
  expect(
    getByRole(body, "link", { name: introduction.servicesAction.label }),
  ).toHaveAttribute("href", introduction.servicesAction.href);
  expect(getAllByRole(body, "article")).toHaveLength(3);
  for (const article of getAllByRole(body, "article")) {
    expect(article.querySelector("a")).toBeNull();
  }
  const images = body.querySelectorAll("article img");
  expect(images).toHaveLength(2);
  expect(images[0]).toHaveAttribute("src", "/icons/services/letter-a.svg");
  expect(images[1]).toHaveAttribute("src", "/icons/services/approved.svg");
  expect(images[0]).toHaveAttribute("alt", "");
  expect(images[1]).toHaveAttribute("alt", "");
});
