# Tokens and layers

The values themselves come from `tokens/*.tokens.json`; the full reference is `llm/design-tokens.md`.

## Token Quick Reference

Elevation reads the same in both themes: the higher the layer, the lighter it is. `surface-container-high` always moves one step toward the text color.

### Surface Colors (Background Hierarchy)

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

### Semantic Colors

`k-x` is the color you **read**, `k-x-container` is the color you **paint**: `bg-k-error-container/20 text-k-error`.

| Token | Dark (default) | Light | Usage |
|---|---|---|---|
| `k-secondary` | `#4ADE80` | `#026C3C` | Success as text and icon |
| `k-secondary-container` | `#4ADE80` | `#16A25F` | Success as fill: tints, dots, bars |
| `k-error` | `#F87171` | `#B51D2C` | Error as text and icon; solid counter behind `on-primary` |
| `k-error-container` | `#F87171` | `#EB5154` | Error as fill: tints, dots, bars |
| `k-warning` | `#FBBF24` | `#8D4F00` | Warning as text and icon |
| `k-warning-container` | `#FBBF24` | `#D77500` | Warning as fill: tints, dots, bars |

### Accent Colors (subordinate to blue)

| Token | Dark (default) | Light | Usage |
|---|---|---|---|
| `k-accent-violet` | `#A78BFA` | `#6D42CB` | AI/intelligence tags, as text |
| `k-accent-violet-container` | `#A78BFA` | `#9578F1` | Violet as fill: tints, dots |
| `k-accent-teal` | `#22D3EE` | `#00677B` | Data/metrics highlights, as text |
| `k-accent-teal-container` | `#22D3EE` | `#0A9BB7` | Teal as fill: tints, dots |
| `k-primary-tint` | `rgba(77,142,255,0.08)` | `rgba(40,106,238,0.08)` | Info-tinted backgrounds |

Accents **never** appear on buttons, links, focus rings, checked states, or active navigation — those are exclusively blue. ≤10% of any view.

### Controls & Scrim

| Token | Dark (default) | Light | Usage |
|---|---|---|---|
| `control-outline` | `#707481` | `#7F889B` | Checkbox, radio and form field outline |
| `control-track` | `#707481` | `#7F889B` | Switch track when off |
| `control-thumb` | `#E2E2E5` | `#FFFFFF` | Switch and slider thumb |
| `scrim` | `rgba(0,0,0,0.60)` | `rgba(20,26,40,0.45)` | Behind dialogs, sheets, mobile sidebar: `bg-scrim` |

### Data Visualization (charts)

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

Use in order. Two series = chart-1 + chart-5 (color-blind-safe). Grid lines = `ghost-border-10`; status charts use semantic colors instead. Never on UI controls.

### Ghost Borders

| Token | Dark (default) | Light | Usage |
|---|---|---|---|
| `ghost-border-10` | `rgba(194,198,214,0.10)` | `rgba(35,50,81,0.10)` | Chart grids, sub-hairlines |
| `ghost-border` | `rgba(194,198,214,0.15)` | `rgba(35,50,81,0.15)` | Default dividers, card borders |
| `ghost-border-20` | `rgba(194,198,214,0.20)` | `rgba(35,50,81,0.20)` | Emphasized borders: secondary button, dropzone. Not form fields |

`ghost-border*` are **utility classes** (`border-color`), not color tokens. Apply with `border ghost-border`.

### shadcn Semantic Tokens (HSL layer)

Two color layers coexist. Besides the Cortex tokens above, the config maps the standard shadcn tokens to HSL CSS variables — **required** for shadcn components to render. Use Cortex tokens for brand/layout; these come along automatically with shadcn components (focus rings, borders, default fills).

| Token | Notes |
|---|---|
| `background` / `foreground` | = `surface-dim` / `on-surface` |
| `primary` / `primary-foreground` | shadcn primary (Cortex CTAs override with `gradient-primary`) |
| `secondary`, `muted`, `accent`, `popover`, `card` (+ `-foreground`) | `card`, `popover` = `surface-container-low`; `secondary`, `muted`, `accent` = `surface-container-high` |
| `destructive` | shadcn destructive (Cortex uses `k-error` tints) |
| `border`, `input`, `ring` | Borders + `focus-visible:ring-ring` — `--ring` is the **brand blue** of the theme (`k-primary-container`) |
| `chart-1..8` | Categorical chart palette (`hsl(var(--chart-N))`) |
| `sidebar.*` | Sidebar primitive subtokens; background = `surface-container-lowest` |

Full HSL values: `llm/design-tokens.md` → *Semantic (shadcn) Tokens*.

### Typography

| Utility | Size | Weight | Notes |
|---|---|---|---|
| `text-display-sm` | 36px (2.25rem) | 700 | Page titles; shrinks to 26px on mobile |
| `text-title-sm` | 16px (1rem) | 600 | Section headings |
| `text-body-sm` | 13px (0.8125rem) | inherits (400) | **Default body text**, button labels. Sets no weight, so `font-medium` works |
| `text-label-sm` | 11px (0.6875rem) | 500 | Uppercase, 0.05em letter-spacing |
| `text-code-sm` | 12px (0.75rem) | inherits (400) | JetBrains Mono |

