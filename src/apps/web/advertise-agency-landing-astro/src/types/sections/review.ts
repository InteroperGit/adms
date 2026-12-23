import type { Action } from "@/types/common/action";

export interface Review {
  id: number;
  name: string;
  position: string;
  company: string;
  text: string;
  avatar: string;
  avatarAlt: string;
  avatarWidth: number;
  avatarHeight: number;
}
export interface ReviewsContent {
  section: {
    title: string;
    subtitle: string;
    action: Action;
  };
  page: {
    title: string;
    subtitle: string;
    description: string;
  };
  pageLinkLabel: string;
  placeholder: {
    src: { light: string; dark: string };
    alt: string;
    width: number;
    height: number;
  };
}
