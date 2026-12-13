// @vitest-environment node
import { expect, it } from "vitest";
import Component from "./OrderFormContactFields.astro";
import { render } from "@tests/helpers/render";

it("renders contact controls in order with their input attributes", async () => {
  const body = await render(Component, {});
  expect(body.querySelector("h3")).toHaveTextContent("Как с вами связаться");
  expect(body.querySelector("h3 span")).toHaveTextContent("1");
  expect(body.querySelector("[data-contact-group]")).toBeInTheDocument();

  const inputs = [...body.querySelectorAll("input")];
  expect(
    inputs.map(({ name, type, autocomplete, required }) => ({
      name,
      type,
      autocomplete,
      required,
    })),
  ).toEqual([
    { name: "name", type: "text", autocomplete: "name", required: true },
    { name: "email", type: "email", autocomplete: "email", required: false },
    { name: "phone", type: "tel", autocomplete: "tel", required: false },
  ]);
});

it("shows the shared contact rule and keeps both contact methods optional", async () => {
  const body = await render(Component, {
    idPrefix: "request",
  });
  const group = body.querySelector<HTMLElement>("[data-contact-group]")!;
  const fields = [...group.querySelectorAll<HTMLInputElement>("input")];

  expect(fields.map(({ name, required }) => [name, required])).toEqual([
    ["name", true],
    ["email", false],
    ["phone", false],
  ]);
  expect(group.querySelectorAll(".inquiry-field label")).toHaveLength(3);
  expect(
    [...group.querySelectorAll(".inquiry-field label")]
      .map((label) => label.textContent)
      .join(" "),
  ).not.toMatch(/\(≤\s*\d+\)/);
  expect(body.querySelector("#request-contacts-hint")).toHaveTextContent(
    "Укажите email или телефон — достаточно одного",
  );
  expect(group).toHaveAttribute("role", "group");
  expect(group).toHaveAttribute("aria-labelledby", "request-contacts-heading");
  expect(group).toHaveAttribute(
    "aria-describedby",
    "request-contacts-hint request-contacts-error",
  );
  expect(group.querySelector("[data-contact-error]")).toHaveTextContent(
    "Укажите email или телефон",
  );
  expect(
    group
      .querySelector("#request-contacts-hint")
      ?.nextElementSibling?.querySelector("input"),
  ).toHaveAttribute("name", "email");
});
