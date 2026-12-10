// @vitest-environment node
import { expect, it } from "vitest";
// prettier-ignore
import integrations from
  "@/../tests/fixtures/content/site/settings/integrations.json";
import contacts from "@/../tests/fixtures/content/site/content/sections/contacts.json";
import Component from "@/components/sections/contacts/ContactsMap.astro";
import { render } from "@tests/helpers/render";

const map = integrations.yandexMap;
const fallback = contacts.fallback;
const title = "TEST_MAP_TITLE";

it("renders a lazy iframe with its accessible name when enabled", async () => {
  const body = await render(Component, {
    enabled: true,
    src: map.src,
    title,
    fallback,
  });
  const frame = body.querySelector("iframe");

  expect(frame).toHaveAttribute("src", map.src);
  expect(frame).toHaveAttribute("title", title);
  expect(frame).toHaveAttribute("loading", "lazy");
});

it("renders the sized image fallback when the map is disabled", async () => {
  const body = await render(Component, {
    enabled: false,
    src: map.src,
    title,
    fallback,
  });
  const image = body.querySelector(".contact-map img");

  expect(image).toHaveAttribute("src", fallback.src);
  expect(image).toHaveAttribute("alt", fallback.alt);
  expect(image).toHaveAttribute("width", String(fallback.width));
  expect(image).toHaveAttribute("height", String(fallback.height));
  expect(image).not.toHaveAttribute("sizes");
  expect(image).toHaveAttribute("loading", "lazy");
  expect(image).toHaveAttribute("decoding", "async");
  expect(image?.closest(".responsive-image-frame")).not.toBeNull();
  expect(body.querySelector("iframe")).toBeNull();
});
