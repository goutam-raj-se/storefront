import { ROLES } from "@/types";
import { getUserCookies } from "@/lib/utils/cookies";

export function accessCheck(userType: string) {
	return userType && userType !== ROLES.USER;
}

export function hasAdminAccess() {
	const { userType } = getUserCookies();
	return userType === ROLES.ADMIN;
}
