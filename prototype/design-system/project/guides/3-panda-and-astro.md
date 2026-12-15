# Panda CSS and Astro

Stem Cell reaches a site as a Panda CSS preset. The preset holds the tokens, the text styles, the recipes, and the conditions that match Base UI's state attributes. Everything is under `components/src/`:

| Path | What it is |
| --- | --- |
| `theme/preset.ts` | The preset. Imports everything below. |
| `theme/tokens.ts`, `semantic-tokens.ts`, `text-styles.ts` | The tokens on this page, as Panda tokens. |
| `theme/conditions.ts` | `_dark`, `_invalid`, `_usable`, and Base UI's data attributes. |
| `theme/global-css.ts` | Page ground, the focus ring, reduced motion, Shiki's color variables. |
| `theme/recipes/` | `prose`, `button`, `field`, `checkbox`, `switchRecipe`, `callout`. |
| `theme/markdown/` | `satteri-stem-cell.ts` and `rehype-stem-cell.ts`, the Markdown plugins. |
| `ui/` | The React components: Base UI parts wearing the recipes. |
| `panda.config.ts` | The config a site starts from. |

Copy `theme/` and `ui/` into the site's `src/`, and `panda.config.ts` to its root.

## Install

```sh
pnpm add @astrojs/react react react-dom @base-ui/react
pnpm add @astrojs/markdown-satteri satteri
pnpm add @fontsource-variable/dm-sans @fontsource-variable/atkinson-hyperlegible-mono
pnpm add -D @pandacss/dev @pandacss/vite @pandacss/preset-base
```

Add `"prepare": "panda codegen"` to the scripts in `package.json`, and add `styled-system` to `include` in `tsconfig.json`.

The `@fontsource-variable` packages copy the font files into your build, so the site serves them itself. Stem Cell never loads a font from the Google Fonts service: do not add a `fonts.googleapis.com` link or `@import`.

## panda.config.ts

```ts
import { defineConfig } from '@pandacss/dev'
import { stemCell } from './src/theme/preset'

export default defineConfig({
  presets: ['@pandacss/preset-base', stemCell],
  preflight: true,
  jsxFramework: 'react',
  strictTokens: true,
  include: ['./src/**/*.{ts,tsx,astro}'],
  outdir: 'styled-system',
})
```

- Use `@pandacss/preset-base` for utilities and conditions. Leave out `@pandacss/preset-panda`: Stem Cell brings its own scales, so only Stem Cell's tokens resolve.
- `strictTokens` turns a raw color or length into a type error. Keep it on.
- Do not add `.md` to `include`. Panda tries to parse it as a script and warns.

## astro.config.ts

```ts
import { satteri } from '@astrojs/markdown-satteri'
import react from '@astrojs/react'
import pandacss from '@pandacss/vite'
import { defineConfig } from 'astro/config'
import { satteriStemCell } from './src/theme/markdown/satteri-stem-cell'

export default defineConfig({
  integrations: [react()],
  markdown: {
    processor: satteri({ hastPlugins: [satteriStemCell] }),
    shikiConfig: { theme: 'css-variables' },
  },
  vite: { plugins: [pandacss()] },
})
```

`css-variables` makes Shiki color code with `--astro-code-*` variables, which `global-css.ts` points at the `syntax-*` tokens. Code blocks then follow the theme with no second stylesheet.

On the unified processor, install `@astrojs/markdown-remark` and `remark-github-blockquote-alert` and use the config below. Before Astro 6.4 there is no `processor` option: pass the same two lists as `markdown.remarkPlugins` and `markdown.rehypePlugins`.

```ts
import { unified } from '@astrojs/markdown-remark'
import remarkAlert from 'remark-github-blockquote-alert'
import { rehypeStemCell } from './src/theme/markdown/rehype-stem-cell'

// in defineConfig:
markdown: {
  processor: unified({ remarkPlugins: [remarkAlert], rehypePlugins: [rehypeStemCell] }),
  shikiConfig: { theme: 'css-variables' },
},
```

## A layout

Create `src/styles/index.css` with one line, the cascade layer order Panda writes into:

```css
@layer reset, base, tokens, recipes, utilities;
```

