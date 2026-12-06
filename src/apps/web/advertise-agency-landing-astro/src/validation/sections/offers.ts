import { z } from "astro/zod";
import type {
  Offer,
  Offers,
  OfferPresentation,
  OfferFocalPoint,
} from "@/types/sections/offer";
import { text, id, uniqueIds } from "@/validation/core/shared";
import type { AssertContract, SameContract } from "@/validation/core/shared";

import {
  safeCarouselUrl as safeOfferUrl,
  carouselFocalPointSchema as offerFocalPointSchema,
  carouselPresentationSchema as offerPresentationSchema,
} from "@/validation/media/imageCarousel";
export {
  carouselFocalPointSchema as offerFocalPointSchema,
  carouselPresentationSchema as offerPresentationSchema,
  carouselTextContrast as offerTextContrast,
} from "@/validation/media/imageCarousel";

export const offerSchema = z
  .object({
    id,
    enabled: z.boolean(),
    // Empty or whitespace-only text permits image/CTA-only slides.
    description: z.string(),
    presentation: offerPresentationSchema.default(() =>
      offerPresentationSchema.parse({}),
    ),
    image: text.refine(
      (value) => safeOfferUrl(value, false),
      "Must be a root-relative asset path or an HTTP(S) URL without " +
        "credentials, spaces or backslashes",
    ),
    // Empty alternative text is decorative; whitespace-only text is invalid.
    imageAlt: z
      .string()
      .refine(
        (value) => value === "" || value.trim().length > 0,
        "Use meaningful alternative text or an empty string " +
          "for decorative artwork",
      ),
    imageWidth: z.number().int().positive(),
    imageHeight: z.number().int().positive(),
    mobileImage: text
      .refine(
        (value) => safeOfferUrl(value, false),
        "Must be a root-relative asset path or an HTTP(S) URL without " +
          "credentials, spaces or backslashes",
      )
      .optional(),
    mobileImageWidth: z.number().int().positive().optional(),
    mobileImageHeight: z.number().int().positive().optional(),
    linkLabel: text,
    href: text.refine(
      (value) => safeOfferUrl(value, true),
      "Must be a root-relative path, a nonempty #fragment or an HTTP(S) URL " +
        "without credentials, spaces or backslashes",
    ),
  })
  .strict()
  .superRefine((offer, context) => {
    const mobileFields = [
      offer.mobileImage,
      offer.mobileImageWidth,
      offer.mobileImageHeight,
    ];
    const hasMobileFields = mobileFields.some((field) => field !== undefined);
    const hasMissingMobileFields = mobileFields.some(
      (field) => field === undefined,
    );
    if (hasMobileFields && hasMissingMobileFields) {
      context.addIssue({
        code: "custom",
        path: ["mobileImage"],
        message:
          "Supply mobileImage, mobileImageWidth and mobileImageHeight " +
          "together",
      });
    }
  })
  .transform((offer) => {
    const { mobileImage, mobileImageWidth, mobileImageHeight, ..._details } =
      offer;
    if (
      mobileImage !== undefined &&
      mobileImageWidth !== undefined &&
      mobileImageHeight !== undefined
    ) {
      return { ...offer, mobileImage, mobileImageWidth, mobileImageHeight };
    }
    // The refinement guarantees that all three fields are undefined here.
    return offer as typeof _details & {
      mobileImage?: undefined;
      mobileImageWidth?: undefined;
      mobileImageHeight?: undefined;
    };
  });

export const offersSchema = z
  .object({
    enabled: z.boolean(),
    autoplay: z.boolean(),
    intervalMs: z
      .number()
      .int()
      .min(5000, "Must be at least 5000 milliseconds")
      .default(7000),
    labels: z
      .object({
        label: text,
        previousLabel: text,
        nextLabel: text,
        dotsLabel: text,
        slideLabel: text,
        announcementTemplate: text.refine(
          (value) => value.includes("{current}") && value.includes("{total}"),
          "Announcement must include {current} and {total}",
        ),
      })
      .strict(),
    items: z.array(offerSchema).superRefine(uniqueIds),
  })
  .strict();

export type OfferPresentationSchemaContract = AssertContract<
  SameContract<z.output<typeof offerPresentationSchema>, OfferPresentation>
>;
export type OfferFocalPointSchemaContract = AssertContract<
  SameContract<z.output<typeof offerFocalPointSchema>, OfferFocalPoint>
>;
export type OfferSchemaContract = AssertContract<
  SameContract<z.output<typeof offerSchema>, Offer>
>;
export type OffersSchemaContract = AssertContract<
  SameContract<z.output<typeof offersSchema>, Offers>
>;

export type OfferCarouselLabelsSchemaContract = AssertContract<
  SameContract<z.output<typeof offersSchema>["labels"], Offers["labels"]>
>;
