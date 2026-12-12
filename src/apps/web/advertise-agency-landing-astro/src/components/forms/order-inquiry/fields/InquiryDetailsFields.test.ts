// @vitest-environment node
import { expect, it } from "vitest";
import Component from "./InquiryDetailsFields.astro";
import { orderInquiry } from "@/content/common/orderInquiry";
import { render } from "@tests/helpers/render";

it("renders the description without a file upload panel", async () => {
  const body = await render(Component, {
    advertisingTypes: orderInquiry.advertisingTypes,
    message: orderInquiry.fields.message,
  });

  expect(body.querySelectorAll("[data-inquiry-type]")).toHaveLength(9);
  expect(body.querySelector('input[type="file"]')).toBeNull();
  expect(body.querySelector(".inquiry-files")).toBeNull();
  expect(body.querySelector('[name="message"]')).toHaveAttribute(
    "aria-describedby",
    "inquiry-message-hint inquiry-message-error",
  );
});
