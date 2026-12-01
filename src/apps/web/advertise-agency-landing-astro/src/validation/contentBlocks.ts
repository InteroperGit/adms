import { z } from "astro/zod";
import type {
  CalloutBlock,
  CatalogCardsBlock,
  LinkCardBlock,
  DownloadBlock,
  ChartBlock,
  ContentBlock,
  ContentBlockProvenance,
  ContentImage,
  FootnoteBlock,
  FaqBlock,
  HeadingBlock,
  ImageBlock,
  ImageGalleryBlock,
  OrderedListBlock,
  OrderFormBlock,
  ParagraphBlock,
  QuoteBlock,
  TableBlock,
  TableOfContentsBlock,
  UnorderedListBlock,
  VideoBlock,
} from "../types/contentBlocks";
import { safeCarouselUrl } from "./imageCarousel";
import { mediaSource, text } from "./shared";
import type { AssertContract, SameContract } from "./shared";
import { isValidOrderFormTuple } from "./policies/orderFormRegistry";
import { getPublicationIssues } from "./policies/blockPublication";

const blockId = z
  .string()
  .regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, "Use a stable kebab-case block id")
  .optional();

export const provenance = z
  .object({
    source: text,
    rights: text.nullable().optional(),
    approvedBy: text.nullable().optional(),
    approvedAt: text.nullable().optional(),
  })
  .strict()
  .superRefine((value, context) => {
    const hasApprover = Boolean(value.approvedBy);
    const hasApprovalDate = Boolean(value.approvedAt);
    if (hasApprover !== hasApprovalDate) {
      context.addIssue({
        code: "custom",
        path: [hasApprover ? "approvedAt" : "approvedBy"],
        message: "Approval requires both approver and approval date",
      });
    }
    if (value.approvedAt && !/^\d{4}-\d{2}-\d{2}$/.test(value.approvedAt)) {
      context.addIssue({
        code: "custom",
        path: ["approvedAt"],
        message: "Approval date must use YYYY-MM-DD format",
      });
    }
  });

const meta = {
  id: blockId,
  provenance: provenance.optional(),
  status: z.enum(["draft", "demo", "published"]).optional(),
};

const FIRST_PRINTABLE_ASCII = 32;
const DELETE_ASCII = 127;

const inlineFragment = z.discriminatedUnion("type", [
  z.object({ type: z.literal("text"), text }).strict(),
  z.object({ type: z.literal("strong"), text }).strict(),
  z.object({ type: z.literal("em"), text }).strict(),
  z
    .object({
      type: z.literal("link"),
      text,
      href: text.refine((value) => {
        try {
          const url = new URL(value);
          return (
            ["http:", "https:"].includes(url.protocol) &&
            !url.username &&
            !url.password &&
            !Array.from(value).some((char) => {
              const code = char.charCodeAt(0);
              return code < FIRST_PRINTABLE_ASCII || code === DELETE_ASCII;
            })
          );
        } catch {
          return false;
        }
      }, "Link must be a safe HTTP(S) URL"),
    })
    .strict(),
]);
const inlineText = z.union([text, z.array(inlineFragment).min(1)]);

export const headingBlock = z
  .object({
    ...meta,
    type: z.literal("heading"),
    level: z.union([
      z.literal(1),
      z.literal(2),
      z.literal(3),
      z.literal(4),
      z.literal(5),
      z.literal(6),
    ]),
    text,
  })
  .strict();

export const tableOfContentsBlock = z
  .object({
    ...meta,
    type: z.literal("table-of-contents"),
    title: text.optional(),
  })
  .strict();

export const paragraphBlock = z
  .object({
    ...meta,
    type: z.literal("paragraph"),
    paragraphs: z.array(inlineText).min(1),
  })
  .strict();

export const orderedListBlock = z
  .object({
    ...meta,
    type: z.literal("ordered-list"),
    items: z.array(inlineText).min(1),
  })
  .strict();

export const unorderedListBlock = z
  .object({
    ...meta,
    type: z.literal("unordered-list"),
    items: z.array(inlineText).min(1),
  })
  .strict();

const column = z.object({ key: blockId.unwrap(), label: text }).strict();
const dataSource = z
  .object({
    label: text,
    url: text.refine((value) => {
      try {
        const url = new URL(value);
        return (
          ["http:", "https:"].includes(url.protocol) &&
          !url.username &&
          !url.password
        );
      } catch {
        return false;
      }
    }, "Source URL must be a safe HTTP(S) URL"),
  })
  .strict();

