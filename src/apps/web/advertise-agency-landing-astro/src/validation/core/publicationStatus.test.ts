import { expect, it } from "vitest";
import {
  contentBlockStatusSchema,
  publicationStatusSchema,
} from "@/validation/core/publicationStatus";

it("accepts the shared publication states for all owning content", () => {
  expect(publicationStatusSchema.parse("draft")).toBe("draft");
  expect(publicationStatusSchema.parse("published")).toBe("published");
  expect(contentBlockStatusSchema.parse("demo")).toBe("demo");
  expect(publicationStatusSchema.safeParse("demo").success).toBe(false);
  expect(publicationStatusSchema.safeParse("archived").success).toBe(false);
});
