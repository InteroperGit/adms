// Each discriminant must keep its own payload contract.
import type * as Domain from "@/types/features/articles/contentBlocks";

export const FaqBlock = {
  type: "faq",
  status: "published" as const,
  items: [{ question: "Question?", answer: "Answer." }],
} satisfies Domain.FaqBlock;

export const CatalogCardsBlock = {
  type: "catalog-cards",
  status: "published" as const,
  catalog: "project",
  recordIds: ["synthetic-project-2", "synthetic-project-3"],
} satisfies Domain.CatalogCardsBlock;

export const HeadingBlock = {
  type: "heading",
  status: "published" as const,
  id: "intro",
  level: 2,
  text: "Fixture heading",
} satisfies Domain.HeadingBlock;
export const TableOfContentsBlock = {
  type: "table-of-contents",
  status: "published" as const,
  title: "Contents",
} satisfies Domain.TableOfContentsBlock;
export const ParagraphBlock = {
  type: "paragraph",
  status: "published" as const,
  paragraphs: ["Read https://example.test/guide and javascript:alert(1)."],
} satisfies Domain.ParagraphBlock;
export const OrderedListBlock = {
  type: "ordered-list",
  status: "published" as const,
  items: ["First", "Second"],
} satisfies Domain.OrderedListBlock;
export const UnorderedListBlock = {
  type: "unordered-list",
  status: "published" as const,
  items: ["Alpha", "Beta"],
} satisfies Domain.UnorderedListBlock;
export const TableBlock = {
  type: "table",
  status: "published" as const,
  caption: "Fixture comparison",
  source: { label: "Report", url: "https://example.com/report" },
  columns: [
    {
      key: "name",
      label: "Name",
    },
    {
      key: "amount",
      label: "Amount",
    },
  ],
  rows: [
    {
      cells: ["A", "12"],
    },
    {
      cells: ["B", "24"],
    },
  ],
} satisfies Domain.TableBlock;
export const ChartBlock = {
  type: "chart",
  status: "published" as const,
  id: "chart",
  chartType: "bar",
  unit: "%",
  caption: "Fixture chart",
  source: { label: "Report", url: "https://example.com/report" },
  series: [
    {
      name: "Reach",
      points: [
        {
          label: "Jan",
          value: 12,
        },
        {
          label: "Feb",
          value: 24,
        },
      ],
    },
  ],
} satisfies Domain.ChartBlock;
export const ImageBlock = {
  type: "image",
  status: "published" as const,
  id: "image",
  src: "/media/fixture.jpg",
  alt: "Fixture image",
  width: 800,
  height: 450,
  caption: "Fixture image caption",
  focalPoint: {
    x: 20,
    y: 30,
  },
  mobileFocalPoint: {
    x: 40,
    y: 50,
  },
} satisfies Domain.ImageBlock;
export const ImageGalleryBlock = {
  type: "image-gallery",
  status: "published" as const,
  id: "gallery",
  caption: "Fixture gallery",
  images: [
    {
      src: "/media/one.jpg",
      alt: "One",
      width: 400,
      height: 300,
    },
    {
      src: "/media/two.jpg",
      alt: "Two",
      width: 400,
      height: 300,
    },
  ],
} satisfies Domain.ImageGalleryBlock;
export const VideoBlock = {
  type: "video",
  status: "published" as const,
  id: "video",
  src: "/media/fixture.mp4",
  alt: "Fixture video",
  width: 16,
  height: 9,
  caption: "Fixture video caption",
  transcript: "Fixture transcript",
} satisfies Domain.VideoBlock;
export const OrderFormBlock = {
  type: "order-form",
  status: "published" as const,
  id: "form",
  formId: "general-inquiry",
  context: "project",
} satisfies Domain.OrderFormBlock;
export const QuoteBlock = {
  type: "quote",
  status: "published" as const,
  id: "quote",
  text: "A fixture quote.",
  author: "Author",
  source: "Source",
} satisfies Domain.QuoteBlock;
export const FootnoteBlock = {
  type: "footnote",
  status: "published" as const,
  id: "note",
  text: "Fixture note.",
  reference: "1",
  targetId: "intro",
} satisfies Domain.FootnoteBlock;

export const all = [
  HeadingBlock,
  TableOfContentsBlock,
  ParagraphBlock,
  OrderedListBlock,
  UnorderedListBlock,
  TableBlock,
  ChartBlock,
  ImageBlock,
  ImageGalleryBlock,
  VideoBlock,
  OrderFormBlock,
  QuoteBlock,
  FootnoteBlock,
] satisfies Domain.ContentBlock[];
export const invalidTableOfContents: Domain.TableOfContentsBlock = {
  type: "table-of-contents",
  status: "published" as const,
  // @ts-expect-error Unknown table-of-contents fields are forbidden.
  extra: true,
};
export const level = 6 satisfies Domain.HeadingLevel;
export const status = "draft";
export const meta = { status } satisfies Domain.ContentBlockMeta;
export const image = ImageBlock satisfies Domain.ContentImage;

// @ts-expect-error Heading levels stop at six.
export const invalid = 7 satisfies Domain.HeadingLevel;
// @ts-expect-error The page owns the only first-level heading.
export const invalidFirstLevel = 1 satisfies Domain.HeadingLevel;
const missingLevel = {
  type: "heading" as const,
  text: "Heading",
};
// @ts-expect-error A heading cannot omit its level.
export const missing = missingLevel satisfies Domain.ContentBlock;

export const LinkCardBlock = {
  type: "link-card",
  status: "published" as const,
  title: "Contact",
  href: "/contacts/",
  variant: "cta",
} satisfies Domain.LinkCardBlock;
