import { Card, CardContent } from "@/components/ui/card";
import { cn } from "@/lib/utils/class-names";

export type MetricValueTone = "default" | "success" | "warning" | "info";

const VALUE_TONE_CLASS: Record<MetricValueTone, string> = {
	default: "text-foreground",
	success: "text-success",
	warning: "text-warning",
	info: "text-info",
};

export interface MetricCardProps {
	label: string;
	value: string | number;
	valueTone?: MetricValueTone;
	hint?: string;
	hintTone?: "accent" | "muted";
	className?: string;
	innerClassName?: string;
}

export default function MetricCard({
	label,
	value,
	valueTone = "default",
	hint,
	hintTone = "accent",
	className,
	innerClassName,
}: MetricCardProps) {
	return (
		<Card size="sm" className={cn("hover:ring-primary/40 gap-2 transition-shadow", className)}>
			<CardContent className="flex flex-1 flex-col gap-2">
				<span className="text-muted-foreground text-xs font-bold tracking-widest uppercase">{label}</span>
				<span
					className={cn(
						"font-mono text-3xl font-extrabold tracking-tight",
						innerClassName,
						VALUE_TONE_CLASS[valueTone]
					)}
				>
					{value}
				</span>
				{hint ? (
					<span
						className={cn("text-xs font-semibold", hintTone === "accent" ? "text-primary" : "text-muted-foreground")}
					>
						{hint}
					</span>
				) : null}
			</CardContent>
		</Card>
	);
}
