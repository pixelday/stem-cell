# Stem Cell prototype

An early design system from November 2026, kept here as a starting point. It isn't the library, and any of it can change.

It uses Panda CSS, React and Base UI, with a black, white and red palette, DM Sans for text, and Atkinson Hyperlegible Mono for code.

## What is here

| Path | Contents |
| --- | --- |
| `design-system/project/` | Brand guide, tokens, guides, fonts, and six components: Button, Field, Checkbox, Switch, Callout and Prose |
| `design-system/project/components/src/` | The Panda CSS preset, recipes, components and Markdown plugins |
| `tokens/` | The same tokens in the Design Tokens Community Group format, version 2025.10. Generated, so don't edit them |
| `scripts/` | Contrast, sync, export and rendering checks |

## Checks

Run these from this folder after any token change. They need Python 3.9 or later.

```sh
python3 scripts/check_contrast.py
python3 scripts/check_sync.py
python3 scripts/export_dtcg.py
```

The export validator and the browser checks need Node 20 or later and a Chromium (`npx playwright install chromium`).

```sh
npm install
node scripts/validate_dtcg.mjs
python3 scripts/render/harness.py
node scripts/render/shoot.mjs
node scripts/render/axe.mjs
```

## Known gaps

- **No build.** `bundle.css` was edited by hand, and nobody has confirmed that the source produces it. It was made with Panda CSS 2.6.0 and Base UI 1.9.0, and expects React 18 on the page.
- **Tokens live in three places:** `tokens.json`, the Panda preset and `bundle.css`. Change all three together, then run `check_sync.py`.
- **Red means both action and danger.** Primary and destructive buttons look the same.
- **Status has no color yet.** Success, warning, highlight and most code colors are gray placeholders.
- **Type needs another pass.** The heading scale was tuned for a serif paired with a sans, DM Sans has no tabular figures, and the font files cover Latin only.
- **The target is WCAG 2.2 AA.** Light-theme muted text, primary button labels, and red text on gray surfaces fall short of AAA.
- **Accessibility testing is partial.** Contrast and axe checks passed in Chrome at 320px and 1280px. Screen readers, forced colors, reduced motion, 200% zoom and other browsers are untested.
