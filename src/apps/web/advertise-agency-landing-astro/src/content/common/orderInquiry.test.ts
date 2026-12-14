// Keep export validation separate from browser submission.
import { afterEach, expect, it, vi } from "vitest";
import fixture from "@site-data/site/content/sections/orderInquiry.json";
import integrations from "@site-data/site/settings/integrations.json";
import { orderInquiry } from "@/content/common/orderInquiry";

afterEach(() => {
  vi.doUnmock("@site-data/site/content/sections/orderInquiry.json");
  vi.doUnmock("@site-data/site/settings/integrations.json");
  vi.doUnmock("@/content/settings/siteMode");
  vi.resetModules();
});

it.each(["development", "production"] as const)(
  "applies %s mode to the delivery flag",
  async (mode) => {
    for (const enabled of [false, true]) {
      vi.resetModules();
      vi.doMock("@/content/settings/siteMode", () => ({ siteMode: mode }));
      vi.doMock("@site-data/site/settings/integrations.json", () => ({
        default: {
          ...integrations,
          orderFormSubmission: { ...integrations.orderFormSubmission, enabled },
        },
      }));
      const { orderInquiry } = await import("@/content/common/orderInquiry");
      expect(orderInquiry.orderFormSubmission.enabled).toBe(
        mode === "production" && enabled,
      );
    }
  },
);

it("exports authored copy, field settings and disabled delivery", () => {
  expect(orderInquiry.title).toBe(fixture.title);
  expect(orderInquiry.submitLabel).toBe(fixture.submitLabel);
  expect(orderInquiry.orderFormSubmission).toEqual(
    integrations.orderFormSubmission,
  );
  expect(orderInquiry.orderForm.fields.phone).toEqual(
    fixture.orderForm.fields.phone,
  );
  expect(orderInquiry.consent).toEqual(fixture.consent);
});

it("rejects missing required inquiry copy at the export boundary", async () => {
  const { title: _title, ...missingTitle } = fixture;
  vi.resetModules();
  vi.doMock("@site-data/site/content/sections/orderInquiry.json", () => ({
    default: missingTitle,
  }));

  await expect(import("@/content/common/orderInquiry")).rejects.toThrow(
    "Invalid content in data/content/data/site/content/sections/orderInquiry.json",
  );
});

it("rejects a malformed delivery endpoint at the export boundary", async () => {
  vi.resetModules();
  vi.doMock("@site-data/site/settings/integrations.json", () => ({
    default: {
      ...integrations,
      orderFormSubmission: {
        ...integrations.orderFormSubmission,
        endpoint: "http://invalid.test",
      },
    },
  }));

  await expect(import("@/content/common/orderInquiry")).rejects.toThrow(
    "Invalid content in data/content/data/site/content/sections/orderInquiry.json",
  );
});

it("rejects malformed integration settings at their source", async () => {
  vi.resetModules();
  vi.doMock("@site-data/site/settings/integrations.json", () => ({
    default: { ...integrations, yandexMap: null },
  }));

  await expect(import("@/content/common/orderInquiry")).rejects.toThrow(
    "Invalid content in data/content/data/site/settings/integrations.json",
  );
});
