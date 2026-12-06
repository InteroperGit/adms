import iconsData from "@site-data/site/settings/icons.json";
import type { Icons } from "@/types/media/icons";
import { parseContent } from "@/validation/core/parseContent";
import { iconsSchema } from "@/validation/media/icons";

export const icons: Icons = parseContent(
  iconsSchema,
  iconsData,
  "data/content/data/site/settings/icons.json",
);
