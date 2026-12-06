import siteSettings from "@site-data/site/settings/site.json";
import { actionRailConfigSchema } from "@/validation/site/actionRail";
import type { ActionRailConfig } from "@/types/site/actionRail";

export const actionRail: ActionRailConfig = actionRailConfigSchema.parse(
  siteSettings.actionRails,
);
