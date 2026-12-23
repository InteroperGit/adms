// Verify desktop and mobile navigation keep the shared link contract.
// @vitest-environment node
import { expect, it } from "vitest";
import { getAllByRole, getByRole } from "@testing-library/dom";
import Component from "@/components/site-shell/navigation/NavLinks.astro";
import MobileNavLinks from "@/components/site-shell/navigation/MobileNavLinks.astro";
import { render } from "@tests/helpers/render";
import { renderDocument } from "@tests/helpers/render";

const items = [
  { label: "Услуги", href: "/#services" },
  { label: "Проекты", href: "/projects/" },
];
const phone = "+7 900 123 45 67";
const phoneHref = "tel:+79001234567";

it.each([
  ["bar", Component],
  ["mobile", MobileNavLinks],
] as const)(
  "renders the %s navigation with supplied links",
  async (_, component) => {
    const body = await render(component, { items });
    const nav = getByRole(body, "navigation", { name: "Основная навигация" });
    const links = getAllByRole(nav, "link");

    expect(nav.querySelectorAll("ul")).toHaveLength(1);
    expect(nav.querySelectorAll("li")).toHaveLength(items.length);
    expect(links.map((link) => link.getAttribute("href"))).toEqual(
      items.map((item) => item.href),
    );
  },
);

it("leaves mobile contacts to the drawer and escapes item labels", async () => {
  const body = await render(MobileNavLinks, {
    items: [{ label: "<script>alert(1)</script>", href: "/safe/" }],
    variant: "mobile",
    phone,
  });

  expect(body.querySelector("script")).toBeNull();
  expect(body).toHaveTextContent("<script>alert(1)</script>");
  expect(body.querySelectorAll('a[href="https://max.ru/"]')).toHaveLength(0);
  expect(body.querySelector(`a[href="${phoneHref}"]`)).toBeNull();
});

it("marks the current destination in the desktop navigation", async () => {
  const document = await renderDocument(Component, {
    props: { items },
    url: "https://request.test/projects/",
  });

  expect(document.querySelector('a[href="/projects/"]')).toHaveAttribute(
    "aria-current",
    "page",
  );
  expect(document.querySelector('a[href="/#services"]')).not.toHaveAttribute(
    "aria-current",
  );
});
