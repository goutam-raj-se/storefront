"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";

import { cn } from "@/lib/utils";

interface AppLogoProps {
	href?: string;
	logoUrl?: string;
	className?: string;
	showLabel?: boolean;
	label?: string;
}

export function AppLogo({
	href,
	logoUrl = "/images/png/peplogix-logo-full.png",
	className,
	showLabel = true,
	label,
}: AppLogoProps) {
	const pathname = usePathname();

	return (
		<Link href={href ?? pathname} className={cn("flex shrink-0 items-center gap-2", className)}>
			<Image src={logoUrl} alt="Peplogix" width={132} height={38} priority />

			{showLabel && (
				<span className="text-primary hidden font-mono text-xs font-extrabold tracking-[0.05em] uppercase sm:inline">
					| {label}
				</span>
			)}
		</Link>
	);
}
