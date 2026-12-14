// @vitest-environment node
import { expect, it } from "vitest";
import Component from "@/components/forms/order-inquiry/OrderInquiryForm.astro";
import { orderInquiry } from "@/content/common/orderInquiry";
import { render } from "@tests/helpers/render";

it("groups both subsections and protected controls in the disabled fieldset", async () => {
  const body = await render(Component, { content: orderInquiry });
  const form = body.querySelector("form[data-inquiry]")!;
  const fieldset = form.querySelector("fieldset")!;
  const headings = form.querySelectorAll(".order-form-heading");

  expect(fieldset).toBeDisabled();
  expect(form).toHaveAttribute(
    "data-inquiry-types-label",
    orderInquiry.advertisingTypes.label,
  );
  expect(headings).toHaveLength(2);
  expect(headings[0]).toHaveTextContent("Как с вами связаться");
  expect(headings[1]).toHaveTextContent("Параметры");
  expect(headings[0].querySelector("span")).toHaveTextContent("1");
  expect(headings[1].querySelector("span")).toHaveTextContent("2");
  expect(fieldset.querySelectorAll("[name]")).toHaveLength(4);
  expect(fieldset.querySelector("[data-smartcaptcha]")).toBeNull();
  expect(form.querySelector("[data-smartcaptcha]")).toBeInTheDocument();
  expect(body.querySelector('[name="consent"]')).toBeRequired();
});

it("keeps delivery disabled and provides live and no-JS feedback", async () => {
  const body = await render(Component, { content: orderInquiry });
  const form = body.querySelector("form[data-inquiry]")!;

  expect(form).toHaveAttribute("method", "post");
  expect(form).toHaveAttribute("data-enabled", "false");
  expect(form.querySelector('[type="submit"]')).toBeDisabled();
  expect(form.querySelector('[type="submit"]')).toHaveClass("site-button--cta");
  expect(form.querySelector('[type="submit"]')).not.toHaveClass("btn");
  expect(form.querySelector('[role="status"]')).toHaveAttribute(
    "aria-live",
    "polite",
  );
  expect(form.querySelector("noscript")).toHaveTextContent("JavaScript");
});
