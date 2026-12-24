import type { CookieInventory } from "@/types/site/cookies";

export const cookieInventory = {
  entries: [
    {
      name: "_sample",
      purpose: "Keeps a preference",
      provider: "Example provider",
      retention: "30 days",
      category: "Functional",
      alwaysChecked: false,
    },
  ],
} satisfies CookieInventory;

export const invalidCookieInventory = {
  entries: [
    {
      ...cookieInventory.entries[0],
      // @ts-expect-error Cookie names must be strings.
      name: 123,
    },
  ],
} satisfies CookieInventory;
