"use client";

import * as React from "react";
import { Label as LabelPrimitive } from "radix-ui";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "@/lib/utils/class-names";

const labelVariants = cva(
	"flex items-center gap-2 text-sm leading-none font-medium select-none group-data-[disabled=true]:pointer-events-none group-data-[disabled=true]:opacity-50 peer-disabled:cursor-not-allowed peer-disabled:opacity-50",
	{
		variants: {
			variant: {
				default: "",
				// small, subdued label used by the form-field wrapper
				muted: "text-[12px] font-normal text-slate-500",
				// emphasized label for prominent fields
				strong: "text-sm font-semibold text-foreground",
			},
		},
		defaultVariants: {
			variant: "default",
		},
	}
);

function Label({
	className,
	variant,
	...props
}: React.ComponentProps<typeof LabelPrimitive.Root> & VariantProps<typeof labelVariants>) {
	return <LabelPrimitive.Root data-slot="label" className={cn(labelVariants({ variant }), className)} {...props} />;
}

export { Label, labelVariants };
