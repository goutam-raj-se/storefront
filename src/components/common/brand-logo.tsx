import Link from "next/link";
import { Store } from "lucide-react";

import { cn } from "@/lib/utils/class-names";

interface StorefrontLogoProps {
	href?: string;
	// dark-bg = navy header (white wordmark), light-bg = cards / light chrome
	theme?: "dark-bg" | "light-bg";
	className?: string;
}

// The storefront brand mark: primary icon tile (same tile shape the design
// system already uses) + "Storefront" wordmark. Replaces the Peplogix logo
// everywhere on this app so the patient site reads as its own product.
export function StorefrontLogo({ href, theme = "light-bg", className }: StorefrontLogoProps) {
	const content = (
		<span className={cn("flex shrink-0 items-center gap-2.5", className)}>
			<span className="bg-primary flex size-9 items-center justify-center rounded-[10px]">
				<Store className="size-5 text-white" strokeWidth={2.25} />
			</span>
			<span
				className={cn(
					"text-[19px] leading-none font-extrabold tracking-tight",
					theme === "dark-bg" ? "text-white" : "text-foreground"
				)}
			>
				Storefront
			</span>
		</span>
	);

	if (href) {
		return <Link href={href}>{content}</Link>;
	}
	return content;
}
