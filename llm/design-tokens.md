# Design Tokens

## Themes

Cortex ships two themes with the same token names. **Dark is the default** and lives on `:root`. Light is opt-in: `class="light"` (or `data-theme="light"`) on `<html>`. Setup, switching and rules: `patterns/theming.md`.

- **Same classes, two themes.** Never write `dark:` or `light:` variants in Cortex components. If a color needs one, the wrong token is being used.
- **One lighting model.** The higher the layer, the lighter it is, in both themes: `surface-container-lowest` < `surface-dim` < `surface-container-low`. Only `surface-container-high` changes direction: it always moves one step toward the text color, so it is lighter in dark and darker in light.
- **Text and fill are different tokens.** `k-error` is the red you read; `k-error-container` is the red you paint. In dark they are the same hex. In light the text needs a deep red and the tint needs a vivid one.

## Colors

### Surface Colors

| Token | Dark (default) | Light | Usage |
|---|---|---|---|
| `surface-dim` | `#111319` | `#F7F9FC` | Main app background, input fills |
| `surface-container-lowest` | `#0C0E14` | `#EFF3F8` | Sidebar background, code blocks, inset wells |
| `surface-container-low` | `#191B22` | `#FFFFFF` | Cards, panels, menus, popovers |
| `surface-container-high` | `#282A30` | `#E1E7F0` | Hover states, active items, tooltips |
| `surface-container-highest` | `rgba(40,42,48,0.70)` | `rgba(225,231,240,0.70)` | Glassmorphism overlays |

### Brand and Text

| Token | Dark (default) | Light | Usage |
|---|---|---|---|
| `k-primary` | `#ADC6FF` | `#1650C4` | Blue as text: links, active labels, gradient start |
| `k-primary-container` | `#4D8EFF` | `#286AEE` | Blue as fill: gradient end, focus rings, checked and active fills |
| `on-primary` | `#0C0E14` | `#FFFFFF` | Text and glyphs on the gradient and on any solid accent fill |
| `on-surface` | `#E2E2E5` | `#141A28` | Primary text |
| `on-surface-variant` | `#C2C6D6` | `#3E485B` | Secondary text, labels, navigation |
| `on-surface-muted` | `rgba(194,198,214,0.70)` | `#646D80` | Tertiary text: placeholders, timestamps, hints. Not on `surface-container-high` in light (4.2:1) |

### Semantic

| Token | Dark (default) | Light | Usage |
|---|---|---|---|
| `k-secondary` | `#4ADE80` | `#026C3C` | Success as text and icon |
| `k-secondary-container` | `#4ADE80` | `#16A25F` | Success as fill: tints, dots, bars |
| `k-error` | `#F87171` | `#B51D2C` | Error as text and icon; solid counter behind `on-primary` |
| `k-error-container` | `#F87171` | `#EB5154` | Error as fill: tints, dots, bars |
| `k-warning` | `#FBBF24` | `#8D4F00` | Warning as text and icon |
| `k-warning-container` | `#FBBF24` | `#D77500` | Warning as fill: tints, dots, bars |

Pair them like this: `bg-k-error-container/20 text-k-error border-k-error-container/40`.

### Accent Colors

Two supporting accents exist alongside the blue signature. They are **subordinate voices** — decoration and categorization, never interaction.

| Token | Dark (default) | Light | Usage |
|---|---|---|---|
| `k-accent-violet` | `#A78BFA` | `#6D42CB` | AI/intelligence tags, as text |
| `k-accent-violet-container` | `#A78BFA` | `#9578F1` | Violet as fill: tints, dots |
| `k-accent-teal` | `#22D3EE` | `#00677B` | Data/metrics highlights, as text |
| `k-accent-teal-container` | `#22D3EE` | `#0A9BB7` | Teal as fill: tints, dots |
| `k-primary-tint` | `rgba(77,142,255,0.08)` | `rgba(40,106,238,0.08)` | Info-tinted backgrounds |

**Hard rules** (blue stays the signature):

- Accents **never** appear on buttons, links, focus rings, checked states, or active navigation — those are exclusively blue.
- Never combine two accents (or an accent + a semantic color) in one component.
- Accents cover at most ~10% of any view. When in doubt, use blue or neutral.
- Apply with the tint ladder used by badges: `bg-k-accent-violet-container/20 text-k-accent-violet`.

### Controls

| Token | Dark (default) | Light | Usage |
|---|---|---|---|
| `control-outline` | `#707481` | `#7F889B` | Checkbox, radio and form field outline |
| `control-track` | `#707481` | `#7F889B` | Switch track when off |
| `control-thumb` | `#E2E2E5` | `#FFFFFF` | Switch and slider thumb |

