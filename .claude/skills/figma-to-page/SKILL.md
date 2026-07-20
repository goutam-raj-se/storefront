---
name: figma-to-page
description: >
  Use this skill whenever the user wants to implement a Figma design as a Next.js page or
  feature in the logixmd-frontend / Peplogix project. Triggers on: "implement this Figma",
  "build this page from Figma", "create a page for X", "implement this design", or any
  prompt that includes a Figma URL alongside a request to build UI. Always use this skill
  when a target_ui Figma URL is provided, even if the request is phrased casually.
---

# Figma → Next.js Page Skill (logixmd-frontend / Peplogix)

## Overview

Convert a Figma design node into a production-ready Next.js page following the project's
architecture, design system, and coding conventions.

---

## Step 0 — Read Before Writing a Single Line

Before touching any file:

1. Read `src/styles/globals.css` (or `globals.css`) — understand available CSS custom
   properties and `@theme inline` tokens. **Never hardcode a color, spacing, or radius
   value that already exists as a token.**
2. Scan `src/components/ui/` — catalog all available shadcn components.
3. Scan `src/components/common/` — catalog every existing shared component.
4. Scan `src/module/*/components/` — catalog every existing module-level component.
5. **Only after steps 2–4**, decide what to reuse vs create. When in doubt, reuse.
6. Check if the target route already exists under `src/app/`.
7. Fetch the Figma node from the provided URL via MCP to get design context.

---

## Folder Structure Rules

```
src/
├── app/
│   └── (route-group)/
│       └── page-name/
│           └── page.tsx          ← Next.js route page (thin shell only)
├── components/
│   ├── ui/                       ← shadcn/ui only — never add custom components here
│   └── common/                   ← shared components used across multiple modules
├── module/
│   └── [feature-name]/
│       ├── components/           ← feature-specific reusable components
│       └── template/             ← full page template assembled from components
└── styles/
    └── globals.css

public/
└── images/
    ├── jpg/                      ← photos, backgrounds
    ├── png/                      ← logos, screenshots
    └── svg/                      ← icons, illustrations
```

**Placement rules:**

- `page.tsx` → only imports the template, sets metadata, nothing else
- `module/[feature]/template/` → assembles sections into the full page layout
- `module/[feature]/components/` → individual section components
- `components/common/` → only if the component will be reused across 2+ modules

---

## Implementation Rules

### 1. File & Folder Naming — kebab-case everywhere

```
module/home/
├── components/
│   ├── hero-section.tsx          ✅
│   ├── features-section.tsx      ✅
│   └── cta-section.tsx           ✅
└── template/
    └── home-page.tsx             ✅
```

❌ Never: `HeroSection.tsx`, `HomePage.tsx`, `heroSection.tsx`

Component function names inside files are still PascalCase — only the **filename** is kebab-case.

### 2. No Duplicate Components — Check Before You Create

Before creating any new component, ask:

> "Does a component already exist that does this or something close enough?"

Decision flow:

```
Need a component?
│
├── Does it exist in components/ui/?          → Use the shadcn component
├── Does it exist in components/common/?      → Import and use it
├── Does it exist in another module/*/components/? → Move it to components/common/ then use it
└── Nothing similar exists?                   → Create it in the right location
```

"Similar enough" means same purpose, even if slightly different visually.
Extend via `className` or props — don't create a near-duplicate.

If a component exists in one module but would be useful in another,
**move it to `components/common/`** rather than duplicating it.

### 3. Export Style — default exports for components

Every component file uses a **default export**:

```tsx
// src/module/home/components/hero-section.tsx
export default function HeroSection() {
	return (
		<HeroRoot>
			<HeroBadge />
			<HeroHeading />
			<HeroActions />
		</HeroRoot>
	);
}
```

Imports use a descriptive local name matching the component:

```tsx
// src/module/home/template/home-page.tsx
import HeroSection from "@/module/home/components/hero-section";
import FeaturesSection from "@/module/home/components/features-section";
import CTASection from "@/module/home/components/cta-section";

export default function HomePage() {
	return (
		<main>
			<HeroSection />
			<FeaturesSection />
			<CTASection />
		</main>
	);
}
```

