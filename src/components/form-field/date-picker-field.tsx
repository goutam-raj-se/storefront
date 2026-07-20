"use client";

import { Button } from "@/components/ui/button";
import { Calendar } from "@/components/ui/calendar";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { cn } from "@/lib/utils";
import { format } from "date-fns";
import { CalendarIcon } from "lucide-react";
import { Controller, type Control, type FieldPathByValue, type FieldValues } from "react-hook-form";

import { FieldWrapper, type FieldLabelVariant } from "@/components/form-field/field-wrapper";

interface DatePickerFieldProps<T extends FieldValues> {
	control: Control<T>;
	name: FieldPathByValue<T, Date | undefined>;
	label?: string;
	labelVariant?: FieldLabelVariant;
	description?: string;
	required?: boolean;
	placeholder?: string;
	disabled?: (date: Date) => boolean;
}

export function DatePickerField<T extends FieldValues>({
	control,
	name,
	label,
	labelVariant,
	description,
	required,
	placeholder = "Pick a date",
	disabled,
}: DatePickerFieldProps<T>) {
	return (
		<Controller
			control={control}
			name={name}
			render={({ field, fieldState }) => (
				<FieldWrapper
					label={label}
					labelVariant={labelVariant}
					description={description}
					required={required}
					error={fieldState.error}
				>
					<Popover>
						<PopoverTrigger asChild>
							<Button
								variant="outline"
								role="combobox"
								ref={field.ref}
								aria-invalid={fieldState.invalid}
								className={cn(
									"w-full justify-start text-left font-normal",
									!field.value && "text-muted-foreground",
									fieldState.invalid && "border-destructive"
								)}
							>
								<CalendarIcon className="mr-2 h-4 w-4 shrink-0" />
								{field.value ? format(field.value, "PPP") : placeholder}
							</Button>
						</PopoverTrigger>

						<PopoverContent className="w-auto p-0" align="start">
							<Calendar mode="single" selected={field.value} onSelect={field.onChange} disabled={disabled} />
						</PopoverContent>
					</Popover>
				</FieldWrapper>
			)}
		/>
	);
}
