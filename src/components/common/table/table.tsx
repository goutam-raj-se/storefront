"use client";

import { getPinningStyles, pinnedCellClasses } from "@/components/common/table/table-helper";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { useRecentlyChangedRows } from "@/hooks/use-recently-changed-rows";
import { cn } from "@/lib/utils";
import type { DataTableProps } from "@/types/index";
import {
	flexRender,
	getCoreRowModel,
	getFilteredRowModel,
	getSortedRowModel,
	useReactTable,
} from "@tanstack/react-table";
import { useEffect, useRef, useState } from "react";

export function DataTable<TData, TValue>({
	columns,
	data,
	sorting,
	onSortingChange,
	filters,
	onFiltersChange,
	columnPinning,
	rowClassname,
	headerRowClassname,
	tableClassname,
	isLoading,
}: DataTableProps<TData, TValue>) {
	const table = useReactTable({
		data: data || [],
		columns,
		getCoreRowModel: getCoreRowModel(),
		onSortingChange,
		getSortedRowModel: getSortedRowModel(),
		onColumnFiltersChange: onFiltersChange,
		getFilteredRowModel: getFilteredRowModel(),
		state: {
			...(sorting && { sorting }),
			...(filters && { columnFilters: filters }),
			...(columnPinning && { columnPinning }),
		},
	});

	const { getRowAnimationClasses } = useRecentlyChangedRows();

	const hasPinning = Boolean(columnPinning?.left?.length || columnPinning?.right?.length);
	const wrapperRef = useRef<HTMLDivElement>(null);
	const scrollAreaRef = useRef<HTMLDivElement | null>(null);
	const scrollbarRef = useRef<HTMLDivElement>(null);
	// How far the table content overflows its viewport; drives the detached scrollbar.
	const [scrollOverflow, setScrollOverflow] = useState(0);

	useEffect(() => {
		if (!hasPinning) return;
		// shadcn's <Table> owns the scroll container, so it has to be looked up by slot.
		const scrollArea = wrapperRef.current?.querySelector<HTMLDivElement>('[data-slot="table-container"]');
		scrollAreaRef.current = scrollArea ?? null;
		if (!scrollArea) return;

		const syncScrollbar = () => {
			if (scrollbarRef.current) scrollbarRef.current.scrollLeft = scrollArea.scrollLeft;
		};
		const measure = () => {
			setScrollOverflow(scrollArea.scrollWidth - scrollArea.clientWidth);
			syncScrollbar();
		};

		measure();
		const observer = new ResizeObserver(measure);
		observer.observe(scrollArea);
		if (scrollArea.firstElementChild) observer.observe(scrollArea.firstElementChild);
		scrollArea.addEventListener("scroll", syncScrollbar);
		return () => {
			observer.disconnect();
			scrollArea.removeEventListener("scroll", syncScrollbar);
		};
	}, [hasPinning, data]);

	return (
		<div
			ref={wrapperRef}
			className={cn(
				"border-border bg-card w-full overflow-hidden rounded-md border",
				// With pinning, the native full-width scrollbar is hidden and replaced by
				// the detached scrollbar below, which spans only the unpinned middle area.
				hasPinning &&
					"[&_[data-slot=table-container]]:[scrollbar-width:none] [&_[data-slot=table-container]::-webkit-scrollbar]:hidden"
			)}
		>
			<Table data-testid="data-table" className={tableClassname}>
				<TableHeader className="bg-muted">
					{table.getHeaderGroups().map((headerGroup) => (
						<TableRow key={headerGroup.id} className={cn("border-border h-11", headerRowClassname)}>
							{headerGroup.headers.map((header) => {
								return (
									<TableHead
										key={header.id}
										style={getPinningStyles(header.column)}
										className={cn(
											"text-muted-foreground text-xs font-semibold tracking-wider uppercase",
											header.column.getIsPinned() && "bg-muted"
										)}
									>
										{header.isPlaceholder ? null : flexRender(header.column.columnDef.header, header.getContext())}
									</TableHead>
								);
							})}
						</TableRow>
					))}
				</TableHeader>
				<TableBody>
					{isLoading ? (
						<TableRow data-testid="loading-row">
							<TableCell colSpan={columns.length} className="text-muted-foreground h-24 text-center text-sm">
								Loading…
							</TableCell>
						</TableRow>
					) : table.getRowModel().rows?.length ? (
						table.getRowModel().rows.map((row) => (
							<TableRow
								key={row.id}
								data-testid={`table-row-${row.id}`}
								data-state={row.getIsSelected() && "selected"}
								className={cn(
									"group border-border bg-card hover:bg-muted",
									typeof rowClassname === "function" ? rowClassname(row) : rowClassname,
									getRowAnimationClasses(row.id)
								)}
							>
								{row.getVisibleCells().map((cell) => (
									<TableCell
										key={cell.id}
										style={getPinningStyles(cell.column)}
										className={cn("text-foreground text-sm", cell.column.getIsPinned() && pinnedCellClasses)}
									>
										{flexRender(cell.column.columnDef.cell, cell.getContext())}
									</TableCell>
								))}
							</TableRow>
						))
					) : (
						<TableRow data-testid="no-results-row">
							<TableCell colSpan={columns.length} className="text-muted-foreground h-24 text-center text-sm">
								No results.
							</TableCell>
						</TableRow>
					)}
				</TableBody>
			</Table>
			{hasPinning && scrollOverflow > 0 && (
				<div
					ref={scrollbarRef}
					aria-hidden="true"
					onScroll={(e) => {
						if (scrollAreaRef.current) scrollAreaRef.current.scrollLeft = e.currentTarget.scrollLeft;
					}}
					className="[scrollbar-width:thin] [scrollbar-color:var(--muted-foreground)_transparent] overflow-x-auto overflow-y-hidden"
					style={{ marginLeft: table.getLeftTotalSize(), marginRight: table.getRightTotalSize() }}
				>
					{/* Spacer sized so this track's scroll range matches the table's 1:1. */}
					<div className="h-px" style={{ width: `calc(100% + ${scrollOverflow}px)` }} />
				</div>
			)}
		</div>
	);
}
