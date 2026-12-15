// Validate the DTCG export with an independent parser (Terrazzo), then resolve both themes and
// compare every resolved color with the value tokens.json gives the same token.
//
//   npm install            (once, for @terrazzo/parser)
//   node scripts/validate_dtcg.mjs
//
// Exit 1 if the parser rejects a file or any resolved value differs.
import { readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { RECOMMENDED_CONFIG, defineConfig, parse } from '@terrazzo/parser';

const root = dirname(dirname(fileURLToPath(import.meta.url)));
const tokensDir = join(root, 'tokens');
const resolverPath = join(tokensDir, 'stem-cell.resolver.json');
const source = JSON.parse(readFileSync(join(root, 'design-system', 'project', 'tokens.json'), 'utf8'));

// Terrazzo's recommended rules, with one tightened: its dimension rule also accepts "em", which the 2025.10
// format does not. Passing any rules replaces the defaults, so the recommended set is spread in first.
const config = defineConfig(
  { lint: { rules: { ...RECOMMENDED_CONFIG, 'core/valid-dimension': ['error', { allowedUnits: ['px', 'rem'] }] } } },
  { cwd: pathToFileURL(tokensDir + '/') },
);
const { tokens, resolver } = await parse(
  [{ filename: pathToFileURL(resolverPath), src: readFileSync(resolverPath, 'utf8') }],
  { config, req: async (url) => readFileSync(fileURLToPath(url), 'utf8') },
);
if (!resolver) {
  console.error('the parser did not find a resolver document');
  process.exit(1);
}

// what tokens.json says each color resolves to, per theme
const themes = source.color.themes.map((t) => t.id);
const byName = new Map(source.color.tokens.map((t) => [t.name, t]));
function expected(name, theme, depth = 0) {
  if (depth > 16) throw new Error(`alias chain too deep at ${name}`);
  const t = byName.get(name);
  const v = typeof t.value === 'string' ? t.value : (t.value[theme] ?? t.value[themes[0]]);
  return v.startsWith('{') ? expected(v.slice(1, -1), theme, depth + 1) : v;
}
const flat = (id) => id.split('.').filter((p) => p !== '$root').slice(1).join('-');
const toHex = (c) => '#' + c.components.map((n) => Math.round(n * 255).toString(16).padStart(2, '0')).join('');

let problems = 0;
let checked = 0;
for (const theme of themes) {
  const set = resolver.apply({ theme });
  const colors = Object.values(set).filter((t) => t.$type === 'color');
  if (colors.length !== source.color.tokens.length) {
    console.error(`${theme}: resolved ${colors.length} colors, tokens.json has ${source.color.tokens.length}`);
    problems++;
  }
  for (const t of colors) {
    const name = flat(t.id);
    const got = toHex(t.$value);
    const want = expected(name, theme);
    checked++;
    if (got !== want) {
      console.error(`${theme}: ${t.id} resolves to ${got}, tokens.json gives ${name} ${want}`);
      problems++;
    }
  }
}
const all = Object.values(tokens);
const byType = {};
for (const t of all) byType[t.$type] = (byType[t.$type] ?? 0) + 1;
console.log(`parsed ${all.length} tokens:`, Object.entries(byType).map(([k, v]) => `${v} ${k}`).join(', '));
console.log(`resolved ${checked} colors across ${themes.join(' and ')}: ${problems ? problems + ' problem(s)' : 'all match tokens.json'}`);
process.exit(problems ? 1 : 0);
