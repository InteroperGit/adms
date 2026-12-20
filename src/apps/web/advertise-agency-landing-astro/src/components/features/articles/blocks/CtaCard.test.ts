// @vitest-environment node
import { expect, it } from "vitest";
import CtaCard from "@/components/features/articles/blocks/CtaCard.astro";
import { render } from "@tests/helpers/render";

it.each(["link", "cta"] as const)("renders one %s action", async (variant) => {
  const body = await render(CtaCard, {
    block: {
      type: "link-card",
      status: "published" as const,
      title: "Discuss the project",
      heading: "Let's talk",
      description: "Contact the team",
      href: "#order-form",
      variant,
    },
  });
  expect(body.querySelectorAll("a")).toHaveLength(1);
  expect(body.querySelector("a")).toHaveAttribute("href", "#order-form");
  expect(body).toHaveTextContent("Discuss the project");
  expect(body).toHaveTextContent("Contact the team");
  if (variant === "cta") {
    expect(body).toHaveTextContent("Let's talk");
  }
});
