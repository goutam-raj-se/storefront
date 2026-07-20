"use client";

import { useState } from "react";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Eye, EyeOff } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";

import HeroOverlay from "@/components/common/hero-overlay";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { routes } from "@/config/routes";
import { ERROR_MESSAGES } from "@/lib/constants/error-messages";
import { getErrorMessage } from "@/lib/utils/get-error-message";
import { FieldLabel, ModalLogo } from "@/module/auth/components/login-modal-parts";
import { useAuthAPI } from "@/module/auth/hooks/useAuth";
import { loginSchema, type LoginFormData } from "@/module/auth/utils/form-utils";
import { isAccountSuspendedError } from "@/module/auth/utils/helpers";
import { ROLES } from "@/types";

const ACCOUNT_SUSPENDED_MESSAGE = "Your account has been suspended. Please contact support.";

export default function PatientSignInPage() {
	const router = useRouter();
	const [showPassword, setShowPassword] = useState(false);

	const { useLoginMutation } = useAuthAPI();
	const loginMutation = useLoginMutation();

	const {
		register,
		handleSubmit,
		setError,
		formState: { errors, isSubmitting },
	} = useForm<LoginFormData>({
		resolver: zodResolver(loginSchema),
		defaultValues: { email: "", password: "" },
		mode: "onTouched",
	});

	function onSubmit(data: LoginFormData) {
		loginMutation.mutate(
			{
				email: data.email,
				password: data.password,
				loginType: "password",
				// Locks this login surface to patient accounts — the backend rejects
				// any other role with an "Invalid credentials for this Patient login" error.
				userType: ROLES.PATIENT,
			},
			{
				onSuccess: () => {
					router.push(routes.patient.dashboard);
				},
				onError: (error) => {
					if (isAccountSuspendedError(error)) {
						setError("root", { message: ACCOUNT_SUSPENDED_MESSAGE });
						return;
					}
					setError("root", { message: getErrorMessage(error, ERROR_MESSAGES.INVALID_CREDENTIALS) });
				},
			}
		);
	}

	return (
		<section className="bg-background relative flex min-h-[calc(100vh-77px)] items-center justify-center overflow-hidden py-16">
			<HeroOverlay />
			<div className="relative z-10 mx-auto w-full max-w-[480px] px-4">
				<div className="bg-popover w-full rounded-3xl p-8 shadow-[0px_18px_50px_-22px_rgba(15,23,42,0.35)] ring-1 ring-foreground/5">
					<form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-5">
						<ModalLogo />

						<div className="flex flex-col items-center gap-1 text-center">
							<h1 className="text-foreground text-[32px] font-bold tracking-[-1.16px]">Patient Portal</h1>
							<p className="text-[14px] text-slate-500">Secure patient access</p>
						</div>

						<div className="flex flex-col gap-4">
							<div className="flex flex-col gap-2">
								<FieldLabel htmlFor="login-email">Email Address</FieldLabel>
								<Input
									id="login-email"
									variant="card"
									type="email"
									placeholder="name@email.com"
									{...register("email")}
								/>
								{errors.email && <p className="text-primary text-[12px]">{errors.email.message}</p>}
							</div>

							<div className="flex flex-col gap-2">
								<FieldLabel
									htmlFor="login-password"
									right={
										<Link
											href={routes.auth.forgotPassword}
											className="hover:text-primary cursor-pointer text-[10px] font-bold tracking-[1.5px] text-slate-500 uppercase transition-colors"
										>
											Forgot Password?
										</Link>
									}
								>
									Password
								</FieldLabel>
								<div className="relative">
									<Input
										id="login-password"
										variant="card"
										type={showPassword ? "text" : "password"}
										placeholder="••••••••"
										className="pr-12"
										{...register("password")}
									/>
									<button
										type="button"
										aria-label={showPassword ? "Hide password" : "Show password"}
										className="absolute top-1/2 right-4 -translate-y-1/2 cursor-pointer text-slate-400 transition-colors hover:text-slate-600"
										onClick={() => setShowPassword((v) => !v)}
									>
										{showPassword ? <EyeOff className="size-4" /> : <Eye className="size-4" />}
									</button>
								</div>
								{errors.password && <p className="text-primary text-[12px]">{errors.password.message}</p>}
							</div>

							{errors.root && (
								<p className="text-primary text-center text-[13px] font-semibold">{errors.root.message}</p>
							)}

							<Button
								type="submit"
								disabled={isSubmitting || loginMutation.isPending}
								className="w-full rounded-full py-6 font-bold tracking-[0.5248px] uppercase shadow-[0_18px_44px_-14px_rgba(249,115,22,0.55)]"
							>
								{loginMutation.isPending ? "Signing in…" : "Sign In"}
							</Button>
						</div>

						<div className="flex items-center gap-3">
							<div className="h-px flex-1 bg-slate-200" />
							<span className="text-[10px] font-bold tracking-[1.5px] text-slate-400 uppercase">New to Storefront</span>
							<div className="h-px flex-1 bg-slate-200" />
						</div>

						<Button asChild type="button" variant="outline" className="w-full rounded-full py-6 font-bold tracking-[0.5248px] uppercase">
							<Link href={routes.auth.signUp}>Create an Account</Link>
						</Button>
					</form>
				</div>
			</div>
		</section>
	);
}
