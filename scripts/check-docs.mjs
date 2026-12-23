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

if (read('DESIGN.md') !== read('.claude/skills/cortex-design-system/DESIGN.md')) {
  report('DESIGN.md', 'differs from its mirror in .claude/skills/cortex-design-system/');
}

if (problems.length) {
  console.error(problems.join('\n'));
  console.error(`\n${problems.length} problem(s)`);
  process.exit(1);
}
console.log(`${pages.length} pages OK`);
