import { viewportQueries } from "@/styles/viewportBreakpoints.mjs";
// @vitest-environment node
import { expect, it } from "vitest";
import { getImageMetadata } from "@/components/ui/media/resolveImage";
import type { Offer } from "@/types/sections/offer";
import { carouselOptionsSchema } from "@/validation/media/imageCarousel";
import CarouselCard from "@/components/sections/offers-carousel/CarouselCard.astro";
import { render } from "@tests/helpers/render";

const item: Offer = {
  id: 1,
  image: {
    desktop: {
      href: "/images/offer.webp",
      alt: "Offer image",
      width: 800,
      height: 600,
    },
  },
  enabled: true,
  description: "Offer caption",
  href: "/#contacts",
  linkLabel: "Discuss the offer",
  presentation: {
    fontSizeRem: 1.25,
    textColor: "#ffffff",
    overlay: "dark",
    horizontal: "left",
    vertical: "bottom",
    focalPoint: { x: 50, y: 50 },
  },
};
const options = carouselOptionsSchema.parse({});

it("renders the image and link without an extra caption plate", async () => {
  const body = await render(CarouselCard, {
    item,
    index: 0,
    options,
  });
  const card = body.querySelector(".offers-track-card");

  expect(card).not.toHaveAttribute("hidden");
  expect(card?.querySelector("img")).toHaveAttribute("alt", "Offer image");
  expect(card?.querySelector(".offers-track-copy p")).toBeNull();
  expect(card?.querySelector("a.offers-track-link")).toHaveAttribute(
    "href",
    "/#contacts",
  );
  expect(card?.querySelector("a.offers-track-link")).toHaveClass(
    "site-button",
    "site-button--cta",
  );
});

it("selects the mobile artwork below the tablet breakpoint", async () => {
  const body = await render(CarouselCard, {
    item: {
      ...item,
      image: {
        ...item.image,
        mobile: {
          href: "/mobile.jpg",
          alt: "Offer image",
          width: 353,
          height: 476,
        },
      },
    },
    index: 0,
    options,
  });
  const picture = body.querySelector("picture");

  expect(picture?.querySelector("source")).toHaveAttribute(
    "media",
    viewportQueries.mobile,
  );
  expect(picture?.querySelector("source")).toHaveAttribute(
    "srcset",
    "/mobile.jpg",
  );
  expect(picture?.querySelector("img")).toHaveAttribute(
    "src",
    item.image.desktop.href,
  );
});

it("keeps noninitial slide images lazy", async () => {
  const body = await render(CarouselCard, {
    item,
    index: 1,
    options,
  });
  const image = body.querySelector("img");

  expect(image).toHaveAttribute("loading", "lazy");
  expect(image).toHaveAttribute("fetchpriority", "auto");
});

it("creates candidates for both art directions without upscaling", async () => {
  const desktop = "/src/assets/introduction/storefront-sign.webp";
  const mobile = "/src/assets/services/vyveski-demo.png";
  const desktopOriginal = getImageMetadata(desktop)!;
  const mobileOriginal = getImageMetadata(mobile)!;
  const body = await render(CarouselCard, {
    item: {
      ...item,
      image: {
        desktop: {
          href: desktop,
          alt: "Offer image",
          width: desktopOriginal.width,
          height: desktopOriginal.height,
        },
        mobile: {
          href: mobile,
          alt: "Offer image",
          width: mobileOriginal.width,
          height: mobileOriginal.height,
        },
      },
    },
    index: 0,
    options,
  });
  const source = body.querySelector("picture source");
  const image = body.querySelector("picture img");

  expect(source?.getAttribute("srcset")).toContain("320w");
  expect(source?.getAttribute("srcset")).toContain(`${mobileOriginal.width}w`);
  expect(source?.getAttribute("sizes")).toBe("100vw");
  expect(image?.getAttribute("srcset")).toContain("320w");
  expect(image?.getAttribute("srcset")).toContain(`${desktopOriginal.width}w`);
  expect(image).toHaveAttribute("loading", "eager");
  expect(image).toHaveAttribute("fetchpriority", "high");
});

it("omits disabled copy and action options", async () => {
  const body = await render(CarouselCard, {
    item,
    index: 0,
    options: carouselOptionsSchema.parse({
      descriptions: false,
      buttons: false,
    }),
  });

  expect(body.querySelector(".offers-track-copy")).toBeNull();
});
