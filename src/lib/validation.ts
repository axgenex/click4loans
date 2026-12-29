const NAME_REGEX = /^[A-Za-z][A-Za-z\s.'-]{1,}$/;
const INDIAN_MOBILE_REGEX = /^[6-9]\d{9}$/;
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[A-Za-z]{2,}$/;

export function validateFullName(raw: string): string | undefined {
  const value = raw.trim();
  if (value.length < 2) {
    return "Please enter your full name.";
  }
  if (!NAME_REGEX.test(value)) {
    return "Name should contain only letters and spaces (no numbers).";
  }
  return undefined;
}

export function normalizeIndianMobile(raw: string): string {
  const digits = raw.replace(/\D/g, "");
  if (digits.length === 12 && digits.startsWith("91")) {
    return digits.slice(2);
  }
  if (digits.length === 11 && digits.startsWith("0")) {
    return digits.slice(1);
  }
  return digits;
}

export function validateIndianMobile(raw: string): string | undefined {
  const normalized = normalizeIndianMobile(raw);
  if (!INDIAN_MOBILE_REGEX.test(normalized)) {
    return "Please enter a valid 10-digit Indian mobile number.";
  }
  return undefined;
}

export function validateOptionalEmail(raw: string): string | undefined {
  const value = raw.trim();
  if (!value) return undefined;
  if (!EMAIL_REGEX.test(value)) {
    return "Please enter a valid email address (e.g. name@domain.com).";
  }
  return undefined;
}
