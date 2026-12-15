Black, white and one red. Stem Cell is a plain starting point for content-first sites: `black` ink on `white` paper, red as the only signal, one sans for every word, and hairlines where other systems reach for shadows. Every role that carries text or marks a control holds WCAG 2.2 AA contrast on its grounds, in both themes.

The palette is three colors on purpose. `success-*`, `warning-*`, `highlight` and most of the `syntax-*` roles hold gray or ink until a supplementary color is given to them. Do not add a color in a page or a component; the roles below stay as they are.

## Principles

- **Content first.** Write in plain Markdown and wrap it in `Prose`. Content never carries a class name.
- **Three colors.** `black`, `white` and `red`. The `neutral-*` grays are the first two mixed and have no hue of their own.
- **Roles, not values.** Use a role token (`fg`, `bg-subtle`, `accent`). Never put a palette color (`neutral-600`, `red-700`) in a component or a page. The one exception is the full `red` for large type and marks, as Color sets out.
- **AA is the floor.** Use a foreground token only on the grounds its note names. Those pairs are checked; others are not.
- **Hairlines, not shadows.** Separate things with `border`. Use `shadow-raised` and `shadow-overlay` only for layers that float above the page.
- **Red is the signal.** Use one solid `accent` action per view. Everything else is outline, ghost, or a link. Never use red to decorate.

## Voice

- Write in plain, direct sentences, and address the reader as "you".
- Use sentence case for headings, buttons, and labels: "Save draft", not "Save Draft".
- Start a button with a verb: "Publish", "Delete page".
- Name the thing in a label ("Email address") and the reason in the hint ("We only use it to send your receipt").
- Say what to fix in an error: "Enter an email address with a domain, like ada@example.com."
- Leave out exclamation marks and emoji. Never type in capitals; the `overline` style is set in capitals with CSS.

## Color

Set the theme with `data-theme="light"` or `data-theme="dark"` on `<html>`, or on any element to theme a region. The light theme is `black` on `white`; the dark theme is `white` on `black`.

| Use | Token | Rule |
| --- | --- | --- |
| Page | `bg` | The ground for everything: `white` in the light theme, `black` in the dark. |
| Quiet band | `bg-subtle` | Code, table headers, disabled inputs. |
| Raised surface | `bg-raised` | Cards, popovers, dialogs, text inputs. In the light theme it is the same `white` as `bg`, so give it a `border` edge. |
| Text | `fg`, `fg-muted` | `fg-muted` for secondary copy only, never for body text. |
| Disabled label | `fg-disabled` | Inactive controls only. It is below 4.5:1 by design. |
| Divider | `border` | Decorative. Never the only sign of a control. |
| Control edge | `border-strong` | Inputs, checkboxes, the off switch. Holds 3:1. |
| Brand fill | `accent` with `accent-fg` | `accent` is `red-600` in the light theme and the full `red` in the dark. Write on it in `accent-fg`, never a literal white: it turns `black` in the dark theme. |
| Link | `accent-text` | Always underlined as well. |
| Marked surface | `accent-subtle` with `accent-border` | Selection, a selected row, the Important callout. The surface is gray; the edge is red. |
| Focus | `focus` | The focus ring, and nothing else. It is ink, not red, so a focused field never looks like an invalid one. |
| Status | `success-*`, `warning-*`, `danger-*` | Surface with `-subtle`, edge with `-border`, write in `-text`. Only `danger` is red; `success` and `warning` are gray and ink for now. |
| Highlight | `highlight` | Behind `<mark>`, with `fg` text. |
| Code | `syntax-*` | On `bg-subtle` only. Keywords are red; the rest is gray and ink. |

Each red has a job, set by the contrast it holds:

| On | Large text, icons and marks (3:1) | Text at AA (4.5:1) | Text at AAA (7:1) |
| --- | --- | --- | --- |
| `white` | `red` (3.99) | `red-600` (4.81) | `red-700` (7.56) |
| `black` | `red` (5.25) | `red` (5.25) | `red-400` (7.34) |

- Reach for the roles first: `accent` is the AA red and `accent-text` the AAA red of each theme, so `accent-text` also holds on `bg-subtle`, `bg-raised` and `accent-subtle`.
- Use the full `red` on `white` only where 3:1 is enough: type of 24px or more (19px if bold), an icon, a mark. It is too light there for body text or for a fill under `white` text.
- Never signal with color alone. A link has an underline, a status has a word and an icon, an invalid field has a thicker edge and a message.
- `accent` and `danger` are the same red. Tell them apart in words: a destructive button names what it destroys ("Delete page"), and an error says what to fix.
- With no hue of their own yet, a Tip and a Warning differ from a Note only by their word and icon. Keep both in every status message.

