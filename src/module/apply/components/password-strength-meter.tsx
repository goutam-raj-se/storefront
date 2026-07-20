import { cn } from "@/lib/utils/class-names";
import type { PasswordStrengthResult } from "@/lib/utils/password-strength";
import { PASSWORD_STRENGTH_LEVELS, PASSWORD_STRENGTH_SEGMENT_COUNT } from "@/module/apply/utils/constants";

interface PasswordStrengthMeterProps {
	strength: PasswordStrengthResult | null;
	className?: string;
}

export default function PasswordStrengthMeter({ strength, className }: PasswordStrengthMeterProps) {
	if (!strength) return null;

	const level =
		PASSWORD_STRENGTH_LEVELS[strength.score] ?? PASSWORD_STRENGTH_LEVELS[PASSWORD_STRENGTH_LEVELS.length - 1]!;
	const filledSegments = Math.max(strength.score, 1);
	const feedbackMessage = strength.warning ?? strength.suggestions[0];

	return (
		<div className={cn("flex flex-col gap-1.5 pt-1", className)}>
			<div className="flex items-center gap-2">
				<div className="flex flex-1 gap-1">
					{Array.from({ length: PASSWORD_STRENGTH_SEGMENT_COUNT }, (_, segmentIndex) => (
						<div
							key={segmentIndex}
							className={cn(
								"h-1.5 flex-1 origin-center rounded-full transition-all duration-300",
								segmentIndex < filledSegments ? cn(level.barClass, "scale-y-100") : "scale-y-75 bg-slate-200"
							)}
						/>
					))}
				</div>
				<span className={cn("text-[11px] font-semibold tracking-wide", level.textClass)}>{level.label}</span>
			</div>
			{!strength.isStrong && feedbackMessage && <p className="text-[11px] text-slate-500">{feedbackMessage}</p>}
		</div>
	);
}
