// @vitest-environment node
import { expect, it } from "vitest";
import Component from "@/components/sections/services/ServicesSection.astro";
import { services } from "@/content/catalog/services";
import { render } from "@tests/helpers/render";

it("renders the visible service collection in source order", async () => {
  const body = await render(Component, {
    items: [
      {
        id: "vyveski",
        name: "First service",
        description: "First",
        href: "/services/vyveski/",
      },
      {
        id: "neon",
        name: "Second service",
        description: "Second",
        href: "/services/neon/",
      },
    ],
  });
  expect(body.querySelector(".site-section-action a")).toHaveAttribute(
    "href",
    "/services/",
  );
  expect(body.querySelectorAll(".card .action")[0]).toHaveAttribute(
    "href",
    "/services/vyveski/",
  );
  expect(body.querySelectorAll(".card .action")[1]).toHaveAttribute(
    "href",
    "/services/neon/",
  );
});

it("omits the section when the supplied collection is empty", async () => {
  const body = await render(Component, { items: [] });
  expect(body.querySelector("section#services")).toBeNull();
});

it("renders default services regardless of approval in live mode", async () => {
  const body = await render(Component, {});

  expect(body.querySelectorAll(".card")).toHaveLength(services.items.length);
  expect(body.querySelector(".services-demo")).toBeNull();
  expect(body.querySelector("#services")).toBeInTheDocument();
});
