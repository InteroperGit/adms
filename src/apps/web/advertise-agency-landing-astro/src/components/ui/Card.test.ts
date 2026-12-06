// @vitest-environment node
import { readFileSync } from "node:fs";
import { expect, it } from "vitest";
import { getByRole } from "@testing-library/dom";
import Card from "@/components/ui/Card.astro";
import { render } from "@tests/helpers/render";

it("renders slot content in a div by default", async () => {
  const body = await render(Card, {}, { default: "<p>Opening hours</p>" });

  expect(body.firstElementChild?.tagName).toBe("DIV");
  expect(body.firstElementChild).toHaveClass("card-surface");
  expect(body.firstElementChild).toHaveTextContent("Opening hours");
});

it("forwards classes and attributes to an article", async () => {
  const body = await render(
    Card,
    {
      as: "article",
      class: "custom-card",
      "aria-labelledby": "hours",
      "data-panel": "hours",
    },
    { default: '<h2 id="hours">Opening hours</h2>' },
  );
  const article = getByRole(body, "article", { name: "Opening hours" });

  expect(article).toHaveClass("card-surface", "custom-card");
  expect(article).toHaveAttribute("data-panel", "hours");
});

it("forwards figure attributes and preserves the caption", async () => {
  const body = await render(
    Card,
    { as: "figure", class: "quote", "aria-describedby": "author" },
    { default: '<figcaption id="author">Sample author</figcaption>' },
  );
  const figure = getByRole(body, "figure");

  expect(figure).toHaveClass("card-surface", "quote");
  expect(figure).toHaveAccessibleDescription("Sample author");
  expect(figure.firstElementChild?.tagName).toBe("FIGCAPTION");
});

it("defines a shared background only on the base selector", () => {
  const source = readFileSync(new URL("./Card.astro", import.meta.url), "utf8");
  const styles = source.split("<style>")[1];
  const backgroundRules = [
    ...styles.matchAll(/([^{}]+)\{[^{}]*\bbackground(?:-color)?\s*:/g),
  ];

  expect(backgroundRules).toHaveLength(1);
  expect(backgroundRules[0][1].trim()).toMatch(/:where\(\.card-surface\)$/);
  expect(styles).not.toMatch(/background(?:-color)?\s+\d+ms/);
});
