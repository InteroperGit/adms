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
  title: string;
  subtitle: string;
  action: Action;
  placeholder: {
    src: { light: string; dark: string };
    alt: string;
    width: number;
    height: number;
  };
}
