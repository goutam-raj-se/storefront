export type StockStatus = "In Stock" | "Low Stock" | "Out of Stock";

export const LOW_STOCK_THRESHOLD = 20;

export function getStockStatus(stockLevel: number): StockStatus {
	if (stockLevel <= 0) return "Out of Stock";
	if (stockLevel <= LOW_STOCK_THRESHOLD) return "Low Stock";
	return "In Stock";
}

export function isOutOfStock(stockLevel?: number): boolean {
	return (stockLevel ?? 0) <= 0;
}

export const STOCK_STATUS_BADGE_CLASSES: Record<StockStatus, string> = {
	"In Stock": "bg-[var(--success)]/10 text-[var(--success)]",
	"Low Stock": "bg-[var(--warning)]/10 text-[var(--warning)]",
	"Out of Stock": "bg-destructive/10 text-destructive",
};
