import type { Stat } from "./stat";

export interface AboutContent {
  title: string;
  description1: string;
  description2: string;
  stats: Stat[];
  icon: string;
}
