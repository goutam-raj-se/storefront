"use client";

import { cn } from "@/lib/utils";

export interface CountTabItem {
	/** Unique identifier for the tab. */
	key: string;
	/** Visible label, rendered uppercase. */
	label: string;
	/** Optional count rendered inside a pill badge next to the label. */
	count?: number;
}

interface CountTabsProps {
	tabs: CountTabItem[];
	activeKey: string;
	onChange: (key: string) => void;
	className?: string;
}

/**
 * Reusable underline tab bar with an optional count badge per tab.
 * Presentational + controlled — the parent owns the active state and renders
 * the matching content. Built for reuse across physician portal pages
 * (Order History, COA Verification, etc.).
 */
export default function CountTabs({ tabs, activeKey, onChange, className }: CountTabsProps) {
	return (
		<div role="tablist" className={cn("flex w-full items-center gap-6 border-b-2 border-slate-100", className)}>
			{tabs.map((tab) => {
				const isActive = tab.key === activeKey;
				return (
					<button
						key={tab.key}
						type="button"
						role="tab"
						aria-selected={isActive}
						onClick={() => onChange(tab.key)}
						className={cn(
							"relative flex items-end gap-2 pb-3 font-mono text-sm font-bold tracking-[-0.38px] uppercase transition-colors",
							isActive ? "text-primary" : "text-slate-400 hover:text-slate-600"
						)}
					>
						{tab.label}
						{tab.count !== undefined && (
							<span
								className={cn(
									"flex size-4 items-center justify-center rounded-full font-mono text-[8px] font-medium",
									isActive ? "bg-primary text-white" : "bg-slate-100 text-slate-400"
								)}
							>
								{tab.count}
							</span>
						)}
						{isActive && <span className="bg-primary absolute inset-x-0 -bottom-0.5 h-0.5" />}
					</button>
				);
			})}
		</div>
	);
}
