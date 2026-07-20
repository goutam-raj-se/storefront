import { cn } from "@/lib/utils";

const colors = {
	muted: "text-body",
	primary: "text-primary",
	light: "text-white/60",
} as const;

interface SectionLabelProps {
	color?: keyof typeof colors;
	children: string;
	className?: string;
}

export default function SectionLabel({ color = "muted", children, className }: SectionLabelProps) {
	return (
		<div className={cn("flex items-center gap-2.5", colors[color], className)}>
			<span className="h-px w-6 shrink-0 bg-current" aria-hidden />
			<span className="font-mono text-[11px] font-bold tracking-[0.25em] uppercase">{children}</span>
		</div>
	);
}
