import type { z } from "astro/zod";
import type { AboutContent } from "@/types/sections/about";
import type { Icons } from "@/types/media/icons";
import type { LegalDocument } from "@/types/site/legal";
import type { SiteConfig } from "@/types/site/site";
import type { AssertContract, SameContract } from "@/validation/core/shared";
import type { aboutSchema } from "@/validation/sections/about";
import type { iconsSchema } from "@/validation/media/icons";
import type { legalDocumentSchema } from "@/validation/site/legal";
import type { siteConfigSchema } from "@/validation/site/site";

export type AboutSchemaOutput = AssertContract<
  SameContract<z.output<typeof aboutSchema>, AboutContent>
>;
export type IconsSchemaOutput = AssertContract<
  SameContract<z.output<typeof iconsSchema>, Icons>
>;
export type LegalSchemaOutput = AssertContract<
  SameContract<z.output<typeof legalDocumentSchema>, LegalDocument>
>;
export type SiteSchemaOutput = AssertContract<
  SameContract<z.output<typeof siteConfigSchema>, Omit<SiteConfig, "mode">>
>;

import type { homeSchema } from "@/validation/site/site";
import type { HomeContent } from "@/types/site/home";
export type HomeSchemaOutput = AssertContract<
  SameContract<z.output<typeof homeSchema>, HomeContent>
>;
