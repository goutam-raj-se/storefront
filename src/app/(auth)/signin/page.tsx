import type { Metadata } from "next";

import PatientSignInPage from "@/module/auth/templates/patient-sign-in-page";

export const metadata: Metadata = {
	title: "Sign In",
};

export default function Page() {
	return <PatientSignInPage />;
}
