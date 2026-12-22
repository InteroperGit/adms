// Verify lookup uses prepared paths and leaves unrelated links untouched.
import { expect, it } from "vitest";
import { createPublicImageResolver } from "./resolvePublicImageUrl";

const resolve = createPublicImageResolver({
  "/src/assets/generated/public/icons/social/vk.0123456789abcdef.svg":
    "/_astro/vk.0123456789abcdef.svg",
  "/src/assets/generated/public/favicon.fedcba9876543210.ico":
    "/_astro/favicon.fedcba9876543210.ico",
  "/src/assets/generated/public/a b.0123456789abcdef.png":
    "/_astro/a-b.0123456789abcdef.png?existing=1",
  "/src/assets/generated/public/first/same.1111111111111111.svg":
    "/_astro/first-same.1111111111111111.svg",
  "/src/assets/generated/public/second/same.2222222222222222.svg":
    "/_astro/second-same.2222222222222222.svg",
  "/src/assets/generated/public/logo.0123456789abcdef.SVG":
    "/_astro/logo.0123456789abcdef.SVG",
  "/src/assets/other/not-public.0123456789abcdef.svg": "/wrong.svg",
  "/src/assets/generated/public/unversioned.svg": "/wrong.svg",
});

it("resolves SVG and ICO paths to versioned file URLs", () => {
  expect(resolve("/icons/social/vk.svg")).toBe(
    "/_astro/vk.0123456789abcdef.svg",
  );
  expect(resolve("/favicon.ico")).toBe("/_astro/favicon.fedcba9876543210.ico");
  expect(resolve("/logo.SVG")).toBe("/_astro/logo.0123456789abcdef.SVG");
});

it("preserves original query and fragment alongside imported URL queries", () => {
  expect(resolve("/icons/social/vk.svg?mode=dark&x=1#preview")).toBe(
    "/_astro/vk.0123456789abcdef.svg?mode=dark&x=1#preview",
  );
  expect(resolve("/a%20b.png?size=2#crop")).toBe(
    "/_astro/a-b.0123456789abcdef.png?existing=1&size=2#crop",
  );
  expect(resolve("/favicon.ico#icon")).toBe(
    "/_astro/favicon.fedcba9876543210.ico#icon",
  );
  expect(resolve("/first/same.svg")).toBe(
    "/_astro/first-same.1111111111111111.svg",
  );
  expect(resolve("/second/same.svg")).toBe(
    "/_astro/second-same.2222222222222222.svg",
  );
});

it.each([
  "/missing.svg?x=1#preview",
  "/not-public.svg",
  "/unversioned.svg",
  "/bad%zz.svg",
  "https://example.test/favicon.ico?x=1#icon",
  "//example.test/icons/social/vk.svg",
  "data:image/svg+xml,test",
  "icons/social/vk.svg",
  "",
])("leaves %s unchanged when no public asset matches", (src) => {
  expect(resolve(src)).toBe(src);
});
