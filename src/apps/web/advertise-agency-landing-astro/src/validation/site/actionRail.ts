import { z } from "astro/zod";
import type { ActionRailConfig } from "@/types/site/actionRail";
import type { AssertContract, SameContract } from "@/validation/core/shared";

const VIEWPORT_MODES = ["mobile", "tablet", "desktop"] as const;
const DEFAULT_VISIBLE_ON = "";

const visibleOnSchema = z
  .string()
  .default(DEFAULT_VISIBLE_ON)
  .superRefine((value, context) => {
    if (value === "") {
      return;
    }

    const modes = value.split(",").map((mode) => mode.trim());
    if (modes.some((mode) => mode.length === 0)) {
      context.addIssue({
        code: "custom",
        message: "Viewport mode list cannot contain blank entries",
      });
      return;
    }

    const unknownMode = modes.find(
      (mode) =>
        !VIEWPORT_MODES.includes(mode as (typeof VIEWPORT_MODES)[number]),
    );
    if (unknownMode) {
      context.addIssue({
        code: "custom",
        message: `Unknown viewport mode: ${unknownMode}`,
      });
    }
  })
  .transform((value) =>
    value
      .split(",")
      .map((mode) => mode.trim())
      .filter(
        (mode, index, modes) =>
          mode.length > 0 && modes.indexOf(mode) === index,
      )
      .join(", "),
  );

const actionButtonConfigSchema = z
  .object({
    enabled: z.boolean().default(false),
    visibleOn: visibleOnSchema,
  })
  .strict();

export const actionRailConfigSchema = z
  .object({
    callReminderInterval: z.number().int().min(30).default(30),
    buttons: z
      .object({
        call: actionButtonConfigSchema.optional(),
        chat: actionButtonConfigSchema.optional(),
      })
      .strict(),
  })
  .strict();

export type ActionRailConfigContract = AssertContract<
  SameContract<z.output<typeof actionRailConfigSchema>, ActionRailConfig>
>;
