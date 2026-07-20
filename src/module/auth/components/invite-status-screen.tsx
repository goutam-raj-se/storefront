import { Button } from "@/components/ui/button";
import { SUBMIT_STATUS, type IInviteStatusScreenProps, type SubmitStatus } from "@/module/auth/types";
import { getInviteStatusCopy } from "@/module/auth/utils/helpers";
import { Check, RotateCcw, ShieldCheck, X } from "lucide-react";
import Image from "next/image";

/**
 * Full-screen branded status view shown after the user submits their password:
 * an animated loader while the account is created, then a success or error
 * result. On success the parent redirects to the role's dashboard shortly after.
 */
export function InviteStatusScreen({ status, message, onRetry }: IInviteStatusScreenProps) {
	const copy = getInviteStatusCopy(status, message);

	return (
		<div className="bg-hero relative flex min-h-screen items-center justify-center overflow-hidden p-4 sm:p-6">
			{/* Decorative glows, matching the brand panel */}
			<div className="bg-primary/30 animate-pulse-glow pointer-events-none absolute -top-24 right-1/4 h-72 w-72 rounded-full blur-3xl" />
			<div className="animate-float pointer-events-none absolute bottom-12 left-1/4 h-64 w-64 rounded-full bg-white/5 blur-3xl" />

			<div className="animate-in fade-in zoom-in-95 relative z-10 w-full max-w-md duration-500">
				<div className="bg-card/95 shadow-soft flex flex-col items-center gap-7 rounded-3xl border border-white/10 px-8 py-12 text-center backdrop-blur-xl sm:px-12">
					<Image
						src="/images/webp/peplogix-logo.webp"
						alt="Peplogix"
						width={150}
						height={43}
						className="h-auto w-[140px]"
						priority
					/>

					<StatusIcon status={status} />

					<div className="space-y-2">
						<h1 className="text-foreground text-2xl font-bold tracking-tight">{copy.title}</h1>
						<p className="text-muted-foreground mx-auto max-w-sm text-sm leading-relaxed">{copy.subtitle}</p>
					</div>

					{status === SUBMIT_STATUS.ERROR && (
						<Button size="xl" className="w-full" onClick={onRetry}>
							<RotateCcw className="h-4 w-4" />
							Try again
						</Button>
					)}
				</div>
			</div>
		</div>
	);
}

/** Animated status glyph: spinning ring while loading, then a check or cross. */
function StatusIcon({ status }: { status: Exclude<SubmitStatus, "idle"> }) {
	if (status === SUBMIT_STATUS.SUBMITTING) {
		return (
			<div className="relative flex h-24 w-24 items-center justify-center">
				<div className="border-primary/15 absolute inset-0 rounded-full border-4" />
				<div className="border-primary absolute inset-0 animate-spin rounded-full border-4 border-r-transparent border-b-transparent" />
				<div className="bg-primary/10 flex h-14 w-14 items-center justify-center rounded-full">
					<ShieldCheck className="text-primary h-7 w-7" />
				</div>
			</div>
		);
	}

	if (status === SUBMIT_STATUS.SUCCESS) {
		return (
			<div className="relative flex h-24 w-24 items-center justify-center">
				<span className="bg-success/20 absolute inset-2 animate-ping rounded-full" />
				<div className="bg-success animate-in zoom-in relative flex h-20 w-20 items-center justify-center rounded-full shadow-lg duration-500">
					<Check className="h-10 w-10 text-white" strokeWidth={3} />
				</div>
			</div>
		);
	}

	return (
		<div className="relative flex h-24 w-24 items-center justify-center">
			<div className="bg-error/10 animate-in zoom-in flex h-20 w-20 items-center justify-center rounded-full duration-500">
				<div className="bg-error/15 flex h-14 w-14 items-center justify-center rounded-full">
					<X className="text-error h-8 w-8" strokeWidth={3} />
				</div>
			</div>
		</div>
	);
}
