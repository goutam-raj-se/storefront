import { cn } from "@/lib/utils";
import { MESSAGE_STATUS } from "@/types";
import { AlertCircle, CheckCircle2, InfoIcon } from "lucide-react";

export const StatusMessage = ({ type, message }: { type: MESSAGE_STATUS; message: string }) => {
	const getIcon = () => {
		switch (type) {
			case MESSAGE_STATUS.SUCCESS:
				return <CheckCircle2 className="size-4 shrink-0" />;
			case MESSAGE_STATUS.ERROR:
				return <AlertCircle className="size-4 shrink-0" />;
			case MESSAGE_STATUS.INFO:
				return <InfoIcon className="size-4 shrink-0" />;
			default:
				return null;
		}
	};

	return (
		<div
			className={cn(
				"flex items-center gap-2 rounded-lg px-4 py-2.5 text-sm font-medium",
				type === MESSAGE_STATUS.SUCCESS
					? "bg-[var(--success)]/10 text-[var(--success)]"
					: type === MESSAGE_STATUS.ERROR
						? "bg-destructive/10 text-destructive"
						: "bg-[var(--info,theme(colors.blue.500))]/10 text-[var(--info,theme(colors.blue.600))]"
			)}
		>
			{getIcon()}
			<span>{message}</span>
		</div>
	);
};
