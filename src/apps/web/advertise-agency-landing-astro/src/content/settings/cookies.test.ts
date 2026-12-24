import { expect, it } from "vitest";
import { cookieInventory } from "./cookies";

it("exports the validated runtime cookie inventory", () => {
  expect(cookieInventory.entries).toHaveLength(1);
  expect(cookieInventory.entries[0]?.name).toBe("Куки сайта");
  expect(cookieInventory.entries[0]?.alwaysChecked).toBe(true);
});
