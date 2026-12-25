# Cortex Design System — LLM Guide

This repository documents the Cortex Design System used across all Cortex AI products. As an LLM, read this file first to understand the system before answering questions or generating code.

## Repository Map

| Path | What you'll find |
|---|---|
| `CLAUDE.md` (this file) | Design principles, quick-reference tokens, component index |
| `tokens/cortex.tokens.json` | **Source of truth for token values**, dark theme (DTCG 2025.10). Edit it, then run `make tokens` |
| `tokens/cortex.light.tokens.json` | Light theme: only the values that differ from dark |
| `tokens/cortex.css`, `tokens/tailwind-v4.css` | Generated: variables + shadcn HSL layer for both themes, and the Tailwind v4 `@theme` |
| `llm/getting-started.md` | Installation, Tailwind config, setup |
| `llm/design-tokens.md` | Complete color palette, typography, spacing, elevation, motion, interaction states |
| `llm/components/*.md` | One file per component — variants, props, states, examples |
| `llm/patterns/*.md` | Theming (dark and light), layout, navigation, forms, iconography, rich text, chat |
| `index.html` | Visual documentation site (human readers) |
| `assets/styles.css` | Shared CSS (design tokens applied) |

## Design Principles

1. **Dark by default, light on request** — Two themes, same tokens, same classes. Dark is on `:root`; light is `class="light"` on `<html>`. Never write `dark:`/`light:` variants.
2. **Tonal layering over shadows** — Surface colors create depth hierarchy, not drop shadows.
3. **Blue gradient accent** — `k-primary → k-primary-container` is the signature gradient for primary actions (dark `#ADC6FF → #4D8EFF`, light `#1650C4 → #286AEE`).
4. **Compact** — 13px default body text (`text-body-sm`). Information-dense layouts.
5. **Semantic color** — Green = success, red = error, yellow = warning, blue = primary.
6. **shadcn/ui New York style** — `--radius: 0.5rem`, slate base, lucide icons.
7. **Type-safe styling** — Tailwind CSS + `class-variance-authority` + `clsx` + `tailwind-merge`.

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

## Component Index

Components live at `@/components/ui/` (path alias `@` → `./src`). See `llm/components/*.md` for full documentation.

