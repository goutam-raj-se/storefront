import { defineConfig } from "vitest/config";
import path from "path";
import react from "@vitejs/plugin-react";
import tsconfigPaths from "vite-tsconfig-paths";
import magicalSvg from "vite-plugin-magical-svg";

export default defineConfig({
	plugins: [
		react(),
		tsconfigPaths(),
		magicalSvg({
			target: "react",
		}),
	],
	test: {
		environment: "jsdom",
		globals: true,
		setupFiles: ["./src/tests/vitest.setup.ts"],
		deps: {},
		include: ["src/**/*.{test,spec}.{js,mjs,cjs,ts,mts,cts,jsx,tsx}"],
	},
	resolve: {
		alias: {
			"@": path.resolve(__dirname, "./src"),
		},
	},
});
