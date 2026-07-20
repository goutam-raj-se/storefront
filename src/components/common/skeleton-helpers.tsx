import { Skeleton } from "@/components/ui/skeleton";

export const SkeletonCard = ({ children }: { children: React.ReactNode }) => (
	<div className="border-border bg-card rounded-2xl border p-6">{children}</div>
);

export const SkeletonField = () => (
	<div className="flex flex-col gap-2">
		<Skeleton className="h-3 w-24 rounded-md" />
		<Skeleton className="h-4 w-40 rounded-md" />
	</div>
);
