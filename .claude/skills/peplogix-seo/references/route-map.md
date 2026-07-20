# Peplogix 2.0 — Route Map (exact copy)

Source of truth for every meta title, meta description, H1, and indexing rule.
Copy strings EXACTLY — character for character. Do not paraphrase or "improve" them.

---

## §public — Public website (indexed, in sitemap)

| Route               | Meta title (exact)                                                       | H1 (exact)                                           | Robots      |
| ------------------- | ------------------------------------------------------------------------ | ---------------------------------------------------- | ----------- |
| `/`                 | `Peplogix — Physician-Grade Peptide Injectables for Verified Clinicians` | `Peptide therapy, prescribed by real doctors.`       | index       |
| `/about`            | `About Peplogix — Pharmaceutical-Grade Peptides for U.S. Physicians`     | `A new standard for peptide medicine.`               | index       |
| `/how-it-works`     | `How Peplogix Works — Physician Onboarding to Procurement`               | `From application to your first order.`              | index       |
| `/custom-branding`  | `White-Label Peptide Injectables — Private Label Program \| Peplogix`    | `Private label peptide solutions for your practice.` | index       |
| `/contact`          | `Contact Peplogix — Get in Touch with Our Clinical Team`                 | `Get in touch.`                                      | index       |
| `/register`         | `Apply for Physician Access — Peplogix`                                  | `Apply for physician access.`                        | index       |
| `/register/success` | `Application Received — Peplogix`                                        | `Your application is on its way.`                    | **noindex** |
| `/privacy`          | `Privacy Policy — Peplogix`                                              | `Privacy Policy`                                     | index       |
| `/terms`            | `Terms and Conditions — Peplogix`                                        | `Terms and Conditions`                               | index       |
| `/cookie-policy`    | `Cookie Policy — Peplogix`                                               | `Cookie Policy`                                      | index       |
| `/eula`             | `End User License Agreement — Peplogix`                                  | `End User License Agreement`                         | index       |
| `/return-policy`    | `Return Policy — Peplogix`                                               | `Return Policy`                                      | index       |

Legal pages (`/privacy`, `/terms`, `/cookie-policy`, `/eula`, `/return-policy`) render content fetched from
Termly (`src/module/legal/`). Their H1 is rendered by the page template; the
Termly document's own `<h1>` is stripped during sanitization so exactly one H1
exists. Body copy comes from Termly and is not governed by this file.

### Meta descriptions (exact, one per route)

- `/` — `Peplogix is a physician-gated procurement platform for pharmaceutical-grade peptide injectables. Apply to access batch-verified products and COA documentation.`
- `/about` — `Peplogix manufactures and distributes pharmaceutical-grade peptide injectables exclusively to verified U.S. physicians. Learn about our standards and mission.`
- `/how-it-works` — `See how Peplogix works — from physician verification and onboarding through gated catalog access, ordering, and batch-level COA documentation.`
- `/custom-branding` — `Peplogix offers private-label peptide injectable programs for practices and distributors. Submit an inquiry to discuss product selection and branding.`
- `/contact` — `Reach the Peplogix team for questions about physician registration, white-label programs, or product information.`
- `/register` — `Apply to join Peplogix as a verified physician. Submit your NPI, medical license, and practice details to access our gated procurement platform.`

- `/privacy` — `Read the Peplogix privacy policy to learn how we collect, use, and protect personal information across our physician procurement platform and services.`
- `/terms` — `Review the Peplogix terms and conditions governing use of our website, physician ordering platform, products, and related services in the United States.`
- `/cookie-policy` — `Learn how Peplogix uses cookies and similar technologies, what they do, and how you can manage your cookie preferences when using our website.`
- `/eula` — `Review the Peplogix end user license agreement governing your use of our software, physician procurement platform, and related digital services.`
- `/return-policy` — `Review the Peplogix return policy, including eligibility requirements, timelines, and how to request a return or refund for orders placed on our platform.`

`/register/success` needs no description (noindex), only the title + robots noindex.

---

## §physician — Authenticated physician routes (noindex, nofollow)

All gated behind auth (401 redirect when unauthenticated). Meta robots noindex is a
required second layer regardless.

