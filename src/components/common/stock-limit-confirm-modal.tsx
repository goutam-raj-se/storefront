"use client";

import {
	AlertDialog,
	AlertDialogAction,
	AlertDialogCancel,
	AlertDialogContent,
	AlertDialogDescription,
	AlertDialogFooter,
	AlertDialogHeader,
	AlertDialogTitle,
} from "@/components/ui/alert-dialog";

export interface StockShortage {
	/** Variant strength (e.g. "5mg"); omitted for a single-product shortage. */
	label?: string;
	availableStock: number;
	requestedQty: number;
}

interface StockLimitConfirmModalProps {
	open: boolean;
	onOpenChange: (open: boolean) => void;
	shortages: StockShortage[];
	onConfirm: () => void;
}

export default function StockLimitConfirmModal({
	open,
	onOpenChange,
	shortages,
	onConfirm,
}: StockLimitConfirmModalProps) {
	const single = shortages.length === 1 && !shortages[0]?.label ? shortages[0] : null;

	return (
		<AlertDialog open={open} onOpenChange={onOpenChange}>
			<AlertDialogContent>
				<AlertDialogHeader>
					<AlertDialogTitle>Limited stock available</AlertDialogTitle>
					<AlertDialogDescription className="text-foreground/80">
						{single ? (
							<>
								You entered {single.requestedQty}, but we only have {single.availableStock} in stock. Do you want to add{" "}
								{single.availableStock} to your cart instead?
							</>
						) : (
							<>Some strengths exceed available stock. Do you want to add the maximum available instead?</>
						)}
					</AlertDialogDescription>
					{!single && (
						<ul className="text-foreground/80 mt-2 flex w-full flex-col gap-1 text-left text-sm">
							{shortages.map((shortage) => (
								<li key={shortage.label ?? "product"}>
									<span className="text-foreground font-semibold">{shortage.label}</span>
									{shortage.availableStock > 0 ? (
										<>
											{" "}
											— {shortage.availableStock} available (you entered {shortage.requestedQty})
										</>
									) : (
										<> — out of stock, will not be added</>
									)}
								</li>
							))}
						</ul>
					)}
				</AlertDialogHeader>
				<AlertDialogFooter>
					<AlertDialogCancel>Cancel</AlertDialogCancel>
					<AlertDialogAction onClick={onConfirm}>
						{single ? `Add ${single.availableStock} instead` : "Add available quantities"}
					</AlertDialogAction>
				</AlertDialogFooter>
			</AlertDialogContent>
		</AlertDialog>
	);
}
