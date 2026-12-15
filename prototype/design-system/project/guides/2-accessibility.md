# Accessibility

Stem Cell is built to WCAG 2.2 level AA. A design system can settle some success criteria for good and only support others; this section says which is which.

## What the tokens and styles settle

| Success criterion | How Stem Cell meets it |
| --- | --- |
| 1.4.1 Use of Color | Links are underlined. A status carries a word and an icon. An invalid field gets a thicker edge and a message. A switch moves its thumb. |
| 1.4.3 Contrast (Minimum) | Every text token holds 4.5:1 on each ground its note names, in both themes. The pairs are listed below. |
| 1.4.4 Resize Text | Type sizes and control heights are in `rem`. |
| 1.4.10 Reflow | Nothing needs two-way scrolling at 320px. Code blocks and tables scroll inside themselves. |
| 1.4.11 Non-text Contrast | `border-strong`, `accent`, `danger` and `focus` hold 3:1 on `bg`, `bg-subtle` and `bg-raised`. |
| 1.4.12 Text Spacing | Line heights are unitless and controls use minimum heights, so text can grow without clipping. |
| 2.1.1 Keyboard | Controls are Base UI components. Scrolling code blocks and tables can take focus. |
| 2.4.7 Focus Visible | One ring for everything: solid `focus`, `focus-width` thick, `focus-offset` clear. It is a real outline, so it survives forced-colors mode. |
| 2.4.11 Focus Not Obscured | Headings and footnotes keep `space-16` clear when scrolled to. Set `--sticky-offset` on `<html>` to the height of a sticky header. |
| 2.5.8 Target Size (Minimum) | Every control is at least `size-target-min` (24px) in both directions. The checkbox box is 20px with a 24px target. |
| 3.3.1 Error Identification, 3.3.2 Labels | `Field` ties its label, hint and error to the control. The error is text, in `danger-text`, with an icon. |
| 4.1.2 Name, Role, Value | Base UI supplies roles and states. The Markdown plugin names task-list checkboxes. |

Motion stops when the reader asks for reduced motion. In forced-colors mode the drawn task-list box hands back to the native checkbox.

## Contrast, pair by pair

Computed with the WCAG 2 formula from the token values. A foreground is safe only on the grounds listed for it.

| Foreground | On | Needs | Light | Dark |
| --- | --- | --- | --- | --- |
| `fg` | `bg` | 4.5:1 | 21.00 | 21.00 |
| `fg` | `bg-subtle` | 4.5:1 | 19.09 | 19.02 |
| `fg` | `bg-raised` | 4.5:1 | 21.00 | 17.04 |
| `fg` | `highlight` | 4.5:1 | 14.16 | 9.58 |
| `fg` | `accent-subtle` | 4.5:1 | 16.82 | 14.35 |
| `fg` | `success-subtle` | 4.5:1 | 19.09 | 19.02 |
| `fg` | `warning-subtle` | 4.5:1 | 19.09 | 19.02 |
| `fg` | `danger-subtle` | 4.5:1 | 19.09 | 19.02 |
| `fg-muted` | `bg` | 4.5:1 | 5.91 | 9.14 |
| `fg-muted` | `bg-subtle` | 4.5:1 | 5.38 | 8.28 |
| `fg-muted` | `bg-raised` | 4.5:1 | 5.91 | 7.42 |
| `border-strong` | `bg` | 3:1 | 3.74 | 5.61 |
| `border-strong` | `bg-subtle` | 3:1 | 3.40 | 5.08 |
| `border-strong` | `bg-raised` | 3:1 | 3.74 | 4.55 |
| `accent` | `bg` | 3:1 | 4.81 | 5.25 |
| `accent` | `bg-subtle` | 3:1 | 4.37 | 4.75 |
| `accent` | `bg-raised` | 3:1 | 4.81 | 4.26 |
| `accent-fg` | `accent` | 4.5:1 | 4.81 | 5.25 |
| `accent-fg` | `accent-hover` | 4.5:1 | 7.56 | 7.34 |
| `accent-text` | `bg` | 4.5:1 | 7.56 | 7.34 |
| `accent-text` | `bg-subtle` | 4.5:1 | 6.87 | 6.65 |
| `accent-text` | `bg-raised` | 4.5:1 | 7.56 | 5.96 |
| `accent-text` | `accent-subtle` | 4.5:1 | 6.05 | 5.01 |
| `focus` | `bg` | 3:1 | 21.00 | 21.00 |
| `focus` | `bg-subtle` | 3:1 | 19.09 | 19.02 |
| `focus` | `bg-raised` | 3:1 | 21.00 | 17.04 |
| `success-text` | `bg` | 4.5:1 | 21.00 | 21.00 |
| `success-text` | `bg-subtle` | 4.5:1 | 19.09 | 19.02 |
| `success-text` | `bg-raised` | 4.5:1 | 21.00 | 17.04 |
| `success-text` | `success-subtle` | 4.5:1 | 19.09 | 19.02 |
| `warning-text` | `bg` | 4.5:1 | 21.00 | 21.00 |
| `warning-text` | `bg-subtle` | 4.5:1 | 19.09 | 19.02 |
| `warning-text` | `bg-raised` | 4.5:1 | 21.00 | 17.04 |
| `warning-text` | `warning-subtle` | 4.5:1 | 19.09 | 19.02 |
| `danger-text` | `bg` | 4.5:1 | 7.56 | 7.34 |
| `danger-text` | `bg-subtle` | 4.5:1 | 6.87 | 6.65 |
| `danger-text` | `bg-raised` | 4.5:1 | 7.56 | 5.96 |
| `danger-text` | `danger-subtle` | 4.5:1 | 6.87 | 6.65 |
| `danger` | `bg` | 3:1 | 4.81 | 5.25 |
| `danger` | `bg-subtle` | 3:1 | 4.37 | 4.75 |
| `danger` | `bg-raised` | 3:1 | 4.81 | 4.26 |
| `danger-fg` | `danger` | 4.5:1 | 4.81 | 5.25 |
| `danger-fg` | `danger-hover` | 4.5:1 | 7.56 | 7.34 |
| `syntax-comment` | `bg-subtle` | 4.5:1 | 5.38 | 8.28 |
| `syntax-keyword` | `bg-subtle` | 4.5:1 | 6.87 | 6.65 |
| `syntax-string` | `bg-subtle` | 4.5:1 | 8.71 | 12.83 |
| `syntax-constant` | `bg-subtle` | 4.5:1 | 19.09 | 19.02 |
| `syntax-function` | `bg-subtle` | 4.5:1 | 19.09 | 19.02 |
| `syntax-punctuation` | `bg-subtle` | 4.5:1 | 8.71 | 12.83 |

