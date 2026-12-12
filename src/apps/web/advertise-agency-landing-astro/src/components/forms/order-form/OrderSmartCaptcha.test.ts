// @vitest-environment node
import { expect, it } from "vitest";
import OrderSmartCaptcha from "@/components/forms/order-form/OrderSmartCaptcha.astro";
import { render } from "@tests/helpers/render";

it("renders the hidden accessible challenge mount point with its site key", async () => {
  const body = await render(OrderSmartCaptcha, {
    siteKey: "public-test-key",
  });
  const captcha = body.querySelector("[data-smartcaptcha]")!;

  expect(captcha).toHaveAttribute("data-sitekey", "public-test-key");
  expect(captcha).toHaveAttribute("hidden");
  expect(captcha).toHaveAttribute("role", "group");
  expect(captcha).toHaveAttribute("tabindex", "-1");
  expect(captcha).toHaveAttribute("aria-label", "Проверка защиты формы");
  expect(captcha).toHaveTextContent("Яндекс SmartCaptcha");
});
