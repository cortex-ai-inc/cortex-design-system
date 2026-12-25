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

- **Dark by default, light on request** — two themes, same token names, same classes. Dark lives on
  `:root`; light is `class="light"` on `<html>`. Never write `dark:`/`light:` variants.
- **Tonal layering over shadows** — depth comes from surface colors, not drop shadows.
- **Blue gradient accent** — `k-primary → k-primary-container` is the signature gradient for primary
  actions (dark `#ADC6FF → #4D8EFF`, light `#1650C4 → #286AEE`).
- **Compact & information-dense** — 13px default body text, tight spacing.
- **Rectangular by default** — practical border-radius capped at 6px.
- **Semantic color** — green = success, red = error, yellow = warning, blue = primary/interactive.
- **Personality** — modern, precise, professional, engineered. Subtle over decorative.

---

## 🎯 Color Palette

The higher the layer, the lighter it is, in both themes. Only `surface-container-high` changes
direction: it always moves one step toward the text color.

### Surfaces (background hierarchy — build depth by layering these)

| Token | Dark (default) | Light | Usage |
|---|---|---|---|
| `surface-dim` | `#111319` | `#F7F9FC` | Main app background, input fills |
| `surface-container-lowest` | `#0C0E14` | `#EFF3F8` | Sidebar background, code blocks, inset wells |
| `surface-container-low` | `#191B22` | `#FFFFFF` | Cards, panels, menus, popovers |
| `surface-container-high` | `#282A30` | `#E1E7F0` | Hover states, active items, tooltips |
| `surface-container-highest` | `rgba(40,42,48,0.70)` | `rgba(225,231,240,0.70)` | Glassmorphism overlays |

### Brand & Text

| Token | Dark (default) | Light | Usage |
|---|---|---|---|
| `k-primary` | `#ADC6FF` | `#1650C4` | Blue as text: links, active labels, gradient start |
| `k-primary-container` | `#4D8EFF` | `#286AEE` | Blue as fill: gradient end, focus rings, checked and active fills |
| `on-primary` | `#0C0E14` | `#FFFFFF` | Text and glyphs on the gradient and on any solid accent fill |
| `on-surface` | `#E2E2E5` | `#141A28` | Primary text |
| `on-surface-variant` | `#C2C6D6` | `#3E485B` | Secondary text, labels, navigation |
| `on-surface-muted` | `rgba(194,198,214,0.70)` | `#646D80` | Tertiary text: placeholders, timestamps, hints. Not on `surface-container-high` in light (4.2:1) |

### Semantic (`k-x` is text, `k-x-container` is fill)

| Token | Dark (default) | Light | Usage |
|---|---|---|---|
| `k-secondary` | `#4ADE80` | `#026C3C` | Success as text and icon |
| `k-secondary-container` | `#4ADE80` | `#16A25F` | Success as fill: tints, dots, bars |
| `k-error` | `#F87171` | `#B51D2C` | Error as text and icon; solid counter behind `on-primary` |
| `k-error-container` | `#F87171` | `#EB5154` | Error as fill: tints, dots, bars |
| `k-warning` | `#FBBF24` | `#8D4F00` | Warning as text and icon |
| `k-warning-container` | `#FBBF24` | `#D77500` | Warning as fill: tints, dots, bars |

### Accents (subordinate to blue — **labels only**, ≤10% of any view)

| Token | Dark (default) | Light | Usage |
|---|---|---|---|
| `k-accent-violet` | `#A78BFA` | `#6D42CB` | AI/intelligence tags, as text |
| `k-accent-violet-container` | `#A78BFA` | `#9578F1` | Violet as fill: tints, dots |
| `k-accent-teal` | `#22D3EE` | `#00677B` | Data/metrics highlights, as text |
| `k-accent-teal-container` | `#22D3EE` | `#0A9BB7` | Teal as fill: tints, dots |
| `k-primary-tint` | `rgba(77,142,255,0.08)` | `rgba(40,106,238,0.08)` | Info-tinted backgrounds |

> Accents **never** appear on buttons, links, focus rings, checked states, or active navigation —
> those are exclusively blue.

### Controls and scrim

| Token | Dark (default) | Light | Usage |
|---|---|---|---|
| `control-outline` | `#707481` | `#7F889B` | Checkbox, radio and form field outline |
| `control-track` | `#707481` | `#7F889B` | Switch track when off |
| `control-thumb` | `#E2E2E5` | `#FFFFFF` | Switch and slider thumb |
| `scrim` | `rgba(0,0,0,0.60)` | `rgba(20,26,40,0.45)` | Behind dialogs, sheets and the mobile sidebar: `bg-scrim` |

