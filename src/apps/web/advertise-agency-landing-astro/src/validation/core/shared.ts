import { z } from "astro/zod";

export const text = z
  .string()
  .refine((value) => value.trim().length > 0, "Must not be blank");
export const formattedText = text.refine(
  (value) => /^(?:[^<>]|<b>[^<>]*[^\s<>][^<>]*<\/b>)*$/.test(value),
  "Heading may contain nonempty <b> elements",
);

export const id = z.number().int().positive();
export function isSafeUrl(value: string): boolean {
  if (
    value !== value.trim() ||
    [...value].some((character) => {
      const code = character.charCodeAt(0);
      return code <= 0x20 || code === 0x7f || character === "\\";
    })
  ) {
    return false;
  }
  if (value.startsWith("/") && !value.startsWith("//")) {
    return true;
  }
  if (!/^https?:\/\//i.test(value)) {
    return false;
  }
  try {
    const url = new URL(value);
    return (
      (url.protocol === "https:" || url.protocol === "http:") &&
      !url.username &&
      !url.password
    );
  } catch {
    return false;
  }
}

export const mediaSource = text.refine(
  isSafeUrl,
  "Must be a safe HTTP(S) URL or a root-relative asset path",
);

export const safeLink = text.refine(
  isSafeUrl,
  "Must be a safe HTTP(S) URL or a root-relative path",
);

export const date = text.regex(/^\d{4}-\d{2}-\d{2}$/).refine((value) => {
  const parsed = new Date(`${value}T00:00:00Z`);
  return (
    !Number.isNaN(parsed.getTime()) &&
    parsed.toISOString().slice(0, 10) === value
  );
}, "Must be a real YYYY-MM-DD date");

export function uniqueValues<T, V>(
  items: T[],
  valueOf: (item: T) => V,
  context: z.RefinementCtx,
  label = "value",
  prefix: PropertyKey[] = [],
) {
  const seen = new Set<V>();
  items.forEach((item, index) => {
    const value = valueOf(item);
    if (seen.has(value)) {
      context.addIssue({
        code: "custom",
        path: [...prefix, index, label],
        message: `Duplicate ${label}: ${String(value)}`,
      });
    }
    seen.add(value);
  });
}

export function uniqueIds<T extends { id: number }>(
  items: T[],
  context: z.RefinementCtx,
) {
  uniqueValues(items, (item) => item.id, context, "id");
}

/** Check assignability in both directions, including optional keys. */
export type SameContract<Output, Domain> = [Output] extends [Domain]
  ? [Domain] extends [Output]
    ? [keyof Output] extends [keyof Domain]
      ? [keyof Domain] extends [keyof Output]
        ? true
        : false
      : false
    : false
  : false;

export type AssertContract<Match extends true> = Match;
