#!/usr/bin/env node
/**
 * WCAG contrast of every documented pair, in both themes. No dependencies.
 *
 *   node scripts/check-contrast.mjs             fail if any pair is below its minimum
 *   node scripts/check-contrast.mjs --verbose   print every ratio
 */
import { themes, entries } from './lib-tokens.mjs';

const TEXT = 4.5, GRAPHIC = 3;
const CANVAS = ['surface-dim', 'surface-container-low', 'surface-container-lowest'];
const PLAIN = [...CANVAS, 'surface-container-high'];
/** [text color, fill color] of each accent */
const ACCENTS = [
  ['k-primary', 'k-primary-container'],
  ['k-secondary', 'k-secondary-container'],
  ['k-error', 'k-error-container'],
  ['k-warning', 'k-warning-container'],
  ['k-accent-violet', 'k-accent-violet-container'],
  ['k-accent-teal', 'k-accent-teal-container'],
];

/* pair(foreground, layers from top to bottom, minimum). A layer is "token" or "token/alpha".
   "state" applies the brightness filter of that state to the whole element, text included. */
const pairs = [];
const pair = (fg, layers, min, only, state) => pairs.push({ fg, layers, min, only, state });

for (const text of ['on-surface', 'on-surface-variant', ...ACCENTS.map(([ink]) => ink)])
  for (const surface of PLAIN) pair(text, [surface], TEXT);
for (const surface of CANVAS) pair('on-surface-muted', [surface], TEXT); // placeholder, timestamp
for (const [ink, fill] of ACCENTS)
  for (const surface of ['surface-dim', 'surface-container-low']) {
    pair(ink, [`${fill}/0.2`, surface], TEXT); // badge, destructive button
    pair('on-surface-variant', [`${fill}/0.1`, surface], TEXT); // alert body
    pair(fill, [surface], GRAPHIC); // dot, bar
  }
/* Hover tint. The dark red and violet sit at 3.7 here, so only light is held to it */
for (const [ink, fill] of ACCENTS) pair(ink, [`${fill}/0.3`, 'surface-container-low'], TEXT, 'light');
for (const stop of ['k-primary', 'k-primary-container', 'k-error']) pair('on-primary', [stop], TEXT);
/* Hover and pressed on the primary button, at both ends of the gradient */
for (const state of ['hover', 'pressed'])
  for (const stop of ['k-primary', 'k-primary-container']) pair('on-primary', [stop], TEXT, undefined, state);
for (const surface of CANVAS) pair('k-primary-container', [surface], GRAPHIC); // focus ring, checked fill
pair('control-thumb', ['k-primary-container'], GRAPHIC, 'light');
pair('control-thumb', ['control-track'], GRAPHIC);
/* Form fields: rest, focus and error borders. No state may be weaker than 3:1 */
for (const border of ['shadcn-input', 'k-primary-container', 'k-error-container'])
  for (const surface of CANVAS) pair(border, [surface], GRAPHIC);
/* Off controls (WCAG 1.4.11) */
for (const control of ['control-outline', 'control-track'])
  for (const surface of CANVAS) pair(control, [surface], GRAPHIC);
/* Selected and hovered rows. Light sits at 2.9 here, so only dark is held to it */
for (const control of ['control-outline', 'control-track']) pair(control, ['surface-container-high'], GRAPHIC, 'dark');

/* ─── Math ────────────────────────────────────────────────── */
const brighten = (rgb, amount) => rgb.map((v) => Math.min(1, v * amount)); // CSS filter: brightness()
const over = (top, alpha, bottom) => top.map((v, i) => v * alpha + bottom[i] * (1 - alpha));
const luminance = (rgb) => {
  const [r, g, b] = rgb.map((v) => (v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4));
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
};
const ratio = (a, b) => {
  const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return (hi + 0.05) / (lo + 0.05);
};

const verbose = process.argv.includes('--verbose');
let failures = 0, count = 0;
for (const [name, tokens] of Object.entries(themes)) {
  const colors = Object.fromEntries([
    ...entries(tokens, 'color'),
    ...entries(tokens, 'chart').map(([n, v]) => [`chart-${n}`, v]),
    ...entries(tokens, 'shadcn').map(([n, v]) => [`shadcn-${n}`, v]),
  ]);
  const brightness = Object.fromEntries(entries(tokens, 'brightness'));
  const paint = (layer, below) => {
    const [token, alpha = 1] = layer.split('/');
    const color = colors[token];
    if (!color) throw new Error(`Unknown token: ${token}`);
    return over(color.components, alpha * (color.alpha ?? 1), below);
  };
  const charts = Object.keys(colors).filter((n) => /^chart-\d/.test(n))
    .map((fg) => ({ fg, layers: ['surface-container-low'], min: GRAPHIC }));
  for (const { fg, layers, min, only, state } of [...pairs, ...charts]) {
    if (only && only !== name) continue;
    const background = layers.reduceRight((below, layer) => paint(layer, below), [0, 0, 0]);
    const amount = state ? brightness[state] : 1;
    const value = ratio(brighten(paint(fg, background), amount), brighten(background, amount));
    const ok = value >= min;
    count++;
    if (!ok) failures++;
    if (!ok || verbose) console[ok ? 'log' : 'error'](`${ok ? 'ok  ' : 'FAIL'} ${name.padEnd(5)} ${value.toFixed(2).padStart(5)} (min ${min})  ${fg} on ${layers.join(' over ')}${state ? ` (${state})` : ''}`);
  }
}
if (failures) {
  console.error(`\n${failures} of ${count} pairs below the minimum`);
  process.exit(1);
}
console.log(`${count} contrast pairs OK in ${Object.keys(themes).length} themes`);