Page file stays default export too:

```tsx
// src/app/(marketing)/home/page.tsx
import HomePage from "@/module/home/template/home-page";
import type { Metadata } from "next";

export const metadata: Metadata = {
	title: "Home | Peplogix",
};

export default function Page() {
	return <HomePage />;
}
```

### 4. Section Components (React Compose Pattern)

Each Figma section → one file. Use compound component pattern for complex sections:

```tsx
// src/module/home/components/hero-section.tsx

function HeroRoot({ children }: { children: React.ReactNode }) {
	return <section className="flex flex-col items-center gap-6 py-20">{children}</section>;
}

function HeroBadge() {
	return <span className="bg-primary/10 text-primary rounded-full px-3 py-1 text-sm font-medium">New</span>;
}

function HeroHeading() {
	return <h1 className="text-foreground text-center text-4xl font-bold">Your heading</h1>;
}

function HeroActions() {
	return (
		<div className="flex gap-3">
			<Button>Get started</Button>
			<Button variant="outline">Learn more</Button>
		</div>
	);
}

export default function HeroSection() {
	return (
		<HeroRoot>
			<HeroBadge />
			<HeroHeading />
			<HeroActions />
		</HeroRoot>
	);
}
```

### 5. `'use client'` Directive — Add Only When Needed

Next.js App Router components are **Server Components by default**. Only add `'use client'` when the component uses:

- React hooks (`useState`, `useEffect`, `useRef`, `useContext`, etc.)
- Next.js client hooks (`useRouter`, `usePathname`, `useParams`, `useSearchParams`)
- Browser APIs (`window`, `document`, `localStorage`, etc.)
- Event handlers that require interactivity (`onClick`, `onChange`, etc.)

```tsx
// ✅ needs 'use client' — uses hook
"use client";

import { useState } from "react";

export default function Counter() {
	const [count, setCount] = useState(0);
	return <button onClick={() => setCount(count + 1)}>{count}</button>;
}

// ✅ no 'use client' needed — pure markup, no hooks
export default function HeroSection() {
	return (
		<section className="flex flex-col items-center gap-6 py-20">
			<h1 className="text-foreground text-4xl font-bold">Welcome</h1>
		</section>
	);
}
```

**Rule:** Default to Server Component. Only add `'use client'` when you hit one of the triggers above. Keep client boundaries as deep (small) as possible — don't make a whole page client just because one small child needs it. Extract that child into its own file with `'use client'` instead.

### 6. TypeScript Props — Always Type with an Interface

Every component that accepts props must define them with a TypeScript interface.
Never use untyped props or inline type literals for component signatures.

```tsx
// ✅
interface HeroSectionProps {
	title: string;
	subtitle?: string;
	className?: string;
}

export default function HeroSection({ title, subtitle, className }: HeroSectionProps) {
	return (
		<section className={cn("flex flex-col gap-6 py-20", className)}>
			<h1 className="text-foreground text-4xl font-bold">{title}</h1>
			{subtitle && <p className="text-muted-foreground">{subtitle}</p>}
		</section>
	);
}

// ❌ no interface
export default function HeroSection({
	title,
	subtitle,
	className,
}: {
	title: string;
	subtitle?: string;
	className?: string;
}) {}

// ❌ untyped
export default function HeroSection({ title, subtitle }) {}
```

**Rules:**

- Interface name must match component name + `Props`: `HeroSectionProps`, `FeatureCardProps`
- Always include `className?: string` for any component that renders a root element
- Optional props use `?` — never default to `undefined` without marking it optional
- Place the interface directly above the component function in the same file

### 7. Styling Rules — STRICTLY ENFORCED

The globals.css uses `@theme inline` with oklch-based CSS custom properties.
Tokens are defined in `:root {}` and referenced via `var(--token-name)`.

✅ **Always use:**

- Semantic token classes: `bg-background`, `bg-card`, `bg-primary`, `bg-muted`
- Text token classes: `text-foreground`, `text-muted-foreground`, `text-primary`
- Border/ring: `border-border`, `border-input`, `ring-ring`
- Radius: `rounded-sm`, `rounded-md`, `rounded-lg`, `rounded-xl`, `rounded-2xl`
- Status colors: `text-success`, `text-warning`, `text-error`, `text-info` (via CSS vars)
- shadcn/ui components from `@/components/ui/`

