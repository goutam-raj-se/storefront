// User-facing fallback copy shown when the API response carries no message.
// Keep all reusable error strings here — do not inline them in components.

export const ERROR_MESSAGES = {
	GENERIC: "Something went wrong! Please try again.",
	INVALID_CREDENTIALS: "Invalid email or password. Please try again.",
	INVALID_OTP: "Invalid or expired code. Please try again.",
} as const;

export type TErrorMessage = (typeof ERROR_MESSAGES)[keyof typeof ERROR_MESSAGES];
