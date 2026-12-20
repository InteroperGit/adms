// @vitest-environment node
// Unregistered forms use the general inquiry form.
import { expect, it } from "vitest";
import OrderFormBlock from "@/components/features/articles/blocks/OrderFormBlock.astro";
import { render } from "@tests/helpers/render";
import { orderInquiry } from "@/content/common/orderInquiry";

it("renders the general inquiry form for an unregistered form", async () => {
  const body = await render(OrderFormBlock, {
    block: {
      type: "order-form",
      status: "published" as const,
      formId: "unknown",
      context: "service",
    },
  });
  expect(body.querySelector("form[data-inquiry]")).toBeInTheDocument();
  expect(body.querySelector("#order-form-1")).toBeInTheDocument();
  expect(body.querySelector(".inquiry-guidance")).toBeInTheDocument();
  expect(
    body.querySelector(".inquiry-call a[href^='tel:']"),
  ).toBeInTheDocument();
});

it("renders the registered form for a published project", async () => {
  const body = await render(OrderFormBlock, {
    block: {
      type: "order-form",
      status: "published" as const,
      formId: "led-letters",
      context: "project",
      category: "led-letters",
    },
    context: {
      kind: "project",
      projectId: "synthetic-project-42",
      category: "led-letters",
      published: true,
    },
  });
  expect(body.querySelector("form[data-led-letters]")).toBeInTheDocument();
  expect(body.querySelector("#order-form-1")).toBeInTheDocument();
  expect(body.querySelector(".inquiry-layout")).toBeInTheDocument();
  expect(
    body.querySelector(".inquiry-layout > .inquiry-form-slot"),
  ).toContainElement(body.querySelector("form[data-led-letters]")!);
  expect(
    body.querySelector("form[data-led-letters] a[href='/privacy-policy']"),
  ).toBeInTheDocument();
  expect(body.querySelector('input[name="projectId"]')).toHaveValue(
    "synthetic-project-42",
  );
});

it("uses a custom block id without adding a legacy lettering anchor", async () => {
  const body = await render(OrderFormBlock, {
    block: {
      id: "custom-request",
      type: "order-form",
      status: "published" as const,
      formId: "led-letters",
      context: "service",
      category: "svetovye-bukvy",
    },
    context: {
      kind: "service",
      serviceId: "svetovye-bukvy",
      category: "svetovye-bukvy",
      published: true,
    },
  });
  expect(
    body.querySelector("#custom-request.inquiry-layout"),
  ).toBeInTheDocument();
  expect(body.querySelector("#led-letters")).toBeNull();
  expect(body.querySelector('input[name="serviceId"]')).toHaveValue(
    "svetovye-bukvy",
  );
});

it("renders the specialized draft form with submission disabled", async () => {
  const body = await render(OrderFormBlock, {
    block: {
      type: "order-form",
      formId: "led-letters",
      context: "project",
      category: "led-letters",
      status: "draft",
    },
    context: {
      kind: "project",
      projectId: "synthetic-project-42",
      category: "led-letters",
      published: true,
    },
  });
  expect(body.querySelector("form[data-led-letters]")).toHaveAttribute(
    "data-enabled",
    "false",
  );
});

it("keeps a published form disabled when its block disables submission", async () => {
  const body = await render(OrderFormBlock, {
    block: {
      type: "order-form",
      status: "published" as const,
      formId: "led-letters",
      context: "project",
      category: "led-letters",
      enabled: false,
    },
    context: {
      kind: "project",
      projectId: "synthetic-project-42",
      category: "led-letters",
      published: true,
    },
  });
  expect(body.querySelector("form[data-led-letters]")).toHaveAttribute(
    "data-enabled",
    "false",
  );
});

it("allows only published forms on published pages when sending is enabled", async () => {
  const original = orderInquiry.orderFormSubmission.enabled;
  orderInquiry.orderFormSubmission.enabled = true;
  try {
    const block = {
      type: "order-form" as const,
      status: "published" as const,
      context: "project" as const,
      category: "led-letters",
      formId: "led-letters",
    };
    const context = {
      kind: "project" as const,
      projectId: "synthetic-project-1",
      category: "led-letters",
      published: true,
    };
    for (const [formBlock, owner, enabled] of [
      [block, context, "true"],
      [{ ...block, status: "draft" as const }, context, "false"],
      [block, { ...context, published: false }, "false"],
    ] as const) {
      const body = await render(OrderFormBlock, {
        block: formBlock,
        context: owner,
      });
      expect(body.querySelector("form[data-led-letters]")).toHaveAttribute(
        "data-enabled",
        enabled,
      );
    }
  } finally {
    orderInquiry.orderFormSubmission.enabled = original;
  }
});
