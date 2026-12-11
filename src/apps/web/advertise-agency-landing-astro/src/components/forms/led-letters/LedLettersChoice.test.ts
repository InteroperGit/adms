// @vitest-environment node
import { expect, it } from "vitest";
import Component from "@/components/forms/led-letters/LedLettersChoice.astro";
import { render } from "@tests/helpers/render";

it("renders an accessible select with options and an inline error", async () => {
  const body = await render(Component, {
    prefix: "led-letters",
    field: {
      name: "lighting",
      label: "Phone??",
      options: [
        ["front", "Phone Phone??"],
        ["halo", "Phone??"],
      ] as const,
    },
    fullWidth: true,
  });
  const select = body.querySelector("select#led-letters-lighting");

  expect(body.querySelector(".letter-field.full-width")).toBeInTheDocument();
  expect(
    body.querySelector('label[for="led-letters-lighting"]'),
  ).toHaveTextContent("Phone??");
  expect(select).toHaveAttribute(
    "aria-describedby",
    "led-letters-lighting-error",
  );
  expect(select?.querySelectorAll("option")).toHaveLength(2);
  expect(body.querySelector("#led-letters-lighting-error")).toHaveAttribute(
    "hidden",
  );
});
