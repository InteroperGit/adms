export interface HomeContent {
  sections: HomeSection[];
}

export type HomeSectionId =
  | "offers"
  | "introduction"
  | "about"
  | "services"
  | "projects"
  | "pricing"
  | "orderingProcess"
  | "productionAndGuarantees"
  | "reviews"
  | "faq"
  | "businessSolutions"
  | "contacts"
  | "orderInquiry";

export interface HomeSection {
  id: HomeSectionId;
  enabled: boolean;
  transition: HomeSectionTransition;
  surface: HomeSectionSurface;
}

export type HomeSectionTransition = "crest" | "wave" | "diagonal" | "none";

export type HomeSectionSurface = "light" | "soft";
