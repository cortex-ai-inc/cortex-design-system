# Cortex Design System — LLM Guide

This repository documents the Cortex Design System used across all Cortex AI products. As an LLM, read this file first to understand the system before answering questions or generating code.

It is a static site (HTML, CSS and JavaScript, no `package.json`) plus the guides in `llm/`.

PRs go to `main`, which publishes nothing. Only a push to `master` builds the image that goes to production: never promote `main` to `master` unless the user asks. The promotion is a fast-forward (`git fetch origin && git push origin origin/main:master`), never a merge PR and never `--force`.

## Commands

The checks need only Node on the host. There is nothing to install.

| Task | Command |
|---|---|
| **After every change** | `make check`: generated tokens, contrast in both themes, structure of the site. Under a second |
| **Before the PR** | `make check-all`: the same, plus the production image (needs Docker, opens no port) |
| After editing `tokens/*.tokens.json` | `make tokens`, and commit the generated CSS |
| Interface anti-patterns | `make impeccable-detect`. Two are old: low contrast in `radio-group.html` and `switch.html` |
| See the site | `make up`, then `http://localhost:8000`; `make up PORT=8001` if another folder uses that port |

- A task is complete only when `make check-all` passes. `make lint-check` and `make lint` are the same as `make check`: there is no linter or formatter here.
- Every check runs even when another one fails. Long output goes to `.cache/logs/`.

## Repository Map

| Path | What you'll find |
|---|---|
| `AGENTS.md` (this file) | Commands, design principles, rules, and which guide to read when |
| `docs/agents/*.md` | Quick-reference tokens and z-index, component index, migration of the products |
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

## Rules of This Repository

- Other products copy these values: a change of token, class or spec that they must follow gets its line in `docs/agents/migration.md`.
- Never edit `tokens/cortex.css` or `tokens/tailwind-v4.css` by hand. `make check` compares them with the source.
- `DESIGN.md` has an identical copy in `.claude/skills/cortex-design-system/`: change both together.
- A page in `content/` needs its link in `index.html`, and the other way around.
- The image publishes the whole folder, except what `.dockerignore` lists. A new file that is not part of the site goes there; `make check-all` fails if one is left out.
- Every interface edit goes through the Impeccable skill (`.claude/skills/impeccable/SKILL.md`), in both themes. `PRODUCT.md` and `DESIGN.md` are its context.

## Read Before Touching

| Read | When |
|---|---|
| `docs/agents/tokens.md` | choosing or changing a color, type size, radius, shadow, motion, control height, interaction state, `cn()` or z-index |
| `docs/agents/components.md` | generating UI code for a product, or creating, renaming or looking up a component |
| `docs/agents/migration.md` | changing anything the products copy, or bringing a product up to date |
| `llm/components/<name>.md` | editing the page or the spec of that component: they change together |
| `llm/patterns/theming.md` | adding a color, or anything that differs between dark and light |
| `llm/README.md` | adding a file to `llm/`: it has the index and the format of a spec |
| `DESIGN.md` | any change of color, type, spacing or component |
| `PRODUCT.md` | writing or changing the copy of the site |
| `README.md` | the stack, the products that use the system, updating Impeccable |

A new subject gets a file in `docs/agents/` and a line here. This file is loaded in every session: only what applies to any change belongs in it.
