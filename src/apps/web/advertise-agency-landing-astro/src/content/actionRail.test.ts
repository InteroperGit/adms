// The action rail export parses its versioned configuration strictly.
import { afterEach, expect, it, vi } from "vitest";
import fixture from "@site-data/site/settings/actionRail.json";
import { actionRail } from "./actionRail";

afterEach(() => {
  vi.doUnmock("@site-data/site/settings/actionRail.json");
  vi.resetModules();
});

it("exports the configured call reminder interval", () => {
  expect(actionRail).toEqual(fixture);
  expect(actionRail.callReminderIntervalSeconds).toBeGreaterThanOrEqual(30);
});

it("rejects malformed settings at the content export boundary", async () => {
  vi.resetModules();
  vi.doMock("@site-data/site/settings/actionRail.json", () => ({
    default: { callReminderIntervalSeconds: 29 },
  }));

  await expect(import("./actionRail")).rejects.toThrow();
});
