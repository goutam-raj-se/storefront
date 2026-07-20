// Deterministic formatters: a fixed locale + time zone keeps server-rendered
// output identical to the client and avoids React hydration mismatches.
const DATE_FORMATTER = new Intl.DateTimeFormat("en-US", {
	year: "numeric",
	month: "numeric",
	day: "numeric",
	timeZone: "UTC",
});

const TIME_FORMATTER = new Intl.DateTimeFormat("en-US", {
	hour: "2-digit",
	minute: "2-digit",
	timeZone: "UTC",
});

export function formatDate(value: string | number | Date): string {
	return DATE_FORMATTER.format(new Date(value));
}

export function formatTime(value: string | number | Date): string {
	return TIME_FORMATTER.format(new Date(value));
}

export function formatShortDate(value?: string) {
	if (!value) return "—";
	const date = new Date(value);
	return Number.isNaN(date.getTime())
		? "—"
		: date.toLocaleDateString(undefined, { year: "numeric", month: "short", day: "numeric" });
}
