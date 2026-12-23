// @vitest-environment node
import { expect, it } from "vitest";
import { renderDocument } from "@tests/helpers/render";
import Page from "@/pages/reviews.astro";

it("renders reviews before the shared project inquiry form", async () => {
  const document = await renderDocument(Page);
  const main = document.querySelector("main");
  const page = main?.querySelector(".page");
  const heading = main?.querySelector("h1");
  const reviews = main?.querySelector("#reviews");
  const inquiry = main?.querySelector("#order-inquiry");

  expect(heading).toHaveTextContent("TEST_TITLE");
  expect(main?.querySelectorAll("h1")).toHaveLength(1);
  expect(reviews).not.toBeNull();
  expect(main?.querySelector(".breadcrumb-trail")).not.toBeNull();
  expect(main?.querySelector(".page-subtitle")).toHaveTextContent(
    "TEST_PAGE_SUBTITLE",
  );
  expect(reviews?.querySelector("h2")).toHaveTextContent(
    "Отзывы на Яндекс Картах",
  );
  expect(inquiry).not.toBeNull();
  const children = [...page!.children];
  expect(children.indexOf(reviews!)).toBeLessThan(children.indexOf(inquiry!));
  expect(reviews?.querySelector("iframe, img")).not.toBeNull();
  expect(reviews?.querySelector(".site-section-action a")).toHaveTextContent(
    "Все отзывы",
  );
  expect(reviews?.querySelector(".site-section-action a")).toHaveAttribute(
    "target",
    "_blank",
  );
  expect(reviews?.querySelector('a[href="/reviews/"]')).toBeNull();
});

it("sets page metadata and the canonical route", async () => {
  const document = await renderDocument(Page, {
    site: "https://agency.example/",
    url: "https://agency.example/reviews/",
  });

  expect(document.title).toBe("TEST_LOGOTEXT | TEST_TITLE");
  expect(document.querySelector('meta[name="description"]')).toHaveAttribute(
    "content",
    "TEST_DESCRIPTION",
  );
  expect(document.querySelector('meta[name="robots"]')).toBeNull();
  expect(document.querySelector('link[rel="canonical"]')).toHaveAttribute(
    "href",
    "https://agency.example/reviews/",
  );
});
