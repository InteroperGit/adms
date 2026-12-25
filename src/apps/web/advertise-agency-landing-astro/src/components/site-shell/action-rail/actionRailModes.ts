import type { ActionRailButtonConfig } from "@/types/site/actionRail";

// Combine the modes of enabled actions for their shared panel controls.
export function getActionRailModes(
  actions: Array<ActionRailButtonConfig | undefined>,
): string {
  return [
    ...new Set(
      actions.flatMap((action) =>
        action?.enabled && action.visibleOn ? action.visibleOn.split(", ") : [],
      ),
    ),
  ].join(" ");
}
