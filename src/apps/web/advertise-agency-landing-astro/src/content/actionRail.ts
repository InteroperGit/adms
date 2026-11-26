import siteSettings from "@site-data/site/settings/site.json";
import { actionRailConfigSchema } from "@/validation/actionRail";
import type { ActionRailConfig } from "@/types/actionRail";

export const actionRail: ActionRailConfig = actionRailConfigSchema.parse(
  siteSettings.actionRails,
);

