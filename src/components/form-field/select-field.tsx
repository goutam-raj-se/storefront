import {
	Select,
	SelectContent,
	SelectItem,
	SelectTrigger,
	SelectValue,
	type selectTriggerVariants,
} from "@/components/ui/select";
import { type VariantProps } from "class-variance-authority";
import { Controller, type Control, type FieldValues, type Path } from "react-hook-form";

import { FieldWrapper, type FieldLabelVariant } from "@/components/form-field/field-wrapper";

interface SelectOption {
	label: string;
	value: string;
}

interface SelectFieldProps<T extends FieldValues> extends VariantProps<typeof selectTriggerVariants> {
	control: Control<T>;
	name: Path<T>;
	label?: string;
	labelVariant?: FieldLabelVariant;
	description?: string;
	required?: boolean;
	placeholder?: string;
	options: SelectOption[];
}

export function SelectField<T extends FieldValues>({
	control,
	name,
	label,
	labelVariant,
	description,
	required,
	placeholder = "Select…",
	options,
	variant,
}: SelectFieldProps<T>) {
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
					<Select name={field.name} value={field.value} onValueChange={field.onChange}>
						<SelectTrigger id={field.name} ref={field.ref} aria-invalid={fieldState.invalid} variant={variant}>
							<SelectValue placeholder={placeholder} />
						</SelectTrigger>
						<SelectContent>
							{options.map((opt) => (
								<SelectItem key={opt.value} value={opt.value}>
									{opt.label}
								</SelectItem>
							))}
						</SelectContent>
					</Select>
				</FieldWrapper>
			)}
		/>
	);
}
