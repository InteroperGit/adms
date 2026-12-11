// @vitest-environment node
import { expect, it } from "vitest";
import Component from "@/components/forms/led-letters/LedLettersField.astro";
import { render } from "@tests/helpers/render";

const field = {
  name: "phone",
  label: "Phone",
  type: "tel" as const,
  required: true,
  autocomplete: "tel",
  limit: 40,
};

it("connects the label, required state and inline error", async () => {
  const body = await render(Component, { prefix: "led-letters", field });
  const input = body.querySelector("input#led-letters-phone");

  expect(input).toBeInTheDocument();
  expect(input).toBeRequired();
  expect(
    body.querySelector('label[for="led-letters-phone"]'),
  ).toHaveTextContent("Phone");
  expect(input).toHaveAttribute("aria-describedby", "led-letters-phone-error");
  expect(body.querySelector("#led-letters-phone-error")).toHaveAttribute(
    "hidden",
  );
});

it("renders a message as a full-width textarea control", async () => {
  const body = await render(Component, {
    prefix: "led-letters",
    field: { ...field, name: "message", label: "Phone??", required: false },
    fullWidth: true,
    message: true,
  });

  expect(body.querySelector(".letter-field.full-width")).toBeInTheDocument();
  expect(
    body.querySelector("textarea#led-letters-message"),
  ).toBeInTheDocument();
  expect(
    body.querySelector("input#led-letters-message"),
  ).not.toBeInTheDocument();
});
