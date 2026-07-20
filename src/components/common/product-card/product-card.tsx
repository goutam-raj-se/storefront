import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils/class-names";
import Image from "next/image";
import Link from "next/link";

export interface Formulation {
	id: string;
	name: string;
	form: string;
	dosage: string;
	price: string;
	purity: string;
	image: string;
	tag?: string;
	/** Detail-page fields (optional — only required by /catalog/[id]) */
	category?: string;
	subtitle?: string;
	concentration?: string;
	casNumber?: string;
	molecularFormula?: string;
	description?: string;
	storage?: string;
	gallery?: string[];
}

interface ProductCardProps {
	formulation: Formulation;
	className?: string;
}

export default function ProductCard({ formulation, className }: ProductCardProps) {
	const { id, name, form, dosage, price, purity, image, tag } = formulation;

	return (
		<div
			className={cn(
				"relative mt-[110px] flex flex-col rounded-2xl border border-slate-900/10 bg-white drop-shadow-[0px_18px_25px_rgba(15,23,42,0.12)]",
				className
			)}
		>
			<div className="w-full py-[60px]">
				<Image
					src={image}
					alt={name}
					height={229}
					width={212}
					className="absolute top-[-110px] left-1/2 z-10 h-[229px] w-[212px] -translate-x-1/2 object-contain"
				/>
				{tag && (
					<span className="absolute top-3 right-3 z-10 rounded-full bg-slate-900 px-2.5 py-0.5 font-mono text-[8px] font-bold tracking-[0.864px] text-white uppercase">
						{tag}
					</span>
				)}
			</div>
			<div className="flex flex-col gap-4 p-5">
				<div className="flex flex-col gap-2.5">
					<div className="flex items-center justify-between">
						<span className="text-primary font-mono text-[10px] font-extrabold tracking-[0.48px] uppercase">
							{purity}
						</span>
						<span className="text-[10px] font-bold text-emerald-500 uppercase">✓ Verified</span>
						<Link
							href="/coa"
							className="relative z-20 border-b border-slate-600/60 font-mono text-[10px] font-extrabold text-slate-600/60 transition-opacity hover:opacity-100"
						>
							COA 🔬
						</Link>
					</div>

					<div className="flex flex-col gap-2">
						<div className="flex flex-col">
							<span className="text-[9px] font-extrabold tracking-[1.32px] text-slate-400 uppercase">{form}</span>
							<h3 className="text-xl font-bold tracking-[-0.464px] text-slate-900">
								<Link
									href={`/catalog/${id}`}
									className="hover:text-primary transition-colors after:absolute after:inset-0 after:z-10 after:content-['']"
								>
									{name}
								</Link>
							</h3>
						</div>
						<div className="flex items-center justify-between font-mono font-bold text-slate-900">
							<span className="text-sm">{dosage}</span>
							<span className="text-xl">{price}</span>
						</div>
					</div>
				</div>

				<Button className="relative z-20 h-auto w-full rounded-full py-3 text-xs font-bold tracking-[0.46px] uppercase">
					Add to cart
				</Button>
			</div>
		</div>
	);
}
