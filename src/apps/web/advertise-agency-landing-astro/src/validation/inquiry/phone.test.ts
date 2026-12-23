import { describe, expect, it } from "vitest";
import { isValidPhone } from "./phone";

describe("isValidPhone", () => {
  it.each(["1234567", "1".repeat(15), "+7 (999) 123-45-67"])(
    "accepts %j",
    (value) => expect(isValidPhone(value)).toBe(true),
  );

  it.each(["123456", "1".repeat(16), "letters", "123+4567890"])(
    "rejects %j",
    (value) => expect(isValidPhone(value)).toBe(false),
  );
});
