import { z } from "zod";

import { hasNumber, hasSpecialChar, hasUpperAndLower } from "@/module/auth/utils/form-utils";

const nameRegex = /^[A-Za-z\s'.-]+$/;

export const patientIdentitySchema = z.object({
	firstName: z.string().min(1, "First name is required").regex(nameRegex, "Name must contain only letters"),
	lastName: z.string().min(1, "Last name is required").regex(nameRegex, "Name must contain only letters"),
	email: z.string().min(1, "Email is required").email("Invalid email address"),
});

export const patientAccountSchema = z
	.object({
		password: z
			.string()
			.min(8, "Password must be at least 8 characters")
			.refine(hasUpperAndLower, "Must contain uppercase and lowercase letters")
			.refine(hasNumber, "Must contain at least one number")
			.refine(hasSpecialChar, "Must contain at least one special character (@$%*&?!)"),
		confirmPassword: z.string().min(1, "Please confirm your password"),
	})
	.refine((data) => data.password === data.confirmPassword, {
		message: "Passwords do not match",
		path: ["confirmPassword"],
	});
