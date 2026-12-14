// @vitest-environment node
import { expect, it } from "vitest";
import { getByRole, queryByRole } from "@testing-library/dom";
import ServiceCard from "@/components/features/services/cards/ServiceCard.astro";
import { render } from "@tests/helpers/render";

it.each(["dark", "light", "accent", "neutral"] as const)(
  "renders the %s surface and separate actions",
  async (variant) => {
    const body = await render(ServiceCard, {
      title: "Service",
      description: "Description",
      variant,
      image: "/icons/services/letter-a.svg",
      tags: [{ label: "Plain" }, { label: "Related", href: "/related/" }],
      action: { label: "Discuss", href: "/contact/" },
      glow: true,
    });
    expect(getByRole(body, "article")).toHaveClass(`card--${variant}`);
    expect(getByRole(body, "article")).toHaveClass("card-surface");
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
    expect(body.querySelector("img")).toHaveAttribute("width", "180");
    expect(body.querySelector("img")).toHaveAttribute("height", "180");
    expect(body.querySelector("img")).toHaveAttribute("loading", "eager");
    expect(body.querySelector("img")).toHaveAttribute(
      "src",
      "/icons/services/letter-a.svg",
    );
  },
);

it("omits optional artwork and actions", async () => {
  const body = await render(ServiceCard, {
    title: "Service",
    description: "Description",
    variant: "neutral",
  });
  expect(body.querySelector("img, a, ul")).toBeNull();
  expect(getByRole(body, "heading")).toHaveClass("title--medium");
  expect(body.querySelector(".content")).toHaveClass("content--content-bottom");
});

it("renders a distinct action name", async () => {
  const body = await render(ServiceCard, {
    title: "Service",
    description: "Description",
    action: {
      label: "Details",
      href: "/service/",
      ariaLabel: "Details about Service",
    },
  });
  expect(
    getByRole(body, "link", { name: "Details about Service" }),
  ).toHaveTextContent("Details");
});

it("applies the default card options", async () => {
  const body = await render(ServiceCard, {
    title: "Service",
    description: "Description",
    action: { label: "Details", href: "/service/" },
  });
  expect(body.querySelector("article")).toHaveClass("card--dark");
  expect(body.querySelector("h3")).toHaveTextContent("Service");
  expect(body.querySelector(".content")).toHaveClass("content--content-bottom");
  expect(body.querySelector(".action")).toHaveAttribute("href", "/service/");
  expect(getByRole(body, "link", { name: "Details" })).not.toHaveAttribute(
    "aria-label",
  );
  expect(body.querySelector(".action")).not.toHaveClass("action--filled");
});

it.each(["ghost", "filled"] as const)(
  "renders the %s action style",
  async (style) => {
    const body = await render(ServiceCard, {
      title: "Service",
      description: "Description",
      action: { label: "Details", href: "/service/", style },
    });
    expect(
      body.querySelector(".action")?.classList.contains("action--filled"),
    ).toBe(style === "filled");
  },
);

it.each([2, 4] as const)(
  "renders heading level %i independently of title size",
  async (headingLevel) => {
    const body = await render(ServiceCard, {
      title: "Service",
      description: "Description",
      headingLevel,
      titleSize: "large",
    });
    expect(body.querySelector(`h${headingLevel}`)).toHaveClass("title--large");
  },
);

it.each(["small", "medium", "large"] as const)(
  "renders the %s title size",
  async (titleSize) => {
    const body = await render(ServiceCard, {
      title: "Service",
      titleSize,
      description: "Description",
      variant: "neutral",
    });
    expect(getByRole(body, "heading")).toHaveClass(`title--${titleSize}`);
  },
);
