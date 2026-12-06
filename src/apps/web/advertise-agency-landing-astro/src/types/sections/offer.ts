// Offers keep their content contract while sharing carousel presentation.
import type {
  CarouselFocalPoint,
  CarouselPresentation,
} from "@/types/media/imageCarousel";
export type OfferFocalPoint = CarouselFocalPoint;
export type OfferPresentation = CarouselPresentation;

interface OfferDetails {
  id: number;
  enabled: boolean;
  description: string;
  presentation: OfferPresentation;
  image: string;
  imageAlt: string;
  imageWidth: number;
  imageHeight: number;
  linkLabel: string;
  href: string;
}

export type Offer = OfferDetails &
  (
    | {
        mobileImage: string;
        mobileImageWidth: number;
        mobileImageHeight: number;
      }
    | {
        mobileImage?: undefined;
        mobileImageWidth?: undefined;
        mobileImageHeight?: undefined;
      }
  );

export interface OfferCarouselLabels {
  label: string;
  previousLabel: string;
  nextLabel: string;
  dotsLabel: string;
  slideLabel: string;
  announcementTemplate: string;
}

/** Validated settings include intervalMs after its default is applied. */
export interface Offers {
  enabled: boolean;
  autoplay: boolean;
  intervalMs: number;
  labels: OfferCarouselLabels;
  items: Offer[];
}
