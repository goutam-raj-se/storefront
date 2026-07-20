import { cn } from "@/lib/utils";
import { Construction } from "lucide-react";

interface UnderConstructionProps {
	title?: string;
	description?: string;
	className?: string;
}

export const UnderConstruction = ({
	title = "Development in progress",
	description = "This page is still being built. The data shown here is placeholder.",
	className,
}: UnderConstructionProps) => {
	return (
		<div
			className={cn(
				"flex items-start gap-3 rounded-lg border border-amber-200 bg-amber-50 p-4 text-amber-800",
				className
			)}
		>
			<Construction className="mt-0.5 h-5 w-5 shrink-0" />
			<div className="flex flex-col gap-0.5">
				<span className="font-medium">{title}</span>
				<span className="text-sm text-amber-700">{description}</span>
			</div>
		</div>
	);
};
