import { type Column } from "@tanstack/react-table";
import { type CSSProperties } from "react";

// Sticky offsets depend on runtime column sizes, so they can't be expressed as classes.
export function getPinningStyles<TData>(column: Column<TData, unknown>): CSSProperties {
	const isPinned = column.getIsPinned();
	if (!isPinned) return {};

	const isLastLeftPinned = isPinned === "left" && column.getIsLastColumn("left");
	const isFirstRightPinned = isPinned === "right" && column.getIsFirstColumn("right");

	return {
		position: "sticky",
		zIndex: 1,
		left: isPinned === "left" ? `${column.getStart("left")}px` : undefined,
		right: isPinned === "right" ? `${column.getAfter("right")}px` : undefined,
		width: column.getSize(),
		boxShadow: isLastLeftPinned
			? "inset -1px 0 0 var(--border)"
			: isFirstRightPinned
				? "inset 1px 0 0 var(--border)"
				: undefined,
	};
}

// Pinned cells sit above the scrolling columns, so they must paint the row's own background —
// otherwise content scrolls visibly through them. Inheriting it keeps hover, selection, and any
// custom rowClassname tint in sync for free. Row backgrounds must therefore stay opaque.
export const pinnedCellClasses = "bg-inherit transition-colors";