`fg-disabled` is absent on purpose: it sits below 4.5:1, which WCAG allows for inactive controls and for nothing else.

Body copy and links on `bg` also clear the 7:1 of level AAA: `fg` at 21:1, `accent-text` at 7.56 in the light theme and 7.34 in the dark.

## Which red

Each red is in the palette for the contrast it holds on `white` or on `black`. Use it on that ground and at that size, or use the role that points at it.

| Red | Value | On | Ratio | Passes | Roles |
| --- | --- | --- | --- | --- | --- |
| `red` | `#ff0000` | `white` | 3.99 | AA for large text, icons and marks | None: use it by name for red type of 24px or more |
| `red-600` | `#e60000` | `white` | 4.81 | AA for text of any size, AAA for large text | Light `accent`, `danger` |
| `red-700` | `#ad0000` | `white` | 7.56 | AAA for text of any size | Light `accent-text`, `danger-text` |
| `red` | `#ff0000` | `black` | 5.25 | AA for text of any size, AAA for large text | Dark `accent`, `danger` |
| `red-400` | `#ff6666` | `black` | 7.34 | AAA for text of any size | Dark `accent-text`, `danger-text` |

Large text is 24px or more, or 19px or more in bold. The text roles take the AAA red so that they still hold 4.5:1 on the gray surfaces: `bg-subtle`, `bg-raised` and `accent-subtle`.

## Color blindness

Stem Cell has one hue, so no two colors have to be told apart by hue. Red still carries meaning, and to a reader with protanopia `accent-text` and `danger-text` look close to `fg`. That is why a link is always underlined, an error has an icon and a message, and an invalid field has a thicker edge.

`accent` and `danger` are the same red, and `success` and `warning` have no color of their own yet. A status always carries a word and an icon. When a supplementary color is added, keep it apart from red in lightness, not in hue alone, and check it with a protanopia and a deuteranopia simulation.

## What stays with you

These depend on the content, so no stylesheet can settle them:

- Alt text for images, and captions or transcripts for media (1.1.1, 1.2).
- One `h1` per page and headings in order (1.3.1, 2.4.6).
- Link and button text that makes sense on its own (2.4.4).
- A page `<title>` and a `lang` attribute (2.4.2, 3.1.1).
- A skip link and landmarks in your layout (2.4.1).
- Any color you add: check it on the ground you use it on before it ships.

## Checking a page

- Run axe-core with the `wcag2a`, `wcag2aa`, `wcag21aa` and `wcag22aa` rule tags, in both themes, at 1280px and 320px.
- Tab through the page: every stop shows the ring, in an order that follows the layout, and nothing is hidden under a sticky header.
- Zoom to 200%, and set the browser's default font size to 32px: nothing clips or overlaps.
