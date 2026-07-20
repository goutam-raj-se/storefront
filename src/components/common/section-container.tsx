import { cn } from "@/lib/utils";

interface SectionContainerProps extends React.ComponentPropsWithoutRef<"section"> {
	/** "none" for thin strips (e.g. trust bar) that manage their own vertical padding */
	spacing?: "default" | "none";
	innerClassName?: string;
}

export default function SectionContainer({
	spacing = "default",
	className,
	innerClassName,
	children,
	...props
}: SectionContainerProps) {
	return (
		<section className={cn("relative", className)} {...props}>
			<div
				className={cn("max-w-page mx-auto w-full px-5 md:px-8", spacing === "default" && "py-section", innerClassName)}
			>
				{children}
			</div>
		</section>
	);
}
