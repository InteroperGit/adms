// @vitest-environment node
import { expect, it } from "vitest";
import { getByRole, queryByRole } from "@testing-library/dom";
import ServiceCard from "@/components/features/services/ServiceCard.astro";
import { render } from "@tests/helpers/render";

it.each(["dark", "light", "accent", "neutral"] as const)(
  "renders the %s surface and separate actions",
  async (variant) => {
    const body = await render(ServiceCard, {
      title: "Service",
      description: "Description",
      variant,
      image: "/icons/services/letter-a.svg",
      action: { label: "Discuss", href: "/contact/" },
    });
    expect(getByRole(body, "article")).toHaveClass(`card--${variant}`);
    expect(getByRole(body, "article")).toHaveClass("card-surface");
    expect(body.querySelector("p.title")).toHaveTextContent("Service");
    expect(queryByRole(body, "heading")).toBeNull();
    expect(body).toHaveTextContent("Description");
    expect(getByRole(body, "link", { name: "Discuss" })).toHaveAttribute(
      "href",
      "/contact/",
    );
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
  expect(body.querySelector("p.title")).toHaveClass("title--medium");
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
  expect(body.querySelector("p.title")).toHaveTextContent("Service");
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

it.each(["small", "medium", "large"] as const)(
  "renders the %s title size",
  async (titleSize) => {
    const body = await render(ServiceCard, {
      title: "Service",
      titleSize,
      description: "Description",
      variant: "neutral",
    });
    expect(body.querySelector("p.title")).toHaveClass(`title--${titleSize}`);
  },
);
