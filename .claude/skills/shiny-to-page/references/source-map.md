# Source map — shiny-waddle → logixmd routes

## Roots & design-system docs (read-only)

> The prototype folder is spelled **`shiny-wadle`** (one "d") and sits next to the two apps
> in the monorepo root.

- Source app root: `shiny-wadle/src/app/`
- Source UI components (CSS-module, do NOT port): `shiny-wadle/src/components/`
- Design guide:
  - `shiny-wadle/design-artifacts/D-Design-System/design-tokens.md`
  - `shiny-wadle/design-artifacts/D-Design-System/theme-architecture.md`
  - `shiny-wadle/design-artifacts/D-Design-System/theme-implementation.md`
  - `shiny-wadle/design-artifacts/D-Design-System/figma-mappings.md`
  - `shiny-wadle/design-blueprint.json` (machine-readable tokens/spacing)

> Every source `page.tsx` has a sibling `*.module.css` in the same folder — **read both**. The
> `.module.css` holds the grid columns, gaps, spacing scale, radii, and hierarchy you must
> reproduce with Tailwind utilities.

## Route → source file

| logixmd route                     | shiny-waddle source (under `src/app/`)                         | notes                                                                                    |
| --------------------------------- | -------------------------------------------------------------- | ---------------------------------------------------------------------------------------- |
| `/admin/dashboard`                | `admin/page.tsx` (+ `admin.module.css`)                        | exists in target → restyle in place                                                      |
| `/admin/orders`                   | `admin/orders/page.tsx` (+ `orders.module.css`)                | exists in target → restyle in place                                                      |
| `/admin/orders/[id]`              | `admin/orders/[id]/page.tsx`                                   | dynamic; metadata fallback `"Admin"`                                                     |
| `/admin/products`                 | `admin/products/page.tsx` (+ `products.module.css`)            |                                                                                          |
| `/admin/products/create`          | `admin/products/create/page.tsx`                               | form → RHF + `form-field/*`                                                              |
| `/admin/products/[id]`            | `admin/products/[id]/page.tsx`                                 | dynamic                                                                                  |
| `/admin/customers`                | `admin/customers/page.tsx` (+ `customers.module.css`)          |                                                                                          |
| `/admin/customer-management`      | `admin/customer-management/page.tsx` (+ css)                   |                                                                                          |
| `/admin/customer-management/[id]` | `admin/customer-management/[id]/page.tsx`                      | dynamic                                                                                  |
| `/admin/physicians`               | `admin/physicians/page.tsx` (+ `physicians.module.css`)        |                                                                                          |
| `/admin/inventory`                | `admin/inventory/page.tsx` (+ `inventory.module.css`)          |                                                                                          |
| `/admin/reports`                  | `admin/reports/page.tsx` (+ `reports.module.css`)              | charts → `ui/chart`                                                                      |
| `/admin/sales-tracking`           | `admin/sales-tracking/page.tsx` (+ css)                        |                                                                                          |
| `/admin/sales-tracking/[id]`      | `admin/sales-tracking/[id]/page.tsx`                           | dynamic                                                                                  |
| `/admin/teams`                    | `admin/teams/page.tsx` (+ `teams.module.css`)                  |                                                                                          |
| `/admin/teams/[id]`               | `admin/teams/[id]/page.tsx`                                    | dynamic                                                                                  |
| `/admin/settings`                 | `admin/settings/page.tsx`                                      | form → RHF + `form-field/*`                                                              |
| `/sales-rep/dashboard`            | `sales-rep/page.tsx`                                           | NEW group → `(sales-rep)`                                                                |
| `/sales-rep/my-customers`         | `sales-rep/customers/page.tsx`                                 | rename customers → my-customers                                                          |
| `/sales-rep/my-customers/[id]`    | `sales-rep/customers/[id]/page.tsx`                            | dynamic; fallback `"Customer"`                                                           |
| `/sales-rep/account-settings`     | `admin/settings/page.tsx`                                      | closest settings reference; adapt                                                        |
| `/suspend`                        | `(website)/register/success/page.tsx` (+ `success.module.css`) | suspended-account page (source component `SuspendedDashboard`); top-level route, noindex |

## Group placement decisions

- **`/admin/**`already exists** in target under`src/app/(user-account)/(admin)/admin/...`and is
wired to real APIs. **Restyle existing pages in place** — never create a second`(admin)` group
  or duplicate the URL.
- **`/sales-rep/**` does not exist\*\* in target → create a standalone group:
  ```
  src/app/(sales-rep)/layout.tsx                         ← role shell + gated robots
  src/app/(sales-rep)/sales-rep/dashboard/page.tsx
  src/app/(sales-rep)/sales-rep/my-customers/page.tsx
  src/app/(sales-rep)/sales-rep/my-customers/[id]/page.tsx
  src/app/(sales-rep)/sales-rep/account-settings/page.tsx
  ```
- A route not in this table: find the matching folder under `shiny-waddle/src/app/`; if none,
  ask the user which source screen to use.
