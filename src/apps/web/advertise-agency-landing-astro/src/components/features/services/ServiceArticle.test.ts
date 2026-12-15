// @vitest-environment node
import { expect, it } from "vitest";
import { getByRole } from "@testing-library/dom";
import Component from "@/components/features/services/ServiceArticle.astro";
import { render } from "@tests/helpers/render";

it("renders service breadcrumbs, title, disclosure, and article blocks", async () => {
  const body = await render(Component, { serviceId: "svetovye-bukvy" });
  expect(Component).toBeDefined();
  const heading = getByRole(body, "heading", { level: 1 });
  expect(heading).toHaveClass("text-article-title");
  expect(body.querySelector('[aria-current="page"]')).toHaveTextContent(
    heading.textContent ?? "",
  );
  expect(body.querySelector("nav a[href='/']")).toHaveTextContent(
    "TEST_ARTICLE_BREADCRUMB_HOME",
  );
  expect(body.querySelector("nav a[href='/services/']")).toHaveTextContent(
    "TEST_ARTICLE_BREADCRUMB_SERVICES",
  );
  expect(body.querySelector(".service-draft")).toBeInTheDocument();
  expect(body.querySelector(".content-block")).toBeInTheDocument();
  expect(body.querySelector(".service-actions")).toBeNull();
  expect(body.querySelector(".service-draft")).toHaveTextContent(
    "TEST_ARTICLEDRAFTNOTICE",
  );
});

it("fails the render for an unknown service identifier", async () => {
  await expect(
    render(Component, { serviceId: "missing-service" }),
  ).rejects.toThrow("Unknown service: missing-service");
});
