import { expect, it } from "vitest";
import { contactsSection } from "@/content/sections/index";
import { contactsSection as direct } from "@/content/sections/contacts";

it("exports section content", () => {
  expect(contactsSection).toBe(direct);
});