The outline and the track are opaque and keep 3:1 on every page surface in both themes (WCAG 1.4.11).

### Ghost Borders (utility `border-color` classes, not color tokens — apply with `border ghost-border`)

| Token | Dark (default) | Light | Usage |
|---|---|---|---|
| `ghost-border-10` | `rgba(194,198,214,0.10)` | `rgba(35,50,81,0.10)` | Chart grids, sub-hairlines |
| `ghost-border` | `rgba(194,198,214,0.15)` | `rgba(35,50,81,0.15)` | Default dividers, card borders |
| `ghost-border-20` | `rgba(194,198,214,0.20)` | `rgba(35,50,81,0.20)` | Emphasized borders: secondary button, dropzone. Not form fields |

### Data Visualization (charts only — never on UI controls)

| Token | Dark (default) | Light | Note |
|---|---|---|---|
| `chart-1` | `#4D8EFF` | `#286AEE` | Brand blue: the first series is always the signature |
| `chart-2` | `#A78BFA` | `#6D4BBC` | Violet |
| `chart-3` | `#22D3EE` | `#1496AC` | Cyan |
| `chart-4` | `#F472B6` | `#B2397C` | Pink |
| `chart-5` | `#FBBF24` | `#A76700` | Amber |
| `chart-6` | `#4ADE80` | `#2E9D61` | Green |
| `chart-7` | `#FB923C` | `#B64C1B` | Orange: 7+ series only |
| `chart-8` | `#94A3B8` | `#6A7C95` | Slate: "other/remainder" series |

Use in order. Two series = `chart-1` + `chart-5` (color-blind-safe). Grid lines = `ghost-border-10`.

### shadcn Semantic Layer (HSL — required for shadcn components; Cortex tokens override brand/layout)

| Token | Dark (default) | Light | Notes |
|---|---|---|---|
| `background` | `225 19% 8.2%` | `216 45.5% 97.8%` | = `surface-dim` |
| `foreground` | `240 5.5% 89.2%` | `222 33.3% 11.8%` | = `on-surface` |
| `card` | `226.7 15.3% 11.6%` | `0 0% 100%` | = `surface-container-low`; `popover` is the same |
| `primary` | `210 40% 98%` | `222.2 47.4% 11.2%` | Cortex CTAs override with `gradient-primary` |
| `primary-foreground` | `222.2 47.4% 11.2%` | `210 40% 98%` | Text on `primary` |
| `secondary` | `225 9.1% 17.3%` | `216 33.3% 91.2%` | = `surface-container-high`; `muted` and `accent` are the same |
| `muted-foreground` | `228 20% 80%` | `219 19% 30%` | = `on-surface-variant` |
| `destructive` | `0 62.8% 30.6%` | `354.1 72.4% 41.2%` | Cortex uses the `k-error` pair instead |
| `border` | `223.6 9.9% 21.8%` | `222.9 11.9% 88.4%` | Opaque equivalent of `ghost-border` |
| `input` | `225.9 7.1% 47.3%` | `220.7 12.3% 55.3%` | = `control-outline` |
| `ring` | `218 100% 65%` | `220 85.3% 54.5%` | Focus ring: the **brand blue** of the theme |
| `sidebar-background` | `225 25% 6.3%` | `213.3 39.1% 95.5%` | = `surface-container-lowest` |

Every value: `tokens/cortex.css`.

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
| `default` (primary CTA) | `gradient-primary text-on-primary text-body-sm hover:brightness-hover active:brightness-pressed` |
| `secondary` | `bg-transparent border ghost-border-20 text-on-surface text-body-sm hover:bg-surface-container-high/50 active:bg-surface-container-high/70` |
| `destructive` | `bg-k-error-container/20 text-k-error border border-k-error-container/40 text-body-sm hover:bg-k-error-container/30 active:brightness-pressed` |
| `ghost` | `text-on-surface-variant text-body-sm hover:bg-surface-container-high hover:text-on-surface active:bg-surface-container-high/70` |
| `outline` | `border ghost-border bg-transparent text-on-surface text-body-sm hover:bg-surface-container-high/50 active:bg-surface-container-high/70` |
| `link` | `text-k-primary text-body-sm underline-offset-4 hover:underline` |

Sizes: `default` h-9 px-4 py-2 · `sm` h-8 px-3 · `lg` h-10 px-6 · `icon` h-8 w-8.
**Primary CTA law:** blue gradient + `text-on-primary` (dark in dark, white in light) + sentence-case
`text-body-sm`, weight 500 from the base. Never put `text-on-surface` on the gradient (fails contrast in both themes). Loading =
consumer renders a Spinner and sets `disabled` (no `loading` prop).

