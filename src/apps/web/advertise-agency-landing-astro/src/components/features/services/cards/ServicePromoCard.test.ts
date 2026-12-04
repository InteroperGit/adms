// @vitest-environment node
import { expect, it } from "vitest";
import { getByRole, queryByRole } from "@testing-library/dom";
import ServicePromoCard from "./ServicePromoCard.astro";
import { render } from "../../../../../tests/helpers/render";

it.each(["dark", "light", "accent", "neutral"] as const)(
  "renders the %s surface and separate actions",
  async (variant) => {
    const body = await render(ServicePromoCard, {
      title: "Service",
      description: "Description",
      variant,
      image: "/icons/services/letter-a.svg",
      tags: [{ label: "Plain" }, { label: "Related", href: "/related/" }],
      action: { label: "Discuss", href: "/contact/" },
      glow: true,
    });
    expect(getByRole(body, "article")).toHaveClass(`card--${variant}`);
    expect(getByRole(body, "heading")).toHaveTextContent("Service");
    expect(body).toHaveTextContent("Description");
    expect(getByRole(body, "link", { name: "Related" })).toHaveAttribute(
      "href",
      "/related/",
    );
    expect(getByRole(body, "link", { name: "Discuss" })).toHaveAttribute(
      "href",
      "/contact/",
    );
    expect(queryByRole(body, "link", { name: "Plain" })).toBeNull();
    expect(body.querySelector("img")).toHaveAttribute("aria-hidden", "true");
    expect(body.querySelector("img")).toHaveAttribute(
      "src",
      "/icons/services/letter-a.svg",
    );
  },
);

it("omits optional artwork and actions", async () => {
  const body = await render(ServicePromoCard, {
    title: "Service",
    description: "Description",
    variant: "neutral",
  });
  expect(body.querySelector("img, a, ul")).toBeNull();
});
