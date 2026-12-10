// @vitest-environment node
import { expect, it } from "vitest";
import YandexReviews from "@/components/features/reviews/YandexReviews.astro";
import { render } from "@tests/helpers/render";

const props = {
  organizationId: "123456",
  companyName: "North Studio",
  placeholder: {
    src: { light: "/reviews.webp", dark: "/reviews-dark.webp" },
    alt: "Recent customer reviews",
    width: 760,
    height: 700,
  },
};

it("embeds the live reviews widget", async () => {
  const body = await render(YandexReviews, { ...props, enabled: true });
  expect(body.querySelector("iframe")).toHaveAttribute(
    "src",
    "https://yandex.ru/maps-reviews-widget/123456?comments",
  );
  expect(body.querySelector("iframe")).toHaveAttribute("loading", "lazy");
  expect(body.querySelector("img")).toBeNull();
  expect(body.querySelector("a")).toBeNull();
});

it("provides theme sources on one placeholder image", async () => {
  const body = await render(YandexReviews, { ...props, enabled: false });
  expect(body.querySelectorAll("img")).toHaveLength(1);
  expect(body.querySelector("img")).toHaveAttribute(
    "data-theme-dark-src",
    "/reviews-dark.webp",
  );
});

it("renders the local placeholder when the widget is disabled", async () => {
  const body = await render(YandexReviews, { ...props, enabled: false });
  expect(body.querySelector("iframe")).toBeNull();
  expect(body.querySelector("img")).toHaveAttribute("src", "/reviews.webp");
  expect(body.querySelector("img")).toHaveAttribute(
    "alt",
    "Recent customer reviews",
  );
});

it("resolves runtime SVG placeholders to bundled asset URLs", async () => {
  const body = await render(YandexReviews, {
    ...props,
    enabled: false,
    placeholder: {
      ...props.placeholder,
      src: {
        light: "/media/site/reviews/reviews-placeholder.svg",
        dark: "/media/site/reviews/reviews-placeholder-dark.svg",
      },
    },
  });
  const image = body.querySelector("img");

  expect(image).not.toHaveAttribute(
    "src",
    "/media/site/reviews/reviews-placeholder.svg",
  );
  expect(image?.getAttribute("src")).toMatch(/^data:image\/svg\+xml/);
  expect(image?.getAttribute("data-theme-dark-src")).toMatch(
    /^data:image\/svg\+xml/,
  );
});

it("rejects a nonnumeric organization ID", async () => {
  await expect(
    render(YandexReviews, {
      ...props,
      enabled: true,
      organizationId: "bad-id",
    }),
  ).rejects.toThrow("numeric organization ID");
});
