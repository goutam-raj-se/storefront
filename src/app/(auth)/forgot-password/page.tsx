import type { Metadata } from "next";

import PatientForgotPasswordPage from "@/module/auth/templates/patient-forgot-password-page";

export const metadata: Metadata = {
	title: "Reset Password",
};

export default function Page() {
	return <PatientForgotPasswordPage />;
}
