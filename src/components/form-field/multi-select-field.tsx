"use client";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Command, CommandEmpty, CommandGroup, CommandInput, CommandItem, CommandList } from "@/components/ui/command";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { cn } from "@/lib/utils";
import { Check, ChevronsUpDown, X } from "lucide-react";
import { useState } from "react";
import { Controller, type Control, type FieldPathByValue, type FieldValues } from "react-hook-form";

import { FieldWrapper, type FieldLabelVariant } from "@/components/form-field/field-wrapper";

interface MultiSelectOption {
	value: string;
	label: string;
}

interface MultiSelectFieldProps<T extends FieldValues> {
	control: Control<T>;
	name: FieldPathByValue<T, string[]>;
	label?: string;
	labelVariant?: FieldLabelVariant;
	description?: string;
	required?: boolean;
	options: MultiSelectOption[];
	placeholder?: string;
	variant?: "default" | "outline" | "card";
}

export function MultiSelectField<T extends FieldValues>({
	control,
	name,
	label,
	labelVariant,
	description,
	required,
	options,
	placeholder = "Select options...",
	variant = "default",
}: MultiSelectFieldProps<T>) {
	const [open, setOpen] = useState(false);

	return (
		<Controller
			control={control}
			name={name}
			render={({ field, fieldState }) => {
				const selected: string[] = field.value ?? [];

				function toggle(value: string) {
					const updated = selected.includes(value) ? selected.filter((v) => v !== value) : [...selected, value];
					field.onChange(updated);
				}

				function remove(value: string) {
					field.onChange(selected.filter((v) => v !== value));
				}

				return (
					<FieldWrapper
						label={label}
						labelVariant={labelVariant}
						description={description}
						required={required}
						error={fieldState.error}
					>
						<Popover open={open} onOpenChange={setOpen}>
							<PopoverTrigger asChild>
								<Button
									variant={variant === "card" ? "card" : "outline"}
									size={variant === "card" ? null : "default"}
									role="combobox"
									aria-expanded={open}
									aria-invalid={fieldState.invalid}
									ref={field.ref}
									className={cn(
										"w-full justify-between font-normal",
										variant !== "card" && "h-9 px-3",
										fieldState.invalid && "border-destructive"
									)}
								>
									{selected.length === 0 ? (
										<span className="text-muted-foreground">{placeholder}</span>
									) : (
										<span>{selected.length} selected</span>
									)}
									<ChevronsUpDown className="ml-2 h-4 w-4 shrink-0 opacity-50" />
								</Button>
							</PopoverTrigger>

							<PopoverContent className="w-(--radix-popover-trigger-width)! p-0" align="start">
								<Command>
									<CommandInput placeholder="Search..." />
									<CommandList>
										<CommandEmpty>No options found.</CommandEmpty>
										<CommandGroup>
											{options.map((option) => (
												<CommandItem key={option.value} value={option.value} onSelect={() => toggle(option.value)}>
													<Check
														className={cn(
															"mr-2 h-4 w-4",
															selected.includes(option.value) ? "opacity-100" : "opacity-0"
														)}
													/>
													{option.label}
												</CommandItem>
											))}
										</CommandGroup>
									</CommandList>
								</Command>
							</PopoverContent>
						</Popover>

						{selected.length > 0 && (
							<div className="flex flex-wrap gap-1 pt-1">
								{selected.map((value) => {
									const opt = options.find((o) => o.value === value);
									return (
										<Badge key={value} variant="secondary" className="gap-1 pr-1">
											{opt?.label ?? value}
											<span
												role="button"
												aria-label={`Remove ${opt?.label}`}
												onPointerDown={(e) => {
													e.preventDefault();
													remove(value);
												}}
												className="hover:text-destructive cursor-pointer rounded-full"
											>
												<X className="h-3 w-3" />
											</span>
										</Badge>
									);
								})}
							</div>
						)}
					</FieldWrapper>
				);
			}}
		/>
	);
}
