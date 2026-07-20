import { ERROR_MESSAGES } from "@/lib/constants/error-messages";
import type { ApiError } from "@/types/api-response";
import { isAxiosError } from "axios";

/**
 * Resolves the user-facing message for an API error: the server-provided
 * message when present, otherwise the caller's fallback. Pass a fallback
 * from ERROR_MESSAGES to keep copy consistent across the app.
 */
export const getErrorMessage = (error: unknown, fallback: string = ERROR_MESSAGES.GENERIC): string => {
	if (isAxiosError(error)) {
		const axiosError = error as ApiError;
		return axiosError.response?.data?.message || fallback;
	}
	if (error instanceof Error) {
		return error.message || fallback;
	}
	return fallback;
};

/**
 * Extracts the machine-readable messageCode from an API error so callers can
 * branch on ERROR_CODES values. Returns undefined for non-API errors.
 */
export const getErrorMessageCode = (error: unknown): string | undefined => {
	if (isAxiosError(error)) {
		const axiosError = error as ApiError;
		return axiosError.response?.data?.messageCode;
	}
	return undefined;
};
