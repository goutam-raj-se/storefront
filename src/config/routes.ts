export const routes = {
	home: "/",

	patient: {
		dashboard: "/dashboard",
	},
	typeForm: "https://form.typeform.com/to/wPs71EiW",
	suspend: "/suspend",

	physician: {
		dashboard: "/dashboard",
		catalog: "/catalog",
		catalogDetail: (id: string) => `/catalog/${id}`,
		cart: "/cart",
		checkout: "/checkout",
		checkoutPayment: "/checkout/payment",
		checkoutSuccess: "/checkout/success",
		orders: "/orders",
		ordersHistory: "/order-history",
		invoice: (orderId: string) => `/invoice/${orderId}`,
		coa: "/coa",
		settings: "/settings",
		whiteLabel: "/white-label",
	},

	auth: {
		signUp: "/signup",
		signIn: "/signin",
		register: "/register",
		invite: "/invite",
		setPassword: "/set-password",
		forgotPassword: "/forgot-password",
		otpLogin: "/otp-login",
		requestLoginOtp: "/request-login-otp",
		requestLoginMagicLink: "/request-login-magic-link",
		verifySignUpOtp: "/verify-signup-otp",
		verifyLoginOtp: "/verify-login-otp",
		mfaSetup: "/mfa/setup",
		mfaSetupVerify: "/mfa/setup/verify",
		mfaRecovery: "/mfa/recovery",
		mfaRecoveryCodes: "/mfa/recovery-codes",
		mfaVerify: "/mfa/verify",
		mfaIdentityVerify: "/mfa/identity/verify",
	},

	system: {
		signIn: "/system/signin",
		errorLogs: {
			generic: "/system/error-logs/generic",
			email: "/system/error-logs/email",
		},
	},

	superAdmin: {
		dashboard: "/super-admin/dashboard",
		companies: {
			list: "/super-admin/companies",
			invite: "/super-admin/invite-companies",
		},
		stripeTransactions: "/super-admin/stripe-transactions",
		stripeConnect: {
			vendors: "/super-admin/stripe-connect/vendors",
		},
	},

	admin: {
		dashboard: "/admin",
		subscriptions: "/admin/subscriptions",
		teams: "/admin/teams",
		teamMemberDetails: (id: string) => `/admin/teams/${id}`,
		customerManagement: {
			list: "/admin/customer-management",
			details: (id: string) => `/admin/customer-management/${id}`,
		},

		promoCodes: {
			list: "/admin/promo-codes",
		},

		products: {
			list: "/admin/products",
			create: "/admin/products/create",
			details: (id: string) => `/admin/products/${id}`,
			edit: (id: string) => `/admin/products/${id}/edit`,
		},

		company: {
			details: (id: string) => `/admin/dashboard?companyRef=${id}`,
		},

		stripeConnect: {
			main: "/admin/stripe-connect",
			overview: (id: string) => `/admin/stripe-connect/${id}`,
			accountSession: (id: string) => `/admin/stripe-connect/${id}`,
			transferredVendorTransactions: "/admin/stripe-connect/transferred-vendor-transactions",
			allVendorTransactions: "/admin/stripe-connect/all-vendor-transactions",
			productList: "/admin/stripe-connect/product-list",
		},

		stripePayment: {
			main: "/admin/stripe-payment",
			productList: "/admin/stripe-payment/product-list",
			transactions: "/admin/stripe-payment/transactions",
			createProduct: "/admin/stripe-payment/create-product",
			coupons: {
				edit: (id: string) => `/admin/stripe-payment/coupons/${id}`,
				list: "/admin/stripe-payment/coupons",
				create: "/admin/stripe-payment/coupons/create-coupon",
				promotionCodes: (id: string) => `/admin/stripe-payment/coupons/${id}/promotion-codes`,
				createPromotionCode: (id: string) =>
					`/admin/stripe-payment/coupons/${id}/promotion-codes/create-promotion-code`,
			},
		},

		cards: {
			list: "/admin/cards",
			add: "/admin/cards/create",
		},

		chat: "/admin/chat",
		queries: "/admin/queries",
	},

	user: {
		dashboard: "/user/dashboard",

		products: {
			list: "/user/products",
			details: (id: string) => `/user/products/${id}`,
		},

		orders: "/user/orders",

		stripeConnect: {
			main: "/user/stripe-connect",
			productList: "/user/stripe-connect/product-list",
			orders: "/user/stripe-connect/orders",
			payment: (id: string) => `/user/stripe-connect/product-list/${id}`,
		},

		stripePayment: {
			main: "/user/stripe-payment",
			productList: "/user/stripe-payment/product-list",
			checkout: (id: string) => `/user/stripe-payment/product-list/${id}`,
			pastOrders: "/user/stripe-payment/past-orders",
			paymentStatus: (id: string) => `/user/stripe-payment/payment-status?session_id=${id}`,
			orders: "/user/stripe-payment/orders",
		},

		chat: "/user/chat",
	},

	salesRep: {
		customers: {
			list: "/sales-rep/customers",
			details: (id: string) => `/sales-rep/customers/${id}`,
		},
		settings: "/sales-rep/settings",
	},

	profile: {
		dashboard: "/profile",
		settings: "/profile/profile-settings",
		company: "/profile/profile-settings/company",
		changePassword: "/profile/profile-settings/password",
		faqs: "/profile/profile-settings/faqs",
		contactUs: "/profile/profile-settings/contact-us",
		notifications: "/profile/profile-settings/notifications",
		help: "/profile/profile-settings/help",
		previousQueries: "/profile/profile-settings/contact-us/queries",
	},
};
