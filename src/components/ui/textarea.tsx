import { cva, type VariantProps } from "class-variance-authority";
import * as React from "react";

import { cn } from "@/lib/utils/class-names";

const textareaVariants = cva(
	"flex field-sizing-content min-h-16 w-full resize-none transition-colors outline-none disabled:cursor-not-allowed disabled:opacity-50",
	{
		variants: {
			variant: {
				default:
					"rounded-xl border border-input bg-input/30 px-3 py-3 text-base placeholder:text-muted-foreground focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50 aria-invalid:border-destructive aria-invalid:ring-[3px] aria-invalid:ring-destructive/20 md:text-sm dark:aria-invalid:border-destructive/50 dark:aria-invalid:ring-destructive/40",
				outline:
					"rounded-md border border-input bg-transparent px-3 py-3 text-sm placeholder:text-muted-foreground focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50 aria-invalid:border-destructive aria-invalid:ring-[3px] aria-invalid:ring-destructive/20 dark:aria-invalid:border-destructive/50 dark:aria-invalid:ring-destructive/40",
				solid:
					"rounded-lg border border-white/[0.08] bg-white/[0.04] px-3 py-2 text-[0.9rem] text-white transition-all outline-none [--autofill-foreground:var(--color-white)] placeholder:text-white/40 focus:border-primary focus:bg-white/[0.06]",
				card: "rounded-[10px] border border-slate-900/10 bg-card px-4 py-3.75 text-[14.72px] font-normal text-foreground placeholder:text-slate-400 focus:ring-2 focus:ring-ring",
			},
		},
		defaultVariants: {
			variant: "default",
		},
	}
);

export interface TextareaProps extends React.ComponentProps<"textarea">, VariantProps<typeof textareaVariants> {}

function Textarea({ className, variant, ...props }: TextareaProps) {
	return <textarea data-slot="textarea" className={cn(textareaVariants({ variant }), className)} {...props} />;
}

export { Textarea, textareaVariants };
