import { z } from "astro/zod";
import type { z as zod } from "astro/zod";
import type { AssertContract, SameContract } from "@/validation/core/shared";
import type { CookieEntry, CookieInventory } from "@/types/site/cookies";

export const cookieEntrySchema = z
  .object({
    name: z.string().trim().min(1),
    purpose: z.string().trim().min(1),
    provider: z.string().trim().min(1),
    retention: z.string().trim().min(1),
    category: z.string().trim().min(1),
    alwaysChecked: z.boolean(),
  })
  .strict();

export const cookieInventorySchema = z
  .object({
    entries: z.array(cookieEntrySchema),
  })
  .strict();

export type CookieInventoryContract = AssertContract<
  SameContract<zod.output<typeof cookieInventorySchema>, CookieInventory>
>;

export type CookieEntryContract = AssertContract<
  SameContract<zod.output<typeof cookieEntrySchema>, CookieEntry>
>;
