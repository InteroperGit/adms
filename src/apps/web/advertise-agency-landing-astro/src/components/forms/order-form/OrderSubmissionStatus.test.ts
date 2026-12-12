// @vitest-environment node
import { expect, it } from "vitest";
import OrderSubmissionStatus from "@/components/forms/order-form/OrderSubmissionStatus.astro";
import { render } from "@tests/helpers/render";

it("keeps an accessible live status and shows unavailable feedback", async () => {
  const body = await render(OrderSubmissionStatus, {
    id: "order-status",
    message: "Unavailable",
    available: false,
  });
  const status = body.querySelector('[role="status"]')!;
  expect(status).toHaveAttribute("id", "order-status");
  expect(status).toHaveAttribute("aria-live", "polite");
  expect(status).toHaveAttribute("aria-atomic", "true");
  expect(status).toHaveTextContent("Unavailable");
});

it("keeps available status empty", async () => {
  const body = await render(OrderSubmissionStatus, {
    id: "order-status",
    message: "Unavailable",
    available: true,
  });
  expect(body.querySelector('[role="status"]')).toBeEmptyDOMElement();
});
