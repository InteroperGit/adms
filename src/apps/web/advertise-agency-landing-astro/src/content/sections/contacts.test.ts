import { expect, it } from "vitest";
import { contactsSection } from "@/content/sections/contacts";

it("provides the contact section labels", () => {
  expect(contactsSection.panelTitle).toBeTruthy();
  expect(contactsSection.fallback.src).toBeTruthy();
});
