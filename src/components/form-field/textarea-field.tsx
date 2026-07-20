"use client";

import { FieldDescription } from "@/components/ui/field";
import { Textarea } from "@/components/ui/textarea";
import { cn } from "@/lib/utils";
import { type ComponentProps } from "react";
import { Controller, type Control, type FieldValues, type Path } from "react-hook-form";

import { FieldWrapper, type FieldLabelVariant } from "@/components/form-field/field-wrapper";

type TextareaOwnProps = Omit<ComponentProps<typeof Textarea>, "name" | "id">;

interface TextareaFieldProps<T extends FieldValues> extends TextareaOwnProps {
	control: Control<T>;
	name: Path<T>;
	label?: string;
	labelVariant?: FieldLabelVariant;
	description?: string;
	required?: boolean;
	maxChars?: number;
}

export function TextareaField<T extends FieldValues>({
	control,
	name,
	label,
	labelVariant,
	description,
	required,
	maxChars,
	className,
	rows = 4,
	...textareaProps
}: TextareaFieldProps<T>) {
	return (
		<Controller
			control={control}
			name={name}
			render={({ field, fieldState }) => {
				const charCount = (field.value as string)?.length ?? 0;
				const isOverLimit = maxChars !== undefined && charCount > maxChars;

				return (
					// description/char-count share a row, so they stay as children rather
					// than being handed to the wrapper; the wrapper renders label + error.
					<FieldWrapper
						htmlFor={field.name}
						label={label}
						labelVariant={labelVariant}
						required={required}
						error={fieldState.error}
					>
						<Textarea
							{...textareaProps}
							{...field}
							id={field.name}
							rows={rows}
							aria-invalid={fieldState.invalid}
							className={cn(className)}
						/>

						{(description || maxChars !== undefined) && (
							<div className="flex items-start justify-between gap-2">
								{description ? <FieldDescription>{description}</FieldDescription> : <span />}

								{maxChars !== undefined && (
									<span
										className={cn(
											"text-muted-foreground shrink-0 text-xs tabular-nums",
											isOverLimit && "text-destructive font-medium"
										)}
									>
										{charCount}/{maxChars}
									</span>
								)}
							</div>
						)}
					</FieldWrapper>
				);
			}}
		/>
	);
}
