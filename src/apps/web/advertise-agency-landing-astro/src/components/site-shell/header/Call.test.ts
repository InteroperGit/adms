// Verify the call component keeps its phone links and accessible icon.
// @vitest-environment node
import { expect, it } from "vitest";
import Component from "@/components/site-shell/header/Call.astro";
import { render } from "@tests/helpers/render";

it("renders a direct call link with the supplied phone number", async () => {
  const phone = "+7 900 123-45-67";
  const body = await render(Component, { phone });
  const link = body.querySelector<HTMLAnchorElement>(".header-call-value");

  expect(link).toHaveAttribute("href", "tel:+7900123-45-67");
  expect(link).toHaveAttribute("aria-label", `Позвонить: ${phone}`);
  expect(link).toHaveTextContent(phone);
  expect(body.querySelector(".header-call-label")).toHaveTextContent("Звоните");
  expect(body.querySelector(".header-call-icon svg")).toHaveAttribute(
    "aria-hidden",
    "true",
  );
  expect(body.querySelector(".header-call-icon .lucide-phone")).not.toBeNull();
});

it("renders the compact variant", async () => {
  const body = await render(Component, {
    phone: "+7 900 123-45-67",
    variant: "compact",
  });
  expect(body.querySelector(".header-call")).toHaveClass("compact");
  expect(body.querySelectorAll('a[tabindex="0"]')).toHaveLength(2);
});
