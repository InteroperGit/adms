// @vitest-environment node
import { expect, it, vi } from "vitest";
import { getByRole } from "@testing-library/dom";
import Component from "./AboutSection.astro";
import { render } from "../../../../tests/helpers/render";

it("renders agency copy, actions and supplied statistics", async () => {
  const body = await render(Component, {});
  expect(Component).toBeDefined();
  expect(getByRole(body, "heading", { level: 2 })).toBeInTheDocument();
  expect(body.querySelectorAll("#about dl dt")).not.toHaveLength(0);
  expect(body.querySelectorAll("#about dl dd")).not.toHaveLength(0);
  expect(body.querySelectorAll(".opening-actions a")).toHaveLength(1);
  expect(body.querySelector(".opening-actions a")).toHaveAttribute(
    "href",
    "/#contacts",
  );
});

it.each([
  {
    name: "disabled",
    options: { enabled: false },
    items: [{ enabled: true }],
  },
  {
    name: "empty",
    options: { enabled: true },
    items: [],
  },
])(
  "uses the full text width when carousel content is $name",
  async ({ options, items }) => {
    vi.doMock("@/content/aboutMedia", () => ({
      aboutCarouselOptions: options,
      aboutMedia: items,
    }));
    vi.resetModules();

    try {
      const { default: AboutWithoutImages } =
        await import("./AboutSection.astro");
      const body = await render(AboutWithoutImages, {});
      const row = body.querySelector(".opening-row");

      expect(row).not.toHaveClass("opening-with-images");
      expect(row?.querySelector(".opening-media")).toBeNull();
    } finally {
      vi.doUnmock("@/content/aboutMedia");
      vi.resetModules();
    }
  },
);

it("renders enabled media regardless of publication status", async () => {
  const base = {
    id: "1",
    enabled: true,
    image: "/a.png",
    imageAlt: "demo",
    imageWidth: 1,
    imageHeight: 1,
    status: "demo",
  };
  vi.doMock("@/content/aboutMedia", () => ({
    aboutCarouselOptions: { enabled: true },
    aboutMedia: [
      base,
      {
        ...base,
        id: "2",
        status: "draft",
        provenance: {
          source: "source",
          rights: "rights",
        },
      },
      { ...base, id: "3", status: "published" },
    ],
  }));
  vi.resetModules();
  try {
    const { default: About } = await import("./AboutSection.astro");
    const body = await render(About, {});
    expect(body.querySelector('[data-item-id="1"]')).not.toBeNull();
    expect(body.querySelector('[data-item-id="2"]')).not.toBeNull();
    expect(body.querySelector('[data-item-id="3"]')).not.toBeNull();
    expect(body.querySelector("figcaption")).toBeNull();
  } finally {
    vi.doUnmock("@/content/aboutMedia");
    vi.resetModules();
  }
});
