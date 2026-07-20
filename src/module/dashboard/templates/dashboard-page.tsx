"use client";

import { StorefrontLogo } from "@/components/common/brand-logo";
import ProfileMenu from "@/components/common/profile-menu/profile-menu";
import { Skeleton } from "@/components/ui/skeleton";
import { routes } from "@/config/routes";
import { useDashboardAPI } from "@/module/dashboard/hooks/useDashboard";
import { ShoppingBag } from "lucide-react";

function DashboardHeader() {
	return (
		<header className="bg-background sticky top-0 z-50 border-b">
			<div className="mx-auto w-full max-w-6xl px-4 md:px-8">
				<div className="flex h-[77px] items-center justify-between">
					<StorefrontLogo href={routes.patient.dashboard} />
					<ProfileMenu />
				</div>
			</div>
		</header>
	);
}

export default function DashboardPage() {
	const { useCurrentUserQuery } = useDashboardAPI();
	const { data: user, isLoading } = useCurrentUserQuery();

	return (
		<div className="bg-background min-h-screen">
			<DashboardHeader />

			<main className="mx-auto w-full max-w-6xl px-4 py-10 md:px-8">
				<div className="space-y-2">
					{isLoading ? (
						<Skeleton className="h-9 w-72" />
					) : (
						<h1 className="text-foreground text-[32px] leading-10 font-bold capitalize">
							Welcome{user?.name?.first ? `, ${user.name.first}` : ""}
						</h1>
					)}
					<p className="text-foreground/70 text-base">Your storefront account is ready.</p>
				</div>

				<div className="b-black-100 mt-10 flex flex-col items-center gap-3 rounded-[20px] px-8 py-16 text-center">
					<div className="bg-primary/10 flex size-12 items-center justify-center rounded-full">
						<ShoppingBag className="text-primary size-6" />
					</div>
					<h2 className="text-foreground text-xl font-semibold">Products are coming soon</h2>
					<p className="text-foreground/70 max-w-md text-sm">
						Your physician&apos;s recommended products will show up here once the catalog goes live.
					</p>
				</div>
			</main>
		</div>
	);
}
