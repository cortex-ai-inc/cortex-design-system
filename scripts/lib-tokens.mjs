/** Reads the DTCG token files. Shared by the generator and the contrast check. No dependencies. */
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

export const TOKENS_DIR = join(dirname(fileURLToPath(import.meta.url)), '..', 'tokens');
const read = (file) => JSON.parse(readFileSync(join(TOKENS_DIR, file), 'utf8'));

const base = read('cortex.tokens.json');
const lightOverrides = read('cortex.light.tokens.json');

/** Overrides replace whole tokens. An override for a token the base does not have is a typo. */
function merge(target, source, path = []) {
  const out = { ...target };
  for (const [key, value] of Object.entries(source)) {
    if (key.startsWith('$')) continue;
    if (!(key in target)) throw new Error(`Light theme overrides an unknown token: ${[...path, key].join('.')}`);
    out[key] = '$value' in value ? value : merge(target[key], value, [...path, key]);
  }
  return out;
}

export const themes = { dark: base, light: merge(base, lightOverrides) };

/** Follows "{group.token}" references inside the given theme. */
export function resolve(tokens, value, trail = []) {
  const ref = typeof value === 'string' && value.match(/^\{(.+)\}$/);
  if (!ref) return value;
  if (trail.includes(ref[1])) throw new Error(`Circular reference: ${[...trail, ref[1]].join(' > ')}`);
  const target = ref[1].split('.').reduce((node, key) => node?.[key], tokens);
  if (!target || !('$value' in target)) throw new Error(`Unknown token: ${value}`);
  return resolve(tokens, target.$value, [...trail, ref[1]]);
}

export const entries = (tokens, group) =>
  Object.entries(tokens[group])
    .filter(([name]) => !name.startsWith('$'))
    .map(([name, token]) => [name, resolve(tokens, token.$value)]);
