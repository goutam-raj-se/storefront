import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Controller, type Control, type FieldPathByValue, type FieldValues } from "react-hook-form";

import { FieldWrapper, type FieldLabelVariant } from "@/components/form-field/field-wrapper";

interface RadioOption {
	value: string;
	label: string;
}

interface RadioFieldProps<T extends FieldValues> {
	control: Control<T>;
	name: FieldPathByValue<T, string>;
	label?: string;
	labelVariant?: FieldLabelVariant;
	description?: string;
	required?: boolean;
	options: RadioOption[];
	orientation?: "vertical" | "horizontal";
}

export function RadioField<T extends FieldValues>({
	control,
	name,
	label,
	labelVariant,
	description,
	required,
	options,
	orientation = "vertical",
}: RadioFieldProps<T>) {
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
					<RadioGroup
						value={field.value}
						onValueChange={field.onChange}
						ref={field.ref}
						aria-invalid={fieldState.invalid}
						className={orientation === "horizontal" ? "flex items-center gap-6" : "space-y-2"}
					>
						{options.map((option) => (
							<div key={option.value} className="flex items-center gap-2">
								<RadioGroupItem value={option.value} id={`${field.name}-${option.value}`} />
								<Label htmlFor={`${field.name}-${option.value}`} className="cursor-pointer font-normal">
									{option.label}
								</Label>
							</div>
						))}
					</RadioGroup>
				</FieldWrapper>
			)}
		/>
	);
}
