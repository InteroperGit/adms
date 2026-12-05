import iconsData from "@site-data/site/settings/icons.json";
import type { Icons } from "@/types/media/icons";
import { parseContent } from "@/validation/parseContent";
import { iconsSchema } from "@/validation/icons";

export const icons: Icons = parseContent(
  iconsSchema,
  iconsData,
  "data/content/data/site/settings/icons.json",
);
