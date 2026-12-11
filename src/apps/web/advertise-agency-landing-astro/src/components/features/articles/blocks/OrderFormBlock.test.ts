// @vitest-environment node
// Unregistered forms use the general inquiry form.
import { expect, it } from "vitest";
import OrderFormBlock from "@/components/features/articles/blocks/OrderFormBlock.astro";
import { render } from "@tests/helpers/render";

it("renders the general inquiry form for an unregistered form", async () => {
  const body = await render(OrderFormBlock, {
    block: {
      type: "order-form",
      formId: "unknown",
      context: "service",
    },
  });
  expect(body.querySelector("form[data-inquiry]")).toBeInTheDocument();
});

it("renders the registered form for a published project", async () => {
  const body = await render(OrderFormBlock, {
    block: {
      type: "order-form",
      formId: "led-letters",
      context: "project",
      category: "led-letters",
    },
    context: {
      kind: "project",
      projectId: 42,
      category: "led-letters",
      published: true,
    },
  });
  expect(body.querySelector("form[data-led-letters]")).toBeInTheDocument();
  expect(body.querySelector(".inquiry-link")).toBeNull();
  expect(body.querySelector('input[name="projectId"]')).toHaveValue("42");
});

it("uses the general inquiry form when the specialized form is not approved", async () => {
  const body = await render(OrderFormBlock, {
    block: {
      type: "order-form",
      formId: "led-letters",
      context: "project",
      category: "led-letters",
      status: "demo",
    },
    context: {
      kind: "project",
      projectId: 42,
      category: "led-letters",
      published: true,
    },
  });
  expect(body.querySelector("form[data-led-letters]")).toBeNull();
  expect(body.querySelector("form[data-inquiry]")).toBeInTheDocument();
});

it("keeps a published form disabled when its block disables submission", async () => {
  const body = await render(OrderFormBlock, {
    block: {
      type: "order-form",
      formId: "led-letters",
      context: "project",
      category: "led-letters",
      enabled: false,
    },
    context: {
      kind: "project",
      projectId: 42,
      category: "led-letters",
      published: true,
    },
  });
  expect(body.querySelector("form[data-led-letters]")).toHaveAttribute(
    "data-enabled",
    "false",
  );
});
