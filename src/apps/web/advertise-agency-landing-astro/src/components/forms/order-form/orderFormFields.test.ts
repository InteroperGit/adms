import { expect, it } from "vitest";
import { orderForm } from "./orderFormFields";

it("provides the shared contact fields in display order", () => {
  expect(Object.keys(orderForm.fields)).toEqual([
    "name",
    "email",
    "phone",
    "message",
  ]);
});
