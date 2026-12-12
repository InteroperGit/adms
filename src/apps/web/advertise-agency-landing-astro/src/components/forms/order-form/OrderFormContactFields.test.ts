// @vitest-environment node
import { expect, it } from "vitest";
import Component from "./OrderFormContactFields.astro";
import { render } from "@tests/helpers/render";

it("renders contact controls in order with their input attributes", async () => {
  const body = await render(Component, {});
  expect(body.querySelector("h3")).toHaveTextContent("Как с вами связаться");
  expect(body.querySelector("h3 span")).toHaveTextContent("1");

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
    { name: "email", type: "email", autocomplete: "email", required: true },
    { name: "phone", type: "tel", autocomplete: "tel", required: false },
  ]);
});
