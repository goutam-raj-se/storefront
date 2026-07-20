/** Strips every non-digit character so quantity inputs only ever hold digits. */
export function sanitizeQuantityInput(raw: string): string {
	return raw.replace(/\D/g, "");
}

/** Parses a sanitized quantity string; returns null when empty or unparsable. */
export function parseQuantityInput(raw: string): number | null {
	const digits = sanitizeQuantityInput(raw);
	if (digits === "") return null;
	const parsed = parseInt(digits, 10);
	return Number.isNaN(parsed) ? null : parsed;
}
