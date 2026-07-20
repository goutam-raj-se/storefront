import { routes } from "@/config/routes";
import { ERROR_CODES } from "@/lib/constants/error-codes";
import { SUBMIT_STATUS, type InviteStatusCopy, type PopupConfig, type SubmitStatus } from "@/module/auth/types";
import { ROLES } from "@/types";
import { isAxiosError } from "axios";

export const isPasswordValid = (password: string): boolean => {
	const passwordRegex = /^(?=.*[A-Za-z])(?=.*\d)(?=.*[@$!%*#?&])[A-Za-z\d@$!%*#?&]{8,}$/;
	return passwordRegex.test(password);
};

// Storefront is patient-only — every other role is rejected by the backend
// login gate, so anything else falls through to the sign-in page.
export function getRedirectionRoute(userType: string) {
	switch (userType) {
		case ROLES.PATIENT:
			return routes.patient.dashboard;
		default:
			return routes.auth.signIn;
	}
}

/**
 * Suspending a physician sets their auth user to INACTIVE, so login rejects
 * them with 401 and messageCode ACCOUNT_DISABLED. Match that code so the UI
 * can route to the suspended-account page instead of showing the error inline.
 */
export function isAccountSuspendedError(error: unknown): boolean {
	return isAxiosError(error) && error.response?.data?.messageCode === ERROR_CODES.ACCOUNT_DISABLED;
}

// -------------------
// auth pop-up helpers
// -------------------
export function createPopupWindow(url: string, config: PopupConfig) {
	const { width, height, left, top } = config;
	return window.open(
		url,
		"oauth-popup",
		`width=${width},height=${height},top=${top},left=${left},popup=true,location=yes`
	);
}

export function getPopupConfig(): PopupConfig {
	const width = 500;
	const height = 600;
	const left = window.screenX + (window.outerWidth - width) / 2;
	const top = window.screenY + (window.outerHeight - height) / 2;
	return { width, height, left, top };
}

/**
 * Returns the title/subtitle copy for the full-screen status view shown after
 * the user submits their password. The error state falls back to a generic
 * message when the server does not provide one.
 */

export function getInviteStatusCopy(status: Exclude<SubmitStatus, "idle">, message?: string): InviteStatusCopy {
	switch (status) {
		case SUBMIT_STATUS.SUBMITTING:
			return {
				title: "Setting up your account",
				subtitle: "Securing your credentials and preparing your workspace…",
			};
		case SUBMIT_STATUS.SUCCESS:
			return {
				title: "You're all set!",
				subtitle: "Your account is ready. Taking you to your dashboard…",
			};
		case SUBMIT_STATUS.ERROR:
			return {
				title: "We couldn't finish setup",
				subtitle: message || "Something went wrong. Please try setting your password again.",
			};
	}
}