❌ **Never use:**

- Hardcoded oklch/hex/rgb: `bg-[oklch(1_0_0)]`, `text-[#333]`, `bg-[rgba(0,0,0,0.5)]`
- Arbitrary radius: `rounded-[10px]` when token exists
- Inline styles for anything achievable with Tailwind
- Raw CSS variables in JSX: `style={{ color: 'var(--primary)' }}`

**Pattern check — before using any value, ask:**

> "Is this value already in `:root {}` or `@theme inline {}` in globals.css?" → If yes, use the Tailwind class for it.

### 8. Typography

- Use heading tags `h1–h6` — `font-sans` (Plus Jakarta Sans) is set globally on `html`
- Body text: `font-sans` — Plus Jakarta Sans
- Code/monospace: `font-mono` — JetBrains Mono
- Headings: `font-heading` — Plus Jakarta Sans (same as sans)
- `text-foreground` for primary text, `text-muted-foreground` for secondary
- `--text-primary`, `--text-secondary`, `--text-tertiary` are available as CSS vars
- Never use `font-inter`, `font-lato`, or any other font family — they are not loaded

### 9. Responsive Design — Mobile-First, Always

Every component must be responsive. Write mobile styles first, then layer up with breakpoints.

**Breakpoint scale:**
| Prefix | Min-width | Target |
|---|---|---|
| _(none)_ | 0px | Mobile (default) |
| `sm:` | 640px | Large mobile / small tablet |
| `md:` | 768px | Tablet |
| `lg:` | 1024px | Desktop |
| `xl:` | 1280px | Large desktop |
| `2xl:` | 1536px | Extra large |

**Pattern — always mobile base, scale up:**

```tsx
// ✅ Mobile-first
<section className="flex flex-col gap-4 px-4 py-10 md:flex-row md:gap-8 lg:px-16 lg:py-20">

// ✅ Grid mobile-first
<div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">

// ✅ Typography mobile-first
<h1 className="text-2xl font-bold md:text-3xl lg:text-4xl xl:text-5xl">

// ❌ Never desktop-first
<section className="flex-row lg:flex-col">
```

**Common responsive patterns:**

- Stack on mobile → row on desktop: `flex flex-col md:flex-row`
- Full width on mobile → fixed width on desktop: `w-full md:w-auto`
- Hidden on mobile → visible on desktop: `hidden md:block`
- Visible on mobile → hidden on desktop: `block md:hidden`
- Single column → multi-column grid: `grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3`
- Full padding on mobile → larger on desktop: `px-4 md:px-8 lg:px-16`

### 10. Next.js Navigation — Always Use Next.js APIs

Never use native browser/JavaScript navigation. Always use Next.js equivalents.

**Links:**

```tsx
// ✅
import Link from 'next/link'
<Link href="/dashboard">Dashboard</Link>

// ❌
<a href="/dashboard">Dashboard</a>
```

**Router (programmatic navigation):**

```tsx
// ✅
import { useRouter } from "next/navigation";
const router = useRouter();
router.push("/dashboard");
router.replace("/login");
router.back();

// ❌
window.location.href = "/dashboard";
window.location.replace("/login");
history.back();
```

**Params & search params:**

```tsx
// ✅
import { useParams } from "next/navigation";
import { useSearchParams } from "next/navigation";
const { id } = useParams();
const tab = useSearchParams().get("tab");

// ❌
const id = window.location.pathname.split("/")[2];
new URLSearchParams(window.location.search);
```

**Pathname:**

```tsx
// ✅
import { usePathname } from "next/navigation";
const pathname = usePathname();

// ❌
window.location.pathname;
```

**Rule:** Anything touching routing, navigation, URL, or params → use `next/navigation` or `next/link`. Never native JS.

### 11. Class Merging — Always Use `cn()`

Always use `cn()` from `@/lib/utils` to combine Tailwind classes.
Never concatenate class strings manually.

