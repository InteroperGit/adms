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

/** A labeled statistic with a display value such as "300+". */
export interface Stat {
  value: string;
  label: string;
}
