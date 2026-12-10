// @vitest-environment node
import { expect, it } from "vitest";
import IconBadge from "@/components/ui/IconBadge.astro";
import { render } from "@tests/helpers/render";

it("renders the shared decorative contact icon", async () => {
  const body = await render(IconBadge, {
    icon: "fa-envelope",
  });

  const badge = body.querySelector("span");
  const icon = body.querySelector("i");
  expect(badge).toHaveClass(
    "inline-flex",
    "size-10",
    "items-center",
    "justify-center",
  );
  expect(icon).toHaveClass("fas", "fa-envelope", "block", "leading-none");
  expect(icon).toHaveAttribute("aria-hidden", "true");
});
