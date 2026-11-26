// @vitest-environment node
import { expect, it } from "vitest";
import { getByRole, queryByText } from "@testing-library/dom";
// prettier-ignore
import fixture
  from "@/../tests/fixtures/content/site/content/businessSolutions.json";
import { businessSolutionsSchema } from "@/validation/businessSolutions";
import Component from "./BusinessSolutionCard.astro";
import { render } from "../../../../tests/helpers/render";

const item = businessSolutionsSchema.parse(fixture).items[0];

if (!item) {
  throw new Error("Business solutions fixture needs an item");
}

it("renders the labelled solution and its inquiry action", async () => {
  const body = await render(Component, { item });
  const article = getByRole(body, "article", { name: item.title });
  const heading = getByRole(article, "heading", { level: 3 });
  const action = article.querySelector(".solution-inquiry");

  expect(body.firstElementChild).toBe(article);
  expect(article).toHaveClass("card-surface", "solution-item");
  expect(article.firstElementChild).toHaveClass("solution-gallery");
  expect(heading).toHaveAttribute("id", `solution-${item.id}`);
  expect(article).toHaveAttribute("aria-labelledby", heading.id);
  expect(action).toHaveAccessibleName(item.inquiry.label);
  expect(action).toHaveAttribute("href", item.inquiry.href);
  expect(action).toHaveClass("btn-primary", "btn-md");
});

it("requires name and evidence for customer attribution", async () => {
  const withoutEvidence = {
    ...item,
    attribution: { ...item.attribution, customerName: "Client" },
  };
  const incompleteBody = await render(Component, { item: withoutEvidence });

  expect(
    queryByText(
      incompleteBody,
      /Р В Р ВµР В°Р В»Р С‘Р В·Р С•Р Р†Р В°Р Р…Р С• Р Т‘Р В»РЎРЏ: Client/,
    ),
  ).not.toBeInTheDocument();

  const withEvidence = {
    ...item,
    attribution: {
      ...item.attribution,
      customerName: "Client",
      evidence: "Approved project evidence",
      href: "/projects/1/",
    },
  };
  const completeBody = await render(Component, { item: withEvidence });
  const attributionLink = completeBody.querySelector('a[href="/projects/1/"]');

  expect(completeBody).toHaveTextContent("Approved project evidence");
  expect(attributionLink).toHaveAttribute("href", "/projects/1/");
});
