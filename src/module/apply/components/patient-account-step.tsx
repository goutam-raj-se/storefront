"use client";

import { useEffect, useState } from "react";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { ArrowRight, Check, Eye, EyeOff } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { cn } from "@/lib/utils/class-names";
import { evaluatePasswordStrength } from "@/lib/utils/password-strength";
import { hasMinLength, hasNumber, hasSpecialChar, hasUpperAndLower } from "@/module/auth/utils/form-utils";
import { usePasswordStrength } from "@/module/apply/hooks/usePasswordStrength";
import PasswordStrengthMeter from "@/module/apply/components/password-strength-meter";
import type { PatientAccountData } from "@/module/apply/types";
import { patientAccountSchema } from "@/module/apply/utils/form-utils";
import { PASSWORD_TOO_WEAK_MESSAGE } from "@/module/apply/utils/constants";

interface PatientAccountStepProps {
	defaultValues?: Partial<PatientAccountData>;
	onNext: (data: PatientAccountData) => void;
	onBack: () => void;
	/** Name/email — penalized by the strength check when they appear in the password */
	passwordUserInputs?: string[];
	/** Weak-password message returned by the server after final submit */
	serverPasswordError?: string | null;
	isSubmitting?: boolean;
	className?: string;
}

function PasswordReq({ ok, text }: { ok: boolean; text: string }) {
	return (
		<div className="flex items-center gap-2">
			{ok ? (
				<div className="bg-primary flex size-3.5 shrink-0 items-center justify-center rounded-full">
					<Check className="size-2 text-white" />
				</div>
			) : (
				<div className="size-3.5 shrink-0 rounded-full border border-slate-300" />
			)}
			<span className={cn("text-[12px]", ok ? "text-foreground" : "text-slate-400")}>{text}</span>
		</div>
	);
}

export default function PatientAccountStep({
	defaultValues,
	onNext,
	onBack,
	passwordUserInputs,
	serverPasswordError,
	isSubmitting,
	className,
}: PatientAccountStepProps) {
	const [showPassword, setShowPassword] = useState(false);
	const [showConfirmPassword, setShowConfirmPassword] = useState(false);

	const {
		register,
		handleSubmit,
		watch,
		setError,
		formState: { errors },
	} = useForm<PatientAccountData>({
		resolver: zodResolver(patientAccountSchema),
		defaultValues: {
			password: defaultValues?.password ?? "",
			confirmPassword: defaultValues?.confirmPassword ?? "",
		},
		mode: "onTouched",
	});

	const password = watch("password") ?? "";
	const passwordStrength = usePasswordStrength(password, passwordUserInputs ?? []);

	useEffect(() => {
		if (serverPasswordError) {
			setError("password", { type: "server", message: serverPasswordError });
		}
	}, [serverPasswordError, setError]);

	function handleAccountSubmit(data: PatientAccountData) {
		evaluatePasswordStrength(data.password, passwordUserInputs ?? [])
			.then((strength) => {
				if (!strength.isStrong) {
					setError("password", { type: "manual", message: strength.warning ?? PASSWORD_TOO_WEAK_MESSAGE });
					return;
				}
				onNext(data);
			})
			// Strength engine failed to load — proceed and let the server validate
			.catch(() => onNext(data));
	}

	return (
		<form onSubmit={handleSubmit(handleAccountSubmit)} className={cn("flex flex-col gap-4", className)}>
			<div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
				<div className="flex flex-col gap-1.5">
					<Label htmlFor="password" className="text-xs text-slate-500">
						Create Password *
					</Label>
					<div className="relative">
						<Input
							id="password"
							variant="card"
							type={showPassword ? "text" : "password"}
							placeholder="••••••"
							className="pr-12"
							aria-invalid={!!errors.password}
							{...register("password")}
						/>
						<button
							type="button"
							aria-label={showPassword ? "Hide password" : "Show password"}
							className="absolute top-1/2 right-4 -translate-y-1/2 text-slate-400 transition-colors hover:text-slate-600"
							onClick={() => setShowPassword((v) => !v)}
						>
							{showPassword ? <EyeOff className="size-4" /> : <Eye className="size-4" />}
						</button>
					</div>
					{/* "manual" strength errors repeat the message the meter already shows below — only surface it once */}
					{errors.password && errors.password.type !== "manual" && (
						<p className="text-primary text-[12px]">{errors.password.message}</p>
					)}
					{password.length > 0 && (
						<div className="flex flex-col gap-1 pt-0.5">
							<PasswordReq ok={hasMinLength(password)} text="At least 8 characters" />
							<PasswordReq ok={hasUpperAndLower(password)} text="Uppercase and lowercase" />
							<PasswordReq ok={hasNumber(password)} text="At least one number" />
							<PasswordReq ok={hasSpecialChar(password)} text="Special character (@$%*&?!)" />
							<PasswordStrengthMeter strength={passwordStrength} />
						</div>
					)}
				</div>

				<div className="flex flex-col gap-1.5">
					<Label htmlFor="confirmPassword" className="text-xs text-slate-500">
						Confirm Password *
					</Label>
					<div className="relative">
						<Input
							id="confirmPassword"
							variant="card"
							type={showConfirmPassword ? "text" : "password"}
							placeholder="••••••"
							className="pr-12"
							aria-invalid={!!errors.confirmPassword}
							{...register("confirmPassword")}
						/>
						<button
							type="button"
							aria-label={showConfirmPassword ? "Hide confirm password" : "Show confirm password"}
							className="absolute top-1/2 right-4 -translate-y-1/2 text-slate-400 transition-colors hover:text-slate-600"
							onClick={() => setShowConfirmPassword((v) => !v)}
						>
							{showConfirmPassword ? <EyeOff className="size-4" /> : <Eye className="size-4" />}
						</button>
					</div>
					{errors.confirmPassword && <p className="text-primary text-[12px]">{errors.confirmPassword.message}</p>}
				</div>
			</div>

			<div className="mt-2 flex gap-4">
				<Button
					type="button"
					onClick={onBack}
					className="min-w-[120px] rounded-full bg-slate-900 py-6 font-bold tracking-wide text-white uppercase hover:bg-slate-800"
				>
					Back
				</Button>
				<Button
					type="submit"
					disabled={isSubmitting}
					className="flex-1 rounded-full py-6 font-bold tracking-wide uppercase shadow-[0_18px_44px_-14px_rgba(249,115,22,0.55)]"
				>
					{isSubmitting ? "Creating Account…" : "Create Account"}
					<ArrowRight className="size-4" />
				</Button>
			</div>
		</form>
	);
}
