---
name: datatable-pattern
description: Convert or build any data table in logixmd-frontend using the shared DataTable (TanStack react-table) pattern, with the reusable Pagination component, types in the module types folder, and constants in the module constants folder. Use this skill EVERY time the user asks to create a table, refactor/convert an existing table, "make this table like the orders table", add react-table, add sorting/filtering/column pinning, or add pagination to a list or table in logixmd-frontend — even if they don't say "DataTable" or "react-table" explicitly. Any raw <Table> markup being written or edited in src/module should go through this skill.
---

# DataTable Pattern (logixmd-frontend)

Every table in this app must look and behave identically: same header treatment, same font colors, same row hover, same empty state, same pagination. That consistency is achieved by routing ALL tables through the shared `DataTable` component instead of hand-rolled `<Table>` markup. The reference implementation is the admin orders table — study it before converting anything:

| Piece                                             | Path                                                          |
| ------------------------------------------------- | ------------------------------------------------------------- |
| Shared table (do not fork)                        | `src/components/common/table/table.tsx`                       |
| Pinning helpers                                   | `src/components/common/table/table-helper.ts`                 |
| Shared pagination (do not fork)                   | `src/components/common/pagination/pagination.tsx`             |
| Shared types (`DataTableProps`, `PaginationType`) | `src/types/index.ts`                                          |
| Reference: table wrapper                          | `src/module/admin/components/orders-table/index.tsx`          |
| Reference: column defs                            | `src/module/admin/components/orders-table/orders-columns.tsx` |
| Reference: module types                           | `src/module/admin/types/index.ts`                             |
| Reference: module constants                       | `src/module/admin/constants/index.ts`                         |

Read the reference files above at the start of any table task. If the shared `DataTable` is missing a capability you need (e.g. row selection, expandable rows), extend `table.tsx` + `DataTableProps` once so every table gains it — never copy the table into a module to customize it.

## File layout (DRY: one concern per file)

A feature table is a **folder**, not a single file. Converting `foo-table.tsx` produces:

```
src/module/<module>/components/foo-table/
├── index.tsx          # client wrapper: state, filters/tabs, <DataTable>, <Pagination>
└── foo-columns.tsx    # ColumnDef<RowType>[] only — no data, no state
src/module/<module>/types/index.ts      # RowType interface + status union types
src/module/<module>/constants/index.ts  # mock/static data, pill class maps, tab lists
```

Hard placement rules (these keep the codebase navigable — follow them even for "small" tables):

- **Types → types folder.** Row interfaces, status unions, and component prop types live in `src/module/<module>/types/index.ts`. Cross-module/shared types go in `src/types/index.ts`. The only inline type allowed in a component file is a trivial local props interface like `{ className?: string }`.
- **Constants → constants folder.** Static data arrays, `Record<Status, string>` pill class maps, tab/filter option lists, and column-label lists live in `src/module/<module>/constants/index.ts`, typed with the module's types.
- **Columns file exports one thing**: `export const fooColumns: ColumnDef<RowType>[] = [...]`. It imports pill maps from constants and types from types — it never defines them.
- **index.tsx owns behavior**: `"use client"`, `useState` for filters/page, data filtering/slicing, then renders `<DataTable>` (and `<Pagination>` when paginated).

Because old single-file tables get replaced by a folder: delete the old file, and check every importer — `@/module/<m>/components/foo-table` resolves to the new `index.tsx`, so imports usually keep working unchanged.

## Rendering rules — where styling is allowed

`DataTable` already applies the app-wide look: `bg-muted` header with `text-muted-foreground text-xs font-semibold tracking-wider uppercase` headings, `text-foreground text-sm` cells, `hover:bg-muted` rows, `border-border bg-card rounded-md` wrapper, and a built-in "No results." empty row. Therefore:

