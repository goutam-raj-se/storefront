import { cn } from "@/lib/utils";
import type { IPasswordChecklistProps } from "@/module/auth/types";
import { hasMinLength, hasNumber, hasSpecialChar, hasUpperAndLower } from "@/module/auth/utils/form-utils";
import { Check } from "lucide-react";

export function PasswordChecklist({ password }: IPasswordChecklistProps) {
	const rules = [
		{ label: "Minimum 8 characters", valid: hasMinLength(password) },
		{ label: "Uppercase & lowercase", valid: hasUpperAndLower(password) },
		{ label: "At least one number", valid: hasNumber(password) },
		{ label: "One special character", valid: hasSpecialChar(password) },
	];

	return (
		<ul className="grid grid-cols-1 gap-2 sm:grid-cols-2">
			{rules.map((rule) => (
				<li key={rule.label} className="flex items-center gap-2 text-xs">
					<span
						className={cn(
							"flex h-4 w-4 shrink-0 items-center justify-center rounded-full border transition-colors",
							rule.valid ? "border-primary bg-primary text-white" : "border-border text-transparent"
						)}
					>
						<Check className="h-2.5 w-2.5" strokeWidth={3} />
					</span>
					<span className={rule.valid ? "text-foreground" : "text-muted-foreground"}>{rule.label}</span>
				</li>
			))}
		</ul>
	);
}
