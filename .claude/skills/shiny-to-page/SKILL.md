---
name: shiny-to-page
description: >
  Use this skill whenever the user names a route or page and wants to reproduce the design
  from the `shiny-waddle` project inside logixmd-frontend / Peplogix. Triggers on: "build
  /admin/dashboard from the design", "port the sales-rep customers page", "make this route
  match shiny-waddle", "rebuild <route> from shiny-waddle", or any request to replicate a
  shiny-waddle screen as a logixmd page. The design SOURCE is the `shiny-waddle` codebase
  (a static CSS-Modules design mock), NOT Figma — read the source page there, then rebuild
  it with logixmd's Tailwind tokens, shadcn/ui, and React-Hook-Form `form-field` wrappers.
---

# shiny-waddle → logixmd-frontend Page Skill

## Overview

Reproduce a screen designed in **`shiny-waddle`** as a production page in **`logixmd-frontend`**.
`shiny-waddle` is a static design mock — it uses CSS Modules + hex CSS variables + three themes,
custom CSS-module UI components, and vanilla `useState` forms. It is a **layout / structure /
spacing reference only**. Everything visual is re-created with logixmd's own design system:
Tailwind v4 oklch tokens, shadcn/ui, and RHF + Zod + `form-field/`.

**Source root:** `D:\Work\logix\shiny-waddle\src\app\`
**Target root:** `D:\Work\logix\logixmd-frontend\src\`

This skill **chains two existing skills** — do not duplicate or contradict them:

- **`figma-to-page`** — owns the target architecture (module/template/component split, kebab-case,
  default exports, tokens-only styling, shadcn usage, `cn()`, lucide, `next/link`,
  `next/navigation`, `next/image`, mobile-first, `'use client'` discipline). Obey it in full.
- **`peplogix-seo`** — owns per-route metadata tiers. Apply it to every page/layout you touch.

---

## Step 0 — Locate the source design (read-only)

1. Resolve the requested route to its source file(s) via `references/source-map.md`.
2. Read the source `page.tsx` **and its sibling `*.module.css`** — the `.module.css` carries the
   real structure (grid columns, gaps, spacing, radius, hierarchy). You need both.
3. Once per session, read the design guide for intent (spacing scale, radius, density rules):
   - `shiny-waddle/design-artifacts/D-Design-System/design-tokens.md`
   - `shiny-waddle/design-artifacts/D-Design-System/theme-architecture.md`
   - `shiny-waddle/design-artifacts/D-Design-System/theme-implementation.md`
   - `shiny-waddle/design-blueprint.json` (machine-readable token/spacing source of truth)

Do **not** edit anything in `shiny-waddle`. It is reference-only.

---

## Step 1 — Load target conventions (read-only)

Run `figma-to-page` "Step 0 — Read Before Writing a Single Line":

- `src/styles/globals.css` — the available tokens.
- `src/components/ui/` — shadcn catalogue.
- `src/components/common/` and `src/module/*/components/` — existing reusable components.
- `src/components/form-field/` — RHF field wrappers (input-field, select-field, checkbox-field,
  checkbox-group-field, radio-field, textarea-field, password-field, multi-select-field,
  date-picker-field).

**Reuse before you create.** Only create a component when nothing close exists.

---

## Step 2 — Translate (the core)

Use `references/translation-map.md`. The translation has four parts:

1. **Layout / spacing / responsive structure** — reproduced conceptually from the source page +
   its `.module.css`. Source CSS grid/flex → Tailwind `grid`/`flex` utilities, mobile-first.
2. **Colors** — map each source CSS variable to a logixmd semantic Tailwind class via the
   color-token table. **Never** carry a source hex value or `var(--color-*)` into logixmd.
3. **Components** — map each source custom component to its shadcn / `form-field` equivalent via
   the component table.
4. **Forms** — source vanilla `useState` forms → `useForm` + `zodResolver` + `form-field/*`.

**No styling files, ever.** Do not create `.css`, `.module.css`, or `.scss`. Do not write inline
styles or raw CSS variables in JSX. Tailwind token classes only.

---

## Step 3 — Place files (figma-to-page architecture)

```
src/module/[feature]/components/[section-name].tsx   ← one per source section
src/module/[feature]/template/[feature]-page.tsx      ← assembles the sections
src/app/[route]/page.tsx                               ← thin shell: template import + metadata only
```

- kebab-case filenames; PascalCase component functions; default exports.
- `cn()` from `@/lib/utils` for all dynamic classes.
- `next/link` for navigation, `next/navigation` for programmatic routing/params.
- lucide-react icons with `size-*`; `next/image` for images (saved under `public/images/{jpg,png,svg}`).
- Server Components by default; add `'use client'` only for hooks/browser APIs/handlers, and keep
  the client boundary as small as possible.
- Every component with props gets an `interface [Name]Props` and a `className?: string` on roots.

---

## Step 4 — Route groups

- **New role areas get a standalone route group with its own `layout.tsx`.** The group layout
  owns that role's shell (header/sidebar) and sets gated SEO metadata once. Example for a new
  sales-rep area:
  ```
  src/app/(sales-rep)/layout.tsx
  src/app/(sales-rep)/sales-rep/my-customers/page.tsx
  src/app/(sales-rep)/sales-rep/account-settings/page.tsx
  ```
- **URL-collision guard.** Next.js route groups don't change the URL, so two groups cannot both
  resolve the same path. If the target URL already exists — e.g. `/admin/dashboard` and
  `/admin/orders` already live under `(user-account)/(admin)/admin/...` — do **NOT** create a
  second `(admin)` group or a duplicate route. **Restyle the existing page in place:** keep its
  data fetching / logic, replace only the presentation (swap its `module/.../template` + sections
  to the ported design). Check `src/app/` for the existing path before creating anything.
- Group `layout.tsx` for gated areas exports `robots: { index: false, follow: false }`.

---

## Step 5 — SEO (peplogix-seo)

Both `/admin/**` and `/sales-rep/**` are **gated tiers** → `noindex, nofollow`, not in sitemap,
disallowed in robots. Set `robots` once in the group `layout.tsx` so pages inherit it. Dynamic
routes use `generateMetadata` with a mandatory fallback — and for internal routes the fallback is
a generic noun, never real data (`/sales-rep/customers/[id]` → `"Customer"`, all `/admin/**` →
`"Admin"`). Read `peplogix-seo/references/route-map.md` when in doubt.

---

## Worked examples

### `/admin/dashboard` (already exists in target → restyle in place)

Source: `shiny-waddle/src/app/admin/page.tsx` + `admin.module.css`.

- Page header (title + italic subline + date-range select + status badge) → header section using
  `ui/select` + `ui/badge`.
- 4-up `.metricsGrid` of `MetricCard` → `grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-*` of
  `module/admin-dashboard/components/metric-card.tsx` built on `ui/card`.
- `.reportsGrid` (revenue trend 70% + top-products 30%) → `grid lg:grid-cols-[2fr_1fr]`; chart →
  `recharts` via `ui/chart`; top products → `ui/table`.
- `.alertBox` system alert → `ui/alert`.
- Existing URL → restyle the current page's template, keep its data/logic.

### `/admin/orders` (already exists in target → restyle in place)

Source: `shiny-waddle/src/app/admin/orders/page.tsx` + `orders.module.css`.

- Status tabs (All / Processing / Shipped / …) → `ui/tabs`.
- Orders table → `ui/table` (+ `@tanstack/react-table` if it needs sort/filter/pagination).
- Status pills → `ui/badge` variants.

---

## File creation checklist

- [ ] Source `page.tsx` **and** `*.module.css` read; design-system docs read once this session.
- [ ] Target tokens / `ui/` / `common/` / `module/*/components/` / `form-field/` scanned.
- [ ] `module/[feature]/components/[section].tsx` per source section.
- [ ] `module/[feature]/template/[feature]-page.tsx` assembles them.
- [ ] `app/[route]/page.tsx` thin shell (or existing page restyled in place if the URL exists).
- [ ] Group `layout.tsx` created for any NEW role area, with gated `robots`.
- [ ] Metadata applied per `peplogix-seo`.

## What NOT to do

Everything in `figma-to-page`'s "What NOT to Do", plus:

- Do not create any `.css`, `.module.css`, or `.scss` file, or use inline styles / raw CSS vars.
- Do not copy a source hex color or `var(--color-*)` — always map to a logixmd token class.
- Do not duplicate an existing route's URL or create a second route group for an existing path —
  restyle the existing page in place.
- Do not edit anything inside `shiny-waddle` — it is read-only reference.
- Do not port shiny-waddle's custom CSS-module UI components — use the shadcn / `form-field`
  equivalent from the component map.

---

## Reference files

- `references/source-map.md` — route → shiny-waddle source file(s) + design-system doc paths.
- `references/translation-map.md` — color-token map, component map, form pattern.
  </content>
