// @vitest-environment node
import { expect, it, vi } from "vitest";
import { getByRole } from "@testing-library/dom";
import Component from "./About.astro";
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
      visibleAboutMedia: items,
    }));
    vi.resetModules();

    try {
      const { default: AboutWithoutImages } = await import("./About.astro");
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

it("publishes only media with the required evidence", async () => {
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
    visibleAboutMedia: [
      base,
      {
        ...base,
        id: "2",
        provenance: {
          source: "source",
          rights: "rights",
        },
      },
      {
        ...base,
        id: "3",
        status: "published",
        provenance: { source: "source", rights: "rights" },
      },
      { ...base, id: "4", status: "draft" },
    ],
  }));
  vi.resetModules();
  try {
    const { default: About } = await import("./About.astro");
    const body = await render(About, {});
    expect(body.querySelector('[data-item-id="2"]')).not.toBeNull();
    expect(body.querySelector("figcaption")).toHaveTextContent(
      "Демонстрационные",
    );
    for (const id of ["1", "3", "4"]) {
      expect(body.querySelector(`[data-item-id="${id}"]`)).toBeNull();
    }
  } finally {
    vi.doUnmock("@/content/aboutMedia");
    vi.resetModules();
  }
});

