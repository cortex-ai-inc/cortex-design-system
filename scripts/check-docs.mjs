#!/usr/bin/env node
/** Structural checks for the documentation site. No dependencies. */
import { readFileSync, readdirSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const read = (path) => readFileSync(join(ROOT, path), 'utf8');
const problems = [];
const report = (file, message) => problems.push(`${file}: ${message}`);

const pages = readdirSync(join(ROOT, 'content')).filter((f) => f.endsWith('.html')).map((f) => f.slice(0, -5));
const linked = [...read('index.html').matchAll(/data-page="([^"]+)"/g)].map((m) => m[1]);
for (const page of linked) if (!pages.includes(page)) report('index.html', `links to missing page "${page}"`);
for (const page of pages) if (!linked.includes(page)) report(`content/${page}.html`, 'is not in the navigation');
if (/localhost:\d+/.test(read('index.html'))) report('index.html', 'contains a localhost script (Impeccable live mode left on)');

const VARIANT = /\bbtn-(primary|secondary|destructive|ghost|outline|link)\b/;
for (const page of pages) {
  const file = `content/${page}.html`;
  const html = read(file);
  const markup = html.replace(/<pre[\s\S]*?<\/pre>/g, '');

  const h1 = (markup.match(/<h1[\s>]/g) || []).length;
  if (h1 !== 1) report(file, `has ${h1} <h1> elements, expected 1`);
  if (/<code>\s*\{`|`\}\s*<\/code>/.test(html)) report(file, 'has a JSX template wrapper inside a code sample');
  for (const [, classes] of markup.matchAll(/class="([^"]*)"/g)) {
    if (/(^|\s)btn(\s|$)/.test(classes) && !VARIANT.test(classes)) report(file, `button without a variant: "${classes}"`);
  }
  for (const [, target] of markup.matchAll(/href="#([^"/]*)/g)) {
    if (!pages.includes(target)) report(file, `broken link "#${target}"`);
  }
  const ids = [...markup.matchAll(/\sid="([^"]+)"/g)].map((m) => m[1]);
  for (const id of new Set(ids.filter((id, i) => ids.indexOf(id) !== i))) report(file, `duplicate id "${id}"`);
}

/* A class with no rule in the CSS renders as nothing, and nobody notices */
const HOOKS = new Set([ /* names kept for reference or structure, unstyled on purpose */
  'hero-copy', 'hero-visual', 'page-footer-spacer', 'prev', 'prose-chat', 'ProseMirror', 'rich-text-content',
]);
const css = ['tokens/cortex.css', 'assets/styles.css'].map(read).join('\n').replace(/\/\*[\s\S]*?\*\//g, '');
const defined = new Set();
for (const [, selector] of css.matchAll(/([^{};]+)\{/g)) {
  if (selector.trim().startsWith('@')) continue;
  for (const [, name] of selector.matchAll(/\.((?:\\.|[\w-])+)/g)) defined.add(name.replace(/\\/g, ''));
}
for (const file of ['index.html', 'assets/app.js', ...pages.map((p) => `content/${p}.html`)]) {
  const markup = read(file).replace(/<pre[\s\S]*?<\/pre>/g, '');
  const used = new Set([...markup.matchAll(/\sclass="([^"]*)"/g)].flatMap((m) => m[1].split(/\s+/)));
  for (const name of used) {
    if (name && !/['+]/.test(name) && !defined.has(name) && !HOOKS.has(name)) report(file, `class with no CSS rule: "${name}"`);
  }
}

/* Two themes: a fixed color or a one-theme class breaks one of them */
const FIXED = /#[0-9a-f]{6}\b|rgba?\(\s*\d/i;
const ONE_THEME = /\b(?:text|fill)-surface-container-lowest\b|\bbg-black\b|\b(?:bg|border|ring)-k-(?:secondary|error|warning|accent-violet|accent-teal)\//;
for (const page of pages) {
  const markup = read(`content/${page}.html`).replace(/<pre[\s\S]*?<\/pre>/g, '');
  for (const [, value] of markup.matchAll(/style="([^"]*)"/g)) {
    if (FIXED.test(value)) report(`content/${page}.html`, `fixed color in a style attribute: "${value}"`);
  }
}
read('assets/styles.css').split('\n').forEach((line, i) => {
  if (FIXED.test(line) && !/^\s*--syntax-/.test(line)) report(`assets/styles.css:${i + 1}`, `fixed color: ${line.trim()}`);
});
const specs = ['components', 'patterns'].flatMap((dir) => readdirSync(join(ROOT, 'llm', dir)).map((f) => `llm/${dir}/${f}`));
for (const file of ['DESIGN.md', ...specs, ...pages.map((p) => `content/${p}.html`)]) {
  if (/theming\.(md|html)$/.test(file)) continue; /* lists these classes as what not to use */
  read(file).split('\n').forEach((line, i) => {
    const hit = line.match(ONE_THEME);
    if (hit && !/Never `bg-black/.test(line)) report(`${file}:${i + 1}`, `class that breaks the light theme: "${hit[0]}"`);
  });
}

if (read('DESIGN.md') !== read('.claude/skills/cortex-design-system/DESIGN.md')) {
  report('DESIGN.md', 'differs from its mirror in .claude/skills/cortex-design-system/');
}

if (problems.length) {
  console.error(problems.join('\n'));
  console.error(`\n${problems.length} problem(s)`);
  process.exit(1);
}
console.log(`${pages.length} pages OK`);
