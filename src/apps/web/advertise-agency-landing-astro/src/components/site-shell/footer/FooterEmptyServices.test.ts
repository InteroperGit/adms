// Preserve the footer behavior when no services are published.
// @vitest-environment node
import { expect, it, vi } from "vitest";
import { render } from "@tests/helpers/render";

vi.mock("@/content/features/catalog/services", () => ({
  services: { items: [] },
}));

import Component from "@/components/site-shell/footer/Footer.astro";

it("does not show the all services link for an empty list", async () => {
  const body = await render(Component);
  expect(body.querySelector('a[href="/#services"]')).toBeNull();
  expect(body.querySelectorAll('nav[aria-label="Услуги"] a')).toHaveLength(0);
});
