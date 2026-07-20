import { cn } from "@/lib/utils/class-names";

interface PageHeaderProps {
	title: React.ReactNode;
	/** Short supporting copy rendered under the title. */
	description?: React.ReactNode;
	/** Content rendered above the title, e.g. a breadcrumb trail. */
	eyebrow?: React.ReactNode;
	/** Content rendered inline after the title, e.g. a status badge. */
	titleAddon?: React.ReactNode;
	/** Pins the header below the portal navbar while the page scrolls (see the `fix-header` utility). */
	fixed?: boolean;
	titleClassName?: string;
	descriptionClassName?: string;
	className?: string;
	/** Page-specific actions rendered on the right side. */
	children?: React.ReactNode;
}

export default function PageHeader({
	title,
	description,
	eyebrow,
	titleAddon,
	fixed = false,
	titleClassName,
	descriptionClassName,
	className,
	children,
}: PageHeaderProps) {
	return (
		<header
			className={cn(
				"flex flex-col gap-4 sm:flex-row sm:flex-wrap sm:items-center sm:justify-between",
				fixed && "fix-header z-20",
				className
			)}
		>
			<div className="flex min-w-0 flex-col gap-2">
				{eyebrow}
				<div className="flex flex-col gap-1">
					<div className="flex flex-wrap items-center gap-4">
						<h1
							className={cn(
								"font-heading text-foreground text-3xl font-bold tracking-tight sm:text-4xl",
								titleClassName
							)}
						>
							{title}
						</h1>
						{titleAddon}
					</div>
					{description ? (
						<p className={cn("text-muted-foreground text-sm italic", descriptionClassName)}>{description}</p>
					) : null}
				</div>
			</div>
			{children ? <div className="flex flex-wrap items-center gap-3">{children}</div> : null}
		</header>
	);
}