## Type

- Set everything in DM Sans. There is no serif: do not bring one in for headings or quotations.
- The `display` family (`display`, `h1`, `h2`, `h3`, quotations) and the `body` family (everything else) both resolve to DM Sans. Keep using the two names, so a display face can be added later in one place.
- Set code in `mono` (Atkinson Hyperlegible Mono).
- DM Sans has no tabular figures. Right-align numbers in a table, and set a column in `mono` when its digits must line up.
- Use a text style (`h2`, `body`, `label`, `caption`), not a loose size and weight.
- Headings `h1` to `h6` are bold and `display` is semibold. Tell levels apart by size, not by weight.
- Keep running text at `body` or larger. Use `body-sm` and `caption` for short supporting lines.
- Keep prose within `size-measure` (68 characters).
- Use one `h1` per page, and do not skip heading levels.
- Sizes are in `rem` and line heights are unitless, so text follows the reader's settings. Do not fix the height of anything that holds text.

### Approved typefaces

Use only the faces on this list. Serve every font file from your own site: the files are in `fonts/` and their licenses in `licenses/`. Never load a font from the Google Fonts service or any other font CDN.

| For | Typeface | Status |
| --- | --- | --- |
| Sans | DM Sans | In use as the `display` and `body` families. Variable: weight 100 to 1000, optical size 9 to 40, with italics. |
| Mono | Atkinson Hyperlegible Mono | In use as the `mono` family. Variable: weight 200 to 800, with italics. |
| Condensed | Special Gothic Condensed One | On the short list. One weight (400) and no italic. No family token or text style carries it yet. |

- Reach for a condensed face only when a design calls for condensed type, and then take it from this list.
- Keep condensed type to short display lines of 24px or more. Never set running text in it, and never fake a bold or an italic from its one style.
- Until a `condensed` family exists, name the face directly, followed by `"Arial Narrow", Arial, sans-serif`.

## Space and shape

- Space with the eleven `space-*` steps (4px to 96px). Do not invent values between them.
- Separate blocks of prose by `space-5`. Open a section with `space-12`, a sub-section with `space-10`.
- Round with `radius-sm` (inline code, keys, checkboxes), `radius-md` (buttons, inputs, callouts, code blocks), or `radius-lg` (cards, dialogs). `radius-full` is for the switch only.
- Draw lines at `border-width-thin`. Use `border-width-thick` where a line carries weight: the rule beside a quotation and under a table header.
- Make every pointer target at least `size-target-min` (24px) in both directions. Controls are `size-control-sm`, `-md`, or `-lg` tall.

## States

- **Focus:** every focusable element shows a solid `focus` ring, `focus-width` thick and `focus-offset` clear of the element. Never remove it, never replace it with a shadow, and never make it red.
- **Hover:** fills move one step (`accent` to `accent-hover`); links thicken their underline.
- **Disabled:** `bg-subtle` ground, `border` edge, `fg-disabled` label, and a not-allowed cursor.
- **Invalid:** `danger` edge at double weight, with an error in `danger-text` that starts with an icon.
- **Motion:** use `duration-fast` for color, `duration-base` for movement, with `ease-out`. All motion stops when the reader asks for reduced motion.

## Iconography

- Stem Cell ships no icon set. Its components draw the few glyphs they need (a check, a dash, five callout marks) on a 24px grid with a 1.75px stroke in `currentColor`.
- Size an icon beside text at `size-icon` (20px) and give it `aria-hidden="true"`. The word next to it carries the meaning.
- If you add an icon set, pick one drawn the same way: 24px grid, round caps, a stroke near 1.75px.
- Markdown alerts use GitHub's Octicons, because the alert plugin emits them.
- Do not use emoji as icons.

## In code

- A site consumes Stem Cell as a Panda CSS preset. The preset, the recipes, the Base UI components, and the Astro setup are under `components/src/`; see **Panda CSS and Astro**.
- Token names map to Panda paths by turning hyphens into dots: `fg-muted` is `fg.muted`, `size-control-md` is `sizes.control.md`, `space-4` is spacing `4`.
- The live previews here load the same components as `window.StemCell` from `components/bundle.js`, and expect React 18 on the page.
