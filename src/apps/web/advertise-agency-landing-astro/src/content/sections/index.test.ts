import { expect, it, vi } from "vitest";

vi.mock("@/content/sections/introduction", () => ({
  introduction: {},
  visibleIntroductionCards: [],
}));

import { contactsSection } from "@/content/sections/index";
import { contactsSection as direct } from "@/content/sections/contacts";

it("exports section content", () => {
  expect(contactsSection).toBe(direct);
});