An off control or an empty field has to stand on its own, so in both themes the outline and the track are opaque and keep 3:1 on `surface-dim`, `surface-container-low` and `surface-container-lowest` (WCAG 1.4.11). The dark value also keeps it on `surface-container-high`, the fill of hovered and selected rows; the light one sits at 2.9:1 there.

### Ghost Borders

| Token | Dark (default) | Light | Usage |
|---|---|---|---|
| `ghost-border-10` | `rgba(194,198,214,0.10)` | `rgba(35,50,81,0.10)` | Chart grids, sub-hairlines |
| `ghost-border` | `rgba(194,198,214,0.15)` | `rgba(35,50,81,0.15)` | Default dividers, card borders |
| `ghost-border-20` | `rgba(194,198,214,0.20)` | `rgba(35,50,81,0.20)` | Emphasized borders: secondary button, dropzone. Not form fields |

### Gradient

The gradient is itself a token:

```css
--gradient-primary: linear-gradient(135deg, var(--k-primary) 0%, var(--k-primary-container) 100%);
/* dark:  linear-gradient(135deg, #ADC6FF 0%, #4D8EFF 100%) */
/* light: linear-gradient(135deg, #1650C4 0%, #286AEE 100%) */
```

Used for: primary button backgrounds, active tab indicators, decorative accents. In both themes it starts at the end that contrasts most with the page.

**Text on the gradient is always `text-on-primary`.** This is a law, not a preference — the contrast math:

| Theme | Text | On `k-primary` | On `k-primary-container` | Verdict |
|---|---|---|---|---|
| Dark | `on-primary` `#0C0E14` | 11.3:1 | 6.1:1 | ✅ AA both ends — **use this** |
| Dark | `on-surface` `#E2E2E5` | 1.3:1 | 2.5:1 | ❌ FAIL — never |
| Light | `on-primary` `#FFFFFF` | 7.1:1 | 4.8:1 | ✅ AA both ends — **use this** |
| Light | `on-surface` `#141A28` | 2.5:1 | 3.6:1 | ❌ FAIL — never |

### Data Visualization

Categorical palette for charts (recharts). Both themes keep the hue order, so a series keeps its identity when the theme changes. Every slot passes 3:1 non-text contrast (WCAG 1.4.11) on the card surface of its theme. The variables hold HSL channels: `hsl(var(--chart-1))`.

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

In light, neighboring slots also keep a color-blind distance of 8 or more (OKLab x100, protan and deutan). In dark, `chart-1` and `chart-2` are close for people with protanopia: separate them with a direct label or a gap.

Support tokens: chart grid lines = `ghost-border-10` (`--chart-grid`), axis labels = `text-code-sm text-on-surface-variant`, chart tooltip surface = `bg-surface-container-high`.

**Usage rules:**

- Use in order 1 → 8; never skip ahead for aesthetics.
- Two-series charts prefer `chart-1` + `chart-5` (blue/amber is color-blind-safe).
- When a chart encodes **status** (success/error/warning), use the semantic colors deliberately instead of the categorical scale.
- Chart colors never appear on UI controls.

### Semantic (shadcn) Tokens

Alongside the Cortex brand tokens above, the system maps the standard **shadcn/ui semantic tokens** to HSL CSS variables. Every shadcn component (Button, Dialog, Select, Checkbox, …) is styled through these — they are not optional. Both themes define them in `tokens/cortex.css`.

