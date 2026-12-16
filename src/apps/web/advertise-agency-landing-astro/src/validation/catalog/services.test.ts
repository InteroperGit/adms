// @vitest-environment node
// Service catalogs validate static destinations and article ownership.
import { expect, it } from "vitest";
import servicesFixture from "@site-data/contracts/services.json";
import { expectContentContract } from "@tests/helpers/contentContract";
import {
  createServiceRecordsSchema,
  createServicesSchema,
  servicesSchema,
} from "@/validation/catalog/services";

const source = servicesFixture;
const item = source.items[0];
const schema = createServicesSchema(["/services/sample/"]);
const withItem = (change: object) => ({
  ...source,
  items: [{ ...item, ...change }],
});
const approval = {
  source: "Evidence",
  approvedBy: "Reviewer",
  approvedAt: "2026-10-16",
};

it("enforces the service root contract", () => {
  expectContentContract(schema, source);
  expect(schema.safeParse({ ...source, demoMode: true }).success).toBe(false);
});

it("validates optional section card presentation settings", () => {
  const base = { ...source.cards[0] };
  delete (base as { variant?: string }).variant;
  const withCard = (change: object) => ({
    ...source,
    cards: [{ ...base, ...change }],
  });
  expect(schema.safeParse(withCard({})).success).toBe(true);
  expect(
    schema.safeParse(
      withCard({
        variant: "light",
        layout: "action-right",
        action: { label: "Details", href: "/custom/", style: "filled" },
      }),
    ).success,
  ).toBe(true);
  for (const change of [
    { title: "Legacy" },
    { description: "Legacy" },
    { action: { label: "Details", href: "javascript:alert(1)" } },
    { variant: "invalid" },
    { headingLevel: 3 },
    { layout: "invalid" },
    { actionStyle: "filled" },
  ]) {
    expect(schema.safeParse(withCard(change)).success).toBe(false);
  }
});

it("requires exactly one card for each catalog service", () => {
  const card = source.cards[0];
  for (const cards of [[], [card, card], [card, { ...card, id: "unknown" }]]) {
    expect(schema.safeParse({ ...source, cards }).success).toBe(false);
  }
  expect(schema.safeParse({ ...source, presentation: {} }).success).toBe(false);
});

it("parses resolved and source catalogs with MDX or JSON articles", () => {
  expect(schema.parse(source)).toEqual(source);
  expect(servicesSchema.safeParse(withItem({ href: undefined })).success).toBe(
    true,
  );
  const records = createServiceRecordsSchema(["/services/sample/"]);
  for (const article of [
    { format: "mdx", entry: "sample" },
    { format: "json", entry: "sample", reason: "External fixture" },
  ]) {
    expect(records.safeParse(withItem({ article })).success).toBe(true);
  }
  const inline = { format: "json", reason: "Fallback", ...item.article };
  expect(records.safeParse(withItem({ article: inline })).success).toBe(false);
});

it("rejects missing, unknown and malformed published destinations", () => {
  for (const href of [
    "/services/unknown/",
    "/services/sample",
    "/services/sample/?query=1",
    "https://example.test",
  ]) {
    expect(schema.safeParse(withItem({ href })).success).toBe(false);
  }
  expect(servicesSchema.safeParse(source).success).toBe(false);
  expect(schema.safeParse({ ...source, items: [item, item] }).success).toBe(
    false,
  );
  expect(schema.safeParse({ ...source, extra: true }).success).toBe(false);
});

it("requires each service link to use its own catalog ID", () => {
  expect(schema.safeParse(withItem({ href: "/services/other/" })).success).toBe(
    false,
  );
});

it("requires detail links for demos but permits drafts without one", () => {
  const setup = createServicesSchema(["/services/sample/"], "development");
  expect(setup.safeParse(source).success).toBe(true);
  expect(setup.safeParse(withItem({ href: undefined })).success).toBe(false);
  expect(schema.safeParse(withItem({ href: undefined })).success).toBe(true);
});

it("rejects removed catalog fields", () => {
  for (const change of [{ image: null }, { claimSource: "Legacy source" }]) {
    expect(schema.safeParse(withItem(change)).success).toBe(false);
  }
});

it("requires a published article and approved blocks for published services", () => {
  const approved = {
    ...source,
    items: [
      {
        ...item,
        status: "published",
        article: { ...item.article, status: "published" },
      },
    ],
  };
  expect(
    schema.safeParse({
      ...approved,
      items: [
        {
          ...approved.items[0],
          article: { ...approved.items[0].article, status: "draft" },
        },
      ],
    }).success,
  ).toBe(false);
  expect(schema.safeParse(approved).success).toBe(false);
  const service = approved.items[0];
  expect(
    schema.safeParse({
      ...approved,
      items: [
        {
          ...service,
          article: {
            ...service.article,
            content: [
              {
                type: "paragraph",
                paragraphs: ["Approved"],
                provenance: approval,
              },
            ],
          },
        },
      ],
    }).success,
  ).toBe(true);
});

it("rejects legacy service and section publication flags", () => {
  expect(schema.safeParse(withItem({ confirmed: true })).success).toBe(false);
  expect(schema.safeParse(withItem({ copyApproved: true })).success).toBe(
    false,
  );
  expect(schema.safeParse({ ...source, copyApproved: true }).success).toBe(
    false,
  );
});

it("matches embedded forms to service context and category", () => {
  const form = {
    type: "order-form",
    formId: "general-inquiry",
    context: "service",
    category: "sample",
  };
  const article = (change: object) =>
    withItem({
      article: {
        ...item.article,
        content: [{ ...form, ...change }],
      },
    });
  expect(schema.safeParse(article({})).success).toBe(true);
  for (const change of [{ context: "project" }, { category: "other" }]) {
    expect(schema.safeParse(article(change)).success).toBe(false);
  }
});
