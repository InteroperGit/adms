// @vitest-environment node
import { expect, it } from "vitest";
import { getByRole } from "@testing-library/dom";
import Button from "@/components/ui/Button.astro";
import type { Props as ButtonProps } from "@/components/ui/Button.astro";
import { render } from "@tests/helpers/render";

it("defaults to a native primary medium button with slot content", async () => {
  const body = await render(Button, {}, { default: "<strong>Send</strong>" });
  const button = getByRole(body, "button", { name: "Send" });
  expect(button).toHaveAttribute("type", "button");
  expect(button).toHaveClass(
    "site-button--primary",
    "site-button--md",
    "site-button",
  );
  expect(button.querySelector("strong")).toHaveTextContent("Send");
  expect(body.querySelector("a")).toBeNull();
});

it.each(["primary", "cta", "secondary", "outline", "ghost", "link"])(
  "supports the %s variant and link attributes",
  async (variant) => {
    const body = await render(
      Button,
      {
        href: "/contact/",
        variant,
        class: "custom",
        "aria-label": "Contact us",
        "data-action": "contact",
        target: "_blank",
        rel: "noopener",
      },
      { default: "Contact" },
    );
    const link = getByRole(body, "link", { name: "Contact us" });
    expect(link).toHaveAttribute("href", "/contact/");
    expect(link).toHaveAttribute("data-action", "contact");
    expect(link).toHaveAttribute("target", "_blank");
    expect(link).toHaveAttribute("rel", "noopener");
    expect(link).toHaveClass(`site-button--${variant}`, "custom");
    expect(link).not.toHaveAttribute("type");
    expect(body.querySelector("button")).toBeNull();
  },
);

it.each(["sm", "md", "lg"])("supports size %s", async (size) => {
  const body = await render(Button, { size, type: "submit", disabled: true });
  const button = body.querySelector("button");
  expect(button).toHaveClass(`site-button--${size}`);
  expect(button).toHaveAttribute("type", "submit");
  expect(button).toBeDisabled();
});

it("passes hidden, aria, data and reset attributes through", async () => {
  const body = await render(Button, {
    type: "reset",
    hidden: true,
    "aria-expanded": "false",
    "aria-controls": "panel",
    "data-toggle": "panel",
  });
  const button = body.querySelector("button");
  expect(button).toHaveAttribute("hidden");
  expect(button).toHaveAttribute("type", "reset");
  expect(button).toHaveAttribute("aria-expanded", "false");
  expect(button).toHaveAttribute("aria-controls", "panel");
  expect(button).toHaveAttribute("data-toggle", "panel");
});

it("passes native button form attributes through", async () => {
  const body = await render(Button, {
    form: "inquiry-form",
    name: "intent",
    value: "send",
  });
  const button = body.querySelector("button");
  expect(button).toHaveAttribute("form", "inquiry-form");
  expect(button).toHaveAttribute("name", "intent");
  expect(button).toHaveAttribute("value", "send");
});

it("renders an anchor with href and accessible label", async () => {
  const body = await render(
    Button,
    {
      href: "/contact",
      "aria-label": "Contact",
    },
    { default: "Contact" },
  );
  const link = getByRole(body, "link", { name: "Contact" });
  expect(link).toHaveAttribute("href", "/contact");
  expect(link).toHaveAttribute("aria-label", "Contact");
  expect(link).toHaveTextContent("Contact");
});

it("selects the button variant independently of its destination", async () => {
  const body = await render(Button, { href: "/#order-inquiry" });
  const link = body.querySelector("a");
  expect(link).toHaveClass("site-button--primary");
  expect(link).not.toHaveClass("site-button--cta");
});

it("keeps native anchor and button props type-safe", () => {
  const linkProps = {
    href: "/contact",
    class: "contract-link",
    target: "_blank",
    rel: "noopener",
    tabindex: 0,
    "aria-label": "Contact",
    "data-action": "contact",
  } satisfies ButtonProps;

  const nativeButtonProps = {
    type: "submit",
    disabled: true,
    form: "inquiry-form",
    name: "intent",
    value: "send",
    tabindex: 0,
    "aria-pressed": "false",
  } satisfies ButtonProps;

  expect(linkProps.href).toBe("/contact");
  expect(nativeButtonProps.type).toBe("submit");

  const invalidButtonType = {
    // @ts-expect-error Button type accepts only native button values.
    type: "primary",
  } satisfies ButtonProps;
  const invalidLinkType = {
    href: "/contact",
    // @ts-expect-error Links do not accept button type values.
    type: "submit",
  } satisfies ButtonProps;
  const invalidLinkAttribute = {
    href: "/contact",
    // @ts-expect-error Anchors do not accept button-only attributes.
    disabled: true,
  } satisfies ButtonProps;
  const invalidButtonAnchorAttribute = {
    type: "submit",
    // @ts-expect-error Native buttons do not accept anchor targets.
    target: "_blank",
  } satisfies ButtonProps;
  const misspelledAttribute = {
    // @ts-expect-error Native attributes reject misspelled names.
    lable: "Contact",
  } satisfies ButtonProps;

  void invalidButtonType;
  void invalidLinkType;
  void invalidLinkAttribute;
  void invalidButtonAnchorAttribute;
  void misspelledAttribute;
});
