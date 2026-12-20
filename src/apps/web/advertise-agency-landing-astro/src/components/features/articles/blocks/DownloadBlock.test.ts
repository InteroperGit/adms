// @vitest-environment node
import { expect, it } from "vitest";
import DownloadBlock from "@/components/features/articles/blocks/DownloadBlock.astro";
import { render } from "@tests/helpers/render";

it("renders a native download with its title and format", async () => {
  const body = await render(DownloadBlock, {
    block: {
      type: "download",
      status: "published" as const,
      href: "/files/demo.pdf",
      title: "Long file name",
      format: "PDF",
    },
  });
  const link = body.querySelector("a");
  expect(link?.getAttribute("href")).toBe("/files/demo.pdf");
  expect(link?.hasAttribute("download")).toBe(true);
  expect(link).toHaveTextContent("Long file name");
  expect(link).toHaveTextContent("PDF");
});
