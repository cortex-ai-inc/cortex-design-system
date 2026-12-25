#!/usr/bin/env node
/**
 * Generates tokens/cortex.css and tokens/tailwind-v4.css from the DTCG 2025.10 files
 * tokens/cortex.tokens.json (dark, the default) and tokens/cortex.light.tokens.json
 * (light overrides). No dependencies.
 *
 *   node scripts/build-tokens.mjs           write the files
 *   node scripts/build-tokens.mjs --check   fail if they are out of date
 */
import { readFileSync, writeFileSync, existsSync } from 'node:fs';
import { join } from 'node:path';
import { TOKENS_DIR as DIR, themes, resolve as resolveIn, entries as entriesOf } from './lib-tokens.mjs';

/* Everything that is the same in both themes is read from the base file */
const tokens = themes.dark;
const resolve = (value) => resolveIn(tokens, value);
const entries = (group) => entriesOf(tokens, group);

/* ─── Formatting ──────────────────────────────────────────── */
const channels = (c) => c.components.map((v) => Math.round(v * 255));
const toHex = (rgb) => '#' + rgb.map((v) => v.toString(16).padStart(2, '0')).join('').toUpperCase();
const cssColor = (c) =>
  c.alpha === undefined ? toHex(channels(c)) : `rgba(${channels(c).join(', ')}, ${c.alpha.toFixed(2)})`;
const cssDim = ({ value, unit }) => (value === 0 ? '0' : `${value}${unit}`);
const cssShadow = (s) =>
  Array.isArray(s)
    ? s.map(cssShadow).join(', ')
    : [s.offsetX, s.offsetY, s.blur, s.spread].map(cssDim).join(' ') + ' ' + cssColor(s.color);
const cssFont = (list) => list.map((f) => (/\s/.test(f) ? `'${f}'` : f)).join(', ');
const cssEase = (p) => (p.join() === '0,0,1,1' ? 'linear' : `cubic-bezier(${p.join(', ')})`);

/** shadcn channels ("225 19% 8%"), with enough precision to land on the same hex. */
function hslChannels(c) {
  const rgb = channels(c);
  const [r, g, b] = rgb.map((v) => v / 255);
  const max = Math.max(r, g, b), min = Math.min(r, g, b), d = max - min, l = (max + min) / 2;
  const s = d === 0 ? 0 : d / (1 - Math.abs(2 * l - 1));
  let h = 0;
  if (d) h = max === r ? ((g - b) / d + 6) % 6 : max === g ? (b - r) / d + 2 : (r - g) / d + 4;
  h *= 60;
  for (const digits of [0, 1, 2]) {
    const [H, S, L] = [h, s * 100, l * 100].map((v) => +v.toFixed(digits));
    if (toHex(hslToRgb(H, S / 100, L / 100)) === toHex(rgb)) return `${H} ${S}% ${L}%`;
  }
  throw new Error(`No HSL round-trip for ${toHex(rgb)}`);
}
function hslToRgb(h, s, l) {
  const a = s * Math.min(l, 1 - l);
  return [0, 8, 4].map((n) => {
    const k = (n + h / 30) % 12;
    return Math.round(255 * (l - a * Math.max(-1, Math.min(k - 3, 9 - k, 1))));
  });
}

/* ─── tokens/cortex.css ───────────────────────────────────── */
const line = (name, value) => `  --${name}: ${value};`;
const block = (title, lines) => [`  /* ${title} */`, ...lines, ''].join('\n');
const HEADER = '/* Generated from the DTCG files in tokens/ by scripts/build-tokens.mjs. Do not edit. */\n';

/**
 * Everything that depends on the theme. The gradient and the focus rings are repeated in each
 * block on purpose: a custom property resolves var() where it is declared, so a nested
 * `.light` or `.dark` island needs its own copy.
 */
const themeBlock = (scheme) => {
  const theme = (group) => entriesOf(themes[scheme], group);
  return [
    `  color-scheme: ${scheme};\n`,
    block('Color', theme('color').map(([n, v]) => line(n, cssColor(v)))),
    block('Data visualization, in usage order. HSL channels: use hsl(var(--chart-N))',
      theme('chart').map(([n, v]) => line(`chart-${n}`, n === 'grid' ? cssColor(v) : hslChannels(v)))),
    block('shadcn/ui semantic layer. HSL channels: use hsl(var(--card))',
      theme('shadcn').map(([n, v]) => line(n, hslChannels(v)))),
    block('Gradient', [line('gradient-primary', 'linear-gradient(135deg, var(--k-primary) 0%, var(--k-primary-container) 100%)')]),
    block('Focus rings', [
      line('focus-ring', '0 0 0 2px var(--surface-dim), 0 0 0 4px var(--k-primary-container)'),
      line('focus-ring-tight', '0 0 0 2px color-mix(in srgb, var(--k-primary-container) 50%, transparent)'),
      line('focus-ring-inset', 'inset 0 0 0 2px var(--k-primary-container)'),
    ]),
    block('Elevation', theme('shadow').map(([n, v]) => line(`shadow-${n}`, cssShadow(v)))),
    block('Hover and pressed on filled controls: filter: brightness(var(--brightness-hover))',
      theme('brightness').map(([n, v]) => line(`brightness-${n}`, v))),
  ].join('\n').trimEnd();
};

