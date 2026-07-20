import { cn } from "@/lib/utils";

const RATIOS = {
	half: "lg:grid-cols-2",
	"wide-start": "lg:grid-cols-[6fr_5fr]",
	"wide-end": "lg:grid-cols-[5fr_6fr]",
} as const;

const ALIGNMENTS = {
	center: "items-center",
	start: "items-start",
	stretch: "items-stretch",
} as const;

interface SplitLayoutProps {
	ratio?: keyof typeof RATIOS;
	/** "start" for cells with sticky content or tall forms; "stretch" to equalize text/media cell heights */
	align?: keyof typeof ALIGNMENTS;
	className?: string;
	/** Exactly two cells; control mobile stacking with order-* lg:order-* on the children */
	children: React.ReactNode;
}

export default function SplitLayout({ ratio = "half", align = "center", className, children }: SplitLayoutProps) {
	return (
		<div className={cn("grid grid-cols-1 gap-8 lg:gap-12 xl:gap-14", RATIOS[ratio], ALIGNMENTS[align], className)}>
			{children}
		</div>
	);
}