**Fonts**: Inter (body), JetBrains Mono (code).

### Border Radius

Base `--radius: 0.5rem` (8px). Variants: `xs` (2px), `sm` (4px — most common), `md` (6px). `lg`/`xl` are **clamped to 6px in the config** (compat aliases for stock shadcn code — prefer `rounded-md`). "Never exceed 6px" is true by construction.

### Elevation (shadows)

Cards and panels use tonal layering — **no shadow**, in either theme. Tiers for floating elements:

| Token | Dark (default) | Light | Usage |
|---|---|---|---|
| `shadow-xs` | `0 1px 2px 0 rgba(0,0,0,0.05)` | `0 1px 2px 0 rgba(35,50,81,0.08)` | Switch thumb, Card root |
| `shadow-thumb` | `0 1px 2px 0 rgba(0,0,0,0.05)` | `0 0 0 1px #7F889B, 0 1px 2px 0 rgba(35,50,81,0.12)` | Slider thumb: in light it carries the outline that white on white needs |
| `shadow-overlay` | `0 8px 24px 0 rgba(0,0,0,0.40)` | `0 2px 6px 0 rgba(35,50,81,0.06), 0 8px 24px 0 rgba(35,50,81,0.14)` | Dropdowns, selects, tooltips, popovers, command |
| `shadow-ambient` | `0 32px 64px 0 rgba(0,0,0,0.12)` | `0 8px 20px 0 rgba(35,50,81,0.06), 0 32px 64px 0 rgba(35,50,81,0.18)` | Modals, dialogs, sheets |
| `shadow-glow-primary` | `0 0 24px 0 rgba(77,142,255,0.25)` | `0 6px 20px 0 rgba(40,106,238,0.28)` | Blue halo, only on `gradient-primary` elements, max 1 per viewport |

### Motion

Durations: `--motion-fast` 150ms (hovers) · `--motion-base` 200ms (entrances/exits) · `--motion-slow` 300ms (sheets/drawers). Easings: `ease-out` (default), `ease-in-out` (movement), `linear` (loops only). Nothing >300ms except loops; no springs; respect `prefers-reduced-motion`.

| Name | Duration | Easing | Usage |
|---|---|---|---|
| `fade-in` | 200ms | ease-out | Modals, dropdowns, page transitions |
| `slide-up` | 200ms | ease-out | Modal content entry |
| `pulse-ring` | 2s | linear infinite | StatusDot loading |
| `accordion-down/up` | 200ms | ease-out | Accordion expand/collapse |
| `caret-blink` | 1.25s | ease-out infinite | OTP input cursor |

### Interaction States

- **Hover**: filled/gradient → `hover:brightness-hover` (lighter in dark, darker in light); transparent → fill `bg-surface-container-high` (ghost) or `/50` (bordered). Hover never moves/scales elements.
- **Pressed**: `active:brightness-pressed` (filled) / `active:bg-surface-container-high/70` (transparent).
- **Checked/active/selected**: `bg-k-primary-container` + glyph `text-on-primary`.
- **Disabled**: `opacity-50` (+ `pointer-events-none` buttons, `cursor-not-allowed` inputs).
- **Focus ring**: always **2px**, brand blue. Compact controls `focus-visible:ring-2 ring-ring ring-offset-2`; form fields `focus:border-k-primary-container focus:ring-2 ring-k-primary-container/50` (no offset); full-width rows `focus-visible:ring-2 ring-ring/50` (no offset).
- **Semantic tint ladder** (on `-container` tokens): rest `/20` → hover `/30` → border `/40`.
- **Scrim**: `bg-scrim` + `backdrop-blur-sm` behind dialogs.

### Control Heights

`sm` h-8 (32px) · **default h-9 (36px)** · `lg` h-10 (40px). Button, Input and Select trigger all default to **h-9** — one form row, one height, zero hacks.

### Gradient Utility

```css
--gradient-primary: linear-gradient(135deg, var(--k-primary) 0%, var(--k-primary-container) 100%);
.gradient-primary { background: var(--gradient-primary); }
```

### cn() Utility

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

## Z-Index Layers

| Layer | Value | Elements |
|---|---|---|
| base | 0 | Page content |
| sidebar | 10 | Sidebar |
| topbar | 20 | Topbar |
| popover | 100 | Dropdowns, selects, tooltips, popovers, command palette |
| overlay | 150 | Standalone scrims (mobile-nav backdrop) |
| modal | 200 | Dialogs, sheets, drawers (+ their co-located Radix overlay) |
| toast | 300 | Toasts |

Stock-shadcn `z-50` on floating content is normalized to `z-[100]` at port time.
