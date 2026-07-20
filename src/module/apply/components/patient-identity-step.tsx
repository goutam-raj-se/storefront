"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { ArrowRight } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { cn } from "@/lib/utils/class-names";
import type { PatientIdentityData } from "@/module/apply/types";
import { patientIdentitySchema } from "@/module/apply/utils/form-utils";

interface PatientIdentityStepProps {
	defaultValues?: Partial<PatientIdentityData>;
	onNext: (data: PatientIdentityData) => void;
	className?: string;
}

export default function PatientIdentityStep({ defaultValues, onNext, className }: PatientIdentityStepProps) {
	const {
		register,
		handleSubmit,
		formState: { errors },
	} = useForm<PatientIdentityData>({
		resolver: zodResolver(patientIdentitySchema),
		defaultValues: {
			firstName: defaultValues?.firstName ?? "",
			lastName: defaultValues?.lastName ?? "",
			email: defaultValues?.email ?? "",
		},
		mode: "onTouched",
	});

	return (
		<form onSubmit={handleSubmit(onNext)} className={cn("flex flex-col gap-4", className)}>
			<div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
				<div className="flex flex-col gap-1.5">
					<Label htmlFor="firstName" className="text-xs text-slate-500">
						First Name *
					</Label>
					<Input id="firstName" variant="card" placeholder="First name" {...register("firstName")} />
					{errors.firstName && <p className="text-primary text-[12px]">{errors.firstName.message}</p>}
				</div>
				<div className="flex flex-col gap-1.5">
					<Label htmlFor="lastName" className="text-xs text-slate-500">
						Last Name *
					</Label>
					<Input id="lastName" variant="card" placeholder="Last name" {...register("lastName")} />
					{errors.lastName && <p className="text-primary text-[12px]">{errors.lastName.message}</p>}
				</div>
			</div>

			<div className="flex flex-col gap-1.5">
				<Label htmlFor="email" className="text-xs text-slate-500">
					Email *
				</Label>
				<Input id="email" variant="card" type="email" placeholder="name@email.com" {...register("email")} />
				{errors.email && <p className="text-primary text-[12px]">{errors.email.message}</p>}
				<p className="text-[10px] text-slate-400">Used for secure portal login.</p>
			</div>

			<Button
				type="submit"
				className="mt-2 w-full rounded-full py-6 font-bold tracking-wide uppercase shadow-[0_18px_44px_-14px_rgba(249,115,22,0.55)]"
			>
				Continue to Account Setup
				<ArrowRight className="size-4" />
			</Button>
		</form>
	);
}