| Component | Radix-Based | Key Variants |
|---|---|---|
| Button | Slot (asChild) | default, secondary, destructive, ghost, outline, link |
| Badge | No | default, primary, success, warning, destructive, outline |
| Card | No | header, title, description, content, footer |
| Dialog | Dialog | 3 width tiers (440px/560px/720px) |
| AlertDialog | AlertDialog | Confirmation dialogs |
| DropdownMenu | DropdownMenu | Items: default, destructive |
| Popover | Popover | Floating panel: surface-container-low, shadow-overlay, rounded-md |
| Tabs | Tabs | segmented control (active = surface-container-low, no underline) |
| Input | No (native) | h-9, border-control-outline, focus:ring-2 |
| Textarea | No (native) | Same styling as Input |
| Select | Select | Same styling as Input |
| Combobox | cmdk + Popover | single, multi (Badge chips), async loading, empty state |
| DatePicker | react-day-picker + Popover | single, range, presets rail; selected = k-primary-container + on-primary text |
| Checkbox | Checkbox | Checked: bg-k-primary-container |
| RadioGroup | RadioGroup | Checked: bg-k-primary-container + on-primary dot (mirrors Checkbox) |
| Switch | Switch | Off: bg-control-track, checked: bg-k-primary-container, thumb bg-control-thumb translate-x-4 |
| Slider | Slider | Track surface-container-high, range k-primary-container, thumb control-thumb + shadow-thumb; single + range |
| Avatar | Avatar | rounded-sm, fallback with initials |
| Tooltip | Tooltip | bg-surface-container-high, text-code-sm |
| Progress | Progress | h-2, bg-k-primary-container indicator |
| ScrollArea | ScrollArea | Thin custom scrollbar |
| Separator | Separator | ghost-border opacity |
| Label | Label | text-label-sm weight |
| Form | react-hook-form | FormItem, FormLabel, FormControl, FormMessage |
| Field | No (custom) | vertical/horizontal/responsive orientation |
| Item | No (custom) | default/outline/muted, list item with media/content/actions |
| InputGroup | No (custom) | Input with addons (text/button), 4 alignments |
| FileUpload | No (custom) | dropzone idle/dragover/uploading/error; dashed ghost-border; composes Item + Progress |
| ButtonGroup | No (custom) | horizontal/vertical orientation |
| Empty | No (custom) | Empty state with media/icon variant |
| Sidebar | No (custom) | 260px expanded, 72px collapsed, mobile overlay |
| TopBar | No (custom) | h-12, breadcrumbs, notification bell, avatar dropdown |
| Table | No (native) | hover rows, ghost-border dividers |
| Pagination | No (native) | Previous/Next, page links with active state |
| Stepper | No (custom) | horizontal/vertical; pending/current/completed/error; steps = pages, never modals |
| Breadcrumb | No (native) | Chevron separators, route mapping |
| NotificationBell | No (custom) | Bell/BellDot icons, dropdown panel, auto-mark-read |
| StatusDot | No (custom) | 9 statuses, 2 sizes, pulse animation |
| Spinner/Skeleton | No (custom) | Loading states |
| Sheet | Dialog | Side panels (top/right/bottom/left) |
| Drawer | vaul | Mobile bottom sheets |
| Command | cmdk | Command palette with search |
| Sonner | sonner | Toast notifications (follow the theme) |
| Alert | No (custom) | info, success, warning, error; tinted bg /10 + 1px border /40; optional dismiss/action |
| Kbd | No (custom) | mono 11px chip, surface-container-high, ghost border; KbdGroup combos |
| Accordion | Accordion | Chevron rotation on expand |
| Toggle/ToggleGroup | Toggle | default/outline variants |
| Resizable | react-resizable-panels | Panel resize handles |
| Carousel | embla-carousel-react | Image carousel |
| Chart | recharts | Chart wrapper — use `hsl(var(--chart-N))` palette |
| Calendar | react-day-picker | See `date-picker.md` — branded day-grid (rounded-sm days, blue selected) |

## Key Constraints

1. **Rectangular by default** — Use `rounded-sm`/`rounded-md` for buttons, cards, inputs, badges. `rounded-full` is reserved for inherently circular elements only: the Switch thumb/track, Spinner/StatusDot, and avatar fallbacks. Cortex badges are `rounded-sm` (not the raw shadcn `rounded-full`).
2. **No 1px borders between major sections** — Use tonal shifts (different surface colors).
3. **Never exceed 6px border-radius** for rectangular elements — Despite shadcn defaults, the products cap practical radius at `rounded-md` (6px).
4. **Primary CTA = gradient with `on-primary`, sentence-case text** — `gradient-primary text-on-primary text-body-sm font-medium`. Never put `on-surface` text on the gradient — it fails contrast in both themes.
5. **Icons always `w-4 h-4` with `strokeWidth={1.5}`** — Standard lucide-react sizing. Exception: icon follows the text scale of its container — `text-label-sm` chips (Badge) use `size-3` (12px).
6. **No modals for create/edit forms** — Always use dedicated pages. Dialog only for AlertDialog confirmations.
7. **Toggle view/edit via `?mode=edit`** query parameter on detail pages.
8. **Form width capped at `max-w-5xl`** — Editor pages at `max-w-6xl`.
9. **Form grid**: `grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-5`.
10. **Page headers**: `flex flex-col gap-3 sm:flex-row` (stack on mobile).
11. **Body base**: `bg-surface-dim text-on-surface antialiased font-inter` at 13px.
12. **All form-row controls are h-9 (36px)** — Button default, Input, and Select trigger share one height.
13. **Focus ring is always 2px and brand blue** — normalize stock-shadcn `ring-[3px]` to `ring-2`.
14. **One set of classes for both themes** — no `dark:`/`light:` variants, `text-white`, `bg-black/…` or raw hex in components. See `llm/patterns/theming.md`.
15. **Small floats use `shadow-overlay`, modals use `shadow-ambient`** — glow reserved for gradient CTAs (max 1/viewport).

