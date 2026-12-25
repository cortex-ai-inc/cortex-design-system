---
name: cortex-design-system
description: >-
  Applies the Cortex Design System visual rules to any UI code Claude Code generates or edits
  (React/TSX, HTML, CSS, Tailwind). Use whenever creating or modifying user interfaces — buttons,
  cards, inputs, forms, dialogs, layouts, navigation, or any visual component.
---

# Skill: Cortex Design System

## Objective

Ensure every piece of interface code this agent produces strictly follows the Cortex Design System
defined in `DESIGN.md`. Cortex is **dark by default with a light theme** (same classes,
different token values), tonal (depth from surface colors, not shadows), with a **blue gradient**
primary accent (`k-primary → k-primary-container`), compact 13px body text, and
`rounded-sm`/`rounded-md` (never > 6px) geometry. Built on Tailwind CSS + shadcn/ui (New York) +
`class-variance-authority` + `cn()` + `lucide-react`.

## Where the spec lives

Read `DESIGN.md` before writing any UI. Resolve it in this order:

1. **`DESIGN.md` bundled beside this file** (`./DESIGN.md` in this skill folder) — always present,
   authoritative, travels with the skill.
2. `DESIGN.md` at the **project root** — a mirror kept for humans; use it if the bundled copy is
   somehow unavailable.

Both are byte-for-byte identical. If neither exists, stop and tell the user the design spec is
missing rather than guessing values.

## Mandatory Instructions

1. **Read `DESIGN.md` first** — load the token tables, component recipes, and the Do's & Don'ts
   before generating or editing any UI.
2. **Use only documented values** — colors, typography, spacing, radius, shadows, motion, and
   component class strings must come from `DESIGN.md`. Never invent a hex, size, or spacing value.
3. **Reuse existing component styles** — for Button, Card, Input, Badge, Dialog, Select, etc.,
   apply the canonical class strings and variants from `DESIGN.md`. Prefer the project's existing
   `@/components/ui/*` primitives when present; do not re-style them ad hoc.
4. **Build new components from tokens** — compose novel UI from the documented surface/brand/
   semantic tokens and utilities so it stays visually consistent with the rest of the system.
5. **Honor the load-bearing rules** (see the Do's & Don'ts and Key Constraints in `DESIGN.md`):
   - Primary CTA = `gradient-primary` + `text-on-primary` + sentence-case `text-body-sm`, weight 500.
     Never `text-on-surface` on the gradient.
   - Both themes, one set of classes: no `dark:`/`light:` variants, `text-white`, `bg-black/…` or raw
     hex. Semantic tints and dots use `-container` tokens; semantic text uses the base token.
   - Rectangular geometry: `rounded-sm` (buttons/inputs/badges), `rounded-md` (cards/dialogs/menus).
     `rounded-full` only for inherently circular elements.
   - All form-row controls are `h-9` (36px).
   - Focus ring is always **2px, brand blue**.
   - Icons: `lucide-react`, `w-4 h-4`, `strokeWidth={1.5}` (documented exceptions aside).
   - Accent colors (violet/teal) never on interactive elements — labels only, ≤10% of a view.
   - No create/edit forms in modals — use dedicated pages; toggle with `?mode=edit`.
   - Depth via tonal surface shifts, not 1px section borders or heavy shadows.
6. **When emitting HTML/CSS/JSX/TSX** — use Tailwind tokens / CSS variables (not hard-coded hex),
   respect the type hierarchy (`text-display-sm`/`title-sm`/`body-sm`/`label-sm`/`code-sm`), apply
   the correct elevation tier (`shadow-overlay` for small floats, `shadow-ambient` for modals,
   glow only on a gradient CTA), compose classes with `cn()`, and follow the responsive breakpoints.
7. **When in doubt, re-check `DESIGN.md`** — do not assume anything not written there.

## Scope

Activate automatically whenever the user asks to create or modify interface components, pages,
layouts, or styles. If the user explicitly says not to apply the design system, skip these rules.

## Example

- **User:** "Create a primary action button for this page."
- **Agent:** Reads `DESIGN.md`, then emits the Button `default` variant — `gradient-primary`
  background, `text-on-primary` sentence-case `text-body-sm` label, `h-9 px-4`,
  `rounded-sm`, `hover:brightness-hover active:brightness-pressed`, and the 2px brand-blue focus ring —
  composed with `cn()`.
