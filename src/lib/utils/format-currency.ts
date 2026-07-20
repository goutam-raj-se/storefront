// Fixed locale keeps server-rendered output identical to the client (same
// reasoning as format-date.ts) and avoids React hydration mismatches.
const CURRENCY_FORMATTER = new Intl.NumberFormat("en-US", {
	style: "currency",
	currency: "USD",
});

/** Format an amount as USD with cents, e.g. 1234.5 → "$1,234.50". Nullish → "$0.00". */
export function formatCurrency(value?: number | null): string {
	return CURRENCY_FORMATTER.format(value ?? 0);
}

/** Format an amount as USD with configurable precision (defaults to whole dollars, e.g. "$1,235"). */
export function formatUsd(value: number, fractionDigits = 0): string {
	return `$${value.toLocaleString("en-US", {
		minimumFractionDigits: fractionDigits,
		maximumFractionDigits: fractionDigits,
	})}`;
}
