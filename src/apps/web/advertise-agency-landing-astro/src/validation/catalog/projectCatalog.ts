import { z } from "astro/zod";
import { text } from "@/validation/core/shared";

export const projectCatalogSchema = z
  .object({
    pageSize: z.number().int().positive(),
  })
  .strict();

export const projectCatalogPageSchema = z
  .object({
    title: text,
    subtitle: text,
    description: text,
    homeLabel: text,
    labels: z
      .object({
        allCategories: text,
        category: text,
        count: text,
        emptyMessage: text,
        emptyTitle: text,
        pagination: text,
        paginationFirst: text,
        paginationLast: text,
        paginationPage: text,
        reset: text,
        results: text,
        search: text,
        searchEmptyMessage: text,
        searchEmptyTitle: text,
        searchPlaceholder: text,
      })
      .strict(),
  })
  .strict();
