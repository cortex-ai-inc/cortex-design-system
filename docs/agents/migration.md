# Migration of the products

The `cn()` that item 11 calls "the version above" is in `docs/agents/tokens.md`.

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
