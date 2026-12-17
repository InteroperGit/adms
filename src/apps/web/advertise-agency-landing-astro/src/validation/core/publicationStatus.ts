import { z } from "astro/zod";
import type { PublicationStatus } from "@/types/common/publicationStatus";

export const publicationStatusSchema = z.enum(["draft", "published"]);
export type PublicationStatusOutput = z.output<typeof publicationStatusSchema>;
const _publicationStatusContract: PublicationStatusOutput extends PublicationStatus
  ? PublicationStatus extends PublicationStatusOutput
    ? true
    : false
  : false = true;
void _publicationStatusContract;

export const contentBlockStatusSchema = z.union([
  publicationStatusSchema,
  z.literal("demo"),
]);
