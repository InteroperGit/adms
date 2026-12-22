// @vitest-environment node
// Exercise server-rendered consumers with a synthetic prepared-asset map.
import { expect, it, vi } from "vitest";
import ResponsiveImage from "@/components/ui/media/ResponsiveImage.astro";
import ImageGallery from "@/components/ui/media/ImageGallery.astro";
import CarouselCard from "@/components/sections/offers-carousel/CarouselCard.astro";
import ServiceCard from "@/components/features/services/ServiceCard.astro";
import ReviewCard from "@/components/features/reviews/ReviewCard.astro";
import OrderingStepCard from "@/components/sections/ordering-process/OrderingStepCard.astro";
import GuidanceCard from "@/components/sections/production-and-guarantees/GuidanceCard.astro";
import Logo from "@/components/site-shell/branding/Logo.astro";
import VkIcon from "@/components/ui/social/VkIcon.astro";
import Layout from "@/layouts/Layout.astro";
import { orderingProcess } from "@/content/sections/orderingProcess";
import reviews from "@site-data/contracts/reviews.json";
import { carouselOptionsSchema } from "@/validation/media/imageCarousel";
import { render, renderDocument } from "@tests/helpers/render";

vi.mock(
  "@/components/ui/media/resolvePublicImageUrl",
  async (importOriginal) => {
    const original =
      await importOriginal<
        typeof import("@/components/ui/media/resolvePublicImageUrl")
      >();
    const paths = [
      "/fixture.svg",
      "/favicon.svg",
      "/favicon.ico",
      "/icons/social/vk.svg",
      "/icons/branding/butterfly-logo.svg",
      "/icons/production-and-guarantees/step-01.svg",
    ];
    const assets = Object.fromEntries(
      paths.map((path) => {
        const versioned = path.replace(/(\.[^.]+)$/, ".0123456789abcdef$1");
        return [
          `/src/assets/generated/public${versioned}`,
          `/_astro${versioned}`,
        ];
      }),
    );
    return {
      ...original,
      resolvePublicImageUrl: original.createPublicImageResolver(assets),
    };
  },
);

const image = {
  src: "/fixture.svg?mode=dark#icon",
  alt: "Fixture",
  width: 40,
  height: 30,
};
const resolved = "/_astro/fixture.0123456789abcdef.svg?mode=dark#icon";

it("resolves responsive images, theme variants and gallery links", async () => {
  const body = await render(ResponsiveImage, {
    ...image,
    themeLightSrc: "/fixture.svg",
    themeDarkSrc: "data:image/svg+xml,test",
  });
  expect(body.querySelector("img")).toHaveAttribute("src", resolved);
  expect(body.querySelector("img")).toHaveAttribute(
    "data-theme-light-src",
    "/_astro/fixture.0123456789abcdef.svg",
  );
  expect(body.querySelector("img")).toHaveAttribute(
    "data-theme-dark-src",
    "data:image/svg+xml,test",
  );
  const gallery = await render(ImageGallery, {
    images: [image],
    carouselThreshold: 3,
  });
  expect(gallery.querySelector("[data-gallery-open]")).toHaveAttribute(
    "href",
    resolved,
  );
});

it("resolves both carousel sources without changing document links", async () => {
  const item = {
    id: 1,
    enabled: true,
    image: {
      desktop: { ...image, href: image.src },
      mobile: { ...image, href: "/fixture.svg" },
    },
    href: "/document.pdf",
    linkLabel: "Document",
    presentation: {
      focalPoint: { x: 50, y: 50 },
      overlay: "none",
      horizontal: "left",
      vertical: "bottom",
    },
  };
  const body = await render(CarouselCard, {
    item,
    index: 0,
    options: carouselOptionsSchema.parse({}),
  });
  expect(body.querySelector("picture img")).toHaveAttribute("src", resolved);
  expect(body.querySelector("picture source")).toHaveAttribute(
    "srcset",
    "/_astro/fixture.0123456789abcdef.svg",
  );
  expect(body.querySelector("a")).toHaveAttribute("href", "/document.pdf");
});

it("resolves the image in service and review cards", async () => {
  const service = await render(ServiceCard, {
    title: "Test",
    image: image.src,
    action: { label: "Document", href: "/document.pdf" },
  });
  expect(service.querySelector("img")).toHaveAttribute("src", resolved);
  expect(service.querySelector("a")).toHaveAttribute("href", "/document.pdf");
  const review = await render(ReviewCard, {
    review: { ...reviews[0], avatar: image.src },
  });
  expect(review.querySelector("img")).toHaveAttribute("src", resolved);
});

it("resolves both ordering and guarantee masks", async () => {
  const step = {
    ...orderingProcess.steps[0],
    icon: image.src,
    numberIcon: "/fixture.svg",
  };
  const ordering = await render(OrderingStepCard, { step });
  expect(
    ordering.querySelector(".ordering-icon")?.getAttribute("style"),
  ).toContain(resolved);
  expect(
    ordering.querySelector(".ordering-step-number")?.getAttribute("style"),
  ).toContain("/_astro/fixture.0123456789abcdef.svg");
  const guidance = await render(GuidanceCard, {
    icon: image.src,
    title: "Test",
    description: "Test",
    number: 1,
  });
  expect(
    guidance.querySelector(".production-card-icon")?.getAttribute("style"),
  ).toContain(resolved);
  expect(
    guidance.querySelector(".production-card-number")?.getAttribute("style"),
  ).toContain("step-01.0123456789abcdef.svg");
});

it("resolves branding, social icons and favicon links", async () => {
  const logo = await render(Logo);
  expect(logo.querySelector("img")?.getAttribute("src")).toContain(
    "butterfly-logo.0123456789abcdef.svg",
  );
  const social = await render(VkIcon);
  expect(social.querySelector("img")?.getAttribute("src")).toContain(
    "vk.0123456789abcdef.svg",
  );
  const document = await renderDocument(Layout);
  expect(document.querySelector('link[type="image/x-icon"]')).toHaveAttribute(
    "href",
    "/_astro/favicon.0123456789abcdef.ico",
  );
  expect(document.querySelector('link[type="image/svg+xml"]')).toHaveAttribute(
    "href",
    "/_astro/favicon.0123456789abcdef.svg",
  );
});
