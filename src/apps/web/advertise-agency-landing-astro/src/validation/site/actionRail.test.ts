// @vitest-environment node
import { expect, it } from "vitest";
import { actionRailConfigSchema } from "@/validation/site/actionRail";

it("applies the minimum reminder interval", () => {
  expect(
    actionRailConfigSchema.parse({ buttons: {} }).callReminderInterval,
  ).toBe(30);
  expect(
    actionRailConfigSchema.safeParse({
      callReminderInterval: 29,
      buttons: {},
    }).success,
  ).toBe(false);
});

it("accepts configured intervals of at least thirty seconds", () => {
  expect(
    actionRailConfigSchema.parse({ callReminderInterval: 45, buttons: {} })
      .callReminderInterval,
  ).toBe(45);
});

it("requires buttons and normalizes each viewport list", () => {
  expect(actionRailConfigSchema.safeParse({}).success).toBe(false);
  expect(actionRailConfigSchema.parse({ buttons: {} }).buttons).toEqual({});
  expect(
    actionRailConfigSchema.parse({
      buttons: {
        call: { enabled: true, visibleOn: " desktop, tablet,desktop " },
        chat: {},
      },
    }).buttons,
  ).toEqual({
    call: { enabled: true, visibleOn: "desktop, tablet" },
    chat: { enabled: false, visibleOn: "" },
  });
  expect(
    actionRailConfigSchema.parse({
      buttons: { call: { visibleOn: "" } },
    }).buttons.call?.visibleOn,
  ).toBe("");
  for (const visibleOn of [
    "mobile,",
    ",tablet",
    "mobile,,tablet",
    "watch",
    " ",
  ]) {
    expect(
      actionRailConfigSchema.safeParse({
        buttons: { call: { visibleOn } },
      }).success,
    ).toBe(false);
  }
});

it("accepts each explicit viewport mode", () => {
  for (const visibleOn of ["mobile", "tablet", "desktop"]) {
    expect(
      actionRailConfigSchema.parse({
        buttons: { call: { enabled: true, visibleOn } },
      }).buttons.call?.visibleOn,
    ).toBe(visibleOn);
  }
});
