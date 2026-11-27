import home from "@site-data/site/settings/home.json";
import type {
  HomeMetadata,
  SectionContent,
  ContactSectionContent,
} from "@/types/site";
import { parseContent } from "@/validation/parseContent";
import { homeSchema } from "@/validation/site";
import about from "@site-data/site/content/about.json";
import projects from "@site-data/site/content/projects.json";
import reviews from "@site-data/site/content/reviews.json";
import contacts from "@site-data/site/content/contacts.json";

export const homeSections: HomeMetadata = parseContent(
  homeSchema,
  home,
  "data/content/data/site/settings/home.json",
);
type LegacyHomeContent = {
  sections: {
    about: SectionContent;
    projects: SectionContent;
    reviews: SectionContent;
    contacts: ContactSectionContent;
  };
};
export const homeContent: LegacyHomeContent = {
  sections: { about, projects, reviews, contacts },
};
