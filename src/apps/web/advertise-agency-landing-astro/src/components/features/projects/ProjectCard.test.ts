// @vitest-environment node
import { expect, it } from "vitest";
import { getByRole } from "@testing-library/dom";
import ProjectCard from "@/components/features/projects/ProjectCard.astro";
import type { Project } from "@/types/catalog/projects";
import type { ImageBlock } from "@/types/features/articles/contentBlocks";
import { render } from "@tests/helpers/render";

const image: ImageBlock = {
  type: "image",
  status: "published",
  src: "/test-project.webp",
  alt: "Installed sign",
  width: 800,
  height: 600,
};
const { type: _type, status: _status, ...galleryImage } = image;
const project = (): Project => ({
  id: "synthetic-project-42",
  status: "draft",
  title: "Sample project",
  client: "Sample client",
  description: "Summary",
  category: "sample",
  article: {
    title: "Sample project",
    description: "Summary",
    status: "draft",
    content: [],
  },
});

it("renders text-only copy, category and named detail action", async () => {
  const body = await render(ProjectCard, { project: project() });
  expect(getByRole(body, "article")).toBeInTheDocument();
  expect(getByRole(body, "heading", { level: 3 })).toHaveTextContent(
    "Sample project",
  );
  const link = getByRole(body, "link", { name: "Подробнее: Sample project" });
  expect(link).toHaveAttribute("href", "/projects/synthetic-project-42/");
  expect(link).toHaveAttribute("data-project-link");
  expect(link.querySelector("svg")).toBeNull();
  expect(body.querySelector(".catalog-category")).toHaveTextContent("Sample");
  expect(body.querySelector(".catalog-client")).toHaveTextContent(
    /^Sample client$/,
  );
  expect(body).toHaveTextContent("Summary");
  expect(body.querySelector("img, .responsive-image-frame")).toBeNull();
});

it("selects a visible image after drafts and empty galleries", async () => {
  const item = project();
  item.date = "2026-10-15";
  item.category = null;
  item.article.content = [
    { ...image, status: "draft", src: "/hidden.webp" },
    { type: "image-gallery", status: "draft", images: [galleryImage] },
    { type: "paragraph", status: "published", paragraphs: ["Copy"] },
    image,
    { ...image, src: "/later.webp" },
  ];
  const body = await render(ProjectCard, { project: item });
  const photo = getByRole(body, "img", { name: image.alt });
  expect(photo).toHaveAttribute("src", image.src);
  expect(photo).toHaveAttribute("width", "800");
  expect(photo).toHaveAttribute("height", "600");
  expect(photo).toHaveAttribute("loading", "lazy");
  expect(photo.parentElement).toHaveClass("responsive-image-cover-4-3");
  expect(photo.parentElement).toHaveAttribute("data-image-state", "idle");
  expect(body.querySelectorAll("img")).toHaveLength(1);
  expect(body.querySelector(".catalog-category")).toBeNull();
  expect(body.querySelector(".catalog-client")).toHaveTextContent(
    "Sample client, 2026-10-15",
  );
});

it("uses the first image from a published gallery", async () => {
  const item = project();
  item.article.content = [
    {
      type: "image-gallery",
      status: "published",
      images: [{ ...galleryImage, src: "/gallery.webp" }, galleryImage],
    },
    image,
  ];
  const body = await render(ProjectCard, { project: item });
  expect(getByRole(body, "img")).toHaveAttribute("src", "/gallery.webp");
});

it("omits media when every supplied image is a draft", async () => {
  const item = project();
  item.article.content = [{ ...image, status: "draft" }];
  const body = await render(ProjectCard, { project: item });
  expect(body.querySelector("img, .responsive-image-frame")).toBeNull();
  expect(body.querySelector(".catalog-action")).toHaveAttribute(
    "href",
    "/projects/synthetic-project-42/",
  );
});

it("escapes project copy while keeping the stable detail URL", async () => {
  const item = project();
  item.title = "<script>unsafe()</script>";
  item.client = "<b>unsafe client</b>";
  item.description = "<i>unsafe summary</i>";
  const body = await render(ProjectCard, { project: item });
  expect(body.querySelector("script, b, i")).toBeNull();
  expect(body).toHaveTextContent(item.title);
  expect(body).toHaveTextContent(item.client);
  expect(body).toHaveTextContent(item.description);
  expect(body.querySelector(".catalog-action")).toHaveAttribute(
    "href",
    "/projects/synthetic-project-42/",
  );
});
