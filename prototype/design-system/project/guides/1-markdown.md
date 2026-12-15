# Markdown

`Prose` styles every element Markdown can produce. Wrap rendered Markdown or MDX in it and write the content plain: no class names, no components for ordinary text. The **Markdown** page under Components shows all of it, rendered from one Markdown file.

## Using it

- In an `.astro` layout, put the recipe class on the wrapper: `<article class={prose({ size: 'lg' })}><slot /></article>`. No JavaScript ships.
- In React, use `<Prose size="lg">`.
- Use `size="md"` (16px) for documentation and interface copy, `size="lg"` (18px) for articles.
- Mark a subtree `class="not-prose"` to leave it unstyled. `Callout` does this itself, so a component placed in MDX keeps its own look.

## What each element gets

| You write | Style |
| --- | --- |
| `#` to `######` | `h1` to `h6`, all bold and stepping down in size; `h6` is set in `fg-muted`. Headings balance their lines and keep `space-16` clear when scrolled to. |
| A paragraph | `body` or `body-lg`, in `fg`, at most `size-measure` wide. |
| `**strong**`, `*emphasis*` | Bold and italic. |
| `~~struck~~` | Line-through, in `fg-muted`. |
| `[link](url)`, a bare URL | `accent-text`, always underlined; the underline thickens on hover. |
| `` `code` `` | `mono` at 0.9em on `bg-subtle` with a `border` edge and `radius-sm`. |
| A fenced block | `code` on `bg-subtle` with a `border` edge and `radius-md`. Long lines scroll; the block takes keyboard focus so it can be scrolled. Colors are the `syntax-*` tokens. |
| `>` quotation | A size up, with a `border-width-thick` rule in `fg`. A `<cite>` is set in `body-sm`, `fg-muted`. |
| `-`, `1.` lists | Disc, circle, square; decimal, letters, roman. Markers are `fg-muted`. |
| `- [x]` task list | A drawn box in `border-strong`, filled with `accent` when done. It shows state and takes no focus. |
| A table | `body-sm`, `border` rules between rows, a `border-width-thick` rule in `fg` under the header. Colons in the delimiter row align columns. Right-align numbers: DM Sans has no tabular figures, so digits do not line up by column. |
| `---` | A `border` hairline with `space-12` above and below. |
| `![alt](src)` | Never wider than its column, with `radius-md`. |
| `[^1]` footnotes | A numbered list in `body-sm`, `fg-muted`, under a hairline. The return link is a `size-target-min` target. |
| `> [!NOTE]` alerts | A box with an icon and a word: Note (neutral), Tip (`success-*`), Important (`accent-*`), Warning (`warning-*`), Caution (`danger-*`). Important and Caution have a red edge and title; the others are gray and ink. |

HTML that people use inside Markdown is covered too: `<kbd>`, `<mark>` (on `highlight`), `<sub>`, `<sup>`, `<abbr title>`, `<ins>`, `<small>`, `<q>`, `<dl>`, `<figure>` with `<figcaption>` (in `caption`), and `<details>` with `<summary>`.

## Writing rules

- Use one `#` per page, then `##`, then `###`. Do not skip a level to get a size.
- Give every image alt text that says what it shows. Use `alt=""` only for decoration.
- Write link text that makes sense out of context: "the contrast table", not "here".
- Give every table a header row. Put units in the header, not in every cell.
- Name the language on a code fence so it is highlighted.
- Use an alert for something the reader must not miss, at most one or two per page. Use the weakest tone that fits.
- Use `**strong**` for a warning word or a term being defined, not for whole sentences.

## What the stylesheet cannot do

Three things need a change to the HTML, so Stem Cell ships a Markdown plugin for each of Astro's processors under `components/src/theme/markdown/`:

- **Alerts.** `> [!NOTE]` is not part of GitHub Flavored Markdown; without a plugin it stays a quotation that begins "[!NOTE]".
- **Task-list checkboxes** come out with no accessible name. The plugin names each one after its item.
- **Tables** are wrapped in a labeled, focusable region, so a wide table scrolls inside the page and can be scrolled from the keyboard.

| Astro's processor | Use |
| --- | --- |
| Sätteri (the default since Astro 7) | `satteri-stem-cell.ts`, which does all three. |
| unified (remark and rehype) | `rehype-stem-cell.ts` for the checkboxes and tables, with `remark-github-blockquote-alert` for alerts. |

Setup for both is in **Panda CSS and Astro**.
