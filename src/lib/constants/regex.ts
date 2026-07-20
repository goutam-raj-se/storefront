// Shared validation patterns used across form schemas.

// E.164 phone format — mirrors the backend's validatePhoneNumber rule.
export const PHONE_E164_REGEX = /^\+?[1-9]\d{1,14}$/;

// US (NANP) phone — mirrors the backend's US_PHONE_REGEX.
// Optional +1, optional parens around the area code, common separators.
// Accepts e.g. "(555) 123-4567", "555-123-4567", "+1 555 123 4567", "5551234567".
export const US_PHONE_REGEX = /^(\+1[\s.-]?)?\(?([2-9]\d{2})\)?[\s.-]?([2-9]\d{2})[\s.-]?(\d{4})$/;
