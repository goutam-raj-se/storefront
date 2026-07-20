"use client";

import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { cn } from "@/lib/utils";
import { useModalStore } from "@/store/use-modal-store";
import { useCallback, useRef } from "react";

interface ModalProps {
	modalId: string;
	children: React.ReactNode;
	className?: string;
	titleClassName?: string;
	width?: string;
	title?: string;
	onClose?: () => void;
}

export function Modal({
	modalId,
	children,
	className,
	titleClassName,
	width = "max-w-3xl",
	title,
	onClose,
}: ModalProps) {
	const dialogRef = useRef<HTMLDivElement>(null);
	const { isOpen, closeModal } = useModalStore();

	const handleOpenChange = useCallback(
		(open: boolean) => {
			if (!open) {
				onClose?.();
				closeModal(modalId);
			}
		},
		[closeModal, modalId, onClose]
	);

	const isModalOpen = isOpen(modalId);

	return (
		<Dialog open={isModalOpen} onOpenChange={handleOpenChange}>
			<DialogContent
				aria-hidden="false"
				ref={dialogRef}
				className={cn(
					"scroll max-h-[90vh] w-[96%] gap-0 overflow-y-auto !rounded-[20px] !bg-white",
					// Mobile: slide-up bottom sheet
					"max-sm:!top-auto max-sm:!right-0 max-sm:!bottom-0 max-sm:!left-0",
					"max-sm:!translate-x-0 max-sm:!translate-y-0",
					"max-sm:max-h-[85vh] max-sm:!w-full max-sm:!max-w-none max-sm:!rounded-b-none",
					className,
					width
				)}
			>
				{/* Drag handle — mobile only */}
				<div className="bg-between-surface mx-auto mt-2.5 mb-1 hidden h-1 w-9 rounded-full" />

				<DialogHeader className="w-full space-y-0 px-0 pt-0 pb-0">
					{/*
					 ** This hidden title is for accessibility purposes
					 ** Because the second title is not always available while the content is loading, a warning appears when the dialog title is missing from the DOM. To prevent this warning, an additional title is rendered as a fallback and hidden from visual users.
					 */}
					<DialogTitle className="hidden">Modal Header</DialogTitle>
					{title && (
						<DialogTitle
							className={cn(
								"font-dm-sans text-between-text-primary mb-3 pr-10 text-left text-[18px] leading-[1.3] font-semibold break-words whitespace-normal",
								titleClassName
							)}
						>
							{title}
						</DialogTitle>
					)}
				</DialogHeader>
				{/* this is here only for passing next.js warning error related to missing DialogDescription */}
				<DialogDescription className="hidden">description</DialogDescription>
				<div>{children}</div>
			</DialogContent>
		</Dialog>
	);
}