| Token | Dark (default) | Light | Resolves to | Usage |
|---|---|---|---|---|
| `background` | `225 19% 8.2%` | `216 45.5% 97.8%` | `surface-dim` | App canvas |
| `foreground` | `240 5.5% 89.2%` | `222 33.3% 11.8%` | `on-surface` | Default text on `background` |
| `primary` | `210 40% 98%` | `222.2 47.4% 11.2%` | near-white in dark, near-black in light | shadcn primary surface (Cortex overrides primary CTAs with `gradient-primary`) |
| `primary-foreground` | `222.2 47.4% 11.2%` | `210 40% 98%` | opposite of `primary` | Text on `primary` |
| `secondary` | `225 9.1% 17.3%` | `216 33.3% 91.2%` | `surface-container-high` | Secondary surfaces |
| `muted` | `225 9.1% 17.3%` | `216 33.3% 91.2%` | `surface-container-high` | Muted fills |
| `muted-foreground` | `228 20% 80%` | `219 19% 30%` | `on-surface-variant` | Muted text |
| `accent` | `225 9.1% 17.3%` | `216 33.3% 91.2%` | `surface-container-high` | Hover/active fills in menus, list items |
| `popover` | `226.7 15.3% 11.6%` | `0 0% 100%` | `surface-container-low` | Dropdown / popover surfaces |
| `card` | `226.7 15.3% 11.6%` | `0 0% 100%` | `surface-container-low` | shadcn card surface |
| `destructive` | `0 62.8% 30.6%` | `354.1 72.4% 41.2%` | dark red; `k-error` in light | shadcn destructive (Cortex destructive uses the `k-error` pair) |
| `border` | `223.6 9.9% 21.8%` | `222.9 11.9% 88.4%` | opaque `ghost-border` | Default component borders (`border-border`) |
| `input` | `225.9 7.1% 47.3%` | `220.7 12.3% 55.3%` | `control-outline` | Form field borders |
| `ring` | `218 100% 65%` | `220 85.3% 54.5%` | **brand blue**, `k-primary-container` | Focus ring (`focus-visible:ring-ring`) |
| `chart-1..8` | see *Data Visualization* | | | Categorical chart palette (`hsl(var(--chart-N))`) |
| `sidebar-*` | see `cortex.css` | | | shadcn Sidebar primitive subtokens |

> **Two layers, one system.** Reach for the **Cortex tokens** (`surface-*`, `k-*`, `on-surface*`) for layout, brand color, and the surface hierarchy. The **shadcn semantic tokens** come along for free with shadcn components and back their focus rings, borders, and default fills. Both must be present in the Tailwind config (see `getting-started.md`).

## Typography

### Font Stack

| Usage | Font | Fallback |
|---|---|---|
| Body / UI | Inter | system-ui, sans-serif |
| Code | JetBrains Mono | monospace |

### Font Scale

The brand type scale is delivered as **`@layer utilities` classes** (defined in CSS — see `getting-started.md`), **not** as a Tailwind `fontSize` config. The products ship no custom `fontSize` block: these five classes plus the default Tailwind sizes (`text-xs`/`text-sm`/`text-lg`/…) are the whole scale. Because they live in `@layer utilities`, the `.text-*` classes below override any same-named Tailwind size.

| Utility | Size | Weight | Letter Spacing | Transform | Usage |
|---|---|---|---|---|---|
| .text-display-sm | 2.25rem (36px) → 1.625rem (26px) on `< 640px` | 700 | -0.02em | none | Page headings, hero titles |
| .text-title-sm | 1rem (16px) | 600 | -0.02em | none | Section titles, card titles |
| .text-body-sm | 0.8125rem (13px) | 400 | normal | none | Body text, paragraphs (default) |
| .text-label-sm | 0.6875rem (11px) | 500 | 0.05em | uppercase | Labels, badges, captions |
| .text-code-sm | 0.75rem (12px) | 400 | normal | none | Inline code, monospace data |

> Do not introduce a custom `fontSize` config to add sizes — it shadows these utilities inconsistently across apps. If you need an intermediate size, use a default Tailwind class (`text-sm` = 14px, `text-xs` = 12px).

### Body Defaults

- Font-family: Inter, system-ui, sans-serif
- Font-size: 13px (0.8125rem)
- Line-height: 1.5
- -webkit-font-smoothing: antialiased

## Spacing

Uses Tailwind default spacing scale. Each unit equals 0.25rem (4px).

| Tailwind Class | Rem | Pixels | Common Usage |
|---|---|---|---|
| gap-2 | 0.5rem | 8px | Tight spacing inside cards |
| gap-3 | 0.75rem | 12px | Standard spacing between elements |
| gap-4 | 1rem | 16px | Section spacing |
| gap-6 | 1.5rem | 24px | Large section gaps |
| p-3 | 0.75rem | 12px | Compact card padding |
| p-4 | 1rem | 16px | Standard card padding |
| p-5 | 1.25rem | 20px | Generous card padding |
| p-6 | 1.5rem | 24px | Dialog / form padding |

## Border Radius

Computed from `--radius` CSS variable (default 0.5rem / 8px). The config **clamps** `lg`/`xl` to 6px so the "never exceed 6px" constraint is true by construction — stock shadcn code using `rounded-lg`/`rounded-xl` renders at 6px without edits.

