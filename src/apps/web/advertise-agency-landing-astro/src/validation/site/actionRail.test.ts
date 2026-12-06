// @vitest-environment node
import { expect, it } from "vitest";
import { actionRailConfigSchema } from "@/validation/site/actionRail";

it("applies the minimum reminder interval", () => {
  expect(actionRailConfigSchema.parse({}).callReminderInterval).toBe(30);
  expect(
    actionRailConfigSchema.safeParse({
      callReminderInterval: 29,
    }).success,
  ).toBe(false);
});

it("accepts configured intervals of at least thirty seconds", () => {
  expect(
    actionRailConfigSchema.parse({ callReminderInterval: 45 })
      .callReminderInterval,
  ).toBe(45);
});