| Route               | Meta title                            | Note                                                                                                                                        |
| ------------------- | ------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------- |
| `/dashboard`        | `Dashboard — Peplogix`                |                                                                                                                                             |
| `/catalog`          | `Catalog — Peplogix`                  | Plan title: "Product Catalog — Peplogix"; via template use `title: { absolute: "Product Catalog — Peplogix" }` or plain `"Product Catalog"` |
| `/catalog/[id]`     | `{Product Name} — Peplogix`           | Dynamic. Fallback: `Product` → renders `Product — Peplogix`. Never `undefined`.                                                             |
| `/cart`             | `Cart — Peplogix`                     |                                                                                                                                             |
| `/checkout`         | `Checkout — Peplogix`                 |                                                                                                                                             |
| `/checkout/success` | `Order Confirmed — Peplogix`          |                                                                                                                                             |
| `/orders`           | `My Orders — Peplogix`                |                                                                                                                                             |
| `/invoice`          | `Invoices — Peplogix`                 |                                                                                                                                             |
| `/coa`              | `Certificates of Analysis — Peplogix` |                                                                                                                                             |
| `/research/[id]`    | `{Research Title} — Peplogix`         | Dynamic. Fallback: `Research`. See §future-research.                                                                                        |
| `/settings`         | `Settings — Peplogix`                 |                                                                                                                                             |

### §future-research — architectural note for /research/[id]

Currently gated + noindex. Do NOT hard-couple research pages to the auth layer
(e.g., avoid burying them so deep in an auth-only route group that extraction is
painful). Publicly surfaced research is the project's most likely future organic
acquisition channel. Keep the page component and data fetching separable from auth
so the gate can be lifted later without a rewrite. MVP behaviour stays gated.

---

## §sales-rep — Sales representative routes (noindex + robots.txt block)

| Route                       | Meta title                | Note                                                                                |
| --------------------------- | ------------------------- | ----------------------------------------------------------------------------------- |
| `/sales-rep`                | `Sales — Peplogix`        |                                                                                     |
| `/sales-rep/customers`      | `My Customers — Peplogix` |                                                                                     |
| `/sales-rep/customers/[id]` | `Customer — Peplogix`     | **Never** put the customer's real name in the title. Static title, no dynamic data. |

---

## §admin — Admin routes (noindex + robots.txt block)

Every `/admin/**` route uses the single static title `Admin — Peplogix`. Uniformly
noindex. `/admin/login` must never appear in any sitemap, footer, navigation, or
public link — discoverable only by direct URL.

Full tree: `/admin`, `/admin/login`, `/admin/customers`, `/admin/customer-management`,
`/admin/customer-management/[id]`, `/admin/inventory`, `/admin/orders`,
`/admin/orders/[id]`, `/admin/physicians`, `/admin/products`, `/admin/products/create`,
`/admin/products/[id]`, `/admin/reports`, `/admin/sales-tracking`,
`/admin/sales-tracking/[id]`, `/admin/teams`, `/admin/teams/[id]`, `/admin/settings`.

---

## §robots — src/app/robots.ts (exact)

```ts
import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
	return {
		rules: {
			userAgent: "*",
			allow: "/",
			disallow: [
				"/dashboard/",
				"/catalog/",
				"/cart",
				"/checkout/",
				"/orders",
				"/invoice",
				"/coa",
				"/research/",
				"/settings",
				"/sales-rep/",
				"/admin/",
			],
		},
		sitemap: "https://peplogix.com/sitemap.xml",
	};
}
```

---

## §sitemap — src/app/sitemap.ts (exact — 11 URLs only)

```ts
import type { MetadataRoute } from "next";

const BASE = "https://peplogix.com";

export default function sitemap(): MetadataRoute.Sitemap {
	return [
		"",
		"/about",
		"/how-it-works",
		"/custom-branding",
		"/contact",
		"/register",
		"/privacy",
		"/terms",
		"/cookie-policy",
		"/eula",
		"/return-policy",
	].map((path) => ({
		url: `${BASE}${path}`,
		lastModified: new Date(),
	}));
}
```

Never include `/register/success`, gated, sales-rep, or admin routes.
After adding any new public page: add it here, add to robots allow logic if needed,
and remind the user to re-submit the sitemap in Google Search Console.
