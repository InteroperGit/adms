import { expect, it } from "vitest";
import { contactsSection } from "./index";
import { contactsSection as direct } from "./contacts";

it("exports section content", () => {
  expect(contactsSection).toBe(direct);
});
