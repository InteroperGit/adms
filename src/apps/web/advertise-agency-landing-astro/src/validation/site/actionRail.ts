import { z } from "astro/zod";
import type { ActionRailConfig } from "@/types/site/actionRail";
import type { AssertContract, SameContract } from "@/validation/core/shared";

export const actionRailConfigSchema = z
  .object({
    callReminderInterval: z.number().int().min(30).default(30),
  })
  .strict();

export type ActionRailConfigContract = AssertContract<
  SameContract<z.output<typeof actionRailConfigSchema>, ActionRailConfig>
>;
