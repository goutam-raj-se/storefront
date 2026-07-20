"use client";

import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";
import { Eye, EyeOff } from "lucide-react";
import { useState, type ComponentProps } from "react";
import { Controller, type Control, type FieldValues, type Path } from "react-hook-form";

import { FieldWrapper, type FieldLabelVariant } from "@/components/form-field/field-wrapper";

type InputOwnProps = Omit<ComponentProps<typeof Input>, "name" | "id" | "type">;

interface PasswordFieldProps<T extends FieldValues> extends InputOwnProps {
	control: Control<T>;
	name: Path<T>;
	label?: string;
	labelVariant?: FieldLabelVariant;
	description?: string;
	required?: boolean;
}

export function PasswordField<T extends FieldValues>({
	control,
	name,
	label,
	labelVariant,
	description,
	required,
	className,
	variant,
	...inputProps
}: PasswordFieldProps<T>) {
	const [show, setShow] = useState(false);

	return (
		<Controller
			control={control}
			name={name}
			render={({ field, fieldState }) => (
				<FieldWrapper
					htmlFor={field.name}
					label={label}
					labelVariant={labelVariant}
					description={description}
					required={required}
					error={fieldState.error}
				>
					<div className="relative">
						<Input
							{...inputProps}
							{...field}
							id={field.name}
							type={show ? "text" : "password"}
							aria-invalid={fieldState.invalid}
							className={cn("pr-10", className)}
							variant={variant}
						/>
						<button
							type="button"
							onClick={() => setShow((prev) => !prev)}
							aria-label={show ? "Hide password" : "Show password"}
							className="text-muted-foreground hover:text-foreground absolute top-1/2 right-3 -translate-y-1/2 focus:outline-none"
						>
							{show ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
						</button>
					</div>
				</FieldWrapper>
			)}
		/>
	);
}
