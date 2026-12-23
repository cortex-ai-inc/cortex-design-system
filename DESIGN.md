# Design System — Cortex Design System

A portable, self-contained visual specification for all Cortex AI products. Read this file before
generating or modifying any UI. Every value here is canonical — never invent tokens, colors, sizes,
or spacing that are not documented below.

> Two color layers coexist: **Cortex tokens** (brand/layout — use these deliberately) and the
> **shadcn HSL layer** (comes along automatically with shadcn components — focus rings, borders,
> default fills). Stack: React 19 + TypeScript + Tailwind CSS (v4 for new projects, 3.4 supported) + Radix + shadcn/ui (New York style)
> + `class-variance-authority` + `clsx` + `tailwind-merge`. Icons: `lucide-react`.

---

## 🎨 Visual Theme & Atmosphere

- **Dark only** — no light mode. Deep charcoal/obsidian surfaces throughout.
- **Tonal layering over shadows** — depth comes from surface colors, not drop shadows.
- **Blue gradient accent** — `#ADC6FF → #4D8EFF` is the signature gradient for primary actions.
- **Compact & information-dense** — 13px default body text, tight spacing.
- **Rectangular by default** — practical border-radius capped at 6px.
- **Semantic color** — green = success, red = error, yellow = warning, blue = primary/interactive.
- **Personality** — modern, precise, professional, engineered. Subtle over decorative.

---

## 🎯 Color Palette

### Surfaces (background hierarchy — build depth by layering these)

| Token | Value | Usage |
|---|---|---|
| `surface-dim` | `#111319` | Main app background; input fills |
| `surface-container-lowest` | `#0C0E14` | Sidebar background; dark text on gradient |
| `surface-container-low` | `#191B22` | Cards, panels, menus, popovers |
| `surface-container-high` | `#282A30` | Hover states, active items, tooltips |
| `surface-container-highest` | `rgba(40,42,48,0.70)` | Glassmorphism overlays |

### Brand & Text

| Token | Value | Usage |
|---|---|---|
| `k-primary` | `#ADC6FF` | Light blue accent, gradient **start**, links, active nav border |
| `k-primary-container` | `#4D8EFF` | Darker blue, gradient **end**, focus rings, checked/active fills |
| `on-surface` | `#E2E2E5` | Primary text |
| `on-surface-variant` | `#C2C6D6` | Secondary text, labels, placeholders |

### Semantic

| Token | Value | Meaning |
|---|---|---|
| `k-secondary` | `#4ADE80` | Success, resolved, active |
| `k-error` | `#F87171` | Error, destructive, critical |
| `k-warning` | `#FBBF24` | Warning, pending, attention |

### Accents (subordinate to blue — **labels only**, ≤10% of any view)

| Token | Value | Usage |
|---|---|---|
| `k-accent-violet` | `#A78BFA` | AI/intelligence tags, feature badges |
| `k-accent-teal` | `#22D3EE` | Data/metrics highlights, sparklines |
| `k-primary-tint` | `rgba(77,142,255,0.08)` | Info-tinted backgrounds |

> Accents **never** appear on buttons, links, focus rings, checked states, or active navigation —
> those are exclusively blue.

### Ghost Borders (utility `border-color` classes, not color tokens — apply with `border ghost-border`)

| Class | Value | Usage |
|---|---|---|
| `ghost-border-10` | `rgba(194,198,214,0.10)` | Chart grids, sub-hairlines |
| `ghost-border` | `rgba(194,198,214,0.15)` | Default dividers, card borders |
| `ghost-border-20` | `rgba(194,198,214,0.20)` | Emphasized/input borders |

### Data Visualization (charts only — never on UI controls)

Use in order: `chart-1` `#4D8EFF` · `chart-2` `#A78BFA` · `chart-3` `#22D3EE` · `chart-4` `#F472B6`
· `chart-5` `#FBBF24` · `chart-6` `#4ADE80` · `chart-7` `#FB923C` · `chart-8` `#94A3B8`.
Two series = `chart-1` + `chart-5` (color-blind-safe). Grid lines = `ghost-border-10`.

### shadcn Semantic Layer (HSL — required for shadcn components; Cortex tokens override brand/layout)

