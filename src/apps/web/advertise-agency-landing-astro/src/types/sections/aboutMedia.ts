import type {
  ContentBlockProvenance,
  ContentBlockStatus,
} from "@/types/contentBlocks";
import type { CarouselItem } from "@/types/media/imageCarousel";

export interface AboutMediaItem extends CarouselItem<string> {
  status: ContentBlockStatus;
  provenance?: ContentBlockProvenance;
}
