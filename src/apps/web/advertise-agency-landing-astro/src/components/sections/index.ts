import type { AstroComponentFactory } from "astro/runtime/server/index.js";
import type { HomeSectionId } from "@/types/site/home";
import About from "./about/AboutSection.astro";
import Services from "./services/ServicesSection.astro";
import Introduction from "./introduction/IntroductionSection.astro";
import OffersCarousel from "./offers-carousel/OffersCarouselSection.astro";
import Projects from "./projects/ProjectsSection.astro";
import PricingExamples from "./pricing/PricingExamplesSection.astro";
import OrderingProcess from "./ordering-process/OrderingProcessSection.astro";
import ProductionAndGuarantees from "./production-and-guarantees/ProductionAndGuaranteesSection.astro";
import Reviews from "./reviews/ReviewsSection.astro";
import FaqSection from "./faq/FaqSection.astro";
import BusinessSolutions from "./business-solutions/BusinessSolutionsSection.astro";
import Contacts from "./contacts/ContactsSection.astro";
import OrderInquiry from "./order-inquiry/OrderInquirySection.astro";

export const sectionComponents = {
  offers: OffersCarousel,
  introduction: Introduction,
  about: About,
  services: Services,
  projects: Projects,
  pricing: PricingExamples,
  orderingProcess: OrderingProcess,
  productionAndGuarantees: ProductionAndGuarantees,
  reviews: Reviews,
  faq: FaqSection,
  businessSolutions: BusinessSolutions,
  contacts: Contacts,
  orderInquiry: OrderInquiry,
} satisfies Record<HomeSectionId, AstroComponentFactory>;
