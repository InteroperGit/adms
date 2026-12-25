import { expect, it } from "vitest";
import { getActionRailModes } from "./actionRailModes";

it("combines modes across enabled actions without including disabled ones", () => {
  expect(
    getActionRailModes([
      { enabled: true, visibleOn: "mobile, tablet" },
      { enabled: true, visibleOn: "tablet, desktop" },
      { enabled: false, visibleOn: "ignored" },
      undefined,
    ]),
  ).toBe("mobile tablet desktop");
  expect(getActionRailModes([{ enabled: true, visibleOn: "" }])).toBe("");
});

