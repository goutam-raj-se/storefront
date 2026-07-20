import { Button } from "@/components/ui/button";
import { routes } from "@/config/routes";
import { BRAND_HIGHLIGHTS } from "@/module/auth/constant";
import type { IInviteShellProps } from "@/module/auth/types";
import { ArrowLeft, Check, Sparkles } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

/**
 * Split-screen shell: branded form column on the left, marketing panel on the
 * right. Shared by both the password form and the invalid-invite state so the
 * page keeps a consistent layout regardless of token status.
 */
export function InviteShell({ children }: IInviteShellProps) {
	return (
		<div className="bg-background min-h-screen p-3 sm:p-5 lg:p-6">
			<div className="bg-card shadow-soft grid min-h-[calc(100vh-1.5rem)] grid-cols-1 overflow-hidden rounded-3xl border sm:min-h-[calc(100vh-2.5rem)] lg:min-h-[calc(100vh-3rem)] lg:grid-cols-2">
				{/* Form column */}
				<div className="flex flex-col px-6 py-7 sm:px-10 lg:px-14 lg:py-10">
					<div className="flex items-center justify-between gap-4">
						<Button
							asChild
							variant="ghost"
							size="sm"
							className="text-muted-foreground hover:text-foreground -ml-2 gap-1.5"
						>
							<Link href={routes.home}>
								<ArrowLeft className="h-4 w-4" />
								Back to home
							</Link>
						</Button>
						<Image
							src="/images/png/peplogix-logo-full.png"
							alt="Peplogix"
							width={120}
							height={34}
							className="lg:hidden"
							priority
						/>
					</div>

					<div className="flex flex-1 items-center">
						<div className="mx-auto w-full max-w-md py-10">{children}</div>
					</div>
				</div>

				{/* Brand panel */}
				<BrandPanel />
			</div>
		</div>
	);
}

function BrandPanel() {
	return (
		<div className="bg-hero relative hidden flex-col justify-between overflow-hidden p-12 lg:flex xl:p-16">
			{/* Decorative glows */}
			<div className="bg-primary/30 animate-pulse-glow pointer-events-none absolute -top-20 -right-16 h-72 w-72 rounded-full blur-3xl" />
			<div className="animate-float pointer-events-none absolute bottom-10 left-0 h-64 w-64 rounded-full bg-white/5 blur-3xl" />

			<div className="relative z-10">
				<Image
					src="/images/png/peplogix-logo-full.png"
					alt="Peplogix"
					width={260}
					height={74}
					className="h-auto w-[220px] xl:w-[260px]"
					priority
				/>
			</div>

			<div className="relative z-10 space-y-8">
				<div className="space-y-4">
					<span className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1 text-xs font-semibold text-white/80 backdrop-blur">
						<Sparkles className="h-3.5 w-3.5" />
						Welcome to the team
					</span>
					<h2 className="max-w-md text-3xl leading-tight font-bold text-white xl:text-4xl">
						You&apos;re one step away from your Peplogix account.
					</h2>
					<p className="max-w-md text-base leading-relaxed text-white/60">
						Set your password to unlock the platform trusted by physicians for pharmaceutical-grade peptide therapy.
					</p>
				</div>

				<ul className="space-y-3">
					{BRAND_HIGHLIGHTS.map((item) => (
						<li key={item} className="flex items-start gap-3 text-sm text-white/80">
							<span className="bg-primary mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full">
								<Check className="h-3 w-3 text-white" strokeWidth={3} />
							</span>
							{item}
						</li>
					))}
				</ul>
			</div>

			<p className="relative z-10 text-xs text-white/40">© {new Date().getFullYear()} Peplogix. All rights reserved.</p>
		</div>
	);
}