| Token | HSL | Notes |
|---|---|---|
| `background` / `foreground` | `225 19% 8.2%` / `240 5.5% 89.2%` | = `surface-dim` / `on-surface` |
| `card` / `popover` (+ `-foreground`) | `226.7 15.3% 11.6%` / `240 5.5% 89.2%` | = `surface-container-low` / `on-surface` |
| `primary` / `primary-foreground` | `210 40% 98%` / `222.2 47.4% 11.2%` | Cortex CTAs override with `gradient-primary` |
| `secondary` / `muted` / `accent` | `225 9.1% 17.3%` | = `surface-container-high` |
| `muted-foreground` | `228 20% 80%` | = `on-surface-variant` |
| `destructive` | `0 62.8% 30.6%` | Cortex uses `k-error` tints instead |
| `border` / `input` | `223.6 9.9% 21.8%` / `223.6 9.6% 22.5%` | Opaque equivalents of `ghost-border` / `ghost-border-20` |
| `ring` | **`218 100% 65%`** | Focus ring — recolored to **brand blue** (`#4D8EFF`) |
| `sidebar.*` | `background 225 25% 6.3%`, `foreground 228 20% 80%`, `primary 218 100% 65%`, `accent 225 9.1% 17.3%`, `border 222 11.4% 17.3%`, `ring 218 100% 65%` | Sidebar primitive subtokens |

---

## 🔤 Typography

**Fonts:** Inter (`Inter, system-ui, sans-serif`) for body/UI · JetBrains Mono
(`JetBrains Mono, monospace`) for code. Load Inter 400/500/600/700 and JetBrains Mono 400/500.

| Utility | Size | Weight | Line-height | Tracking | Notes |
|---|---|---|---|---|---|
| `text-display-sm` | 36px / 2.25rem | 700 | 1.2 | -0.02em | Page titles; shrinks to **26px / 1.625rem at < 640px** |
| `text-title-sm` | 16px / 1rem | 600 | — | -0.02em | Section headings, card/dialog titles |
| `text-body-sm` | 13px / 0.8125rem | 400 | 1.5 | normal | **Default body text** |
| `text-label-sm` | 11px / 0.6875rem | 500 | — | 0.05em | **UPPERCASE** — labels, table headers, badges |
| `text-code-sm` | 12px / 0.75rem | 400 | — | normal | JetBrains Mono — code, tooltips |

**Rules:** headings use Inter with `tracking-tight` (-0.02em). Body base = Inter 13px, line-height
1.5, `antialiased`. On mobile (`< 768px`), `input/select/textarea` font bumps to 16px to stop iOS
auto-zoom.

---

## 📐 Spacing & Grid

- **Spacing scale** — default Tailwind (4px base unit). Common steps: `gap-2`/`p-2` = 8px ·
  `gap-3`/`p-3` = 12px · `gap-4`/`p-4` = 16px (standard card) · `gap-6` = 24px · `p-5` = 20px
  (card padding) · `p-6` = 24px (dialog/form padding).
- **Form grid** — `grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-5` (1 col mobile → 2 cols at md).
  Full-width fields (textarea, multi-select): add `md:col-span-2`.
- **Content width caps** — forms `max-w-5xl` (1024px) · editors/rich-text `max-w-6xl` (1152px) ·
  dashboards `max-w-7xl` (1280px) · full-width = no cap + `px-6`.
- **Page header** — `flex flex-col gap-3 sm:flex-row` (stack on mobile → row at sm).
- **App shell** — `flex h-screen overflow-hidden`; sidebar is a sibling `<aside>`; main column
  `flex flex-col flex-1 min-w-0`; content `<main class="flex-1 overflow-y-auto p-6">`.
- **Sidebar** — 260px expanded / 72px collapsed (`transition-all duration-200`). **TopBar** — `h-12`
  (48px).
- **Breakpoints** — default Tailwind: `sm` 640 · `md` 768 · `lg` 1024 · `xl` 1280 · `2xl` 1536.
- **Control heights** — `sm` `h-8` (32px) · **default `h-9` (36px)** · `lg` `h-10` (40px). Button,
  Input, and Select trigger all default to `h-9` — one form row, one height. Textarea `min-h-[80px]`.

---

## 🧩 Components (base styling)

Icons are always `w-4 h-4` with `strokeWidth={1.5}` unless noted. All snippets are copy-ready
Tailwind class strings; compose with `cn()`.