export const tableBlock = z
  .object({
    ...meta,
    type: z.literal("table"),
    caption: text.optional(),
    source: dataSource.optional(),
    columns: z.array(column).min(1),
    rows: z.array(z.object({ cells: z.array(text).min(1) }).strict()),
  })
  .strict()
  .superRefine((value, context) => {
    const width = value.columns.length;
    value.rows.forEach((row, index) => {
      if (row.cells.length !== width) {
        context.addIssue({
          code: "custom",
          path: ["rows", index, "cells"],
          message: "Table rows must match the number of columns",
        });
      }
    });
  });

const chartPoint = z
  .object({
    label: text,
    value: z.number(),
  })
  .strict();

export const chartBlock = z
  .object({
    ...meta,
    type: z.literal("chart"),
    caption: text.optional(),
    unit: text.optional(),
    source: dataSource.optional(),
    chartType: z.enum(["bar", "line", "pie"]),
    series: z
      .array(
        z
          .object({
            name: text,
            points: z.array(chartPoint).min(1),
          })
          .strict(),
      )
      .min(1),
  })
  .strict();

const focalPoint = z
  .object({
    x: z.number().min(0).max(100),
    y: z.number().min(0).max(100),
  })
  .strict();

export const contentImage = z
  .object({
    ...meta,
    src: mediaSource,
    alt: text,
    width: z.number().int().positive(),
    height: z.number().int().positive(),
    caption: text.optional(),
    kind: z.enum(["demo", "installation"]).optional(),
    cropGuidance: text.optional(),
    focalPoint: focalPoint.optional(),
    mobileFocalPoint: focalPoint.optional(),
  })
  .strict();

export const imageBlock = contentImage
  .extend({
    type: z.literal("image"),
  })
  .strict();

export const imageGalleryBlock = z
  .object({
    ...meta,
    type: z.literal("image-gallery"),
    caption: text.optional(),
    images: z.array(contentImage).min(1),
  })
  .strict();

const videoSource = mediaSource.refine((value) => {
  try {
    const pathname = value.startsWith("/")
      ? value.split("?")[0].split("#")[0]
      : new URL(value).pathname;
    return /\.(?:mp4|webm|ogg)$/i.test(pathname);
  } catch {
    return false;
  }
}, "Video source must use an MP4, WebM or Ogg file");

export const videoBlock = z
  .object({
    ...meta,
    type: z.literal("video"),
    src: videoSource,
    poster: mediaSource.optional(),
    alt: text,
    width: z.number().int().positive(),
    height: z.number().int().positive(),
    caption: text.optional(),
    transcript: text.optional(),
    kind: z.enum(["demo", "installation"]).optional(),
  })
  .strict();

export const orderFormBlock = z
  .object({
    ...meta,
    type: z.literal("order-form"),
    formId: z.string(),
    context: z.enum(["project", "service"]),
    category: text.optional(),
    enabled: z.boolean().optional(),
  })
  .strict()
  .superRefine((value, context) => {
    if (!isValidOrderFormTuple(value.context, value.category, value.formId)) {
      context.addIssue({
        code: "custom",
        path: ["formId"],
        message: "Choose a form registered for this context and category",
      });
    }
  });

export const calloutBlock = z
  .object({
    ...meta,
    type: z.literal("callout"),
    variant: z.enum(["important", "tip", "warning", "takeaway"]),
    text,
  })
  .strict();

export const faqBlock = z
  .object({
    ...meta,
    type: z.literal("faq"),
    items: z.array(z.object({ question: text, answer: text }).strict()).min(1),
  })
  .strict();

export const catalogCardsBlock = z
  .object({
    ...meta,
    type: z.literal("catalog-cards"),
    catalog: z.enum(["project", "service", "pricing", "business-solution"]),
    recordIds: z
      .array(text)
      .min(1)
      .refine(
        (ids) => new Set(ids).size === ids.length,
        "Catalog references must be unique",
      ),
  })
  .strict();

export const downloadBlock = z
  .object({
    ...meta,
    type: z.literal("download"),
    href: text.refine(
      (value) => value.startsWith("/") && safeCarouselUrl(value, false),
      "Download must use a safe local public path",
    ),
    title: text,
    format: text,
  })
  .strict();

export const linkCardBlock = z
  .object({
    ...meta,
    type: z.literal("link-card"),
    title: text,
    heading: text.optional(),
    description: text.optional(),
    href: text.refine(
      (value) =>
        (value.startsWith("/") || value.startsWith("#")) &&
        safeCarouselUrl(value, true),
      "Link must be a safe internal URL",
    ),
    variant: z.enum(["link", "cta"]),
  })
  .strict();

export const quoteBlock = z
  .object({
    ...meta,
    type: z.literal("quote"),
    text,
    author: text.optional(),
    source: text.optional(),
  })
  .strict();

