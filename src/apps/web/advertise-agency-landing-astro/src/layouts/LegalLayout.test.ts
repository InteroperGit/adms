// @vitest-environment node
import { expect, it } from "vitest";
import LegalLayout from "./LegalLayout.astro";
import { render } from "@tests/helpers/render";

const document = {
  title: "Privacy policy",
  description: "How we handle personal data.",
  effectiveDate: "2026-01-01",
  sections: [
    {
      heading: "Information we collect",
      content: "We collect only necessary information.",
      list: ["Contact details", "Inquiry details"],
    },
  ],
};

it("renders legal content inside the shared content page", async () => {
  const body = await render(LegalLayout, { document });
  const page = body.querySelector("article.page.legal-document");

  expect(page?.querySelector("nav")).not.toBeNull();
  expect(page?.querySelector("h1")).toHaveTextContent("Privacy policy");
  expect(page?.querySelector("h2")).toHaveTextContent("Information we collect");
  expect(page?.querySelectorAll("section li")).toHaveLength(2);
});

it("places the optional return link before the shared heading", async () => {
  const body = await render(LegalLayout, {
    document,
    showMobileBackLink: true,
  });
  const page = body.querySelector("article.page.legal-document");

  expect(page?.querySelector("[data-legal-back]")).not.toBeNull();
  expect(
    page?.querySelector("[data-legal-back] + header h1"),
  ).toHaveTextContent("Privacy policy");
});