| Variant | Config value | Rendered | Usage |
|---|---|---|---|
| xs | calc(var(--radius) - 6px) | 2px | Small badges, dots |
| sm | calc(var(--radius) - 4px) | 4px | Buttons, inputs, badges (most common) |
| md | calc(var(--radius) - 2px) | 6px | Cards, dialogs, dropdowns (practical max) |
| lg | 0.375rem (clamped) | 6px | Compat alias — prefer `rounded-md` |
| xl | 0.375rem (clamped) | 6px | Compat alias — prefer `rounded-md` |

`--radius` stays `0.5rem` as the derivation base. `rounded-full` remains reserved for inherently circular elements (Switch, Spinner, StatusDot, avatar fallbacks, Slider track/thumb, radio/stepper dots).

## Elevation

Tonal layering is the primary depth language — cards and panels get **no shadow** in either theme. Shadows exist only for elements that float above the page. Light tints every shadow with a brand navy (`#233251`) instead of pure black, and drops the glow below the button so it reads as light falling on paper.

| Token | Dark (default) | Light | Usage |
|---|---|---|---|
| `shadow-xs` | `0 1px 2px 0 rgba(0,0,0,0.05)` | `0 1px 2px 0 rgba(35,50,81,0.08)` | Switch thumb, Card root |
| `shadow-thumb` | `0 1px 2px 0 rgba(0,0,0,0.05)` | `0 0 0 1px #7F889B, 0 1px 2px 0 rgba(35,50,81,0.12)` | Slider thumb: in light it carries the outline that white on white needs |
| `shadow-overlay` | `0 8px 24px 0 rgba(0,0,0,0.40)` | `0 2px 6px 0 rgba(35,50,81,0.06), 0 8px 24px 0 rgba(35,50,81,0.14)` | Dropdowns, selects, tooltips, popovers, command |
| `shadow-ambient` | `0 32px 64px 0 rgba(0,0,0,0.12)` | `0 8px 20px 0 rgba(35,50,81,0.06), 0 32px 64px 0 rgba(35,50,81,0.18)` | Modals, dialogs, sheets |
| `shadow-glow-primary` | `0 0 24px 0 rgba(77,142,255,0.25)` | `0 6px 20px 0 rgba(40,106,238,0.28)` | Blue halo, only on `gradient-primary` elements, max 1 per viewport |

**Glow** (accent, not elevation): `shadow-glow-primary` is the system's single luminous flourish. Rules: **only** on `gradient-primary` elements; at most one per viewport; allowed on hero/marketing CTAs, empty-state primary actions, onboarding finish steps; never on in-app toolbar/form buttons, inputs, or cards.

## Motion

Three named durations, three named easings. Everything else is a component constant.

| Token | Value | Role |
|---|---|---|
| --motion-fast | 150ms | Micro-interactions: hover fills, color/border/opacity changes |
| --motion-base | 200ms | Entrances/exits: fade-in, slide-up, accordion, dropdown |
| --motion-slow | 300ms | Large surfaces: Sheet/Drawer panels, layout shifts |
| --ease-out | cubic-bezier(0, 0, 0.2, 1) | Default — entrances, hovers (= Tailwind `ease-out`) |
| --ease-in-out | cubic-bezier(0.4, 0, 0.2, 1) | On-screen movement, resizes |
| --ease-linear | linear | Infinite loops only (spinner, pulse-ring) |

**Rules:** nothing over 300ms except loops; no spring/bounce/elastic easings, ever; respect `prefers-reduced-motion: reduce` (disable non-essential animation). Fixed loop timings are component constants, not scale members: `spin` 600ms, `caret-blink` 1.25s, `pulse-ring`/skeleton 2s.

### Keyframes

| Name | Keyframes | Duration | Easing | Usage |
|---|---|---|---|---|
| fade-in | 0% { opacity: 0 } -> 100% { opacity: 1 } | 200ms (base) | ease-out | Dropdowns, tooltips, any appearing element |
| slide-up | 0% { opacity: 0, transform: translateY(10px) } -> 100% { opacity: 1, transform: translateY(0) } | 200ms (base) | ease-out | Dialogs, modals, notification toasts |
| pulse-ring | 0% { transform: scale(1), opacity: 0.2 } -> 100% { transform: scale(1.5), opacity: 0 } | 2s | linear infinite | Notification bell, status indicators |
| accordion-down | 0% { height: 0 } -> 100% { height: var(--radix-accordion-content-height) } | 200ms (base) | ease-out | Radix Accordion expand |
| accordion-up | 0% { height: var(--radix-accordion-content-height) } -> 100% { height: 0 } | 200ms (base) | ease-out | Radix Accordion collapse |
| caret-blink | 0%,70%,100% { opacity: 1 } / 20%,50% { opacity: 0 } | 1.25s | ease-out infinite | Text input cursor blink (OTP) |

