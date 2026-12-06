// @vitest-environment node
import { expect, it } from "vitest";
import { getByRole } from "@testing-library/dom";
import { render } from "@tests/helpers/render";
import CallAction from "@/components/site-shell/action-rail/CallAction.astro";

it("renders the supplied phone number and reminder interval", async () => {
  const body = await render(CallAction, {
    phone: "+7 123 456",
    reminderInterval: 30,
  });
  const call = getByRole(body, "link", { name: "Позвонить нам" });
  expect(call).toHaveAttribute("href", "tel:+7123456");
  expect(call).toHaveStyle("--action-rail-reminder-interval: 30s");
});
