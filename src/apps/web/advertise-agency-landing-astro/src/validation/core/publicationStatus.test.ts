import { expect, it } from "vitest";
import { publicationStatusSchema } from "@/validation/core/publicationStatus";

it("accepts the shared publication states for all owning content", () => {
  expect(publicationStatusSchema.parse("draft")).toBe("draft");
  expect(publicationStatusSchema.parse("published")).toBe("published");
  expect(publicationStatusSchema.safeParse("demo").success).toBe(false);
  expect(publicationStatusSchema.safeParse("archived").success).toBe(false);
});
