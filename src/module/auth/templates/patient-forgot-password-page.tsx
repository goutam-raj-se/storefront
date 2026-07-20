"use client";

import { useState } from "react";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter } from "next/navigation";

import HeroOverlay from "@/components/common/hero-overlay";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { routes } from "@/config/routes";
import { BackToLogin, FieldLabel, ModalLogo } from "@/module/auth/components/login-modal-parts";
import { useAuthAPI } from "@/module/auth/hooks/useAuth";
import { forgotPasswordSchema, type ForgotPasswordFormData } from "@/module/auth/utils/form-utils";

export default function PatientForgotPasswordPage() {
	const router = useRouter();
	const [submitted, setSubmitted] = useState(false);

	// NOTE: mutation instance (not a factory) — call pattern differs from useLoginMutation()
	const { useForgetPasswordMutation } = useAuthAPI();

	const {
		register,
		handleSubmit,
		setError,
		formState: { errors, isSubmitting },
	} = useForm<ForgotPasswordFormData>({
		resolver: zodResolver(forgotPasswordSchema),
		defaultValues: { email: "" },
		mode: "onTouched",
	});

	function onSubmit(data: ForgotPasswordFormData) {
		useForgetPasswordMutation.mutate(
			{ email: data.email },
			{
				onSuccess: () => setSubmitted(true),
				onError: () => setError("email", { message: "Failed to send reset link. Please try again." }),
			}
		);
	}

	return (
		<section className="bg-background relative flex min-h-[calc(100vh-77px)] items-center justify-center overflow-hidden py-16">
			<HeroOverlay />
			<div className="relative z-10 mx-auto w-full max-w-[480px] px-4">
				<div className="bg-popover w-full rounded-3xl p-8 shadow-[0px_18px_50px_-22px_rgba(15,23,42,0.35)] ring-1 ring-foreground/5">
					<div className="flex flex-col gap-5">
						<ModalLogo />

						<div className="flex flex-col items-center gap-1 text-center">
							<h1 className="text-foreground text-[32px] font-bold tracking-[-1.16px]">Reset Password</h1>
							<p className="text-[14px] text-slate-500">Enter your email to receive a reset link</p>
						</div>

						{submitted ? (
							<div className="rounded-[10px] bg-slate-50 px-5 py-4 text-center">
								<p className="text-foreground text-[14px] font-semibold">Check your inbox</p>
								<p className="mt-1 text-[13px] text-slate-500">We&apos;ve sent a reset link to your email address.</p>
							</div>
						) : (
							<form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-4">
								<div className="flex flex-col gap-2">
									<FieldLabel htmlFor="reset-email">Recovery Email</FieldLabel>
									<Input
										id="reset-email"
										variant="card"
										type="email"
										placeholder="name@email.com"
										{...register("email")}
									/>
									{errors.email && <p className="text-primary text-[12px]">{errors.email.message}</p>}
								</div>

								<Button
									type="submit"
									disabled={isSubmitting || useForgetPasswordMutation.isPending}
									className="w-full rounded-full py-6 font-bold tracking-[0.5248px] uppercase shadow-[0_18px_44px_-14px_rgba(249,115,22,0.55)]"
								>
									{useForgetPasswordMutation.isPending ? "Sending…" : "Send Reset Link"}
								</Button>
							</form>
						)}

						<BackToLogin onBack={() => router.push(routes.auth.signIn)} />
					</div>
				</div>
			</div>
		</section>
	);
}
