import type { Props as ButtonProps } from "@/components/ui/Button.astro";
import type { Action } from "@/types/common/action";

export interface SectionAction extends Action {
  variant?: ButtonProps["variant"];
  target?: "_blank";
  newTabNotice?: string;
}