```tsx
// ✅
import { cn } from '@/lib/utils'

<div className={cn('flex items-center gap-4', isActive && 'bg-primary text-primary-foreground', className)} />

// ✅ component accepting className prop
export default function Card({ className, isActive }: { className?: string; isActive?: boolean }) {
  return (
    <div className={cn('rounded-lg border border-border bg-card p-4', isActive && 'border-primary', className)} />
  )
}

// ❌
<div className={`flex items-center ${isActive ? 'bg-primary' : ''}`} />
<div className={'flex items-center ' + className} />
```

**Rule:** Any time classes are dynamic, conditional, or a component accepts a `className` prop — always use `cn()`.

### 12. Icons — Always Use Lucide or React Icons

Never use `<img>` or `<svg>` markup for icons. Always use Lucide React or React Icons.

**Lucide React (preferred):**

```tsx
import { Search, ChevronDown, ArrowRight, Menu, X } from 'lucide-react'

<Search className="size-4 text-muted-foreground" />
<ArrowRight className="size-4" />
```

**React Icons (when Lucide doesn't have it):**

```tsx
import { FaGithub, FaTwitter } from "react-icons/fa";
import { SiVercel, SiNextdotjs } from "react-icons/si";

<FaGithub className="size-5" />;
```

**Rules:**

- Always use `size-*` (e.g. `size-4`, `size-5`) for icon dimensions — never `w-4 h-4` separately
- Always use token classes for color: `text-muted-foreground`, `text-primary`, `text-foreground`
- Prefer Lucide first — only use React Icons for brand/social icons or icons Lucide doesn't have
- Icon-only buttons must have an `aria-label` for accessibility:

```tsx
// ✅
<button aria-label="Close menu">
  <X className="size-4" />
</button>

// ❌
<button>
  <X className="size-4" />
</button>
```

- Never export SVG files from Figma and use them as icons — use the library equivalent instead
- Never hardcode icon color with hex/oklch — always a token class

### 13. shadcn/ui Usage — Always Use What's in `components/ui/`

Before building any UI element, **scan `src/components/ui/` first**. If a shadcn component exists for it, use it — never build a custom version.

**Form elements — always shadcn, never native:**

```tsx
// ✅
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { Checkbox } from '@/components/ui/checkbox'
import { Select, SelectTrigger, SelectContent, SelectItem } from '@/components/ui/select'
import { Switch } from '@/components/ui/switch'
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group'

// ❌ Never use native elements directly
<input type="text" />
<label>Name</label>
<textarea />
<input type="checkbox" />
<select><option>One</option></select>
```

**Layout & display — always shadcn, never custom:**

```tsx
// ✅
import { Button } from "@/components/ui/button";
import { Card, CardHeader, CardContent, CardFooter } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";
import { Separator } from "@/components/ui/separator";
import { Skeleton } from "@/components/ui/skeleton";
import { Tooltip, TooltipTrigger, TooltipContent } from "@/components/ui/tooltip";
import { Dialog, DialogTrigger, DialogContent } from "@/components/ui/dialog";
import { Sheet, SheetTrigger, SheetContent } from "@/components/ui/sheet";
import { DropdownMenu, DropdownMenuTrigger, DropdownMenuContent } from "@/components/ui/dropdown-menu";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
```

**Rules:**

- Extend shadcn components via `className` prop only — never modify files inside `components/ui/`
- If the component you need isn't in `components/ui/` yet, add it with `npx shadcn@latest add [name]` before building custom
- Wrap shadcn components in a custom component only if you need to add consistent default props or behaviour across the project

### 14. Image Assets — All images live in `/public/images/`

Organize by file type:

```
public/
└── images/
    ├── jpg/        ← photos, hero backgrounds, banners
    ├── png/        ← logos, screenshots, images needing transparency
    └── svg/        ← icons, illustrations, decorative graphics
```

**Rules:**

- When extracting images from Figma, always save to the correct subfolder above
- Use kebab-case filenames: `hero-banner.jpg`, `logo-dark.svg`, `feature-card.png`
- Reference in components using Next.js `Image` from `next/image`:

```tsx
import Image from 'next/image'

// ✅
<Image src="/images/jpg/hero-banner.jpg" alt="Hero" width={1200} height={600} />
<Image src="/images/svg/logo-dark.svg" alt="Logo" width={120} height={40} />
<Image src="/images/png/feature-card.png" alt="Feature" width={400} height={300} />
```

- Never reference images outside `/public/images/` (no imports from `src/assets/` or similar)
- Never use `<img>` tag — always use Next.js `<Image>` for optimisation

---

## Figma → Code Mapping

| Figma element         | Code output                                                          |
| --------------------- | -------------------------------------------------------------------- |
| Top-level frame       | `module/[feature]/template/[name]-page.tsx`                          |
| Named section / frame | `module/[feature]/components/[name]-section.tsx`                     |
| Reusable component    | Check `components/common/` first, then create                        |
| Color style           | Nearest semantic token (`bg-primary`, `text-muted-foreground`, etc.) |
| Text style            | Heading tag or `text-foreground` / `text-muted-foreground`           |
| Auto layout row       | `flex items-center gap-*`                                            |
| Auto layout column    | `flex flex-col gap-*`                                                |
| Grid                  | `grid grid-cols-* gap-*`                                             |
| Corner radius         | `rounded-sm/md/lg/xl/2xl` from `@theme inline`                       |
| Shadow                | `shadow-sm/md/lg`                                                    |
| Spacing               | Tailwind spacing scale (`gap-4`, `p-6`, `py-20`)                     |
| Image / photo         | Export to `public/images/` in correct subfolder (see below)          |
| Icon (SVG)            | Export to `public/images/svg/`                                       |

---

## File Creation Checklist

For every new page, create these files (in order):

- [ ] `src/module/[feature]/components/[section-name].tsx` — one per Figma section
- [ ] `src/module/[feature]/template/[feature-name]-page.tsx` — assembles sections
- [ ] `src/app/[route]/page.tsx` — thin shell, only if route doesn't exist
- [ ] `public/images/[jpg|png|svg]/[asset-name].[ext]` — for every image extracted from Figma

---

## What NOT to Do

- Do not put logic or state in `page.tsx`
- Do not create components inside `components/ui/` — shadcn only
- Do not duplicate a component that already exists anywhere in the codebase — reuse or extend it
- Do not create a new component without first scanning `components/common/` and `module/*/components/`
- Do not use arbitrary Tailwind values for colors, radii, or shadows
- Do not import globals.css directly in components — it's globally loaded
- Do not create a monolithic single-file page — always split by section
- Do not use named exports for component files — default exports only
- Do not use PascalCase for filenames — kebab-case only
- Do not use `font-inter`, `font-lato`, or any font other than `font-sans`, `font-mono`, `font-heading`
- Do not use `<img>` tags — always use Next.js `<Image>`
- Do not store images anywhere other than `public/images/jpg/`, `public/images/png/`, or `public/images/svg/`
- Do not write desktop-first styles — mobile base always, breakpoints scale up
- Do not use `<a>` tags for internal navigation — always use Next.js `<Link>`
- Do not use `window.location`, `history`, or `URLSearchParams` — always use `next/navigation`
- Do not concatenate or template Tailwind classes — always use `cn()` from `@/lib/utils`
- Do not add `'use client'` to every component — Server Components are the default; add it only when hooks or browser APIs are used
- Do not make a whole page/template `'use client'` because one child needs it — extract the interactive part into its own small client component
- Do not write component props without a TypeScript interface — always define `interface [Name]Props` above the component
- Do not omit `className?: string` from components that render a root element
- Do not use raw `<svg>` or `<img>` for icons — always use Lucide React or React Icons
- Do not use `w-4 h-4` for icon sizing — always use `size-4`
- Do not use React Icons when Lucide has the icon — Lucide is preferred
- Do not use native `<input>`, `<label>`, `<textarea>`, `<select>`, `<button>` when a shadcn equivalent exists in `components/ui/`
- Do not modify any file inside `components/ui/` — extend via `className` only
- Do not build a custom component for something shadcn already provides — run `npx shadcn@latest add [name]` instead

---

## Reference Files

See `references/project-conventions.md` for import aliases and token quick-reference.
