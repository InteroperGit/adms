import type { SiteMode } from "../../types/site";
import type { IntroductionContent } from "../../types/introduction";

/** Explicit demo mode displays configured media without claiming approval. */
export function getVisibleIntroductionPhoto(
  content: IntroductionContent,
  mode: SiteMode,
) {
  return mode === "setup" || (content.copyApproved && content.photo?.approved)
    ? content.photo
    : null;
}

