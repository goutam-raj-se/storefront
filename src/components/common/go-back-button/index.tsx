import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils/class-names";
import { ArrowLeft } from "lucide-react";

interface GoBackButtonProps {
	onClick?: () => void;
	label?: string;
	className?: string;
}

const GoBackButton = ({ onClick, label = "Go Back", className = "" }: GoBackButtonProps) => {
	return (
		<Button
			type="button"
			variant="default"
			onClick={onClick}
			className={cn("px-0 text-base leading-6 font-medium text-gray-700", className)}
			data-testid="go-back-button"
		>
			<ArrowLeft size={20} />
			{label}
		</Button>
	);
};

export default GoBackButton;
