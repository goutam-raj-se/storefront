# Translation map — shiny-waddle design → logixmd-frontend

Source styling lives in CSS Modules + `globals.css` CSS variables (hex, 3 themes). Target styling
is Tailwind v4 oklch tokens in `src/styles/globals.css`. **Map every source value to a logixmd
token class. Never carry a hex value or `var(--color-*)` across.**

## Color-token map

| shiny-waddle var (source)      | role                      | logixmd Tailwind class                                                                 |
| ------------------------------ | ------------------------- | -------------------------------------------------------------------------------------- |
| `--color-bg`                   | page background           | `bg-background`                                                                        |
| `--color-bg-alt`               | alternate / muted surface | `bg-muted`                                                                             |
| `--color-surface`              | card / panel surface      | `bg-card` (text: `text-card-foreground`)                                               |
| `--color-text`                 | primary text              | `text-foreground`                                                                      |
| `--color-text-muted`           | secondary text            | `text-muted-foreground`                                                                |
| `--color-accent` (crimson/red) | brand / CTA / emphasis    | `bg-primary` · `text-primary` · `border-primary` (on solid: `text-primary-foreground`) |
| `--color-accent-2`             | secondary accent          | `bg-secondary` / `text-secondary-foreground`                                           |
| `--color-stone`                | borders / dividers        | `border-border` (inputs: `border-input`)                                               |
| success state                  | positive status           | `text-success` / `bg-success`                                                          |
| warning state                  | caution status            | `text-warning` / `bg-warning`                                                          |
| error / danger                 | negative status           | `text-error` / `bg-destructive` (on solid: `text-destructive-foreground`)              |
| info state                     | informational             | `text-info` / `bg-info`                                                                |
| focus ring                     | focus                     | `ring-ring`                                                                            |

> logixmd status tokens (`--success`, `--warning`, `--error`, `--info`) and `--text-primary/secondary/tertiary`
> exist in `globals.css`. Confirm the exact class names against `globals.css` at build time.

## Typography map

| source                                                | logixmd                                           |
| ----------------------------------------------------- | ------------------------------------------------- |
| `--font-primary` (Plus Jakarta Sans)                  | `font-sans` (global default — usually omit)       |
| `--font-heading`                                      | `font-heading` (= Plus Jakarta Sans) on `h1`–`h6` |
| `--font-data` (JetBrains Mono — prices, metrics, IDs) | `font-mono`                                       |
| `Heading` levels                                      | semantic `h1`–`h6` + `text-foreground`            |
| `Text` muted/caption                                  | `p` / `span` + `text-muted-foreground`            |

Exactly one `<h1>` per page (peplogix-seo). Never use `font-inter`/`font-lato`.

## Radius / elevation / spacing map

| source                                 | logixmd                                                         |
| -------------------------------------- | --------------------------------------------------------------- |
| `--radius-sm` (8px)                    | `rounded-md` / `rounded-lg`                                     |
| `--radius-md` (16px)                   | `rounded-xl` / `rounded-2xl`                                    |
| `--radius-lg` (32px)                   | `rounded-3xl`                                                   |
| `--radius-full`                        | `rounded-full`                                                  |
| `--shadow-soft`                        | `shadow-sm` / `shadow-md`                                       |
| `--space-*` scale (4–128px)            | Tailwind spacing scale (`gap-2 p-4 py-10` …) — nearest step     |
| CSS `grid-template-columns: 240px 1fr` | `grid grid-cols-1 lg:grid-cols-[240px_1fr]`                     |
| CSS `repeat(N, 1fr)` grid              | `grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-N` (mobile-first) |

## Component map

| shiny-waddle component                     | logixmd replacement                                                     |
| ------------------------------------------ | ----------------------------------------------------------------------- |
| `ui/Button` `variant="primary"`            | `ui/button` (default)                                                   |
| `ui/Button` `variant="secondary"`          | `ui/button` `variant="outline"`                                         |
| `ui/Button` `variant="danger"`             | `ui/button` `variant="destructive"`                                     |
| `ui/Badge`                                 | `ui/badge` (map status → `default`/`secondary`/`destructive`/`outline`) |
| `ui/Input` (display)                       | `ui/input`                                                              |
| `ui/Select` (display)                      | `ui/select` (`SelectTrigger`/`SelectContent`/`SelectItem`)              |
| `ui/Input` / `ui/Select` **inside a form** | `form-field/input-field` · `form-field/select-field`                    |
| `ui/MetricCard`                            | build `module/[feature]/components/metric-card.tsx` on `ui/card`        |
| `ui/DataTable` / raw `<table>`             | `ui/table`; add `@tanstack/react-table` if sort/filter/paginate         |
| `ui/Modal`                                 | `ui/dialog` (side panel → `ui/sheet`)                                   |
| `ui/Heading` / `ui/Text`                   | semantic `h1`–`h6` / `p` + token text classes                           |
| `ui/Container`                             | `mx-auto w-full max-w-[1200px] px-4 md:px-8` wrapper                    |
| `ui/SearchInput`                           | `ui/input` + lucide `Search` icon                                       |
| status tabs (orders)                       | `ui/tabs`                                                               |
| charts / mock charts                       | `ui/chart` (recharts)                                                   |
| icons (emoji / inline svg)                 | lucide-react with `size-*` + token color                                |

## Form pattern (replaces every source `useState` form)

```tsx
"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Form } from "@/components/ui/form";
import { InputField } from "@/components/form-field/input-field";
import { SelectField } from "@/components/form-field/select-field";
import { Button } from "@/components/ui/button";

const schema = z.object({
	name: z.string().min(1, "Required"),
	status: z.string().min(1, "Required"),
});
type FormValues = z.infer<typeof schema>;

export default function ExampleForm() {
	const form = useForm<FormValues>({ resolver: zodResolver(schema) });

	return (
		<Form {...form}>
			<form onSubmit={form.handleSubmit((values) => console.log(values))} className="flex flex-col gap-4">
				<InputField control={form.control} name="name" label="Name" />
				<SelectField
					control={form.control}
					name="status"
					label="Status"
					options={[
						{ label: "Active", value: "active" },
						{ label: "Inactive", value: "inactive" },
					]}
				/>
				<Button type="submit">Save</Button>
			</form>
		</Form>
	);
}
```

Available `form-field/*` wrappers: `input-field`, `select-field`, `checkbox-field`,
`checkbox-group-field`, `radio-field`, `textarea-field`, `password-field`, `multi-select-field`,
`date-picker-field`. All take `control`, `name`, `label`, `description`, and field-specific props.
</content>
