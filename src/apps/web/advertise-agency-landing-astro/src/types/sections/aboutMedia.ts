import type {
  ContentBlockProvenance,
  ContentBlockStatus,
} from "../contentBlocks";
import type { CarouselItem } from "../media/imageCarousel";

export interface AboutMediaItem extends CarouselItem<string> {
  status: ContentBlockStatus;
  provenance?: ContentBlockProvenance;
}
