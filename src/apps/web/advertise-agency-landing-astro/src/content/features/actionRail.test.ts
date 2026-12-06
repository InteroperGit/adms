// The action rail export parses its versioned configuration strictly.
import { afterEach, expect, it, vi } from "vitest";
import fixture from "@site-data/site/settings/site.json";
import { actionRail } from "@/content/features/actionRail";

afterEach(() => {
  vi.doUnmock("@site-data/site/settings/site.json");
  vi.resetModules();
});

it("exports the configured call reminder interval", () => {
  expect(actionRail).toEqual(fixture.actionRails);
  expect(actionRail.callReminderInterval).toBeGreaterThanOrEqual(30);
});

it("rejects malformed settings at the content export boundary", async () => {
  vi.resetModules();
  vi.doMock("@site-data/site/settings/site.json", () => ({
    default: { actionRails: { callReminderInterval: 29 } },
  }));

  await expect(import("@/content/features/actionRail")).rejects.toThrow();
});
