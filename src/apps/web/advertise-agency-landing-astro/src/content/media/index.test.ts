import { expect, it } from "vitest";
import * as exports from "@/content/media/index";

it("exports content", () => {
  expect(Object.keys(exports).length).toBeGreaterThan(0);
});
