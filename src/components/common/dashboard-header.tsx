import { AppLogo } from "@/components/common/logo";
import { ShoppingCart } from "lucide-react";
import Link from "next/link";

interface DashboardHeaderProps {
	userName?: string;
	userSpecialty?: string;
	userInitials?: string;
	cartCount?: number;
}

function HeaderCart({ count = 0 }: { count?: number }) {
	return (
		<Link
			href="/cart"
			aria-label={`Cart, ${count} items`}
			className="relative flex size-10 items-center justify-center rounded-xl border border-white/10 bg-white/[0.06] transition-colors hover:bg-white/10"
		>
			<ShoppingCart className="size-4 text-white" />
			{count > 0 && (
				<span className="bg-primary absolute -top-1.5 -right-1.5 flex min-w-5 items-center justify-center rounded-full border-2 border-slate-900 px-1 font-mono text-[9px] font-bold text-white">
					{count}
				</span>
			)}
		</Link>
	);
}

function HeaderUser({ userName, userSpecialty, userInitials }: Omit<DashboardHeaderProps, "cartCount">) {
	return (
		<div className="flex items-center gap-2">
			<div className="flex flex-col items-end">
				<div className="hidden flex-col items-end sm:flex">
					<span className="text-sm font-bold text-white capitalize">{userName}</span>
				</div>
				{userSpecialty && (
					<span className="hidden font-mono text-[10px] tracking-[0.05em] text-white/50 uppercase sm:block">
						{userSpecialty}
					</span>
				)}
			</div>
			<div className="ml-1 flex size-10 items-center justify-center rounded-xl border-2 border-white/15 bg-gradient-to-br from-orange-500 to-orange-700 text-xs font-extrabold text-white">
				{userInitials}
			</div>
		</div>
	);
}

export default function DashboardHeader({
	userName,
	userSpecialty,
	userInitials,
	cartCount = 0,
}: DashboardHeaderProps) {
	return (
		<header className="sticky top-0 z-50 border-b border-white/10 bg-slate-900 backdrop-blur">
			<div className="w-full px-4 md:px-8 lg:px-[120px]">
				<div className="flex h-[77px] items-center justify-between">
					<AppLogo href="/dashboard" label="Physicians Portal" />

					<div className="flex items-center gap-[18px]">
						<HeaderCart count={cartCount} />
						<HeaderUser userName={userName} userSpecialty={userSpecialty} userInitials={userInitials} />
					</div>
				</div>
			</div>
		</header>
	);
}
