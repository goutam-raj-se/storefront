"use client";

import Link from "next/link";
import { ArrowRight, LayoutDashboard } from "lucide-react";

import { StorefrontLogo } from "@/components/common/brand-logo";
import { routes } from "@/config/routes";
import { isLoggedIn } from "@/lib/utils/cookies";

const CTA_PILL_CLASSES =
	"bg-primary text-primary-foreground hover:bg-primary/90 flex items-center gap-1 rounded-full px-5 py-3 text-[11.52px] font-bold tracking-[0.4608px] whitespace-nowrap uppercase shadow-[0_18px_44px_-14px_rgba(249,115,22,0.55)] transition-colors";

// Dark navy chrome shared by the storefront auth pages — same shell as the
// Peplogix marketing header, trimmed to the patient surface (no marketing nav).
export default function SiteHeader() {
	const loggedIn = isLoggedIn();

	return (
		<header className="sticky top-0 z-50 border-b border-white/10 bg-slate-900 backdrop-blur">
			<div className="w-full px-4 md:px-8 lg:px-[120px]">
				<div className="flex h-[77px] items-center justify-between">
					<StorefrontLogo href={routes.home} theme="dark-bg" />

					<div className="flex items-center gap-6">
						{loggedIn ? (
							<Link href={routes.patient.dashboard} className={CTA_PILL_CLASSES}>
								<LayoutDashboard className="size-4" />
								Dashboard
							</Link>
						) : (
							<>
								<Link
									href={routes.auth.signIn}
									className="hidden items-center gap-1 text-[11.84px] font-semibold tracking-[1.4208px] text-white/80 uppercase transition-colors hover:text-white sm:flex"
								>
									Log in
								</Link>
								<Link href={routes.auth.signUp} className={CTA_PILL_CLASSES}>
									Get started
									<ArrowRight className="size-4" />
								</Link>
							</>
						)}
					</div>
				</div>
			</div>
		</header>
	);
}
