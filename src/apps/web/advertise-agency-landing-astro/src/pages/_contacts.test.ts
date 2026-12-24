// @vitest-environment node
import { expect, it } from "vitest";
import { renderDocument } from "@tests/helpers/render";
import Page from "@/pages/contacts.astro";

it("renders the page heading and the two shared sections in order", async () => {
  const document = await renderDocument(Page);
  const main = document.querySelector("main")!;
  const headings = [...main.querySelectorAll("h1, h2")];

  expect(headings.map(({ tagName }) => tagName)).toEqual(["H1", "H2", "H2"]);
  expect(headings[0]).toHaveTextContent("Контакты");
  expect(headings[1].closest("section")).toHaveAttribute("id", "contacts");
  expect(headings[2].closest("section")).toHaveAttribute("id", "order-inquiry");
  const breadcrumbs = main.querySelector(".breadcrumb-trail");
  expect(breadcrumbs?.querySelector('a[href="/"]')).toBeInTheDocument();
  expect(breadcrumbs).toHaveTextContent("Контакты");
  expect(main.querySelector("#contacts")).toHaveTextContent("TEST_ADDRESS");
  expect(main.querySelector('#contacts a[href^="tel:"]')).toBeInTheDocument();
  expect(
    main.querySelector('#contacts a[href^="mailto:"]'),
  ).toBeInTheDocument();
  expect(
    main.querySelector(".contact-map :is(iframe, img)"),
  ).toBeInTheDocument();
  const form = main.querySelector("#order-inquiry form[data-inquiry]");
  expect(form).toHaveAttribute("method", "post");
  expect(form).toHaveAttribute("data-enabled", "false");
  expect(form?.querySelector('[type="submit"]')).toBeDisabled();
  expect(form?.querySelector('[role="status"]')).toHaveTextContent(
    "TEST_UNAVAILABLE",
  );
  expect(document.querySelector('link[rel="canonical"]')).toBeNull();
});

it("uses the site metadata and the configured canonical origin", async () => {
  const document = await renderDocument(Page, {
    site: "https://agency.example/",
    url: "https://agency.example/contacts/",
  });

  expect(document.title).toBe("TEST_LOGOTEXT | Контакты");
  expect(document.querySelector('meta[name="description"]')).toHaveAttribute(
    "content",
    "TEST_DESCRIPTION",
  );
  expect(document.querySelector('link[rel="canonical"]')).toHaveAttribute(
    "href",
    "https://agency.example/contacts/",
  );
});