export const footnoteBlock = z
  .object({
    ...meta,
    type: z.literal("footnote"),
    text,
    reference: text.optional(),
    targetId: blockId,
  })
  .strict();

export const contentBlockSchema = z.discriminatedUnion("type", [
  headingBlock,
  tableOfContentsBlock,
  paragraphBlock,
  orderedListBlock,
  unorderedListBlock,
  tableBlock,
  chartBlock,
  imageBlock,
  imageGalleryBlock,
  videoBlock,
  orderFormBlock,
  quoteBlock,
  calloutBlock,
  faqBlock,
  catalogCardsBlock,
  linkCardBlock,
  downloadBlock,
  footnoteBlock,
]);

export const contentBlocksSchema = z
  .array(contentBlockSchema)
  .superRefine((blocks, context) => {
    // Explicit approvals apply to MDX and JSON even on a demo owner page.
    getPublicationIssues(blocks, "demo").forEach(({ block, message }) => {
      context.addIssue({ code: "custom", path: [block], message });
    });
    const ids = new Set<string>();
    const knownIds = new Set<string>();
    blocks.forEach((block, index) => {
      if (!block.id) {
        return;
      }
      if (ids.has(block.id)) {
        context.addIssue({
          code: "custom",
          path: [index, "id"],
          message: `Duplicate block id: ${block.id}`,
        });
      }
      ids.add(block.id);
      knownIds.add(block.id);
    });
    blocks.forEach((block, index) => {
      if (block.type !== "footnote" || !block.targetId) {
        return;
      }
      if (!knownIds.has(block.targetId)) {
        context.addIssue({
          code: "custom",
          path: [index, "targetId"],
          message: `Unknown footnote target: ${block.targetId}`,
        });
      }
    });
  });

export type ContentBlockContract = AssertContract<
  SameContract<z.output<typeof contentBlockSchema>, ContentBlock>
>;
export type HeadingBlockContract = AssertContract<
  SameContract<z.output<typeof headingBlock>, HeadingBlock>
>;
export type TableOfContentsBlockContract = AssertContract<
  SameContract<z.output<typeof tableOfContentsBlock>, TableOfContentsBlock>
>;
export type ContentBlockProvenanceContract = AssertContract<
  SameContract<z.output<typeof provenance>, ContentBlockProvenance>
>;
export type ParagraphBlockContract = AssertContract<
  SameContract<z.output<typeof paragraphBlock>, ParagraphBlock>
>;
export type OrderedListBlockContract = AssertContract<
  SameContract<z.output<typeof orderedListBlock>, OrderedListBlock>
>;
export type UnorderedListBlockContract = AssertContract<
  SameContract<z.output<typeof unorderedListBlock>, UnorderedListBlock>
>;
export type TableBlockContract = AssertContract<
  SameContract<z.output<typeof tableBlock>, TableBlock>
>;
export type ChartBlockContract = AssertContract<
  SameContract<z.output<typeof chartBlock>, ChartBlock>
>;
export type ContentImageContract = AssertContract<
  SameContract<z.output<typeof contentImage>, ContentImage>
>;
export type ImageBlockContract = AssertContract<
  SameContract<z.output<typeof imageBlock>, ImageBlock>
>;
export type ImageGalleryBlockContract = AssertContract<
  SameContract<z.output<typeof imageGalleryBlock>, ImageGalleryBlock>
>;
export type VideoBlockContract = AssertContract<
  SameContract<z.output<typeof videoBlock>, VideoBlock>
>;
export type OrderFormBlockContract = AssertContract<
  SameContract<z.output<typeof orderFormBlock>, OrderFormBlock>
>;
export type QuoteBlockContract = AssertContract<
  SameContract<z.output<typeof quoteBlock>, QuoteBlock>
>;
export type FootnoteBlockContract = AssertContract<
  SameContract<z.output<typeof footnoteBlock>, FootnoteBlock>
>;

export type CalloutBlockContract = AssertContract<
  SameContract<z.output<typeof calloutBlock>, CalloutBlock>
>;
export type FaqBlockContract = AssertContract<
  SameContract<z.output<typeof faqBlock>, FaqBlock>
>;
export type CatalogCardsBlockContract = AssertContract<
  SameContract<z.output<typeof catalogCardsBlock>, CatalogCardsBlock>
>;

export type LinkCardBlockContract = AssertContract<
  SameContract<z.output<typeof linkCardBlock>, LinkCardBlock>
>;

export type DownloadBlockContract = AssertContract<
  SameContract<z.output<typeof downloadBlock>, DownloadBlock>
>;
