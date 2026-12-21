// Offers keep their content contract while sharing carousel presentation.
import type {
  CarouselFocalPoint,
  CarouselPresentation,
} from "@/types/media/imageCarousel";
import type { ImageResource } from "@/types/media/image";
export type OfferFocalPoint = CarouselFocalPoint;
export type OfferPresentation = CarouselPresentation;

interface OfferDetails {
  id: number;
  enabled: boolean;
  description: string;
  presentation: OfferPresentation;
  image: {
    desktop: ImageResource;
    mobile?: ImageResource;
  };
  linkLabel: string;
  href: string;
}

export type Offer = OfferDetails;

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
