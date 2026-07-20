"use client";

import { Button } from "@/components/ui/button";
import React, { useEffect } from "react";
import { InputOTP, InputOTPGroup, InputOTPSeparator, InputOTPSlot } from "@/components/ui/input-otp";
import { Field, FieldLabel, FieldError } from "@/components/ui/field";
import { useForm } from "react-hook-form";
import { useRouter } from "next/navigation";
import { zodResolver } from "@hookform/resolvers/zod";
import GoBackButton from "@/components/common/go-back-button";
import { otpSchema } from "@/module/auth/utils/form-utils";
import type { OtpFormData, IOtpFormProps } from "@/module/auth/types/index";
import { CheckCircle } from "lucide-react";
import { REGEXP_ONLY_DIGITS } from "input-otp";
import { cn } from "@/lib/utils";

export default function OtpForm({
	email,
	title,
	description,
	submitButtonText,
	onSubmit,
	otpLength,
	isIncorrectOtp = false,
	setIsIncorrectOtp,
	isCorrectOtp = false,
}: IOtpFormProps) {
	const form = useForm<OtpFormData>({
		resolver: zodResolver(otpSchema),
		defaultValues: { otp: "" },
	});

	const router = useRouter();

	const handleOtpChange = (value: string, onChange: (value: string) => void) => {
		onChange(value);
		if (form.formState.errors.otp) {
			form.clearErrors("otp");
			setIsIncorrectOtp?.(false);
		}
	};

	useEffect(() => {
		if (isIncorrectOtp) {
			form.setError("otp", { message: "Incorrect OTP. Please try again" });
		}
	}, [isIncorrectOtp, form]);

	const handleKeyDown = (e: React.KeyboardEvent) => {
		if (e.key === "Enter" && form.watch("otp")?.length === otpLength) {
			e.preventDefault();
			void form.handleSubmit(onSubmit)();
		}
	};

	const handleGoBack = () => router.back();

	return (
		<form onSubmit={(event) => void form.handleSubmit(onSubmit)(event)}>
			<GoBackButton onClick={handleGoBack} />

			<h1 className="text-black-400-32-700 mt-4 mb-10">{title}</h1>
			<p className="text-grey-100-14-500 mb-4">
				{description}
				<span className="text-foreground font-medium"> {email}.</span>
			</p>

			<div className="space-y-10">
				<Field data-invalid={!!form.formState.errors.otp} className="flex flex-col gap-2">
					<FieldLabel className="text-txt-primary mb-[10px] font-medium">Enter OTP</FieldLabel>

					<InputOTP
						pattern={REGEXP_ONLY_DIGITS}
						maxLength={otpLength}
						value={form.watch("otp") || ""}
						onChange={(value) => handleOtpChange(value, (val) => form.setValue("otp", val))}
						onKeyDown={handleKeyDown}
						data-testid="input-otp"
						id="otp-field"
					>
						<InputOTPGroup className="flex gap-2">
							{Array.from({ length: otpLength }).map((_, index) => (
								<React.Fragment key={`otp-slot-${index}`}>
									<InputOTPSlot
										index={index}
										className={cn(
											"border-border/50 bg-muted/70 size-[42px] rounded-sm border text-base shadow-none lg:size-[56px]",
											isIncorrectOtp
												? "border-error ring-error data-[state=active]:ring-error ring-1"
												: isCorrectOtp
													? "border-success ring-success data-[state=active]:ring-success ring-1"
													: ""
										)}
									/>
									{index !== otpLength - 1 && <InputOTPSeparator />}
								</React.Fragment>
							))}
						</InputOTPGroup>
					</InputOTP>

					{form.formState.errors.otp && <FieldError>{form.formState.errors.otp.message}</FieldError>}

					{isCorrectOtp && (
						<div className="flex items-center gap-2">
							<CheckCircle className="text-success size-4" />
							<p className="text-success">OTP verified!</p>
						</div>
					)}
				</Field>

				<Button
					className="w-full"
					type="submit"
					size="xl"
					color="info"
					disabled={!form.watch("otp") || form.watch("otp").length !== otpLength}
				>
					{submitButtonText}
				</Button>
			</div>
		</form>
	);
}
