// @vitest-environment node
// Heading blocks preserve the authored level and fragment target.
import { expect, it } from "vitest";
import HeadingBlock from "@/components/features/articles/blocks/HeadingBlock.astro";
import { render } from "@tests/helpers/render";

it("renders the requested heading level and id", async () => {
  const body = await render(HeadingBlock, {
    block: {
      type: "heading",
      status: "published" as const,
      level: 3,
      id: "details",
      text: "Details",
    },
  });
  expect(body.querySelector("h3#details")).toHaveTextContent("Details");
});

it("uses a prepared target when the renderer supplies one", async () => {
  const body = await render(HeadingBlock, {
    block: {
      type: "heading",
      status: "published" as const,
      level: 2,
      id: "authored",
      text: "Section",
    },
    anchor: "prepared",
  });
  expect(body.querySelector("h2#prepared")).toHaveTextContent("Section");
});

it("escapes heading text and supports boundary levels", async () => {
  const body = await render(HeadingBlock, {
    block: {
      type: "heading",
      status: "published" as const,
      level: 6,
      id: "safe",
      text: "<em>Details</em>",
    },
  });
  expect(body.querySelector("h6#safe")).toHaveTextContent("<em>Details</em>");
  expect(body.querySelector("em")).toBeNull();
});
