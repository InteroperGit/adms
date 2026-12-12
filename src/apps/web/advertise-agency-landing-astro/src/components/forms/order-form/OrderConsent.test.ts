// @vitest-environment node
import { expect, it } from "vitest";
import Component from "@/components/forms/order-form/OrderConsent.astro";
import { render } from "@tests/helpers/render";

it("keeps consent required with links to both legal documents", async () => {
  const body = await render(Component, {});

  expect(body.querySelector('[name="consent"]')).toBeRequired();
  expect(body.querySelector("#inquiry-consent-error")).toHaveAttribute(
    "hidden",
  );
  expect(body.querySelector('a[href="/privacy-policy"]')).toBeInTheDocument();
  expect(body.querySelector('a[href="/terms-of-use"]')).toBeInTheDocument();
  expect(body).toHaveTextContent(`Я соглашаюсь с политикой конфиденциальности`);
});
