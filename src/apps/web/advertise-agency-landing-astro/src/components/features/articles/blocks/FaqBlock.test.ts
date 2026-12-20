// @vitest-environment node
import { expect, it } from "vitest";
import FaqBlock from "@/components/features/articles/blocks/FaqBlock.astro";
import { render } from "@tests/helpers/render";

it("renders complete answers in order as initially closed disclosures", async () => {
  const body = await render(FaqBlock, {
    block: {
      type: "faq",
      status: "published" as const,
      items: [
        { question: "First?", answer: "One." },
        { question: "Second?", answer: "Two." },
      ],
    },
  });
  const items = [...body.querySelectorAll("details")];
  expect(items).toHaveLength(2);
  expect(
    items.map((item) => item.querySelector("summary")?.textContent),
  ).toEqual(["First?", "Second?"]);
  expect(items.every((item) => !item.open)).toBe(true);
  expect(items[1]).toHaveTextContent("Two.");
});
