import { expect, it } from "vitest";
import { contactsSection } from "./contacts";

it("provides the contact section labels", () => {
  expect(contactsSection.panelTitle).toBeTruthy();
});
