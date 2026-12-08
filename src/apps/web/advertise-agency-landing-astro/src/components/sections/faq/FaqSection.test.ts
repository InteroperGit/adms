// @vitest-environment node
import { afterEach, expect, it, vi } from "vitest";
import Component from "@/components/sections/faq/FaqSection.astro";
import { render } from "@tests/helpers/render";

const visibility = vi.hoisted(() => ({
  approved: false,
}));

vi.mock("@/content/sections/faq", async (importOriginal) => {
  const { faq } =
    await importOriginal<typeof import("@/content/sections/faq")>();
  const approval = {
    state: "approved",
    source: "fixture",
    approvedBy: "fixture",
  };

  return {
    get faq() {
      return {
        ...faq,
        approval: visibility.approved ? approval : faq.approval,
        items: visibility.approved
          ? [...faq.items, { ...faq.items[0], id: "approved", approval }]
          : faq.items,
      };
    },
  };
});

afterEach(() => {
  visibility.approved = false;
});

it("shows draft answers in live mode", async () => {
  const body = await render(Component, {});
  expect(Component).toBeDefined();
  expect(body.querySelector("#faq")).toBeInTheDocument();
  expect(body.querySelector("details#faq-sample")).toBeInTheDocument();
});

it("keeps anchors for approved and draft answers in production", async () => {
  visibility.approved = true;
  const body = await render(Component);
  const item = body.querySelector("details#faq-approved");

  expect(item).toHaveClass("faq-item");
  expect(item?.querySelector("summary")).toHaveTextContent("TEST_QUESTION");
  expect(item?.querySelector(".faq-answer")).toHaveTextContent("TEST_ANSWER");
  expect(body.querySelector("#faq-sample")).toBeInTheDocument();
});

it("renders the inquiry action", async () => {
  const body = await render(Component);

  expect(body.querySelector(".site-section-action a")).toHaveClass(
    "site-button--cta",
    "site-button--lg",
  );
  expect(body.querySelector(".site-section-action a")).toHaveAttribute(
    "href",
    "/#order-inquiry",
  );
  expect(body.querySelector(".site-section-action a")).toHaveTextContent(
    "TEST_INQUIRYLABEL",
  );
});