### Button (`cva`)
Base: `inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-sm font-medium transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 [&_svg]:size-4 [&_svg]:shrink-0`

| Variant | Classes |
|---|---|
| `default` (primary CTA) | `gradient-primary text-surface-container-lowest text-body-sm hover:brightness-110 active:brightness-95` |
| `secondary` | `bg-transparent border ghost-border-20 text-on-surface text-body-sm hover:bg-surface-container-high/50 active:bg-surface-container-high/70` |
| `destructive` | `bg-k-error/20 text-k-error border border-k-error/40 text-body-sm hover:bg-k-error/30 active:brightness-95` |
| `ghost` | `text-on-surface-variant text-body-sm hover:bg-surface-container-high hover:text-on-surface active:bg-surface-container-high/70` |
| `outline` | `border ghost-border bg-transparent text-on-surface text-body-sm hover:bg-surface-container-high/50 active:bg-surface-container-high/70` |
| `link` | `text-k-primary text-body-sm underline-offset-4 hover:underline` |

Sizes: `default` h-9 px-4 py-2 · `sm` h-8 px-3 · `lg` h-10 px-6 · `icon` h-8 w-8.
**Primary CTA law:** blue gradient + **dark** text (`text-surface-container-lowest`) + sentence-case
`text-body-sm`, weight 500 from the base. Never put light text on the gradient (fails contrast on the light end). Loading =
consumer renders a Spinner and sets `disabled` (no `loading` prop).

### Input / Textarea (native, no variants)
`flex h-9 w-full rounded-sm border ghost-border-20 bg-surface-dim px-3 py-2 text-body-sm text-on-surface placeholder:text-on-surface-variant/70 focus:outline-none focus:ring-2 focus:ring-k-primary-container/50 disabled:cursor-not-allowed disabled:opacity-50`
Textarea = same, swap `h-9` → `min-h-[80px]`. Error state: border → `border-k-error/50`, message
below in `text-k-error`. No hover change. Focus uses `focus:` (not `focus-visible:`), **no offset**.

### Card (no variants, static container)
Root: `rounded-md border ghost-border bg-surface-container-low text-card-foreground shadow-xs`
Parts: `CardHeader` = `flex flex-col gap-1.5 p-5` · `CardTitle` = `text-title-sm font-semibold leading-none tracking-tight text-on-surface` · `CardDescription` = `text-body-sm text-on-surface-variant` · `CardContent` = `p-5 pt-0` · `CardFooter` = `flex items-center p-5 pt-0`.

### Badge (`cva`, non-interactive label)
Base: `inline-flex items-center gap-1.5 rounded-sm px-2 py-0.5 text-label-sm font-medium`. Icons
here are `size-3` (12px). All variants are `bg-<token>/20 text-<token>`: `default`
(surface-container-high / on-surface-variant), `primary` (k-primary), `success` (k-secondary),
`warning` (k-warning), `destructive` (k-error), `accent-violet`, `accent-teal`. `outline` =
`border ghost-border` transparent. **Cortex badges are `rounded-sm`, not `rounded-full`.**

### Select / DropdownMenu (Radix)
Trigger matches Input exactly + `ChevronDown h-4 w-4 opacity-50`. Content:
`z-[100] rounded-md border border-on-surface-variant/10 bg-surface-container-low shadow-overlay animate-fade-in`.
Items: `rounded-sm px-2 py-1.5 text-body-sm focus:bg-surface-container-high focus:text-on-surface`;
destructive item `text-k-error focus:bg-k-error/10`.

### Dialog / AlertDialog (Radix — confirmations & small interactions ONLY)
Overlay: `bg-black/60 backdrop-blur-sm z-[200]`. Content:
`bg-surface-container-low z-[200] rounded-md border border-on-surface-variant/15 p-6 shadow-ambient`,
centered. Width tiers via `max-w-*`: confirmations `sm:max-w-[440px]` · forms `sm:max-w-[560px]` ·
complex `sm:max-w-[720px]`. Title `text-title-sm text-on-surface`; description
`text-body-sm text-on-surface-variant`; footer `flex flex-col-reverse gap-2 sm:flex-row sm:justify-end`.
**Never place create/edit forms in a dialog — use a dedicated page.**

