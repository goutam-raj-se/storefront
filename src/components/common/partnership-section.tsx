import Image from "next/image";
import Link from "next/link";

import SectionContainer from "@/components/common/section-container";
import SectionLabel from "@/components/common/section-label";
import SplitLayout from "@/components/common/split-layout";
import { Button } from "@/components/ui/button";
import { routes } from "@/config/routes";

export default function PartnershipSection() {
	return (
		<SectionContainer className="bg-background scroll-mt-24" id="growth-partners">
			<SplitLayout ratio="wide-end" align="stretch">
				<div className="order-2 flex flex-col lg:order-1">
					<div className="mb-5 flex flex-col gap-2">
						<SectionLabel color="primary">Partnership</SectionLabel>
						<h2 className="text-foreground text-headline">Become a PeplogixMD Partner</h2>
					</div>
					<div className="mb-7 space-y-3">
						<PartnerDescText text="PeplogixMD is a physician-gated platform built to connect qualified healthcare providers with high-quality, U.S.-manufactured peptide products." />
						<PartnerDescText text="We're looking for partners who understand the healthcare space, care about doing this right, and want to help qualified physicians access a platform built around verification, trust, and responsible dispensing." />
						<PartnerDescText text="Partners who are a good fit earn commissions on eligible physician orders." />
					</div>
					<Button
						asChild
						variant="outline"
						size="lg"
						className="self-start font-mono text-[12px] font-bold tracking-[0.04em] uppercase"
					>
						<Link href={routes.typeForm} target="_blank">
							Become a Partner &rarr;
						</Link>
					</Button>
				</div>

				<div className="border-border relative order-1 aspect-[3/2] w-full overflow-hidden rounded-[32px] border shadow-[0_20px_50px_rgba(0,0,0,0.1)] lg:order-2 lg:aspect-auto lg:min-h-[400px]">
					<Image
						src="/images/png/partners-hero.png"
						alt="Clinical Laboratory"
						fill
						className="object-cover object-[32%_center] lg:object-[36%_center]"
						sizes="(max-width: 1024px) 100vw, 660px"
					/>
				</div>
			</SplitLayout>
		</SectionContainer>
	);
}

const PartnerDescText = ({ text }: { text: string }) => {
	return <p className="text-body text-base leading-relaxed font-normal">{text}</p>;
};
