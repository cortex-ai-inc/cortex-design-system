---
name: theming
description: Dark and light themes — how they work, how to switch, and the rules that keep one set of classes correct in both
status: stable
dependencies: [tokens/cortex.css]
---

# Theming

## Overview

Cortex has two themes built from the same token names. **Dark is the default**: it lives on `:root`, and a product that does nothing stays dark. **Light** is opt-in through a class on `<html>`.

| Selector | Theme |
|---|---|
| `:root`, `.dark`, `[data-theme="dark"]` | Dark |
| `.light`, `[data-theme="light"]` | Light |

Components never know which theme is on. They use tokens, and `tokens/cortex.css` changes what the tokens mean. It also sets `color-scheme`, so native scrollbars, date inputs and form controls follow along.

## How light was composed

Light is not dark inverted. Each token keeps its **role**:

| Role | Dark | Light |
|---|---|---|
| Elevation | Higher layers are lighter | Higher layers are lighter |
| Hover and active fill (`surface-container-high`) | One step toward the text: lighter | One step toward the text: darker |
| Signature gradient | Pale blue → brand blue, dark label | Deep blue → brand blue, white label |
| Accent text vs. accent fill | Same hex | Deep ink for text, vivid color for tints and dots |
| Neutrals | Blue-tinted charcoal | Near white, on the hue of the brand blue |
| Text levels | Three: `on-surface`, `-variant`, `-muted` | The same three, about 16:1, 9:1 and 5:1 on the page |
| Accent fills | Bright | One lightness (OKLCH 0.63 to 0.67), so no status outweighs another |
| Off controls (checkbox, switch) | Opaque gray with 3:1 against the page | The same |
| Hover on filled controls (`brightness-hover`) | Brighter, away from the dark label | Darker, away from the white label |
| Shadows | Black, 40% on overlays | Brand navy, 14% on overlays |

## Choosing the right token

| You are painting | Use | Never |
|---|---|---|
| Text or an icon in a semantic color | `text-k-error` | `text-k-error-container` |
| A tint, a dot, a progress bar | `bg-k-error-container/20`, `bg-k-secondary-container` | `bg-k-error/20` |
| Text or a glyph on the gradient or a solid accent | `text-on-primary` | `text-surface-container-lowest`, `text-white`, `text-black` |
| Checkbox, radio or form field outline | `border-control-outline` | `border-on-surface-variant/30`, `ghost-border-20` |
| Switch track (off) and thumb | `bg-control-track`, `bg-control-thumb` | `bg-surface-container-high`, `bg-on-surface` |
| Slider thumb | `bg-control-thumb shadow-thumb` | `shadow-xs` |
| Scrim behind a dialog | `bg-scrim` | `bg-black/60` |
| A divider | `ghost-border` | `border-[rgba(…)]`, `border-white/10` |
| Anything else | A token | A hex, `rgb()`, or a Tailwind palette class |

## Switching themes

### React (next-themes)

`next-themes` writes the class on `<html>`, avoids the flash before first paint, and is what `sonner` already reads.

```tsx
import { ThemeProvider } from "next-themes"

<html lang="en" suppressHydrationWarning>
  <body>
    <ThemeProvider attribute="class" defaultTheme="dark" enableSystem disableTransitionOnChange>
      {children}
    </ThemeProvider>
  </body>
</html>
```

- `defaultTheme="dark"` keeps the brand default. `enableSystem` only offers "System" as a choice.
- `disableTransitionOnChange` stops every element from fading to the new theme at its own pace.

### Theme picker

Offer three options in the user menu: Dark, Light, System.

```tsx
import { useTheme } from "next-themes"
import { Monitor, Moon, Sun } from "lucide-react"
import {
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
} from "@/components/ui/dropdown-menu"

export function ThemeOptions() {
  const { theme, setTheme } = useTheme()
  return (
    <DropdownMenuRadioGroup value={theme} onValueChange={setTheme}>
      <DropdownMenuRadioItem value="dark"><Moon className="w-4 h-4" strokeWidth={1.5} /> Dark</DropdownMenuRadioItem>
      <DropdownMenuRadioItem value="light"><Sun className="w-4 h-4" strokeWidth={1.5} /> Light</DropdownMenuRadioItem>
      <DropdownMenuRadioItem value="system"><Monitor className="w-4 h-4" strokeWidth={1.5} /> System</DropdownMenuRadioItem>
    </DropdownMenuRadioGroup>
  )
}
```

### Without a framework

Put this in `<head>`, before the stylesheets:

```html
<script>
  (function () {
    var theme = "dark";
    try { if (localStorage.getItem("theme") === "light") theme = "light"; } catch (e) {}
    document.documentElement.className = theme;
  })();
</script>
```

## Theming part of a page

A `.light` or `.dark` element re-themes everything inside it, for example a theme preview. It changes the variables only, so give the element its own surface and text:

```tsx
<div className="light bg-surface-dim text-on-surface">…</div>
```

Portaled content (dialogs, popovers, tooltips) renders at the end of `<body>` and takes the theme of `<html>`, not of the island.

## Rules

- Do NOT write `dark:` or `light:` variants in Cortex components. If one color needs it, you have the wrong token.
- Stock shadcn code carries `dark:` classes (`dark:bg-input/30`). Remove them when porting. Until then they stay correct: `tailwind-v4.css` defines `dark` as "not inside `.light`", and in v3 `darkMode: ["class"]` needs `class="dark"` on `<html>`.
- Do NOT invert images, logos or avatars with CSS filters. Avatar fallback colors work on both themes as they are.
- Do NOT add a shadow to cards in light. They are white on a tinted canvas: that is the tonal layer.
- Check every new pair in both themes. `make check` runs `scripts/check-contrast.mjs`, which fails below 4.5:1 for text and 3:1 for graphics.

## Adding a color

1. Add the token to `tokens/cortex.tokens.json` (dark).
2. If light needs another value, add the same path to `tokens/cortex.light.tokens.json`. Leave it out if the reference already resolves correctly.
3. Add its pairs to `scripts/check-contrast.mjs`.
4. Run `make tokens` and `make check`.

## Related

- `../design-tokens.md` — every value in both themes
- `../getting-started.md` — Tailwind v3 and v4 configuration
