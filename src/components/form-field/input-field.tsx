import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";
import { type ComponentProps } from "react";
import { Controller, type Control, type FieldValues, type Path } from "react-hook-form";

import { FieldWrapper, type FieldLabelVariant } from "@/components/form-field/field-wrapper";

type InputOwnProps = Omit<ComponentProps<typeof Input>, "name" | "id">;

interface InputFieldProps<T extends FieldValues> extends InputOwnProps {
	control: Control<T>;
	name: Path<T>;
	label?: string;
	labelVariant?: FieldLabelVariant;
	description?: string;
	required?: boolean;
}

export function InputField<T extends FieldValues>({
	control,
	name,
	label,
	labelVariant,
	description,
	required,
	className,
	variant,
	...inputProps
}: InputFieldProps<T>) {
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
					<Input
						{...inputProps}
						{...field}
						id={field.name}
						aria-invalid={fieldState.invalid} // accessibility
						className={cn(className)}
						variant={variant}
					/>
				</FieldWrapper>
			)}
		/>
	);
}
