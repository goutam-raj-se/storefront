"use client";

import AuthLayout from "@/module/auth/components/auth-layout";
import OtpForm from "@/module/auth/components/otp-form";
import { useAuthAPI } from "@/module/auth/hooks/useAuth";
import {
	AUTH_PAGE_TYPE,
	type IUserRegisterData,
	type IVerifyEmailOtpData,
	type OtpFormData,
} from "@/module/auth/types/index";
import { getRedirectionRoute } from "@/module/auth/utils/helpers";
import { useQueryClient } from "@tanstack/react-query";
import { useRouter } from "next/navigation";
import { useState } from "react";

export default function VerifySignInOtpForm() {
	const queryClient = useQueryClient();
	const router = useRouter();

	const userData = queryClient.getQueryData<IUserRegisterData>(["signInUserData"]);

	const { useLoginMutation } = useAuthAPI();

	const loginMutation = useLoginMutation();

	const [otpVerificationStatus, setOtpVerificationStatus] = useState({
		correct: false,
		incorrect: false,
	});

	const setIsIncorrectOtp = (value: boolean) => {
		setOtpVerificationStatus({
			correct: false,
			incorrect: value,
		});
	};

	const handleSubmit = (data: OtpFormData) => {
		if (data.otp.length !== 4) {
			setIsIncorrectOtp(true);
			return;
		}

		const loginData: IVerifyEmailOtpData = {
			email: userData?.email,
			otp: data.otp,
			loginType: "otp",
		};

		loginMutation.mutate(loginData, {
			onSuccess: (data) => {
				setOtpVerificationStatus({
					correct: true,
					incorrect: false,
				});
				queryClient.clear();
				const redirectRoute = getRedirectionRoute(data.user.roles);
				router.replace(redirectRoute);
			},
			onError: () => {
				setIsIncorrectOtp(true);
			},
		});
	};

	if (!userData?.email) {
		return (
			<div className="text-center">
				<p className="text-red-500">User data not found. Please start the signup process again.</p>
			</div>
		);
	}

	return (
		<AuthLayout type={AUTH_PAGE_TYPE.VERIFY_OTP}>
			<OtpForm
				email={userData.email}
				title="Sign In"
				submitButtonText="Sign In"
				description="We've sent you an OTP on"
				onSubmit={handleSubmit}
				otpLength={4}
				isIncorrectOtp={otpVerificationStatus.incorrect}
				isCorrectOtp={otpVerificationStatus.correct}
				setIsIncorrectOtp={setIsIncorrectOtp}
			/>
		</AuthLayout>
	);
}
