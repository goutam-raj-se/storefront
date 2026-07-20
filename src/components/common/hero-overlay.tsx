import Image from "next/image";

// Full-bleed hero image with a left-to-right background wash — the backdrop
// every auth card floats over (mirrors the Peplogix apply page).
export default function HeroOverlay() {
	return (
		<>
			<Image
				src="/images/png/hero-main.png"
				alt=""
				fill
				priority
				className="pointer-events-none object-cover object-right"
				aria-hidden
			/>
			<div className="from-background via-background/40 pointer-events-none absolute inset-0 bg-gradient-to-r from-35% via-65% to-transparent" />
		</>
	);
}