## Interaction States

One convention for every component:

| State | Rule |
|---|---|
| Hover (filled/gradient) | `hover:brightness-hover` (`filter: brightness(var(--brightness-hover))`: dark 1.1, light 0.95) |
| Hover (transparent) | Fill `bg-surface-container-high` (ghost) or `bg-surface-container-high/50` (bordered) |
| Pressed | `active:brightness-pressed` on filled (dark 0.95, light 0.9); `active:bg-surface-container-high/70` on transparent |
| Checked / active / selected | `bg-k-primary-container` with glyph `text-on-primary` |
| Disabled | `--opacity-disabled: 0.5` — buttons add `pointer-events-none`, inputs add `cursor-not-allowed` |
| Semantic tint ladder | on the `-container` token: rest `/20` → hover `/30` → border `/40` (destructive button, tinted chips) |
| Overlay scrim | `bg-scrim` (dark `rgba(0, 0, 0, 0.60)`, light `rgba(20, 26, 40, 0.45)`) + `backdrop-blur-sm` behind dialogs/sheets |

The filter moves the fill away from its label, so it brightens in dark and darkens in light. `brightness-110` in light drops the white label to 4.1:1 at the end of the gradient.

**Hover never moves or scales elements** (no translateY lifts) — depth stays tonal.

### Focus Rings

Thickness is always **2px**. `--ring` resolves to the brand blue of the theme (`k-primary-container`), so every ring is part of the signature. Stock-shadcn `ring-[3px]` is normalized to `ring-2` at port time.

| Context | Classes |
|---|---|
| Compact controls (button, tab, toggle, badge-like) | `focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2` |
| Form fields (input, select, textarea) | `focus:border-k-primary-container focus:ring-2 focus:ring-k-primary-container/50` — no offset; `focus:` (not `focus-visible:`) is intentional: the ring marks the active field even on mouse focus |
| Full-width rows (Item, AccordionTrigger) | `focus-visible:ring-2 focus-visible:ring-ring/50` — no offset (offset looks broken on full-bleed rows) |

## Control Heights

All form controls share one height scale, so any mix aligns in a form row with zero hacks:

| Size | Height | Elements |
|---|---|---|
| sm | h-8 (32px) | Compact buttons, dense toolbars |
| default | **h-9 (36px)** | Button, Input, Select trigger, Combobox/DatePicker triggers |
| lg | h-10 (40px) | Prominent CTAs, marketing forms |

Textarea uses `min-h-[80px]`. Rule: **all controls in one form row are h-9.**

## Z-Index

| Layer | Token | Value | Elements |
|---|---|---|---|
| Base | --z-base | 0 | Page content, static elements |
| Sidebar | --z-sidebar | 10 | Sidebar navigation |
| Topbar | --z-topbar | 20 | Top navigation bar |
| Popover | --z-popover | 100 | Dropdown menus, selects, popovers, tooltips, command palette |
| Overlay | --z-overlay | 150 | Standalone scrims (mobile-nav backdrop) |
| Modal | --z-modal | 200 | Dialogs, sheets, drawers + their co-located Radix overlay |
| Toast | --z-toast | 300 | Toasts (sonner manages its own stacking; the layer exists for custom toasts) |

Stock-shadcn `z-50` strings on floating content are normalized to `z-[100]` at port time. Popover-below-modal is safe because "no forms in modals" means dropdowns never open inside dialogs.

## Icon Standards

- **Library**: lucide-react
- **Size**: w-4 h-4 (16px x 16px)
- **Stroke**: strokeWidth={1.5}
- **Within buttons**: Apply `[&_svg]:size-4 [&_svg]:shrink-0` to ensure consistent icon sizing
- **Exception — icon follows the text scale of its container**: `text-body-sm` (13px) contexts use `size-4` (the standard); `text-label-sm` (11px) chips like Badge use `size-3` (12px). A 16px icon inside an 11px-uppercase chip is visually oversized.

## Layout Patterns

### Body Base

```css
body {
  background-color: var(--surface-dim);
  color: var(--on-surface);
  font-family: "Inter", system-ui, sans-serif;
  font-size: 13px;
  -webkit-font-smoothing: antialiased;
}
```

### Form Grid

```css
grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-5
```

Standard two-column form layout. Single column on mobile, two columns on md+.

### Width Caps

| Class | Usage |
|---|---|
| max-w-5xl | Forms, settings pages |
| max-w-6xl | Rich text editors, content-heavy pages |
