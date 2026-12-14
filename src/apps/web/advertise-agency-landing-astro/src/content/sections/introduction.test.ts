// Preserve optional media and the demo default.
import { afterEach, expect, it, vi } from "vitest";
import fixture from "@site-data/site/content/sections/introduction.json";
import {
  introduction,
  visibleIntroductionCards,
} from "@/content/sections/introduction";

vi.mock("@/content/features/catalog/services", () => ({
  services: {
    items: [{ id: "svetovye-bukvy" }, { id: "montazh" }, { id: "neon" }],
  },
  visibleServices: [{ id: "montazh" }],
}));

afterEach(() => {
  vi.doUnmock("@site-data/site/content/sections/introduction.json");
  vi.resetModules();
});

it("exports authored introduction copy and photo values", () => {
  expect(introduction.heading).toBe(fixture.heading);
  expect(introduction.action).toEqual(fixture.action);
  expect(introduction.cards).toEqual(fixture.cards);
  expect(visibleIntroductionCards.map((card) => card.id)).toEqual(["montazh"]);
});

it("rejects cards referring to unknown services", async () => {
  vi.resetModules();
  vi.doMock("@site-data/site/content/sections/introduction.json", () => ({
    default: {
      ...fixture,
      cards: [{ ...fixture.cards[0], id: "unknown" }],
    },
  }));
  await expect(import("@/content/sections/introduction")).rejects.toThrow(
    "Unknown introduction service card: unknown",
  );
});

it("rejects an unsupported action at the export boundary", async () => {
  vi.resetModules();
  vi.doMock("@site-data/site/content/sections/introduction.json", () => ({
    default: {
      ...fixture,
      action: { ...fixture.action, href: "javascript:alert(1)" },
    },
  }));

  await expect(import("@/content/sections/introduction")).rejects.toThrow(
    "Invalid content in data/content/data/site/content/sections/introduction.json",
  );
});