### Checkbox / RadioGroup / Switch (Radix)
Checkbox: `h-4 w-4 shrink-0 rounded-sm border border-on-surface-variant/30 bg-transparent`; checked
`data-[state=checked]:bg-k-primary-container` with dark glyph `text-surface-container-lowest`
(`Check h-3 w-3 strokeWidth={2.5}`). RadioGroup mirrors this with a dark center dot. Switch: track
`h-5 w-9 rounded-full border-2 border-transparent shadow-xs` — unchecked `bg-surface-container-high`,
checked `bg-k-primary-container`; thumb `h-4 w-4 rounded-full bg-on-surface` translating
`translate-x-0 → translate-x-4`.

### Tooltip (Radix)
`z-[100] overflow-hidden rounded-sm bg-surface-container-high px-2.5 py-1 text-code-sm text-on-surface shadow-overlay animate-fade-in`. Default open delay 700ms.

### Alert (custom, `cva`, non-interactive)
Base: `relative w-full rounded-md border px-4 py-3 text-body-sm flex gap-3 [&_svg]:w-4 [&_svg]:h-4 [&_svg]:shrink-0 [&_svg]:mt-0.5`.
Variants `bg-<token>/10 border-<token>/40 [&>svg]:text-<token>`: `info` (k-primary-container, `Info`),
`success` (k-secondary, `CircleCheck`), `warning` (k-warning, `TriangleAlert`), `error` (k-error,
`CircleAlert`). `AlertTitle` = `text-on-surface font-semibold`; `AlertDescription` =
`text-on-surface-variant`.

### Table (native HTML)
Wrapper `relative w-full overflow-x-auto`; header cell `h-10 px-2 text-left font-medium`; data cell
`p-2`; row `hover:bg-muted/50 data-[state=selected]:bg-muted border-b transition-colors`.
> Exception: Table uses the shadcn `muted`/`foreground` tokens rather than Cortex `surface-*`/
> `on-surface`. Responsive = horizontal scroll; give the inner table a `min-w-[…]` when columns overflow.

---

## 🌓 Shadows & Elevation

Cards and panels rely on **tonal layering** — no heavy shadow. Four tiers for floating elements:

| Token | Value | When |
|---|---|---|
| `shadow-xs` | `0 1px 2px 0 rgb(0 0 0 / 0.05)` | Switch thumb, Card root (near-invisible) |
| `shadow-overlay` | `0 8px 24px rgba(0,0,0,0.40)` | Dropdowns, selects, tooltips, popovers, command |
| `shadow-ambient` | `0 32px 64px rgba(0,0,0,0.12)` | Modals, dialogs, sheets |
| `shadow-glow-primary` | `0 0 24px 0 rgba(77,142,255,0.25)` | Blue halo — **only** on `gradient-primary` CTAs, **max 1 per viewport** |

Scrim behind dialogs/sheets: `rgba(0,0,0,0.60)` + `backdrop-blur-sm`.

---

## 🌀 Animations & Transitions

Durations: `--motion-fast` 150ms (hovers) · `--motion-base` 200ms (entrances/exits) ·
`--motion-slow` 300ms (sheets/drawers).
Easings: `ease-out` `cubic-bezier(0,0,0.2,1)` (default) · `ease-in-out` `cubic-bezier(0.4,0,0.2,1)`
(movement) · `linear` (loops only).

| Keyframe | Duration | Easing | Usage |
|---|---|---|---|
| `fade-in` | 200ms | ease-out | Modals, dropdowns, page transitions |
| `slide-up` | 200ms | ease-out | Modal content entry (`translateY(10px)→0` + opacity) |
| `accordion-down` / `accordion-up` | 200ms | ease-out | Accordion expand/collapse |
| `pulse-ring` | 2s | linear infinite | StatusDot loading (`scale 1→1.5`, `opacity .2→0`) |
| `caret-blink` | 1.25s | ease-out infinite | OTP input cursor |

**Rules:** nothing > 300ms except loops · no springs/bounce · hover **never** moves or scales
elements · respect `prefers-reduced-motion`.

---

## ✅ Usage Guidelines (Do's & Don'ts)