- **Never** re-add header/row/cell base styling, wrapper borders, or a custom empty state in feature code. Delete them during conversion. If a table's chrome looks different from orders, that difference is a bug to remove, not a style to preserve.
- Cell renderers style **content only**, using design tokens (`src/styles/globals.css`) — no hex values. Established recipes:
  - IDs / order numbers: `<span className="text-primary font-mono text-[0.8125rem] font-medium">`
  - Money: `text-foreground font-mono text-[0.8125rem] font-medium`
  - Primary text + secondary line: stacked `flex flex-col gap-0.5`, secondary as `text-muted-foreground text-xs`
  - Dates / secondary cells: `text-muted-foreground`
  - Status pills: plain `<span>` (or ui `Badge`) + `rounded-md px-2 py-0.5 text-[0.65rem] font-semibold tracking-wide uppercase` + a `Record<Status, string>` class map from constants (see `PAYMENT_PILL` / `FULFILLMENT_PILL` — token-based like `bg-[var(--success)]/10 text-[var(--success)]`)
  - Actions: right-aligned via `header: () => <div className="text-right">…</div>` and a wrapping `<div className="text-right">`, using ui `Button` (`variant="outline" size="sm" rounded-full`), pinned right
- `cn` comes from `@/lib/utils/class-names`.

## DataTable usage

```tsx
<DataTable
	columns={fooColumns}
	data={filtered}
	columnPinning={{ left: ["id"], right: ["actions"] }} // wide tables only
	tableClassname="min-w-[960px]" // pairs with pinning
/>
```

- Wide/scrollable tables: pin the identifier column left and actions right, set a `min-w` via `tableClassname`, and give pinned columns a `size` in their ColumnDef so sticky offsets are correct. Narrow tables that never overflow can skip pinning entirely.
- Sorting/filtering: hold `SortingState` / `ColumnFiltersState` in `index.tsx` and pass `sorting`/`onSortingChange`/`filters`/`onFiltersChange` — don't filter with ad-hoc `useMemo` chains when a column filter expresses it. (Simple tab filters over the raw array, as in orders `index.tsx`, are fine.)
- Status-tab filters follow the orders pattern: `Tabs` with `variant="line"` triggers, options array (e.g. `STATUS_TABS`) from constants.

## Pagination

If the page shows paginated data, it must use the shared `Pagination` — never inline page buttons or a bespoke pager.

```tsx
import { Pagination } from "@/components/common/pagination/pagination";

const [page, setPage] = useState(1);
const [pageSize, setPageSize] = useState(10);
const totalPages = Math.ceil(rows.length / pageSize);
const pageRows = rows.slice((page - 1) * pageSize, page * pageSize);

<DataTable columns={cols} data={pageRows} />
<Pagination
  page={page}
  pageSize={pageSize}
  totalPages={totalPages}
  totalItems={rows.length}
  handlePageChange={setPage}
  handlePageSizeChange={setPageSize} // omit to hide the page-size select
/>
```

Props are `PaginationType` from `@/types` — reuse it, don't redeclare. When a filter changes, reset `page` to 1 so users aren't stranded on an empty page.

## Conversion checklist

Work through this for each table you convert; verify every box before calling it done.

1. Read the target table + the reference files. List what it renders: columns, filters, pagination, empty state, links/actions.
2. Move/extend the row type in `src/module/<module>/types/index.ts`; move data arrays, pill maps, and option lists into `src/module/<module>/constants/index.ts` (reuse existing ones — e.g. admin already has `PAYMENT_PILL`/`FULFILLMENT_PILL`; don't duplicate).
3. Write `<name>-columns.tsx` using the cell recipes above.
4. Write `index.tsx`: state + filters + `<DataTable>` + `<Pagination>` if applicable.
5. Delete the old file; confirm importers still resolve.
6. Verify: `npx tsc --noEmit` and `npm run lint` pass; visually compare against the orders table — header, fonts, colors, hover, and empty state must be indistinguishable in style.
