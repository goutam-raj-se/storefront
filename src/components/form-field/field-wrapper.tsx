import type { VariantProps } from "class-variance-authority";
import type { ReactNode } from "react";
import type { FieldError as RHFFieldError } from "react-hook-form";

import { Field, FieldDescription, FieldError, FieldLabel, type fieldLabelVariants } from "@/components/ui/field";

export type FieldLabelVariant = VariantProps<typeof fieldLabelVariants>["variant"];

type FieldWrapperProps = {
	htmlFor?: string;
	label?: ReactNode;
	labelVariant?: FieldLabelVariant;
	description?: ReactNode;
	required?: boolean;
	error?: RHFFieldError;
	orientation?: "vertical" | "horizontal" | "responsive";
	className?: string;
	children: ReactNode;
};

/**
 * Presentational shell shared by the field components: renders the label,
 * the control, an optional description and the validation error in the
 * layout defined by `components/ui/field`.
 */
export function FieldWrapper({
	htmlFor,
	label,
	labelVariant = "muted",
	description,
	required,
	error,
	orientation = "vertical",
	className,
	children,
}: FieldWrapperProps) {
	return (
		<Field orientation={orientation} data-invalid={error ? true : undefined} className={className}>
			{label ? (
				<FieldLabel variant={labelVariant} htmlFor={htmlFor}>
					{label}
					{required ? (
						<span aria-hidden className="text-destructive">
							*
						</span>
					) : null}
				</FieldLabel>
			) : null}
			{children}
			{description ? <FieldDescription>{description}</FieldDescription> : null}
			<FieldError errors={error ? [error] : undefined} />
		</Field>
	);
}