const css = `${HEADER}
/* Dark is the default theme. ".dark" restores it inside a light page. */
:root,
.dark,
[data-theme="dark"] {
${themeBlock('dark')}
}

/* Light theme: put class="light" (or data-theme="light") on <html>. */
.light,
[data-theme="light"] {
${themeBlock('light')}
}

/* The same in both themes */
:root {
${[
  block('Radius', entries('radius').map(([n, v]) => line(n === 'base' ? 'radius' : `radius-${n}`, cssDim(v)))),
  block('Motion', [
    ...entries('motion').map(([n, v]) => line(`motion-${n}`, cssDim(v))),
    ...entries('ease').map(([n, v]) => line(`ease-${n}`, cssEase(v))),
  ]),
  block('Interaction', entries('opacity').map(([n, v]) => line(`opacity-${n}`, v))),
  block('Z-index layers', entries('z').map(([n, v]) => line(`z-${n}`, v))),
  block('Typography', [
    ...entries('font').map(([n, v]) => line(`font-${n}`, cssFont(v))),
    ...entries('text').map(([n, v]) => line(`text-${n}`, cssDim(v.fontSize))),
  ]),
].join('\n').trimEnd()}
}
`;

/* ─── tokens/tailwind-v4.css ──────────────────────────────── */
const GHOST = /^ghost-border/;
const typeUtility = ([name, t]) => {
  const family = t.fontFamily === '{font.mono}' ? '\n  font-family: var(--font-mono);' : '';
  const upper = name === 'label-sm' ? '\n  text-transform: uppercase;' : '';
  const tracking = t.letterSpacing.value ? `\n  letter-spacing: ${cssDim(t.letterSpacing)};` : '';
  /* Regular weight is inherited, never set: a 400 here would beat font-medium on the same element */
  const weight = t.fontWeight === 400 ? '' : `\n  font-weight: ${t.fontWeight};`;
  const mobile = name === 'display-sm' ? '\n  @media (width < 40rem) {\n    font-size: 1.625rem;\n  }' : '';
  return `@utility text-${name} {
  font-size: ${cssDim(t.fontSize)};${weight}
  line-height: ${t.lineHeight};${tracking}${family}${upper}${mobile}
}`;
};

const v4 = `${HEADER}/*
 * Tailwind v4 theme. Class names match the v3 config one to one.
 *
 *   @import "tailwindcss";
 *   @import "tw-animate-css";
 *   @import "./cortex.css";
 *   @import "./tailwind-v4.css";
 */

/* Stock shadcn components carry "dark:" classes: dark is anything that is not inside .light */
@custom-variant dark (&:not(:where(.light, .light *, [data-theme="light"], [data-theme="light"] *)));

@theme {
${[
  line('font-inter', cssFont(resolve(tokens.font.body.$value))),
  line('font-mono', cssFont(resolve(tokens.font.mono.$value))),
  '',
  '  /* lg and larger are clamped to 6px so stock shadcn classes stay on spec */',
  ...entries('radius').filter(([n]) => n !== 'base').map(([n, v]) => line(`radius-${n}`, cssDim(v))),
  ...['lg', 'xl', '2xl', '3xl', '4xl'].map((n) => line(`radius-${n}`, cssDim(resolve(tokens.radius.md.$value)))),
  '',
  ...entries('ease').filter(([n]) => n !== 'linear').map(([n, v]) => line(`ease-${n}`, cssEase(v))),
  '',
  line('animate-fade-in', 'fade-in 200ms ease-out'),
  line('animate-slide-up', 'slide-up 200ms ease-out'),
  line('animate-pulse-ring', 'pulse-ring 2s linear infinite'),
].join('\n')}

  @keyframes fade-in {
    from { opacity: 0; }
    to { opacity: 1; }
  }
  @keyframes slide-up {
    from { transform: translateY(10px); opacity: 0; }
    to { transform: translateY(0); opacity: 1; }
  }
  @keyframes pulse-ring {
    from { transform: scale(1); opacity: 0.2; }
    to { transform: scale(1.5); opacity: 0; }
  }
}

/*
 * Theme-dependent values. "inline" makes every utility read the variables in cortex.css where it
 * is used, so the same classes follow the .light and .dark blocks. Write no "dark:" variants.
 */
@theme inline {
${[
  ...entries('color').filter(([n]) => !GHOST.test(n)).map(([n]) => line(`color-${n}`, `var(--${n})`)),
  '',
  ...entries('shadow').map(([n]) => line(`shadow-${n}`, `var(--shadow-${n})`)),
  '',
  ...entries('shadcn').map(([n]) => line(`color-${n === 'sidebar-background' ? 'sidebar' : n}`, `hsl(var(--${n}))`)),
  ...entries('chart').filter(([n]) => n !== 'grid').map(([n]) => line(`color-chart-${n}`, `hsl(var(--chart-${n}))`)),
].join('\n')}
}

${entries('text').map(typeUtility).join('\n\n')}

@utility gradient-primary {
  background: var(--gradient-primary);
}
${entries('color').filter(([n]) => GHOST.test(n)).map(([n]) => `@utility ${n} {\n  border-color: var(--${n});\n}`).join('\n')}
${entries('brightness').map(([n]) => `@utility brightness-${n} {\n  filter: brightness(var(--brightness-${n}));\n}`).join('\n')}

${entries('z').filter(([n]) => n !== 'base').map(([n, v]) => `@utility z-${n} {\n  z-index: ${v};\n}`).join('\n')}

@layer base {
  *, ::before, ::after {
    border-color: hsl(var(--border));
  }
}
`;

/* ─── Output ──────────────────────────────────────────────── */
const check = process.argv.includes('--check');
let stale = false;
for (const [file, content] of [['cortex.css', css], ['tailwind-v4.css', v4]]) {
  const path = join(DIR, file);
  if (check) {
    if (!existsSync(path) || readFileSync(path, 'utf8') !== content) {
      stale = true;
      console.error(`tokens/${file} is out of date. Run: make tokens`);
    }
  } else {
    writeFileSync(path, content);
    console.log(`wrote tokens/${file}`);
  }
}
process.exit(stale ? 1 : 0);
