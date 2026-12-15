// Screenshot every page harness.py wrote, in each theme, and report console errors and loaded fonts.
// For the form controls it also takes a second shot after one Tab press, to show the focus ring.
//
//   node scripts/render/shoot.mjs                 all pages
//   node scripts/render/shoot.mjs Button,Field    only these
//
// Uses Playwright's own Chromium. To use an installed Chrome instead: CHROME_PATH=/path/to/chrome
import { mkdirSync, readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { chromium } from 'playwright';

const root = dirname(dirname(dirname(fileURLToPath(import.meta.url))));
const dir = join(root, '.render');
const only = process.argv[2] ? process.argv[2].split(',') : null;
const pages = JSON.parse(readFileSync(join(dir, 'pages.json'), 'utf8'));
const focusable = new Set(['Button', 'Field', 'Checkbox', 'Switch']);

const browser = await chromium.launch({
  executablePath: process.env.CHROME_PATH || undefined,
  args: ['--no-sandbox', '--allow-file-access-from-files'],
});
mkdirSync(join(dir, 'shots'), { recursive: true });
let failed = 0;
for (const p of pages) {
  if (only && !only.includes(p.comp)) continue;
  const ctx = await browser.newContext({ viewport: { width: 960, height: Math.min(p.height, 2200) }, deviceScaleFactor: 1 });
  const page = await ctx.newPage();
  const errors = [];
  page.on('console', (m) => { if (m.type() === 'error') errors.push(m.text()); });
  page.on('pageerror', (e) => errors.push(String(e)));
  await page.goto(pathToFileURL(join(dir, p.file)).href);
  await page.evaluate(() => document.fonts.ready);
  await page.waitForTimeout(300);
  const loaded = await page.evaluate(() => {
    const s = new Set();
    document.fonts.forEach((f) => { if (f.status === 'loaded') s.add(`${f.family} ${f.style}`); });
    return [...s];
  });
  const base = join(dir, 'shots', p.file.replace('.html', ''));
  await page.screenshot({ path: `${base}.png` });
  if (focusable.has(p.comp)) {
    await page.keyboard.press('Tab');
    await page.waitForTimeout(150);
    await page.screenshot({ path: `${base}.focus.png` });
  }
  failed += errors.length ? 1 : 0;
  console.log(p.file.padEnd(22), loaded.join(', ') || '(no web font loaded)', errors.length ? `ERRORS: ${errors.join(' | ')}` : '');
  await ctx.close();
}
await browser.close();
process.exit(failed ? 1 : 0);