### Input / Textarea (native, no variants)
`flex h-9 w-full rounded-sm border border-control-outline bg-surface-dim px-3 py-2 text-body-sm text-on-surface placeholder:text-on-surface-muted focus:outline-none focus:border-k-primary-container focus:ring-2 focus:ring-k-primary-container/50 disabled:cursor-not-allowed disabled:opacity-50`
Textarea = same, swap `h-9` → `min-h-[80px]`. Error state: border → `border-k-error-container`, message
below in `text-k-error`. No hover change. Focus uses `focus:` (not `focus-visible:`), **no offset**.

### Card (no variants, static container)
Root: `rounded-md border ghost-border bg-surface-container-low text-card-foreground shadow-xs`
Parts: `CardHeader` = `flex flex-col gap-1.5 p-5` · `CardTitle` = `text-title-sm font-semibold leading-none tracking-tight text-on-surface` · `CardDescription` = `text-body-sm text-on-surface-variant` · `CardContent` = `p-5 pt-0` · `CardFooter` = `flex items-center p-5 pt-0`.

### Badge (`cva`, non-interactive label)
Base: `inline-flex items-center gap-1.5 rounded-sm px-2 py-0.5 text-label-sm font-medium`. Icons
here are `size-3` (12px). Every color, `primary` included, is
`bg-<token>-container/20 text-<token>`: `default`
(surface-container-high / on-surface-variant), `primary` (k-primary), `success` (k-secondary),
`warning` (k-warning), `destructive` (k-error), `accent-violet`, `accent-teal`. `outline` =
`border ghost-border` transparent. **Cortex badges are `rounded-sm`, not `rounded-full`.**

### Select / DropdownMenu (Radix)
Trigger matches Input exactly + `ChevronDown h-4 w-4 opacity-50`. Content:
`z-[100] rounded-md border border-on-surface-variant/10 bg-surface-container-low shadow-overlay animate-fade-in`.
Items: `rounded-sm px-2 py-1.5 text-body-sm focus:bg-surface-container-high focus:text-on-surface`;
destructive item `text-k-error focus:bg-k-error-container/10`.

### Dialog / AlertDialog (Radix — confirmations & small interactions ONLY)
Overlay: `bg-scrim backdrop-blur-sm z-[200]`. Content:
`bg-surface-container-low z-[200] rounded-md border border-on-surface-variant/15 p-6 shadow-ambient`,
centered. Width tiers via `max-w-*`: confirmations `sm:max-w-[440px]` · forms `sm:max-w-[560px]` ·
complex `sm:max-w-[720px]`. Title `text-title-sm text-on-surface`; description
`text-body-sm text-on-surface-variant`; footer `flex flex-col-reverse gap-2 sm:flex-row sm:justify-end`.
**Never place create/edit forms in a dialog — use a dedicated page.**

### Checkbox / RadioGroup / Switch (Radix)
Checkbox: `h-4 w-4 shrink-0 rounded-sm border border-control-outline bg-transparent`; checked
`data-[state=checked]:bg-k-primary-container` with glyph `text-on-primary`
(`Check h-3 w-3 strokeWidth={2.5}`). RadioGroup mirrors this with an `on-primary` center dot. Switch: track
`h-5 w-9 rounded-full border-2 border-transparent shadow-xs` — unchecked `bg-control-track`,
checked `bg-k-primary-container`; thumb `h-4 w-4 rounded-full bg-control-thumb` translating
`translate-x-0 → translate-x-4`.

### Tooltip (Radix)
`z-[100] overflow-hidden rounded-sm bg-surface-container-high px-2.5 py-1 text-code-sm text-on-surface shadow-overlay animate-fade-in`. Default open delay 700ms.

### Alert (custom, `cva`, non-interactive)
Base: `relative w-full rounded-md border px-4 py-3 text-body-sm flex gap-3 [&_svg]:w-4 [&_svg]:h-4 [&_svg]:shrink-0 [&_svg]:mt-0.5`.
Variants `bg-<token>-container/10 border-<token>-container/40 [&>svg]:text-<token>`: `info` (k-primary-container, `Info`),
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

Cards and panels rely on **tonal layering** — no heavy shadow, in either theme:

