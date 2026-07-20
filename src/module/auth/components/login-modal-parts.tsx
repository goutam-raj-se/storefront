import { StorefrontLogo } from "@/components/common/brand-logo";

export function ModalLogo() {
	return (
		<div className="flex justify-center">
			<StorefrontLogo />
		</div>
	);
}

interface FieldLabelProps {
	htmlFor: string;
	children: React.ReactNode;
	right?: React.ReactNode;
}

export function FieldLabel({ htmlFor, children, right }: FieldLabelProps) {
	return (
		<div className="flex items-center justify-between">
			<label htmlFor={htmlFor} className="text-[10px] font-bold tracking-[1.5px] text-slate-600 uppercase">
				{children}
			</label>
			{right}
		</div>
	);
}

export function BackToLogin({ onBack }: { onBack: () => void }) {
	return (
		<button
			type="button"
			onClick={onBack}
			className="hover:text-foreground cursor-pointer text-center text-[11px] font-bold tracking-[1.5px] text-slate-500 uppercase transition-colors"
		>
			← Back to Login
		</button>
	);
}
