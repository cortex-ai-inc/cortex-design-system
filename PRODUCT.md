# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

The primary audience is both product engineers and product designers working on Cortex AI interfaces. They use the site while implementing or reviewing product UI, looking up tokens and component behavior, and aligning visual and interaction decisions.

## Product Purpose

The Cortex Design System documentation is both an implementation reference and an educational guide. It explains the system's rationale while giving teams practical installation, token, component, and pattern guidance. Success means teams can build consistent, accessible Cortex product interfaces without re-solving foundational design decisions.

## Positioning

The system combines a compact visual language, dark by default with a matching light theme, with implementation-ready shadcn/ui conventions and explicit Cortex tokens, making design intent and production usage available in one reference.

## Operating Context

Users navigate a static documentation site, search across the component and token catalog, read implementation guidance, and copy configuration or usage examples into React and Tailwind projects.

## Capabilities and Constraints

- The repository is a static HTML documentation site with shared CSS and JavaScript-driven page navigation.
- Documentation covers design principles, installation, design tokens, components, and reusable patterns.
- The system has two themes, dark (default) and light, with the same tokens and classes. It must preserve the documented Cortex component, accessibility, and implementation conventions.
- Do not invent product claims, customer evidence, pricing, or testimonials.

## Brand Commitments

The product name is Cortex Design System. Existing Cortex documentation and token definitions are binding references for terminology and visual identity.

## Evidence on Hand

- `CLAUDE.md` contains the canonical design-system rules and component index.
- `DESIGN.md` records the incumbent visual system.
- `README.md`, `llm/`, `content/`, `tokens/`, `assets/styles.css`, and `index.html` contain the implementation and documentation corpus.
- No testimonials, benchmarks, or marketing proof are present; future work must not fabricate them.

## Product Principles

1. Make design intent actionable for implementation.
2. Keep shared decisions explicit and discoverable.
3. Favor accessible, consistent defaults over one-off solutions.
4. Preserve a compact, information-dense documentation experience.
