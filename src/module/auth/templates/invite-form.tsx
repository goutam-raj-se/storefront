"use client";

import { PasswordField } from "@/components/form-field/password-field";
import { Button } from "@/components/ui/button";
import { INVALID_INVITE_MESSAGE, SUCCESS_REDIRECT_DELAY } from "@/module/auth/constant";
import { InvalidInvite } from "@/module/auth/components/invalid-invite";
import { InviteShell } from "@/module/auth/components/invite-shell";
import { InviteStatusScreen } from "@/module/auth/components/invite-status-screen";
import { PasswordChecklist } from "@/module/auth/components/password-checklist";
import { useAuthAPI } from "@/module/auth/hooks/useAuth";
import { SUBMIT_STATUS, type IInviteDetails, type SubmitStatus } from "@/module/auth/types";
import { PasswordSchema, type PasswordFormData } from "@/module/auth/utils/form-utils";
import { getRedirectionRoute } from "@/module/auth/utils/helpers";
import { zodResolver } from "@hookform/resolvers/zod";
import { ShieldCheck } from "lucide-react";
import { useRouter, useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";

export default function InviteForm() {
	const router = useRouter();
	const searchParams = useSearchParams();
	const inviteToken = searchParams.get("inviteToken");

	const { useGetEmailsFromTokenMutation, useRegisterMutation } = useAuthAPI();
	const { mutate: getInviteDetails } = useGetEmailsFromTokenMutation();
	const registerMutation = useRegisterMutation();

	const [invite, setInvite] = useState<IInviteDetails | null>(null);
	const [tokenError, setTokenError] = useState("");
	const [errorMsg, setErrorMsg] = useState("");

	// Full-screen submit flow: loader -> success/error -> redirect.
	const [status, setStatus] = useState<SubmitStatus>(SUBMIT_STATUS.IDLE);
	const [statusMessage, setStatusMessage] = useState("");
	const [redirectTarget, setRedirectTarget] = useState("");

	const form = useForm<PasswordFormData>({
		resolver: zodResolver(PasswordSchema),
		defaultValues: {
			password: "",
			confirmPassword: "",
		},
	});

	const password = form.watch("password");

	// Resolve the invite token into the prefill details (email, name, role).
	useEffect(() => {
		if (!inviteToken) {
			setTokenError(INVALID_INVITE_MESSAGE);
			return;
		}

		getInviteDetails(
			{ inviteToken },
			{
				onSuccess: (data) => {
					const details = data.data;
					if (!details?.email || !details?.name) {
						setTokenError(INVALID_INVITE_MESSAGE);
						return;
					}
					setInvite(details);
				},
				onError: () => {
					setTokenError(INVALID_INVITE_MESSAGE);
				},
			}
		);
	}, [inviteToken, getInviteDetails]);

	// Once the account is created, hold on the success screen briefly so the user
	// sees the confirmation, then route to their role's dashboard.
	useEffect(() => {
		if (status !== "success" || !redirectTarget) return;

		const timer = setTimeout(() => {
			router.replace(redirectTarget);
		}, SUCCESS_REDIRECT_DELAY);

		return () => clearTimeout(timer);
	}, [status, redirectTarget, router]);

	const onSubmit = (data: PasswordFormData) => {
		if (!inviteToken || !invite?.email || !invite?.name) {
			setTokenError(INVALID_INVITE_MESSAGE);
			return;
		}

		setErrorMsg("");
		setStatus(SUBMIT_STATUS.SUBMITTING);

		registerMutation.mutate(
			{
				name: invite.name,
				email: invite.email,
				password: data.password,
				inviteToken,
			},
			{
				onSuccess: (response) => {
					setRedirectTarget(getRedirectionRoute(response.user.roles));
					setStatus(SUBMIT_STATUS.SUCCESS);
				},
				onError: (error) => {
					setStatusMessage(error.response?.data?.message || "Something went wrong!");
					setStatus(SUBMIT_STATUS.ERROR);
				},
			}
		);
	};

	const handleRetry = () => {
		setStatus(SUBMIT_STATUS.IDLE);
		setStatusMessage("");
	};

	if (status !== SUBMIT_STATUS.IDLE) {
		return <InviteStatusScreen status={status} message={statusMessage} onRetry={handleRetry} />;
	}

	if (tokenError) {
		return (
			<InviteShell>
				<InvalidInvite message={tokenError} />
			</InviteShell>
		);
	}

	return (
		<InviteShell>
			<div className="space-y-8">
				<div className="space-y-2">
					<span className="bg-primary/10 text-primary inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold">
						<ShieldCheck className="h-3.5 w-3.5" />
						Secure account setup
					</span>
					<h1 className="text-foreground text-3xl font-bold tracking-tight">Create your password</h1>
					{invite?.email ? (
						<p className="text-muted-foreground text-sm">
							Finishing setup for <span className="text-foreground font-semibold">{invite.email}</span>
						</p>
					) : (
						<p className="text-muted-foreground text-sm">Choose a strong password to activate your account.</p>
					)}
				</div>

				<form onSubmit={(event) => void form.handleSubmit(onSubmit)(event)} className="space-y-6">
					<PasswordField
						control={form.control}
						name="password"
						label="Password"
						variant="card"
						placeholder="Enter your password"
						autoComplete="new-password"
					/>

					<PasswordChecklist password={password} />

					<PasswordField
						control={form.control}
						name="confirmPassword"
						label="Confirm password"
						variant="card"
						placeholder="Re-enter your password"
						autoComplete="new-password"
					/>

					{errorMsg && <p className="text-error text-sm italic">{errorMsg}</p>}

					<Button type="submit" className="w-full" size="xl" disabled={!invite}>
						Finish sign up
					</Button>
				</form>
			</div>
		</InviteShell>
	);
}