| Token | Dark (default) | Light | Usage |
|---|---|---|---|
| `shadow-xs` | `0 1px 2px 0 rgba(0,0,0,0.05)` | `0 1px 2px 0 rgba(35,50,81,0.08)` | Switch thumb, Card root |
| `shadow-thumb` | `0 1px 2px 0 rgba(0,0,0,0.05)` | `0 0 0 1px #7F889B, 0 1px 2px 0 rgba(35,50,81,0.12)` | Slider thumb: in light it carries the outline that white on white needs |
| `shadow-overlay` | `0 8px 24px 0 rgba(0,0,0,0.40)` | `0 2px 6px 0 rgba(35,50,81,0.06), 0 8px 24px 0 rgba(35,50,81,0.14)` | Dropdowns, selects, tooltips, popovers, command |
| `shadow-ambient` | `0 32px 64px 0 rgba(0,0,0,0.12)` | `0 8px 20px 0 rgba(35,50,81,0.06), 0 32px 64px 0 rgba(35,50,81,0.18)` | Modals, dialogs, sheets |
| `shadow-glow-primary` | `0 0 24px 0 rgba(77,142,255,0.25)` | `0 6px 20px 0 rgba(40,106,238,0.28)` | Blue halo, only on `gradient-primary` elements, max 1 per viewport |

Scrim behind dialogs/sheets: `bg-scrim` + `backdrop-blur-sm`.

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
- Use the gradient + `text-on-primary` sentence-case label for the single primary action per view.
- Paint semantic tints and dots with `-container` tokens, and write semantic text with the base token.
- Check both themes before shipping a screen.
- Keep every control in a form row at `h-9`.
- Use `rounded-sm` (buttons, inputs, badges) and `rounded-md` (cards, dialogs, menus).
- Give icons `w-4 h-4 strokeWidth={1.5}` (lucide-react).
- Route create/edit to dedicated pages; toggle view/edit with `?mode=edit`.
- Compose classes with `cn()`.

**Don't**
- ❌ Exceed 6px border-radius on rectangular elements (`rounded-lg`/`xl` are clamped to 6px anyway).
  `rounded-full` is reserved for inherently circular elements (Switch, Spinner, StatusDot, avatar
  fallback, Slider thumb, radio dot).
- ❌ Put `on-surface` text on the blue gradient — always `text-on-primary`.
- ❌ Write `dark:`/`light:` variants, `text-white`, scrims in raw black or raw hex: they break one of the themes.
- ❌ Use accent colors (violet/teal) on buttons, links, focus rings, checked states, or active nav.
- ❌ Separate major sections with 1px borders — use a tonal surface shift instead.
- ❌ Put create/edit forms in a modal/sheet/drawer.
- ❌ Invent colors, sizes, or spacing outside this document.
- ❌ Use more than one `shadow-glow-primary` per viewport.

---

## 📱 Responsive Behavior

| Breakpoint | Behavior |
|---|---|
| base (`< 640`) | Single column; sidebar becomes a hidden overlay (hamburger, backdrop `bg-scrim`); form grids collapse to 1 col; tables scroll horizontally; `text-display-sm` → 26px; inputs → 16px font |
| `sm` (`≥ 640`) | Page headers switch `flex-col → flex-row` |
| `md` (`≥ 768`) | Form grids become 2 columns (`md:grid-cols-2`); mobile font bump ends |
| `lg` (`≥ 1024`) | Sidebar pinned/visible (`lg:hidden` hamburger disappears) |
| `xl` (`≥ 1280`) | Wider content caps apply |

---

## 🔧 Utilities & Appendix

### Gradient
```css
--gradient-primary: linear-gradient(135deg, var(--k-primary) 0%, var(--k-primary-container) 100%);
.gradient-primary { background: var(--gradient-primary); }
```

### Focus rings (always **2px**, brand blue)
- Compact controls (Button, Checkbox, Badge): `focus-visible:ring-2 ring-ring ring-offset-2`.
- Form fields (Input, Select, Textarea): `focus:border-k-primary-container focus:ring-2 ring-k-primary-container/50` (no offset).
- Full-width rows: `focus-visible:ring-2 ring-ring/50` (no offset).

### Interaction state recipes
- Hover — filled/gradient `hover:brightness-hover`; transparent → fill `bg-surface-container-high`
  (ghost) or `/50` (bordered). Hover never moves/scales.
- Pressed — `active:brightness-pressed` (filled) / `active:bg-surface-container-high/70` (transparent).
- Both filters move the fill away from its label: dark 1.1 and 0.95, light 0.95 and 0.9. Never
  `brightness-110` in light, where the white label drops to 4.1:1.
- Checked/active/selected — `bg-k-primary-container` + glyph `text-on-primary`.
- Disabled — `opacity-50` (+ `pointer-events-none` on buttons, `cursor-not-allowed` on inputs).
- Semantic tint ladder — on the `-container` token: rest `/20` → hover `/30` → border `/40`.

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
