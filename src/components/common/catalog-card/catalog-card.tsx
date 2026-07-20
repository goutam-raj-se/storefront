import { cn } from "@/lib/utils";
import Image from "next/image";
import Link from "next/link";

interface CatalogCardProps {
	className?: string;
	id: string;
	name: string;
	price: string;
	imageSrc: string;
	purity?: string;
	badge?: string;
	href?: string;
	onActivate?: () => void;
}

export default function CatalogCard({
	className,
	name,
	price,
	imageSrc,
	purity = "99% PURITY",
	badge,
	href,
	onActivate,
}: CatalogCardProps) {
	return (
		<div
			className={cn(
				"group bg-card hover:border-primary relative mt-[60px] flex flex-col items-center rounded-2xl border border-slate-900/10 p-3 text-center shadow-[0_10px_30px_rgba(0,0,0,0.05)] transition-all duration-300 hover:-translate-y-2 hover:shadow-[0_20px_40px_rgba(0,0,0,0.08)]",
				className
			)}
		>
			{badge && (
				<span className="absolute top-3 right-3 z-10 rounded-lg bg-slate-900 px-2.5 py-1 font-mono text-[9.6px] font-extrabold tracking-[0.1em] text-white uppercase shadow-[0_4px_10px_rgba(0,0,0,0.15)]">
					{badge}
				</span>
			)}

			{/* Floating vial — 180×200, pulled 60px above the card body */}
			<div className="relative z-[5] -mt-[60px] mb-1 flex h-[200px] w-[180px] items-center justify-center">
				<div className="bg-primary absolute h-[140px] w-[140px] rounded-full opacity-[0.08] blur-[25px] transition-all duration-300 group-hover:scale-[1.3] group-hover:opacity-[0.2]" />
				<Image
					src={imageSrc}
					alt={name}
					width={180}
					height={200}
					className="relative z-[2] h-full w-full object-contain drop-shadow-[0_10px_20px_rgba(0,0,0,0.1)] transition-all duration-300 group-hover:-translate-y-[3px] group-hover:scale-110"
				/>
			</div>

			<div className="flex w-full flex-col">
				{/* Verification row */}
				<div className="my-2 flex flex-col items-start">
					<span className="text-primary font-mono text-[8.8px] font-extrabold tracking-[0.05em] uppercase">
						{purity}
					</span>
					<span className="text-[8px] font-bold text-emerald-500 uppercase">✓ Verified</span>
				</div>

				{/* Name + price */}
				<div className="mb-2 flex w-full items-start justify-between gap-3 text-left">
					<h3 className="text-foreground text-[20px] leading-[1.2] font-bold tracking-[-0.01em]">
						{href ? (
							<Link
								href={href}
								className="hover:text-primary transition-colors after:absolute after:inset-0 after:z-10 after:content-['']"
							>
								{name}
							</Link>
						) : onActivate ? (
							<button
								type="button"
								onClick={onActivate}
								className="hover:text-primary cursor-pointer text-left transition-colors after:absolute after:inset-0 after:z-10 after:content-['']"
							>
								{name}
							</button>
						) : (
							<span className="cursor-default">{name}</span>
						)}
					</h3>
					<span className="text-foreground shrink-0 font-mono text-[18.4px] font-bold blur-sm">{price}</span>
				</div>

				{/* CTA — presentational; the stretched name link drives navigation */}
				<span className="bg-primary text-primary-foreground mt-3 block self-center rounded-lg px-3 py-1.5 text-xs font-semibold transition-all group-hover:brightness-110">
					View Details →
				</span>
			</div>
		</div>
	);
}
