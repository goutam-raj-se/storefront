export const uiKeys = {
	recentlyChangedRows: ["ui", "recentlyChangedRows"] as const,
};

export const physicianKeys = {
	status: ["physician", "status"] as const,
	clinicalProfile: ["physician", "clinical-profile"] as const,
};

export const addressKeys = {
	all: ["addresses"] as const,
	list: ["addresses", "list"] as const,
};

export const whiteLabelKeys = {
	profile: ["white-label", "profile"] as const,
};

export const catalogKeys = {
	all: ["catalog"] as const,
	list: (query?: string) => ["catalog", "list", query] as const,
	whiteLabel: ["catalog", "white-label"] as const,
	details: (id: string) => ["catalog", "details", id] as const,
};

export const cartKeys = {
	all: ["cart"] as const,
	appliedPromo: ["cart", "applied-promo"] as const,
};

export const productKeys = {
	all: ["products"] as const,
	list: ["products", "list"] as const,
	details: (id: string) => ["products", "details", id] as const,
};

export const customerKeys = {
	all: ["customers"] as const,
	list: (tab: string, query?: string) => ["customers", "list", tab, query] as const,
	counts: ["customers", "counts"] as const,
	summary: ["customers", "summary"] as const,
	details: (id: string) => ["customers", "details", id] as const,
	activity: (id: string, page: number, pageSize: number) => ["customers", "activity", id, page, pageSize] as const,
};

export const salesRepKeys = {
	all: ["sales-reps"] as const,
	list: () => ["sales-reps", "list"] as const,
};

export const shippingKeys = {
	all: ["shipping"] as const,
	methods: (addressId: string) => ["shipping", "methods", addressId] as const,
};
export const invitedUserKeys = {
	all: ["invited-users"] as const,
	list: (page: number, pageSize: number, search?: string) => ["invited-users", "list", page, pageSize, search] as const,
	details: (id: string) => ["invited-users", "details", id] as const,
};

export const promoKeys = {
	all: ["promos"] as const,
	list: () => ["promos", "list"] as const,
};

export const checkoutKeys = {
	all: ["checkout"] as const,
	quote: (shippingType: string) => ["checkout", "quote", shippingType] as const,
};

export const orderKeys = {
	all: ["order"] as const,
	stats: ["order", "stats"] as const,
	summary: (orderId: string) => ["order", "summary", orderId] as const,
	history: (page: number, pageSize: number) => ["order", "history", page, pageSize] as const,
};

export const adminOrderKeys = {
	all: ["admin-orders"] as const,
	list: (
		page: number,
		pageSize: number,
		statuses?: string,
		hasOpenException?: boolean,
		search?: string,
		paymentStatuses?: string,
		sortOrder?: string,
		sortBy?: string
	) =>
		[
			"admin-orders",
			"list",
			page,
			pageSize,
			statuses,
			hasOpenException,
			search,
			paymentStatuses,
			sortOrder,
			sortBy,
		] as const,
	details: (id: string) => ["admin-orders", "details", id] as const,
	shippingRates: (id: string, packaging?: string) => ["admin-orders", "shipping-rates", id, packaging] as const,
	labelTracking: (id: string) => ["admin-orders", "label-tracking", id] as const,
};

export const adminShippingKeys = {
	all: ["admin-shipping"] as const,
	carriers: ["admin-shipping", "carriers"] as const,
	track: (carrierCode: string, trackingNumber: string) =>
		["admin-shipping", "track", carrierCode, trackingNumber] as const,
};

export const salesRepCustomerKeys = {
	all: ["sales-rep-customers"] as const,
	list: (tab: string, query?: string) => ["sales-rep-customers", "list", tab, query] as const,
	counts: ["sales-rep-customers", "counts"] as const,
	summary: ["sales-rep-customers", "summary"] as const,
	details: (id: string) => ["sales-rep-customers", "details", id] as const,
};

export const patientKeys = {
	me: ["patient", "me"] as const,
};