```astro
---
// src/layouts/Article.astro
import '@fontsource-variable/dm-sans/opsz.css'
import '@fontsource-variable/dm-sans/opsz-italic.css'
import '@fontsource-variable/atkinson-hyperlegible-mono/wght.css'
import '../styles/index.css'
import { css } from '../../styled-system/css'
import { prose } from '../../styled-system/recipes'

const { frontmatter, title = frontmatter?.title } = Astro.props
---

<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <title>{title}</title>
    <script is:inline>
      // Set the theme before first paint: a saved choice, else the system preference.
      document.documentElement.dataset.theme =
        localStorage.getItem('theme') ?? (matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light')
    </script>
  </head>
  <body>
    <main class={css({ maxWidth: 'content', marginInline: 'auto', paddingInline: { base: '6', md: '10' }, paddingBlock: '16' })}>
      <article class={prose({ size: 'lg' })}>
        <slot />
      </article>
    </main>
  </body>
</html>
```

A Markdown page uses it with `layout: ../layouts/Article.astro` in its frontmatter. To switch theme, set `document.documentElement.dataset.theme` and save the choice under `theme` in `localStorage`.

## Token names in Panda

A token name on this page becomes a Panda path by turning hyphens into dots.

| Here | In Panda | Example |
| --- | --- | --- |
| `fg-muted` | `fg.muted` | `css({ color: 'fg.muted' })` |
| `accent-fg` | `accent.fg` | `css({ bg: 'accent', color: 'accent.fg' })` |
| `red`, `red-700` | `red`, `red.700` | In semantic tokens only: `{colors.red.700}` |
| `space-4` | spacing `4` | `css({ padding: '4' })` |
| `size-control-md` | `control.md` | `css({ minHeight: 'control.md' })` |
| `radius-md` | `md` | `css({ borderRadius: 'md' })` |
| `shadow-raised` | `raised` | `css({ boxShadow: 'raised' })` |
| `border-width-thin` | `thin` | `css({ borderWidth: 'thin' })` |
| `duration-fast`, `ease-out` | `fast`, `out` | `css({ transitionDuration: 'fast', transitionTimingFunction: 'out' })` |
| text style `body-sm` | `body.sm` | `css({ textStyle: 'body.sm' })` |

Sizes also carry the spacing scale, so `width: '5'` resolves. Breakpoints are `sm`, `md`, `lg` and `xl`.

## Styling Base UI

Base UI parts take a `className` and expose state as `data-*` attributes. Panda's conditions match those attributes, so a recipe styles each state by name.

```ts
// from theme/recipes/switch.ts
control: {
  backgroundColor: 'bg.raised',
  borderColor: 'border.strong',
  _checked: { backgroundColor: 'accent', borderColor: 'accent' },
  _disabled: { backgroundColor: 'bg.subtle', borderColor: 'border' },
},
```

- `_checked`, `_disabled`, `_open`, `_focusVisible` and the rest come from the base preset and already match Base UI.
- Stem Cell adds `_invalid` (Base UI's validated state, not the browser's eager `:invalid`), `_usable` (not disabled), `_unchecked`, `_touched`, `_dirty`, `_filled`, `_focused`, `_startingStyle` and `_endingStyle`.
- Nest hover and press inside `_usable`, so they never beat `_disabled`.
- Panda puts a recipe's variants in a later cascade layer than its base. A state that must override a variant's color goes in the variant, not in base. `button.ts` shows the pattern.
- Panda emits the variants it sees in JSX (`<Button variant="solid">`) and in literal calls (`button({ variant: 'solid' })`). For a variant chosen at run time, list the recipe under `staticCss` in the config.

A one-part component calls its recipe; a compound one hands the recipe to `createSlotRecipeContext`:

```tsx
// from ui/field.tsx
const { withProvider, withContext } = createSlotRecipeContext(field)

export const Field = {
  Root: withProvider(BaseField.Root, 'root'),
  Label: withContext(BaseField.Label, 'label'),
  Control: withContext(BaseField.Control, 'control'),
  Description: withContext(BaseField.Description, 'description'),
  Error: withContext(BaseField.Error, 'error'),
}
```

## Islands

- A recipe class needs no JavaScript: `<a class={button({ variant: 'solid' })} href="/start">Get started</a>` in an `.astro` file ships none.
- `Prose` and `Callout` render on the server. They need no `client:` directive.
- `Button`, `Checkbox`, `Switch` and `Field` need one (`client:load` or `client:visible`) to respond.
- Compose compound components inside one `.tsx` file and mount that file as the island. `Field.Root` and `Field.Label` written side by side in an `.astro` file render as separate islands, lose their shared context, and fail the build.
- Wrap fields in Base UI's `Form` so errors appear on submit.
