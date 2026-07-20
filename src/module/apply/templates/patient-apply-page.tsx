"use client";

import { useState } from "react";

import Link from "next/link";

import HeroOverlay from "@/components/common/hero-overlay";
import { routes } from "@/config/routes";
import { ERROR_CODES } from "@/lib/constants/error-codes";
import { getErrorMessage, getErrorMessageCode } from "@/lib/utils/get-error-message";
import ApplyStepIndicator from "@/module/apply/components/apply-step-indicator";
import PatientAccountStep from "@/module/apply/components/patient-account-step";
import PatientIdentityStep from "@/module/apply/components/patient-identity-step";
import type { PatientAccountData, PatientIdentityData } from "@/module/apply/types";
import { PatientStep } from "@/module/apply/types";
import { STEP_LABELS, STEP_TITLES } from "@/module/apply/utils/constants";
import { useAuthAPI } from "@/module/auth/hooks/useAuth";

export default function PatientApplyPage() {
	const [currentStep, setCurrentStep] = useState<PatientStep>(PatientStep.Identity);
	const [identityData, setIdentityData] = useState<PatientIdentityData | null>(null);
	const [submitError, setSubmitError] = useState<string | null>(null);
	const [passwordServerError, setPasswordServerError] = useState<string | null>(null);

	const { usePatientSignupMutation } = useAuthAPI();
	const signupMutation = usePatientSignupMutation();

	function handleIdentityNext(data: PatientIdentityData) {
		setIdentityData(data);
		setSubmitError(null);
		setCurrentStep(PatientStep.AccountSetup);
	}

	function handleFinalSubmit(account: PatientAccountData) {
		if (!identityData) return;
		setSubmitError(null);
		setPasswordServerError(null);

		signupMutation.mutate(
			{
				firstName: identityData.firstName,
				lastName: identityData.lastName,
				email: identityData.email,
				password: account.password,
			},
			{
				onSuccess: () => {
					// Full reload so the freshly set auth cookies are present on first render
					window.location.href = routes.patient.dashboard;
				},
				onError: (err) => {
					const message = getErrorMessage(err);
					const messageCode = getErrorMessageCode(err);

					if (messageCode === ERROR_CODES.WEAK_PASSWORD) {
						// WorkOS rejected the password — surface it on the password field
						setPasswordServerError(message);
					} else {
						setSubmitError(message);
					}
				},
			}
		);
	}

	return (
		<section className="bg-background relative flex min-h-[calc(100vh-77px)] items-center justify-center overflow-hidden py-16">
			<HeroOverlay />
			<h1 className="sr-only">Create your patient account.</h1>
			<div className="relative z-10 mx-auto w-full max-w-[560px] px-4">
				<div className="bg-card overflow-hidden rounded-3xl p-5 shadow-[0px_18px_50px_-22px_rgba(15,23,42,0.35)]">
					<div className="flex flex-col gap-4">
						<div className="flex flex-col gap-4">
							<p className="text-[12px] text-slate-500">{STEP_LABELS[currentStep - 1]}</p>
							<ApplyStepIndicator currentStep={currentStep} />
						</div>

						<h2 className="text-foreground flex items-center gap-2 text-3xl font-bold tracking-tight">
							{STEP_TITLES[currentStep - 1]}
						</h2>

						{submitError && (
							<p className="bg-destructive/10 text-destructive rounded-[8px] px-4 py-2 text-[13px]">{submitError}</p>
						)}

						{currentStep === PatientStep.Identity ? (
							<PatientIdentityStep defaultValues={identityData ?? undefined} onNext={handleIdentityNext} />
						) : (
							<PatientAccountStep
								onNext={handleFinalSubmit}
								onBack={() => setCurrentStep(PatientStep.Identity)}
								passwordUserInputs={
									identityData ? [identityData.email, identityData.firstName, identityData.lastName] : []
								}
								serverPasswordError={passwordServerError}
								isSubmitting={signupMutation.isPending}
							/>
						)}

						<p className="text-center text-[12px] text-slate-500">
							Already have an account?{" "}
							<Link href={routes.auth.signIn} className="text-foreground font-semibold underline underline-offset-2">
								Sign In
							</Link>
						</p>
					</div>
				</div>
			</div>
		</section>
	);
}
