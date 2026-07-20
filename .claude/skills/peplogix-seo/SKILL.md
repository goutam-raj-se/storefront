---
name: peplogix-seo
description: Apply the Peplogix 2.0 SEO Route Plan to Next.js App Router pages. Use this skill EVERY time you create a new page/route, modify an existing page, add a layout, or touch anything under src/app in the Peplogix (logixmd-frontend) project — even if the user doesn't mention SEO. Also use it whenever the user mentions SEO, metadata, meta titles, meta descriptions, H1s, robots, noindex, sitemap, canonical URLs, or Google Search Console for this project. Every route must comply with this plan; creating or editing a page without consulting this skill is a defect.
---

# Peplogix SEO Route Plan

This skill encodes the SEO configuration for every route in the Peplogix 2.0 platform
(Next.js App Router, `src/app`). It is derived from the official "SEO Route Plan" doc
and the CourseCrack SEO audit. Apply it when:

1. **Creating a new page** → add the correct metadata block for its tier before finishing.
2. **Editing an existing page** → audit its current SEO against this plan and fix any drift.
3. **User asks an SEO question** → answer from this plan, not general SEO advice.

The exact per-route copy (meta titles, descriptions, H1s) lives in
`references/route-map.md`. **Read that file whenever you touch a public page or need
the exact title/description for any route.** The rules below apply to all routes.

---

## Step 0 — Classify the route into a tier

Every route belongs to exactly one tier. Determine the tier FIRST; it dictates everything else.

| Tier                  | Routes                                                                                                                                             | Indexing            | Sitemap     | robots.txt |
| --------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------- | ----------- | ---------- |
| **Public**            | `/`, `/about`, `/how-it-works`, `/custom-branding`, `/contact`, `/register`                                                                        | `index`             | ✅ included | allowed    |
| **Public, thin**      | `/register/success` (and any future success/confirmation page)                                                                                     | `noindex`           | ❌          | allowed    |
| **Physician (gated)** | `/dashboard`, `/catalog`, `/catalog/[id]`, `/cart`, `/checkout`, `/checkout/success`, `/orders`, `/invoice`, `/coa`, `/research/[id]`, `/settings` | `noindex, nofollow` | ❌          | disallowed |
| **Sales rep**         | `/sales-rep/**`                                                                                                                                    | `noindex, nofollow` | ❌          | disallowed |
| **Admin**             | `/admin/**` (incl. `/admin/login`)                                                                                                                 | `noindex, nofollow` | ❌          | disallowed |

**New route not in the plan?** Classify by access model: publicly reachable marketing
content → Public tier (and it MUST get a unique title, unique 140–160 char description,
unique H1, sitemap entry, and the user should be told to re-submit the sitemap to Search
Console). Anything behind auth → its role's gated tier. Confirmation/success pages →
always `noindex` even if public. When unsure, default to `noindex` and flag it to the user.

---

## Implementation patterns (Next.js App Router Metadata API)

Use the built-in Metadata API only. Never install `next-seo` or hand-write `<meta>`/`<title>`
tags in JSX. Never use `<Head>` (that's Pages Router).

### Root layout (must exist once)

```tsx
// src/app/layout.tsx
export const metadata: Metadata = {
	metadataBase: new URL("https://peplogix.com"),
	title: {
		default: "Peplogix — Physician-Grade Peptide Injectables for Verified Clinicians",
		template: "%s — Peplogix",
	},
};
```

### Gated tiers — noindex at the layout level

Set robots ONCE in the tier's shared layout so new pages inherit it automatically:

```tsx
// layout.tsx of (physician) / sales-rep / admin route group or segment
export const metadata: Metadata = {
	robots: { index: false, follow: false },
};
```

If a gated segment has no shared layout, add the `robots` export to the page itself —
never leave a gated page without the noindex meta tag. The 401 redirect is NOT
sufficient on its own; the meta tag is a required second layer of defence.

### Public static page

```tsx
export const metadata: Metadata = {
	title: { absolute: "<exact title from references/route-map.md>" },
	description: "<exact description from references/route-map.md>",
	alternates: { canonical: "/<route>" },
};
```

- Use `title: { absolute: ... }` when the route-map title doesn't fit the `%s — Peplogix`
  template (e.g. homepage, `/custom-branding` which uses `|`). Plain `title: "Topic"` is
  fine when the template produces the exact required string.
- Every public page self-canonicals to its clean path — no query params ever.

### Dynamic routes — `generateMetadata` with mandatory fallback guard

```tsx
export async function generateMetadata({ params }: { params: Promise<{ id: string }> }): Promise<Metadata> {
	const { id } = await params;
	const item = await getItem(id).catch(() => null);
	return { title: item?.name?.trim() || "<Fallback>" };
}
```

Fallbacks: `/catalog/[id]` → `"Product"`, `/research/[id]` → `"Research"`,
`/sales-rep/customers/[id]` → ALWAYS `"Customer"` (never the real customer name —
customer names must never appear in titles of internal routes), all `/admin/**` →
static `"Admin"`. The fallback must apply on fetch error, missing record, null field,
and empty/whitespace string. Rendering "undefined" or "null" in any tag is a critical bug.

### robots.ts and sitemap.ts

Maintain `src/app/robots.ts` and `src/app/sitemap.ts` exactly as specified in
`references/route-map.md` §robots/§sitemap. The sitemap contains ONLY the 6 public
URLs. Never add success, gated, or internal routes to it. `/admin/login` must never
appear in any sitemap, footer, link, or public reference.

---

## Hard rules (from the CourseCrack audit — never violate)

1. **Unique H1 per public page.** Exactly one `<h1>` in the rendered page, with the copy
   from the route-map. The homepage headline must not appear on any other page or in any
   shared component.
2. **Unique meta description per public page.** 140–160 characters, plain prose, no two
   pages share one. If writing a new description, count the characters.
3. **No HTML entities in tags.** Write `&` literally in metadata strings — never `&amp;`,
   never angle brackets in titles/descriptions. Source strings are plain text.
4. **Guard every dynamic field.** No raw interpolation into titles/descriptions without
   a fallback (see pattern above).
5. **Title format:** primary keyword first, brand last (`Topic — Peplogix`), under 60
   characters. Only the homepage may lead with the brand.
6. **Canonical = clean URL.** Strip all query params (UTM etc.).
7. **Public pages stay statically renderable.** Don't introduce `cookies()`, `headers()`,
   or `force-dynamic` into public pages — first load must stay under 3s.

---

## Audit checklist (when editing an existing page)

Run through this whenever you modify a page, even for non-SEO changes:

- [ ] Tier classified correctly; gated page has effective `noindex, nofollow` (own export or inherited from layout)
- [ ] Title matches route-map exactly (or correct fallback pattern for dynamic routes)
- [ ] Public page: description present, unique, 140–160 chars, matches route-map
- [ ] Public page: canonical set, exactly one H1 with the route-map copy
- [ ] No `next-seo`, no `<Head>`, no hand-written meta tags in JSX
- [ ] Dynamic data guarded with fallback
- [ ] If a NEW public route was created: added to `sitemap.ts`, allowed in `robots.ts`, and user reminded to re-submit sitemap in Search Console
- [ ] If a NEW gated route tree was created: covered by `robots.ts` disallow list

Report any violations found and fix them as part of the change.