## How to Use This Documentation

When asked to generate UI code for a Cortex product:

1. **Read `CLAUDE.md` first** (this file) — get the design principles and quick-reference tokens.
2. **Read the relevant `llm/components/*.md`** — understand the component's variants, props, and constraints.
3. **Read `llm/design-tokens.md`** — for colors, typography, spacing details.
4. **Read `llm/patterns/*.md`** — for layout and form patterns when building pages.
5. **All generated code must use**:
   - Tailwind CSS classes (not inline styles except for dynamic values)
   - The `cn()` utility for class merging
   - shadcn/ui import patterns (`@/components/ui/xxx`)
   - The exact color tokens defined above
   - `w-4 h-4` with `strokeWidth={1.5}` for all lucide icons

## Migration (vNext)

One line per change, greppable. Products apply these to converge with the current spec:

1. `MIGRATION(vNext): focus ring color is now brand blue — set --ring: 218 100% 65% in globals.css — all React products.`
2. `MIGRATION(vNext): form controls are 36px — replace h-10 with h-9 in input.tsx and select.tsx trigger — cortex-support-front (coder-front already h-9).`
3. `MIGRATION(vNext): focus ring thickness unified at 2px — replace focus-visible:ring-[3px] with focus-visible:ring-2 — accordion.tsx, item.tsx, coder-front input.tsx.`
4. `MIGRATION(vNext): rounded-lg/xl now render 6px — update borderRadius config (xl/lg: "0.375rem"); no class renames needed — all React products.`
5. `MIGRATION(vNext): small floats get their own shadow — replace shadow-ambient with shadow-overlay in dropdown-menu.tsx, tooltip.tsx, select.tsx content, command.tsx; dialogs keep shadow-ambient — all products.`
6. `MIGRATION(vNext): popover layer is z-[100] — replace z-50 with z-[100] in dropdown-menu.tsx, tooltip.tsx, select.tsx content — all products.`
7. `MIGRATION(vNext): new tokens (chart-1..8, k-accent-violet/teal, shadow-glow-primary, motion durations, opacity-disabled, ghost-border-10) — copy updated tailwind.config.js + :root blocks from llm/getting-started.md — additive, no breakage.`
8. `MIGRATION(vNext): pressed feedback added — append active:brightness-95 (filled) / active:bg-surface-container-high/70 (transparent) to button variants — optional, cosmetic.`
9. `MIGRATION(vNext): caret-blink easing is ease-out — no action; step-end in older docs was a documentation error.`
10. `MIGRATION(vNext): cortex-coder-home (Tailwind v4) — add @theme lines for --color-chart-* and accents using the surface-lowest naming convention already in place.`
11. `MIGRATION(v1.1): cn() must teach tailwind-merge the Cortex type scale — replace plain twMerge with the extendTailwindMerge version above; without it text-body-sm and text-label-sm delete the text color (or are deleted by it) — cortex-support-front, cortex-note-app (coder-front already ships it).`
12. `MIGRATION(v1.1): shadcn HSL layer now equals the Cortex surfaces — copy the :root block from tokens/cortex.css into globals.css — all React products.`
13. `MIGRATION(v1.1): primary button is sentence case — replace text-label-sm with text-body-sm in the button.tsx default variant, and drop font-weight: 400 from the .text-body-sm and .text-code-sm utilities so font-medium applies — all products.`
14. `MIGRATION(v1.1): Alert has no side stripe — replace border-l-[3px] with border and border-<token> with border-<token>/40 in alert.tsx — all products.`
15. `MIGRATION(v1.1): placeholder contrast meets AA — replace text-on-surface-variant/50 with /70 (v1.3: text-on-surface-muted) in input.tsx, textarea.tsx, select.tsx, combobox.tsx, date-picker.tsx, command.tsx — all products.`
16. `MIGRATION(v1.1): notification counter text is never plain white — replace text-white with text-on-primary on bg-k-error — all products with NotificationBell.`
17. `MIGRATION(v1.2): light theme — replace the color and shadow blocks of globals.css with tokens/cortex.css, and in Tailwind v3 replace the hex colors of tailwind.config.js with the token() helper from llm/getting-started.md; dark stays identical — all React products.`
18. `MIGRATION(v1.2): text on the gradient and on solid accents — replace text-surface-container-lowest with text-on-primary and fill-surface-container-lowest with fill-on-primary — all products.`
19. `MIGRATION(v1.2): semantic tints use the fill token — replace bg-k-{secondary,error,warning,accent-violet,accent-teal}/N with bg-k-…-container/N, same for border- and ring-, and solid bg-k-… dots and bars with bg-k-…-container — badge, alert, button, stepper, status-dot, file-upload, forms.`
20. `MIGRATION(v1.2): control tokens — checkbox and radio border-on-surface-variant/30 becomes border-control-outline; switch track becomes bg-control-track; switch and slider bg-on-surface thumbs become bg-control-thumb; slider thumb shadow-xs becomes shadow-thumb — all products.`
21. `MIGRATION(v1.2): scrims — replace bg-black/50 and bg-black/60 with bg-scrim — dialog, sheet, drawer, mobile sidebar.`
22. `MIGRATION(v1.2): hard-coded colors break light — replace border-[rgba(194,198,214,0.15)] with ghost-border and any other hex or rgba with a token — all products.`
23. `MIGRATION(v1.3): light palette retuned — copy the .light block from tokens/cortex.css; no class changes, dark values stay identical — all React products.`
24. `MIGRATION(v1.3): muted text has its own token — add on-surface-muted to the Tailwind config, then replace text-on-surface-variant/70 and /60 with text-on-surface-muted (placeholders, timestamps, hints, sidebar group labels); in light, /70 of the softer on-surface-variant falls below 4.5:1 — all products.`
25. `MIGRATION(v1.3): primary badge uses the fill token — replace bg-k-primary/20 with bg-k-primary-container/20 in badge.tsx; the dark tint gets slightly bluer — all products.`
26. `MIGRATION(v1.4): dark off controls reach 3:1 — set --control-outline and --control-track to #707481 in the dark block (copy tokens/cortex.css); no class changes, light values stay identical — all products.`
27. `MIGRATION(v1.4): hover and pressed on filled controls follow the theme — copy --brightness-hover and --brightness-pressed, add brightness: { hover, pressed } to the Tailwind v3 config (v4 gets the utilities from tailwind-v4.css), then replace hover:brightness-110 with hover:brightness-hover and active:brightness-95 with active:brightness-pressed; in light, 110 drops the white label to 4.1:1 — all products.`
28. `MIGRATION(v1.5): form field borders reach 3:1 — replace ghost-border-20 with border-control-outline in input.tsx, textarea.tsx, select.tsx trigger, combobox.tsx and date-picker.tsx triggers; secondary buttons, dropzones and calendar today keep ghost-border-20 — all products.`
29. `MIGRATION(v1.5): --input equals control-outline — copy it from tokens/cortex.css (stock border-input follows), and first replace dark:bg-input/30 with bg-surface-dim, since that fill would turn lighter — cortex-coder-front.`
30. `MIGRATION(v1.5): field states stay stronger than rest — add focus:border-k-primary-container next to focus:ring-2, and replace border-k-error-container/50 with border-k-error-container — all products.`
