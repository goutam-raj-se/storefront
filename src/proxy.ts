import { routes } from "@/config/routes";
import { COOKIES, ROLES } from "@/types";
import { getCookie } from "cookies-next";
import { cookies } from "next/headers";
import type { NextRequest } from "next/server";
import { NextResponse } from "next/server";

// Pages a signed-in patient should be bounced away from.
const AUTH_PAGES: string[] = [routes.auth.signIn, routes.auth.signUp, routes.auth.forgotPassword];

export async function proxy(request: NextRequest) {
	const path = request.nextUrl.pathname;

	const token = await getCookie(COOKIES.TOKEN, { cookies });
	const userType = await getCookie(COOKIES.USER_TYPE, { cookies });

	// The storefront is patient-only. A token belonging to any other role
	// (possible on localhost where cookies are shared across ports) is
	// treated as logged-out here.
	const isPatientSession = Boolean(token) && userType === ROLES.PATIENT;
	const isAuthPage = AUTH_PAGES.includes(path);

	if (isPatientSession && isAuthPage) {
		return NextResponse.redirect(new URL(routes.patient.dashboard, request.url));
	}

	if (!isPatientSession && !isAuthPage) {
		return NextResponse.redirect(new URL(routes.auth.signIn, request.url));
	}

	return NextResponse.next();
}

export const config = {
	matcher: ["/dashboard", "/signin", "/signup", "/forgot-password"],
};
