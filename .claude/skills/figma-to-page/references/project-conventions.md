# Project Conventions — logixmd-frontend

## Import Aliases

```ts
@/components/ui/     → src/components/ui/
@/components/common/ → src/components/common/
@/module/            → src/module/
@/lib/               → src/lib/
@/hooks/             → src/hooks/
@/types/             → src/types/
@/config/            → src/config/
```

## Naming Conventions

| Thing                   | Convention | Example                  |
| ----------------------- | ---------- | ------------------------ |
| Component files         | kebab-case | `hero-section.tsx`       |
| Template files          | kebab-case | `home-page.tsx`          |
| Route folders           | kebab-case | `app/sign-in/page.tsx`   |
| Module folders          | kebab-case | `module/auth/`           |
| Hook files              | camelCase  | `useAuth.ts`             |
| Utility files           | camelCase  | `formatDate.ts`          |
| Component functions     | PascalCase | `function HeroSection()` |
| Sub-functions (compose) | PascalCase | `function HeroRoot()`    |

## Export Convention

- **Component files** → default export always
- **Hooks, utils, types** → named exports
- **page.tsx** → default export (Next.js requirement)

```ts
// ✅ component file
export default function HeroSection() {}

// ✅ hook
export function useAuth() {}

// ❌ never named export for components
export function HeroSection() {}
export { HeroSection };
```

## Import Style — always use `@/` alias, never relative paths

```ts
// ✅
import HeroSection from "@/module/home/components/hero-section";
import FeaturesSection from "@/module/home/components/features-section";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/hooks/useAuth";

// ❌
import HeroSection from "../components/hero-section";
import FeaturesSection from "../../module/home/components/features-section";
```

## CSS Token Quick Reference (oklch-based globals.css)

### Semantic Colors

| Token class               | CSS var                | Usage                 |
| ------------------------- | ---------------------- | --------------------- |
| `bg-background`           | `--background`         | Page background       |
| `bg-card`                 | `--card`               | Card surfaces         |
| `bg-muted`                | `--muted`              | Subtle backgrounds    |
| `bg-primary`              | `--primary`            | Brand/action color    |
| `bg-secondary`            | `--secondary`          | Secondary actions     |
| `bg-accent`               | `--accent`             | Hover/highlight       |
| `bg-destructive`          | `--destructive`        | Danger/error          |
| `text-foreground`         | `--foreground`         | Primary body text     |
| `text-card-foreground`    | `--card-foreground`    | Text on cards         |
| `text-muted-foreground`   | `--muted-foreground`   | Subtle/secondary text |
| `text-primary`            | `--primary`            | Brand text            |
| `text-primary-foreground` | `--primary-foreground` | Text on primary bg    |
| `border-border`           | `--border`             | Standard borders      |
| `border-input`            | `--input`              | Form input borders    |
| `ring-ring`               | `--ring`               | Focus rings           |

### Status Colors

| Token                         | CSS var     |
| ----------------------------- | ----------- |
| `text-success` / `bg-success` | `--success` |
| `text-warning` / `bg-warning` | `--warning` |
| `text-error` / `bg-error`     | `--error`   |
| `text-info` / `bg-info`       | `--info`    |

### Text Hierarchy (CSS vars)

- `--text-primary` → `oklch(0.208 0.04 265.76)` — darkest
- `--text-secondary` → `oklch(0.446 0.037 257.29)` — medium
- `--text-tertiary` → `oklch(0.711 0.035 256.8)` — lightest

### Radius Scale (from `@theme inline`)

| Class         | Value                       |
| ------------- | --------------------------- |
| `rounded-sm`  | `calc(var(--radius) * 0.6)` |
| `rounded-md`  | `calc(var(--radius) * 0.8)` |
| `rounded-lg`  | `var(--radius)` = 0.625rem  |
| `rounded-xl`  | `calc(var(--radius) * 1.4)` |
| `rounded-2xl` | `calc(var(--radius) * 1.8)` |
| `rounded-3xl` | `calc(var(--radius) * 2.2)` |
| `rounded-4xl` | `calc(var(--radius) * 2.6)` |

### Font

- `font-sans` — Plus Jakarta Sans (default on `html`, no need to repeat)
- `font-mono` — JetBrains Mono (code blocks)
- `font-heading` — Plus Jakarta Sans (headings, same as sans)
- ❌ Never use `font-inter`, `font-lato`, or any other font — they are not loaded
