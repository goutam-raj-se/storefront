import type { Metadata } from "next";

import SiteHeader from "@/components/common/site-header";

// Storefront auth pages stay out of search until the patient storefront has a
// public domain + marketing story (SEO plan: default noindex when unsure).
export const metadata: Metadata = {
	robots: { index: false, follow: false },
};

export default function AuthLayout({ children }: ChildProps) {
	return (
		<div className="flex min-h-screen flex-col">
			<SiteHeader />
			{children}
		</div>
	);
}
