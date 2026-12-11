// @vitest-environment node
import { expect, it } from "vitest";
import Component from "@/components/sections/order-inquiry/OrderInquirySection.astro";
import { render } from "@tests/helpers/render";

it("composes the inquiry section around its protected form", async () => {
  const body = await render(Component, {});
  const section = body.querySelector("section#order-inquiry")!;
  const form = section.querySelector<HTMLFormElement>("form[data-inquiry]")!;

  expect(Component).toBeDefined();
  expect(section).toHaveAttribute("aria-labelledby", "order-inquiry-heading");
  const header = section.querySelector("header")!;
  const layout = header.nextElementSibling!;
  expect(header.querySelector("h2.section-title")).toHaveAttribute(
    "id",
    "order-inquiry-heading",
  );
  expect(header.querySelector(".section-subtitle")).toBeInTheDocument();
  expect(
    layout.firstElementChild?.querySelector(".inquiry-guidance li"),
  ).toBeInTheDocument();
  expect(
    layout.firstElementChild?.querySelector('.inquiry-call a[href^="tel:"]'),
  ).toBeInTheDocument();
  expect(layout.firstElementChild?.nextElementSibling).toContainElement(form);
  expect(layout).toHaveClass("inquiry-layout");
  expect(layout.querySelector(".inquiry-guidance h3")).toBeInTheDocument();
  expect(form).toHaveAttribute("method", "post");
  expect(form.querySelector("fieldset")).toBeDisabled();
  expect(form.querySelector('[type="submit"]')).toBeDisabled();
  expect(form.querySelector('[role="status"]')).toHaveAttribute(
    "aria-live",
    "polite",
  );
});
