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

it("can show a non-clickable placeholder on the reviews page", async () => {
  const body = await render(YandexReviews, {
    ...props,
    enabled: false,
    linkPlaceholder: false,
  });
  expect(body.querySelector(".yandex-reviews-placeholder img")).toHaveAttribute(
    "alt",
    "Recent customer reviews",
  );
  expect(body.querySelector(".yandex-reviews-placeholder-link")).toBeNull();
});

it("resolves bundled SVG placeholders with dev fingerprints", async () => {
  const source = "/src/assets/services/vyveski-demo.svg";
  const body = await render(YandexReviews, {
    ...props,
    enabled: false,
    placeholder: {
      ...props.placeholder,
      src: { light: source, dark: source },
    },
  });
  const image = body.querySelector("img");
  const expected =
    /^\/src\/assets\/services\/vyveski-demo\.svg\?v=[a-f0-9]{16}$/;
  expect(image?.getAttribute("src")).toMatch(expected);
  expect(image?.getAttribute("data-theme-dark-src")).toMatch(expected);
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
