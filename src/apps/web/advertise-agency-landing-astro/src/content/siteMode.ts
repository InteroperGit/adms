import type { SiteMode } from "../types/site";
import { z } from "astro/zod";
import { parseContent } from "../validation/parseContent";

const modeSchema = z.enum(["development", "production"]);
const source = "SITE_MODE or data/content/site/settings/site.json:mode";

export function resolveSiteMode(envValue: unknown): SiteMode {
  if (envValue === undefined || envValue === "") {
    throw new Error(`Invalid content in ${source}: SITE_MODE is required`);
  }
  return parseContent(modeSchema, envValue, source);
}

export const siteMode = resolveSiteMode(import.meta.env?.SITE_MODE);
