// About owns its image list and per-instance feature configuration.
import data from "@site-data/site/sections/aboutCarousel.json";
import { carouselContentSchema } from "@/validation/imageCarousel";
import { parseContent } from "@/validation/parseContent";

export const aboutCarousel = parseContent(
  carouselContentSchema,
  data,
  "data/content/data/site/sections/aboutCarousel.json",
);
