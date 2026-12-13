// @vitest-environment node
import { expect, it } from "vitest";
import OrderForm from "@/components/forms/order-form/OrderForm.astro";
import { render } from "@tests/helpers/render";

it.each(["data-inquiry", "data-led-letters"] as const)(
  "renders shared contacts and submission controls for %s",
  async (selector) => {
    const body = await render(
      OrderForm,
      {
        selector,
        enabled: false,
        endpoint: "/inquiries",
        timeout: 1200,
        feedback: {
          unavailable: "Unavailable",
          noJavaScript: "Enable JavaScript",
        },
        statusId: "request-status",
        describedBy: "request-status",
        idPrefix: "test",
      },
      { default: "<fieldset><input name='context'></fieldset>" },
    );
    const form = body.querySelector(`form[${selector}]`)!;
    expect(form.querySelector("[data-contact-group]")).toBeInTheDocument();
    expect(form).toHaveAttribute("method", "post");
    expect(form).toHaveAttribute("data-endpoint", "/inquiries");
    expect(form).toHaveAttribute("data-timeout", "1200");
    expect(form).toHaveTextContent(
      "Поля, отмеченные *, обязательны для заполнения.",
    );
    expect(form.querySelector("#test-required span")).toHaveAttribute(
      "aria-hidden",
      "true",
    );
    expect(
      form.querySelector("fieldset input[name=context]"),
    ).toBeInTheDocument();
    expect(form.querySelectorAll("hr")).toHaveLength(1);
    expect(form.querySelectorAll("[data-smartcaptcha]")).toHaveLength(1);
    expect(form.querySelectorAll("[data-smartcaptcha]")).toHaveLength(1);
    expect(form.querySelector("input[name=consent]")).not.toBeChecked();
    expect(form.querySelector("a[href='/privacy-policy']")).toBeInTheDocument();
    expect(form.querySelector("a[href='/terms-of-use']")).toBeInTheDocument();
    expect(form.querySelector('button[type="submit"]')).toHaveTextContent(
      "Отправить",
    );
    expect(form.querySelector('button[type="submit"]')).toBeDisabled();
    expect(form.querySelector('[role="status"]')).toHaveAttribute(
      "id",
      "request-status",
    );
    expect(form.querySelector("noscript")).toHaveTextContent(
      "Enable JavaScript",
    );
    expect(form.querySelector("button + [role=status]")).toBeNull();
    expect(
      form.querySelector(".order-form-actions + [role=status]"),
    ).toHaveAttribute("id", "request-status");
  },
);
