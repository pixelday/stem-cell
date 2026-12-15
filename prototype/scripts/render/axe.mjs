// Run axe-core on every preview, in each theme, at 1280px and 320px wide, with the WCAG 2.x A and AA rule tags.
// Also reports any preview that scrolls sideways at 320px (WCAG 1.4.10 Reflow).
//
//   python3 scripts/render/harness.py && node scripts/render/axe.mjs
//
// A clean run here is not a conformance claim: axe only tests what a preview happens to show, in its resting state.
import { readFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { dirname, join } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { chromium } from 'playwright';

const require = createRequire(import.meta.url);
const axePath = require.resolve('axe-core/axe.min.js');
const root = dirname(dirname(dirname(fileURLToPath(import.meta.url))));
const dir = join(root, '.render');
const pages = JSON.parse(readFileSync(join(dir, 'pages.json'), 'utf8')).filter((p) => p.comp !== 'Fonts');
const tags = ['wcag2a', 'wcag2aa', 'wcag21aa', 'wcag22aa'];

const browser = await chromium.launch({
  executablePath: process.env.CHROME_PATH || undefined,
  args: ['--no-sandbox', '--allow-file-access-from-files'],
});
let violations = 0;
let overflows = 0;
let runs = 0;
for (const p of pages) {
  for (const width of [1280, 320]) {
    const ctx = await browser.newContext({ viewport: { width, height: 900 } });
    const page = await ctx.newPage();
    await page.goto(pathToFileURL(join(dir, p.file)).href);
    await page.evaluate(() => document.fonts.ready);
    await page.waitForTimeout(250);
    await page.addScriptTag({ path: axePath });
    const result = await page.evaluate((t) => window.axe.run(document, { runOnly: { type: 'tag', values: t } }), tags);
    runs++;
    for (const v of result.violations) {
      violations++;
      console.log(`${p.file} @${width}  ${v.id} (${v.impact}) x${v.nodes.length}: ${v.help}`);
      for (const n of v.nodes.slice(0, 3)) console.log(`    ${n.target.join(' ')}  ${(n.failureSummary || '').split('\n').slice(1, 2).join(' ').trim()}`);
    }
    if (width === 320 && p.comp !== 'Cover') { // the cover is a fixed 960px picture the page scales down
      const over = await page.evaluate(() => {
        const vw = document.documentElement.clientWidth;
        const wide = document.documentElement.scrollWidth > vw;
        const culprits = [];
        if (wide) {
          for (const el of document.querySelectorAll('body *')) {
            const r = el.getBoundingClientRect();
            const scroller = el.closest('pre, .table-scroll');
            if (r.right > vw + 1 && !scroller) culprits.push(`${el.tagName.toLowerCase()}.${String(el.className).split(' ')[0]} (${Math.round(r.right)}px)`);
            if (culprits.length >= 4) break;
          }
        }
        return { wide, culprits };
      });
      if (over.wide) {
        overflows++;
        console.log(`${p.file} @320  scrolls sideways: ${over.culprits.join(', ') || 'no single element found'}`);
      }
    }
    await ctx.close();
  }
}
await browser.close();
console.log(`\n${runs} runs (${pages.length} pages x 2 widths), tags ${tags.join(', ')}: ${violations} violation(s), ${overflows} page(s) scrolling sideways at 320px`);
process.exit(violations || overflows ? 1 : 0);
