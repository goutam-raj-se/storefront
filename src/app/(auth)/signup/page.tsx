import type { Metadata } from "next";

import PatientApplyPage from "@/module/apply/templates/patient-apply-page";

export const metadata: Metadata = {
	title: "Create Account",
};

export default function Page() {
	return <PatientApplyPage />;
}
