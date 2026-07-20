import Provider from "@/components/providers/query-client-provider";
import { ThemeProvider } from "@/components/providers/theme-provider";
import { Toaster } from "@/components/ui/sonner";
import { cn } from "@/lib/utils/class-names";
import "@/styles/globals.css";
import type { Metadata, Viewport } from "next";
import { JetBrains_Mono, Plus_Jakarta_Sans } from "next/font/google";

const plusJakartaSans = Plus_Jakarta_Sans({
	subsets: ["latin"],
	variable: "--font-plus-jakarta-sans",
});

const jetbrainsMono = JetBrains_Mono({
	subsets: ["latin"],
	variable: "--font-jetbrains-mono",
});

export const metadata: Metadata = {
	title: {
		default: "Storefront",
		template: "%s — Storefront",
	},
	description: "Shop physician-recommended products.",
};

export const viewport: Viewport = {
	width: "device-width",
	initialScale: 1,
};

export default function RootLayout({ children }: ChildProps) {
	return (
		<html lang="en" className={cn(plusJakartaSans.variable, jetbrainsMono.variable)} suppressHydrationWarning>
			<body>
				<Provider>
					<ThemeProvider attribute="class" defaultTheme="system" enableSystem={false} disableTransitionOnChange>
						{children}
						<Toaster theme="light" position="top-right" />
					</ThemeProvider>
				</Provider>
			</body>
		</html>
	);
}
