// @vitest-environment node
import { expect, it } from "vitest";
import Badge from "@/components/ui/Badge.astro";
import { render } from "@tests/helpers/render";

it("renders a non-interactive badge", async () => {
  const body = await render(Badge, {});
  expect(body.querySelector(".badge")).toBeInTheDocument();
});
