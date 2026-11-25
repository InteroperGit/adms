import actionRailData from "@site-data/site/settings/contacts.json";
import { actionRailConfigSchema } from "@/validation/actionRail";
import type { ActionRailConfig } from "@/types/actionRail";

export const actionRail: ActionRailConfig =
  actionRailConfigSchema.parse(actionRailData);
