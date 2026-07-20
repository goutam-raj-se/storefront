import DashboardPage from "@/module/dashboard/templates/dashboard-page";
import type { Metadata } from "next";

// Gated patient route — never indexable (SEO plan: gated tier)
export const metadata: Metadata = {
	title: "Dashboard",
	robots: { index: false, follow: false },
};

export default function Page() {
	return <DashboardPage />;
}
