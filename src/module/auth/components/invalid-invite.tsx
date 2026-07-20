import { Button } from "@/components/ui/button";
import { routes } from "@/config/routes";
import type { IInvalidInviteProps } from "@/module/auth/types";
import { ArrowLeft, ShieldCheck } from "lucide-react";
import Link from "next/link";

export function InvalidInvite({ message }: IInvalidInviteProps) {
	return (
		<div className="space-y-6 text-center">
			<div className="bg-error/10 mx-auto flex h-16 w-16 items-center justify-center rounded-full">
				<ShieldCheck className="text-error h-8 w-8" />
			</div>
			<div className="space-y-2">
				<h1 className="text-foreground text-2xl font-bold tracking-tight">Invite link not valid</h1>
				<p className="text-muted-foreground mx-auto max-w-sm text-sm leading-relaxed">{message}</p>
			</div>
			<Button asChild size="xl" className="w-full">
				<Link href={routes.home}>
					<ArrowLeft className="h-4 w-4" />
					Back to home
				</Link>
			</Button>
		</div>
	);
}
