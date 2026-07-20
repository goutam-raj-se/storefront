import { cva, type VariantProps } from "class-variance-authority";
import * as React from "react";

import { cn } from "@/lib/utils/class-names";

const inputVariants = cva(
	"w-full min-w-0 outline-none transition-colors disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50 file:inline-flex file:border-0 file:bg-transparent file:text-sm file:font-medium file:text-foreground",
	{
		variants: {
			variant: {
				default:
					"h-9 rounded-4xl border border-input bg-input/30 px-3 py-1 text-base placeholder:text-muted-foreground focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50 aria-invalid:border-destructive aria-invalid:ring-[3px] aria-invalid:ring-destructive/20 md:text-sm dark:aria-invalid:border-destructive/50 dark:aria-invalid:ring-destructive/40 file:h-7",
				outline:
					"h-9 rounded-md border border-input bg-transparent px-3 py-1 text-sm placeholder:text-muted-foreground focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50 aria-invalid:border-destructive aria-invalid:ring-[3px] aria-invalid:ring-destructive/20 md:text-sm dark:aria-invalid:border-destructive/50 dark:aria-invalid:ring-destructive/40 file:h-7",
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

export interface InputProps extends React.ComponentProps<"input">, VariantProps<typeof inputVariants> {}

function Input({ className, type, variant, ...props }: InputProps) {
	return <input type={type} data-slot="input" className={cn(inputVariants({ variant }), className)} {...props} />;
}

export { Input, inputVariants };
