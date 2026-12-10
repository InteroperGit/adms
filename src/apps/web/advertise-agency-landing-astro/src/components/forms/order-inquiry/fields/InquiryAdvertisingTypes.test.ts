// @vitest-environment node
import { expect, it } from "vitest";
import Component from "./InquiryAdvertisingTypes.astro";
import { orderInquiry } from "@/content/common/orderInquiry";
import { render } from "@tests/helpers/render";

it("renders labeled checkboxes in the configured submission order", async () => {
  const { advertisingTypes } = orderInquiry;
  const body = await render(Component, { advertisingTypes });
  const group = body.querySelector("fieldset");
  expect(group?.querySelector("legend")).toHaveTextContent(
    advertisingTypes.label,
  );
  expect(group).toHaveAccessibleDescription(advertisingTypes.hint);
  const options = [
    ...body.querySelectorAll<HTMLInputElement>('input[type="checkbox"]'),
  ];
  expect(
    options.map((option) => ({
      id: option.value,
      label: option.dataset.inquiryType,
    })),
  ).toEqual(advertisingTypes.options);
  options.forEach((option, index) => {
    expect(option).toHaveAccessibleName(advertisingTypes.options[index].label);
    expect(option).not.toBeChecked();
  });
});
