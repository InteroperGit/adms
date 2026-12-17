/** Shared metadata recorded for authored content blocks. */
export interface ContentBlockProvenance {
  source: string;
  rights?: string | null;
  approvedBy?: string | null;
  approvedAt?: string | null;
}

import type { PublicationStatus } from "@/types/common/publicationStatus";

export type ContentBlockStatus = PublicationStatus | "demo";

export interface ContentBlockMeta {
  id?: string;
  provenance?: ContentBlockProvenance;
  /** Optional per-block publication state for editorial review. */
  status?: ContentBlockStatus;
}

export type HeadingLevel = 1 | 2 | 3 | 4 | 5 | 6;

export interface HeadingBlock extends ContentBlockMeta {
  type: "heading";
  level: HeadingLevel;
  text: string;
}

export interface TableOfContentsBlock extends ContentBlockMeta {
  type: "table-of-contents";
  title?: string;
}

export interface ParagraphBlock extends ContentBlockMeta {
  type: "paragraph";
  paragraphs: (string | InlineFragment[])[];
}

export type InlineFragment =
  | { type: "text"; text: string }
  | { type: "strong"; text: string }
  | { type: "em"; text: string }
  | { type: "link"; text: string; href: string };

export interface OrderedListBlock extends ContentBlockMeta {
  type: "ordered-list";
  items: (string | InlineFragment[])[];
}

export interface UnorderedListBlock extends ContentBlockMeta {
  type: "unordered-list";
  items: (string | InlineFragment[])[];
}

export interface TableBlock extends ContentBlockMeta {
  type: "table";
  mobileLayout?: "list" | "table";
  caption?: string;
  source?: ContentSource;
  columns: { key: string; label: string }[];
  rows: {
    cells: string[];
    variant?: "price";
    indicators?: ("yes" | "no" | null)[];
  }[];
}

export interface ChartBlock extends ContentBlockMeta {
  type: "chart";
  caption?: string;
  unit?: string;
  source?: ContentSource;
  chartType: "bar" | "line" | "pie";
  series: {
    name: string;
    points: { label: string; value: number }[];
  }[];
}

export interface ContentSource {
  label: string;
  url: string;
}

export interface ContentImage extends ContentBlockMeta {
  src: string;
  alt: string;
  width: number;
  height: number;
  caption?: string;
  /** Distinguish preview media without inventing installation approval. */
  kind?: "demo" | "installation";
  cropGuidance?: string;
  focalPoint?: { x: number; y: number };
  mobileFocalPoint?: { x: number; y: number };
}

export interface ImageBlock extends ContentImage {
  type: "image";
}

export interface ImageGalleryBlock extends ContentBlockMeta {
  type: "image-gallery";
  caption?: string;
  images: ContentImage[];
}

export interface VideoBlock extends ContentBlockMeta {
  type: "video";
  src: string;
  poster?: string;
  alt: string;
  width: number;
  height: number;
  caption?: string;
  transcript?: string;
  kind?: "demo" | "installation";
}

export interface OrderFormBlock extends ContentBlockMeta {
  type: "order-form";
  formId: string;
  context: "project" | "service";
  category?: string;
  /** Allow a published form block to disable its own submission UI. */
  enabled?: boolean;
}

export interface CalloutBlock extends ContentBlockMeta {
  type: "callout";
  variant: "important" | "tip" | "warning" | "takeaway";
  text: string;
}

export interface FaqBlock extends ContentBlockMeta {
  type: "faq";
  items: { question: string; answer: string }[];
}

export interface CatalogCardsBlock extends ContentBlockMeta {
  type: "catalog-cards";
  catalog: "project" | "service" | "pricing" | "businessSolution";
  recordIds: string[];
}

export interface DownloadBlock extends ContentBlockMeta {
  type: "download";
  href: string;
  title: string;
  format: string;
}

export interface LinkCardBlock extends ContentBlockMeta {
  type: "link-card";
  title: string;
  heading?: string;
  description?: string;
  href: string;
  variant: "link" | "cta";
}

export interface QuoteBlock extends ContentBlockMeta {
  type: "quote";
  text: string;
  author?: string;
  source?: string;
}

export interface FootnoteBlock extends ContentBlockMeta {
  type: "footnote";
  text: string;
  reference?: string;
  targetId?: string;
}

export type ContentBlock =
  | HeadingBlock
  | TableOfContentsBlock
  | ParagraphBlock
  | OrderedListBlock
  | UnorderedListBlock
  | TableBlock
  | ChartBlock
  | ImageBlock
  | ImageGalleryBlock
  | VideoBlock
  | OrderFormBlock
  | QuoteBlock
  | CalloutBlock
  | FaqBlock
  | CatalogCardsBlock
  | DownloadBlock
  | LinkCardBlock
  | FootnoteBlock;
