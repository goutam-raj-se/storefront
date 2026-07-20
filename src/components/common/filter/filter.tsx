"use client";

import React, { useState } from "react";
import { Button } from "@/components/ui/button";
import {
	DropdownMenu,
	DropdownMenuContent,
	DropdownMenuItem,
	DropdownMenuTrigger,
	DropdownMenuSub,
	DropdownMenuSubContent,
	DropdownMenuSubTrigger,
	DropdownMenuSeparator,
	DropdownMenuLabel,
} from "@/components/ui/dropdown-menu";
import { Input } from "@/components/ui/input";
import { Calendar } from "lucide-react";
import type { FilterControlProps, DateRange } from "@/types/index";

export function FilterControl({ filterableColumns, filters, onFilterChange, children }: FilterControlProps) {
	const [dateInputs, setDateInputs] = useState<Record<string, DateRange>>({});

	const handleSelectFilter = (columnKey: string, value: string) => {
		onFilterChange((old) => {
			const existingFilter = old.find((filter) => filter.id === columnKey);

			if (existingFilter) {
				const existingValue = existingFilter.value;

				// Safely narrow type
				const currentValues: string[] = Array.isArray(existingValue)
					? existingValue.filter((v): v is string => typeof v === "string")
					: typeof existingValue === "string"
						? [existingValue]
						: [];

				const newValues = currentValues.includes(value)
					? currentValues.filter((v) => v !== value)
					: [...currentValues, value];

				if (newValues.length === 0) {
					return old.filter((filter) => filter.id !== columnKey);
				}

				return old.map((filter) =>
					filter.id === columnKey
						? {
								...filter,
								value: newValues.length === 1 ? newValues[0] : newValues,
							}
						: filter
				);
			} else {
				return [...old, { id: columnKey, value }];
			}
		});
	};

	const handleDateFilter = (columnKey: string) => {
		const dateRange = dateInputs[columnKey];
		if (!dateRange || (!dateRange.from && !dateRange.to)) return;

		onFilterChange((old) => {
			const newFilters = old.filter((filter) => filter.id !== columnKey);
			return [
				...newFilters,
				{
					id: columnKey,
					value: {
						from: dateRange.from || null,
						to: dateRange.to || null,
					},
				},
			];
		});
	};

	const handleDateInputChange = (columnKey: string, type: "from" | "to", value: string) => {
		setDateInputs((prev) => ({
			...prev,
			[columnKey]: {
				...prev[columnKey],
				[type]: value,
			},
		}));
	};

	const clearAllFilters = () => {
		onFilterChange([]);
		setDateInputs({});
	};

	const getFilterValue = (columnKey: string) => {
		const filter = filters.find((f) => f.id === columnKey);
		return filter?.value;
	};

	const isValueSelected = (columnKey: string, value: string) => {
		const filterValue = getFilterValue(columnKey);
		if (Array.isArray(filterValue)) {
			return filterValue.includes(value);
		}
		return filterValue === value;
	};

	const activeFiltersCount = filters.length;

	return (
		<div className="flex items-center gap-2">
			<DropdownMenu>
				<DropdownMenuTrigger asChild>
					{React.cloneElement(children, {
						className: `${children.props.className ?? ""} ${
							activeFiltersCount > 0 ? "bg-primary text-primary-foreground" : ""
						}`.trim(),
					})}
				</DropdownMenuTrigger>

				<DropdownMenuContent align="start" className="w-64">
					<DropdownMenuLabel>Filter by</DropdownMenuLabel>
					<DropdownMenuSeparator />

					{filterableColumns.map((column) => (
						<div key={column.key}>
							{column.type === "select" && (
								<DropdownMenuSub>
									<DropdownMenuSubTrigger>{column.label}</DropdownMenuSubTrigger>
									<DropdownMenuSubContent>
										{column.options?.map((option) => (
											<DropdownMenuItem
												key={option.value}
												onClick={() => handleSelectFilter(column.key, option.value)}
												className={isValueSelected(column.key, option.value) ? "bg-accent" : ""}
											>
												{option.label}
												{isValueSelected(column.key, option.value) && <span className="ml-auto">✓</span>}
											</DropdownMenuItem>
										))}
									</DropdownMenuSubContent>
								</DropdownMenuSub>
							)}

							{column.type === "date" && (
								<DropdownMenuSub>
									<DropdownMenuSubTrigger>
										<Calendar className="mr-2 h-4 w-4" />
										{column.label}
									</DropdownMenuSubTrigger>
									<DropdownMenuSubContent className="w-64">
										<div className="space-y-2 p-3">
											<div>
												<label className="mb-1 block text-xs font-medium">From</label>
												<Input
													type="date"
													value={dateInputs[column.key]?.from || ""}
													onChange={(e) => handleDateInputChange(column.key, "from", e.target.value)}
													className="h-8"
												/>
											</div>
											<div>
												<label className="mb-1 block text-xs font-medium">To</label>
												<Input
													type="date"
													value={dateInputs[column.key]?.to || ""}
													onChange={(e) => handleDateInputChange(column.key, "to", e.target.value)}
													className="h-8"
												/>
											</div>
											<Button onClick={() => handleDateFilter(column.key)} size="sm" className="mt-2 w-full">
												Apply Date Filter
											</Button>
										</div>
									</DropdownMenuSubContent>
								</DropdownMenuSub>
							)}
						</div>
					))}

					{activeFiltersCount > 0 && (
						<>
							<DropdownMenuSeparator />
							<DropdownMenuItem onClick={clearAllFilters}>Clear all filters</DropdownMenuItem>
						</>
					)}
				</DropdownMenuContent>
			</DropdownMenu>
		</div>
	);
}
