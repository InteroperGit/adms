import type { Action } from "@/types/common/action";
import type { ButtonVariant } from "@/types/common/button";

export interface SectionAction extends Action {
  variant?: ButtonVariant;
  target?: "_blank";
  newTabNotice?: string;
}
