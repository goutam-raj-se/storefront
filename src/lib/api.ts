import { routes } from "@/config/routes";
import { env } from "@/env.mjs";
import { PASSWORD_ROTATION_ALLOWED_PATHS, PASSWORD_ROTATION_ERROR_CODES } from "@/lib/constants/password-rotation";
import { clearCookies } from "@/lib/utils/cookies";
import { isClient } from "@/lib/utils/is-client";
import type { ApiError } from "@/types/api-response";
import axios from "axios";

const apiUrl = env.NEXT_PUBLIC_API_URL;

const HEADERS = {
	"Content-Type": "application/json",
};

const apiClient = axios.create({
	baseURL: apiUrl,
	headers: {
		...HEADERS,
	},
	withCredentials: true,
});

apiClient.interceptors.response.use(
	(response) => {
		return response;
	},
	(error: ApiError) => {
		const status = error?.response?.status;
		const errorCode = error?.response?.data.messageCode || "";

		// Skip redirect for auth routes — 401 there means wrong credentials, not expired session.
		const isAuthEndpoint = error?.config?.url?.includes("/auth/");
		if (status === 401 && !isAuthEndpoint) {
			clearCookies();

			if (isClient()) {
				window.location.replace("/");
			}
		}

		// Enforce password rotation block from backend
		if (status === 403 && PASSWORD_ROTATION_ERROR_CODES.has(errorCode)) {
			if (isClient()) {
				const currentPath = window.location.pathname;
				if (!PASSWORD_ROTATION_ALLOWED_PATHS.has(currentPath)) {
					window.location.href = routes.profile.changePassword;
				}
			}
		}

		// Reject the promise with the error so it can be handled by the calling code
		return Promise.reject(error);
	}
);

export { apiClient, apiUrl };
