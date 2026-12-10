import data from "@site-data/site/content/sections/contacts.json";
import { contactsContentSchema } from "@/validation/sections/contacts";
import { parseContent } from "@/validation/core/parseContent";

export const contactsSection = parseContent(
  contactsContentSchema,
  data,
  "data/content/data/site/content/sections/contacts.json",
);
