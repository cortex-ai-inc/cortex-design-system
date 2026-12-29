# Cortex Design System

The official design system for Cortex AI — a **dark by default**, **shadcn/ui-based** component library and design language used across Cortex products.

> **Status:** Active — documented from `cortex-support-front`, `cortex-coder-front`, and `cortex-coder-home`.

---

## Design Principles

1. **Dark by default, light on request** — two themes with the same tokens and the same classes. `class="light"` on `<html>` switches.
2. **Tonal layering** over drop shadows — surfaces distinguish hierarchy through background color shifts, not shadows.
3. **Blue gradient accent** — `k-primary → k-primary-container` is the primary gradient. Used for buttons, active indicators, links.
4. **Compact & efficient** — 13px body text, tight spacing, New York style rounding (`0.5rem` / 8px base radius).
5. **Semantic color, not decorative** — green for success, red for errors, yellow for warnings. Every color carries meaning.
6. **Accessibility-first** — proper contrast ratios, focus indicators, ARIA attributes.
7. **Developer experience** — Tailwind CSS + `class-variance-authority` + `clsx` + `tailwind-merge` = type-safe, composable styling.

## Stack

| Layer | Technology |
|---|---|
| Runtime | React 19 + TypeScript 5.9 |
| Styling | Tailwind CSS (v4 for new projects, 3.4 supported) + CVA + clsx + tailwind-merge |
| Animations | tw-animate-css (v4) / tailwindcss-animate (v3) |
| UI Primitives | Radix UI v1 (headless, accessible) |
| Component Library | shadcn/ui (New York style) |
| Icons | lucide-react 0.562 |
| Fonts | Inter (body), JetBrains Mono (code) |
| Forms | react-hook-form + Zod v4 |
| Toast | sonner v2 |
| Rich Text | TipTap (StarterKit, Image, Link, Placeholder) |

## Repository Structure

```
cortex-design-system/
├── index.html              # Documentation site (shell + navigation)
├── content/                # One HTML fragment per page, loaded by assets/app.js
├── assets/                 # Site styles, router, search and live demos
├── tokens/
│   ├── cortex.tokens.json        # Source of truth, dark theme (DTCG 2025.10)
│   ├── cortex.light.tokens.json  # Light theme: only what differs
│   ├── cortex.css          # Generated: both themes + shadcn HSL layer
│   └── tailwind-v4.css     # Generated: Tailwind v4 @theme and utilities
├── llm/                    # Markdown guides for LLMs (tokens, components, patterns)
├── scripts/                # Token generator and documentation checks
├── DESIGN.md               # Portable spec, mirrored in .claude/skills/cortex-design-system/
├── PRODUCT.md              # Product context read by Impeccable
├── AGENTS.md               # Entry point for LLMs
└── docs/agents/            # Quick-reference tokens, component index and migration, for LLMs
```

## Working on it

| Command | What it does |
|---|---|
| `make up` | Serves the site at http://localhost:8000 (`PORT=8001` changes the port) |
| `make tokens` | Regenerates `tokens/*.css` after editing the `.tokens.json` files |
| `make check` | Verifies generated tokens, contrast in both themes, page structure and spec mirrors |
| `make check-all` | The same, plus the production image. Run it before a PR; needs Docker |

[Impeccable](https://impeccable.style) is versioned in `.claude/skills/impeccable`. Its hook is per developer: run `/impeccable hooks on` once in Claude Code. Update with `make impeccable-install`, which always downloads the newest skill: read the diff before committing. `make impeccable-detect` looks for interface anti-patterns.

## Projects Using Cortex Design System

| Project | Description |
|---|---|
| [cortex-support-front](https://github.com/cortex-ai-inc/cortex-support-front) | Support dashboard — ticket management, admin panel, notifications |
| [cortex-coder-front](https://github.com/cortex-ai-inc/cortex-coder-front) | AI coding assistant web app — pipelines, chat, code editing |
| [cortex-coder-home](https://github.com/cortex-ai-inc/cortex-coder-home) | Marketing / landing site |

## Quick Start

```bash
# Install dependencies
npm install class-variance-authority clsx tailwind-merge lucide-react
```

Then copy `tokens/cortex.css` into the project and follow [`llm/getting-started.md`](llm/getting-started.md) for the Tailwind v4 or v3 configuration. To offer the light theme, see [`llm/patterns/theming.md`](llm/patterns/theming.md).

## License

Internal — Cortex AI Inc.