**Do**
- Build depth with surface tokens (`surface-dim` → `-container-low` → `-container-high`).
- Use the gradient + dark sentence-case label for the single primary action per view.
- Keep every control in a form row at `h-9`.
- Use `rounded-sm` (buttons, inputs, badges) and `rounded-md` (cards, dialogs, menus).
- Give icons `w-4 h-4 strokeWidth={1.5}` (lucide-react).
- Route create/edit to dedicated pages; toggle view/edit with `?mode=edit`.
- Compose classes with `cn()`.

**Don't**
- ❌ Exceed 6px border-radius on rectangular elements (`rounded-lg`/`xl` are clamped to 6px anyway).
  `rounded-full` is reserved for inherently circular elements (Switch, Spinner, StatusDot, avatar
  fallback, Slider thumb, radio dot).
- ❌ Put light text (`on-surface`) on the blue gradient — always `text-surface-container-lowest`.
- ❌ Use accent colors (violet/teal) on buttons, links, focus rings, checked states, or active nav.
- ❌ Separate major sections with 1px borders — use a tonal surface shift instead.
- ❌ Put create/edit forms in a modal/sheet/drawer.
- ❌ Invent colors, sizes, or spacing outside this document.
- ❌ Use more than one `shadow-glow-primary` per viewport.

---

## 📱 Responsive Behavior

| Breakpoint | Behavior |
|---|---|
| base (`< 640`) | Single column; sidebar becomes a hidden overlay (hamburger, backdrop `bg-black/50`); form grids collapse to 1 col; tables scroll horizontally; `text-display-sm` → 26px; inputs → 16px font |
| `sm` (`≥ 640`) | Page headers switch `flex-col → flex-row` |
| `md` (`≥ 768`) | Form grids become 2 columns (`md:grid-cols-2`); mobile font bump ends |
| `lg` (`≥ 1024`) | Sidebar pinned/visible (`lg:hidden` hamburger disappears) |
| `xl` (`≥ 1280`) | Wider content caps apply |

---

## 🔧 Utilities & Appendix

### Gradient
```css
--gradient-primary: linear-gradient(135deg, #ADC6FF 0%, #4D8EFF 100%);
.gradient-primary { background: var(--gradient-primary); }
```

### Focus rings (always **2px**, brand blue)
- Compact controls (Button, Checkbox, Badge): `focus-visible:ring-2 ring-ring ring-offset-2`.
- Form fields (Input, Select, Textarea): `focus:ring-2 ring-k-primary-container/50` (no offset).
- Full-width rows: `focus-visible:ring-2 ring-ring/50` (no offset).

### Interaction state recipes
- Hover — filled/gradient `hover:brightness-110`; transparent → fill `bg-surface-container-high`
  (ghost) or `/50` (bordered). Hover never moves/scales.
- Pressed — `active:brightness-95` (filled) / `active:bg-surface-container-high/70` (transparent).
- Checked/active/selected — `bg-k-primary-container` + dark glyph `text-surface-container-lowest`.
- Disabled — `opacity-50` (+ `pointer-events-none` on buttons, `cursor-not-allowed` on inputs).
- Semantic tint ladder — rest `/20` → hover `/30` → border `/40`.

### Icon sizing exceptions
`size-3` (12px) inside `text-label-sm` chips (Badge) · `w-3 h-3` breadcrumb chevrons ·
`w-5 h-5` large decorative · `Loader2 animate-spin` for spinners.

### Z-index layers
`base` 0 · `sidebar` 10 · `topbar` 20 · `popover` 100 (dropdowns, selects, tooltips, popovers,
command) · `overlay` 150 (standalone scrims) · `modal` 200 (dialogs, sheets, drawers) · `toast` 300.

### Border-radius scale
`--radius` 0.5rem (8px) base → `xs` 2px · `sm` 4px (most common) · `md` 6px (practical max) ·
`lg`/`xl` clamped to 6px (compat aliases for stock shadcn — prefer `rounded-md`).

### `cn()` helper
```ts
import { clsx, type ClassValue } from "clsx"
import { extendTailwindMerge } from "tailwind-merge"

// Without this, tailwind-merge reads text-body-sm & co. as text COLORS and drops
// them (or the real color) whenever both sit on the same element.
const twMerge = extendTailwindMerge({
  extend: {
    classGroups: {
      "font-size": [{ text: ["display-sm", "title-sm", "body-sm", "label-sm", "code-sm"] }],
    },
  },
})

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}
```
