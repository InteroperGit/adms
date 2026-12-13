import orderInquiryFixture from "@site-data/contracts/orderInquiry.json";
// @vitest-environment node
// Build-time inquiry configuration; browser orderFormSubmission is tested separately.
import { expect, it } from "vitest";

import { expectContentContract } from "@tests/helpers/contentContract";
import { orderInquirySchema } from "@/validation/forms/orderInquiry";

const source = orderInquiryFixture;

it("enforces the inquiry root contract", () => {
  expectContentContract(orderInquirySchema, source);
});

it("keeps shared contact fields under orderForm", () => {
  const parsed = orderInquirySchema.parse(source);

  expect(Object.keys(parsed.fields)).toEqual(["message"]);
  expect(Object.keys(parsed.orderForm.fields)).toEqual([
    "name",
    "email",
    "phone",
  ]);
  expect(parsed.orderForm.fields).toMatchObject({
    name: { type: "text", autocomplete: "name", required: true },
    email: { type: "email", autocomplete: "email", required: false },
    phone: { type: "tel", autocomplete: "tel", required: false },
  });
  expect(parsed).not.toHaveProperty("detailsTitle");
  expect(parsed).not.toHaveProperty("contactTitle");
  expect(parsed).not.toHaveProperty("submitHint");
});

it("accepts disabled delivery and approved local or HTTPS endpoints", () => {
  expect(orderInquirySchema.parse(source)).toEqual(source);
  for (const endpoint of ["/api/inquiry", "https://example.test/inquiry"]) {
    expect(
      orderInquirySchema.safeParse({
        ...source,
        consent: { approved: true, label: "Consent" },
        orderFormSubmission: { enabled: true, endpoint, timeoutMs: 30000 },
      }).success,
    ).toBe(true);
  }
});

it.each([
  "/",
  "//host",
  "/bad#hash",
  "/bad path",
  "/bad\\path",
  "http://example.test",
  "https://user@example.test",
  "https://:pass@example.test",
  "not-a-url",
])("rejects unsafe endpoints even while disabled: %s", (endpoint) => {
  const result = orderInquirySchema.safeParse({
    ...source,
    orderFormSubmission: { ...source.orderFormSubmission, endpoint },
  });
  expect(result.success).toBe(false);
  if (!result.success) {
    expect(result.error.issues[0].path).toEqual([
      "orderFormSubmission",
      "endpoint",
    ]);
  }
});

it("requires endpoint and consent independently when enabling delivery", () => {
  for (const change of [
    {
      consent: { approved: true, label: "Consent" },
      orderFormSubmission: { enabled: true, endpoint: "", timeoutMs: 1000 },
    },
    {
      orderFormSubmission: { enabled: true, endpoint: "/api", timeoutMs: 1000 },
    },
  ]) {
    expect(orderInquirySchema.safeParse({ ...source, ...change }).success).toBe(
      false,
    );
  }
});

it.each([
  ["name", 120, true],
  ["email", 254, false],
  ["phone", 40, false],
  ["message", 5000, false],
] as const)(
  "checks %s field limits and required policy",
  (name, maximum, required) => {
    const withField = (change: object) => ({
      ...source,
      ...(name === "message"
        ? {
            fields: {
              ...source.fields,
              [name]: { ...source.fields[name], ...change },
            },
          }
        : {
            orderForm: {
              fields: {
                ...source.orderForm.fields,
                [name]: { ...source.orderForm.fields[name], ...change },
              },
            },
          }),
    });
    expect(
      orderInquirySchema.safeParse(
        withField({
          maxLength: maximum,
          required,
        }),
      ).success,
    ).toBe(true);
    for (const change of [
      { maxLength: 0 },
      { maxLength: maximum + 1 },
      { required: !required },
      { label: "" },
      { extra: true },
    ]) {
      expect(orderInquirySchema.safeParse(withField(change)).success).toBe(
        false,
      );
    }
  },
);

it.each([999, 30001, 1000.5])("rejects timeout %s", (timeoutMs) => {
  expect(
    orderInquirySchema.safeParse({
      ...source,
      orderFormSubmission: { ...source.orderFormSubmission, timeoutMs },
    }).success,
  ).toBe(false);
});
