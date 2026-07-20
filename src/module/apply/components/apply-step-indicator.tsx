import { Check } from "lucide-react";

import { cn } from "@/lib/utils/class-names";
import { StepStatus } from "@/module/apply/types";

const STEPS = [{ number: 1 }, { number: 2 }] as const;

interface ApplyStepIndicatorProps {
	currentStep: number;
	className?: string;
}

interface StepDotProps {
	stepNumber: number;
	status: StepStatus;
}

function StepDot({ stepNumber, status }: StepDotProps) {
	switch (status) {
		case StepStatus.Completed:
			return (
				<div className="bg-primary flex size-7 shrink-0 items-center justify-center rounded-full shadow-[0_4px_12px_-2px_rgba(249,115,22,0.4)]">
					<Check className="size-3.5 text-white" strokeWidth={3} />
				</div>
			);
		case StepStatus.Current:
			return (
				<div className="flex size-7 shrink-0 items-center justify-center rounded-full border-2 border-slate-900 bg-white">
					<span className="text-[12px] leading-none font-medium text-slate-900">{stepNumber}</span>
				</div>
			);
		default:
			return (
				<div className="flex size-7 shrink-0 items-center justify-center rounded-full border border-slate-200 bg-white">
					<span className="text-[12px] leading-none font-medium text-slate-900/40">{stepNumber}</span>
				</div>
			);
	}
}

export default function ApplyStepIndicator({ currentStep, className }: ApplyStepIndicatorProps) {
	return (
		<div className={cn("flex w-full items-center", className)}>
			{STEPS.map((step, index) => {
				const status =
					step.number < currentStep
						? StepStatus.Completed
						: step.number === currentStep
							? StepStatus.Current
							: StepStatus.Pending;
				const isLast = index === STEPS.length - 1;

				return (
					<div key={step.number} className={cn("flex items-center", !isLast && "flex-1")}>
						<StepDot stepNumber={step.number} status={status} />
						{!isLast && (
							<div
								className={cn(
									"h-px flex-1 transition-colors duration-300",
									step.number < currentStep ? "bg-primary" : "bg-slate-200"
								)}
							/>
						)}
					</div>
				);
			})}
		</div>
	);
}
