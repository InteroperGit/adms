import { expect, it } from "vitest";
import * as exports from "@/content/features/index";

it("exports content", () => {
  expect(Object.keys(exports).length).toBeGreaterThan(0);
});
