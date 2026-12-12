// @vitest-environment node
import { expect, it } from "vitest";
import Component from "./InquiryDetailsFields.astro";
import { orderInquiry } from "@/content/common/orderInquiry";
import { render } from "@tests/helpers/render";

it("renders the description and a static files panel", async () => {
  const body = await render(Component, {
    title: orderInquiry.detailsTitle,
    advertisingTypes: orderInquiry.advertisingTypes,
    message: orderInquiry.fields.message,
    files: orderInquiry.files,
  });

  expect(body.querySelector("h3")).toHaveTextContent(orderInquiry.detailsTitle);
  expect(body.querySelector("h3 span")).toHaveTextContent("2");
  expect(body.querySelectorAll("[data-inquiry-type]")).toHaveLength(9);
  expect(body.querySelector('input[type="file"]')).toBeNull();
  expect(body).toHaveTextContent(orderInquiry.files.hint);
  expect(body.querySelector('[name="message"]')).toHaveAttribute(
    "aria-describedby",
    "inquiry-message-hint inquiry-message-error",
  );
});
