// @vitest-environment node
import { expect, it } from "vitest";
import PageHeading from "./PageHeading.astro";
import { renderDocument } from "@tests/helpers/render";

it("renders the title, subtitle and additional heading content", async () => {
  const document = await renderDocument(PageHeading, {
    props: {
      title: "Page title",
      subtitle: "Page subtitle",
      id: "page-title",
    },
    slots: { default: '<p id="extra">Additional copy</p>' },
  });
  const heading = document.querySelector("header");

  expect(heading?.querySelector("h1")).toHaveAttribute("id", "page-title");
  expect(heading?.querySelector("h1")).toHaveTextContent("Page title");
  expect(heading?.querySelector(".page-subtitle")).toHaveTextContent(
    "Page subtitle",
  );
  expect(heading?.querySelector("#extra")).toHaveTextContent("Additional copy");
});

it("omits an absent subtitle", async () => {
  const document = await renderDocument(PageHeading, {
    props: { title: "Page title" },
  });

  expect(document.querySelector("h1")).toHaveTextContent("Page title");
  expect(document.querySelector(".page-subtitle")).toBeNull();
});
