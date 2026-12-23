// Validate the phone format shared by browser and server inquiry paths.
const PHONE_ALLOWED_PATTERN = /^\+?[\d\s().-]+$/;
const PHONE_DIGITS_PATTERN = /^\d{7,15}$/;
const NON_DIGIT_PATTERN = /\D/g;

export type PhoneValidationError = "format" | "length";

export function getPhoneValidationError(
  value: string,
): PhoneValidationError | undefined {
  const normalizedValue = value.trim();
  if (!PHONE_ALLOWED_PATTERN.test(normalizedValue)) {
    return "format";
  }
  if (
    !PHONE_DIGITS_PATTERN.test(normalizedValue.replace(NON_DIGIT_PATTERN, ""))
  ) {
    return "length";
  }
  return undefined;
}

export function isValidPhone(value: string): boolean {
  return getPhoneValidationError(value) === undefined;
}
