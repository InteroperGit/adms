import type { ContentBlockProvenance } from "@/types/features/articles/contentBlocks";
import type { CarouselItem } from "@/types/media/imageCarousel";
import type { Action } from "@/types/common/action";

export interface AboutContent {
  introduction?: {
    heading: string;
    description: string;
    materialsLabel: string;
    materials: string[];
    actions: {
      contacts: Action;
      projects: Action;
    };
  };
  processSteps: { title: string; description: string }[];
  processStrapline: string;
  title: string;
  description1: string;
  description2: string;
  stats: Stat[];
  icon: string;
}

/** A labeled statistic with a display value such as "300+". */
export interface Stat {
  value: string;
  label: string;
}

export interface AboutMediaItem extends CarouselItem<string> {
  status?: import("@/types/common/publicationStatus").PublicationStatus;
  provenance?: ContentBlockProvenance;
}
