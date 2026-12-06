// @vitest-environment node
import { expect, it } from "vitest";
import Faq from "@/components/features/faq/Faq.astro";
import { render } from "@tests/helpers/render";

it("renders only the supplied questions and answers", async () => {
  const body = await render(Faq, {
    items: [{ id: "sample", question: "Question?", answer: "Answer." }],
  });
  expect(body.querySelector("details#faq-sample")).toHaveTextContent("Answer.");
  expect(body.querySelector("summary")).toHaveTextContent("Question?");
});
