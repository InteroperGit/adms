import type { Stat } from "./stat";

export interface AboutContent {
  introduction?: {
    heading: string;
    description: string;
    materialsLabel: string;
    materials: string[];
    contactsLabel: string;
    projectsLabel: string;
  };
  processSteps: { title: string; description: string }[];
  processStrapline: string;
  title: string;
  description1: string;
  description2: string;
  stats: Stat[];
  icon: string;
}
