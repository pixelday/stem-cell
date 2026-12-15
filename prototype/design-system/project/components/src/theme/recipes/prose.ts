import { defineRecipe, type SystemStyleObject } from '@pandacss/dev'

/**
 * Prose: every element Markdown can produce, styled from one class.
 *
 * Wrap rendered Markdown or MDX in it: <article class={prose()}><Content /></article>.
 * The content itself carries no class names. A subtree marked `.not-prose` is left alone,
 * which is how a component placed in MDX keeps its own styles.
 *
 * Covers CommonMark, GitHub Flavored Markdown (tables, task lists, strikethrough, autolinks,
 * footnotes), GitHub alerts, Shiki code blocks as Astro emits them, and the inline HTML people
 * reach for in Markdown: kbd, mark, sub, sup, abbr, dl, figure, details.
 */

const scope = ':not(:where(.not-prose, .not-prose *))'

/** `.prose :where(<selector>)`, minus anything inside `.not-prose`. Specificity stays at one class. */
const el = (selectors: string) =>
  selectors
    .split(',')
    .map((s) => `& :where(${s.trim()})${scope}`)
    .join(', ') as `& ${string}`

/** Types the element rules on their own, so computed selector keys do not widen the whole style object. */
const rules = (r: Record<string, SystemStyleObject>) => r

const hairline = { borderStyle: 'solid', borderColor: 'border' } as const

const alertTone = (subtle: string, border: string, text: string) => ({
  backgroundColor: subtle,
  borderColor: border,
  '& > .markdown-alert-title': { color: text },
})

export const prose = defineRecipe({
  className: 'prose',
  description: 'Styles every element Markdown can produce. Wrap rendered Markdown or MDX in it.',
  base: {
    '--prose-flow': '{spacing.5}',
    '--prose-flow-inner': '{spacing.3}',
    textStyle: 'body',
    color: 'fg',
    maxWidth: 'measure',
    overflowWrap: 'break-word',
    textWrap: 'pretty',

    ...rules({
      // ── Flow. One rule spaces every block; elements only say when they need more or less.
      ':where(& > * + *)': { marginBlockStart: 'var(--prose-flow)' },
      ':where(& :is(blockquote, li, dd, td, th, details, figure, .markdown-alert) > * + *)': {
        marginBlockStart: 'var(--prose-flow-inner)',
      },

      // ── Headings
      [el('h1, h2, h3, h4, h5, h6')]: {
        color: 'fg',
        textWrap: 'balance',
        scrollMarginBlockStart: '16',
      },
      [el('h1')]: { textStyle: 'h1', marginBlockStart: '12' },
      [el('h2')]: { textStyle: 'h2', marginBlockStart: '12' },
      [el('h3')]: { textStyle: 'h3', marginBlockStart: '10' },
      [el('h4')]: { textStyle: 'h4', marginBlockStart: '8' },
      [el('h5')]: { textStyle: 'h5', marginBlockStart: '8' },
      [el('h6')]: { textStyle: 'h6', marginBlockStart: '8', color: 'fg.muted' },
      // Whatever follows a heading sits close to it, another heading included.
      '& :is(h1, h2, h3, h4, h5, h6) + *': { marginBlockStart: '3' },
      '& > :first-child': { marginBlockStart: '0' },

      [el('.lead')]: { textStyle: 'lead', color: 'fg.muted' },

      // ── Inline text
      [el('a')]: {
        color: 'accent.text',
        textDecorationLine: 'underline',
        textDecorationThickness: 'max(1px, 0.0625em)',
        textUnderlineOffset: '0.2em',
        borderRadius: 'sm',
        transitionProperty: 'text-decoration-thickness, color',
        transitionDuration: 'fast',
        _hover: { textDecorationThickness: 'max(2px, 0.125em)' },
      },
      [el('strong, b')]: { fontWeight: 'bold' },
      [el('em, i, cite, dfn')]: { fontStyle: 'italic' },
      [el('del, s')]: { textDecorationLine: 'line-through', color: 'fg.muted' },
      [el('ins')]: { textDecorationLine: 'none', backgroundColor: 'success.subtle' },
      [el('mark')]: {
        backgroundColor: 'highlight',
        color: 'fg',
        paddingInline: '0.2em',
        borderRadius: 'sm',
        boxDecorationBreak: 'clone',
      },
      [el('abbr[title]')]: {
        textDecorationLine: 'underline',
        textDecorationStyle: 'dotted',
        textUnderlineOffset: '0.2em',
        cursor: 'help',
      },
      [el('small')]: { fontSize: 'sm' },
      [el('sub, sup')]: { fontSize: '0.75em', lineHeight: '0', position: 'relative', verticalAlign: 'baseline' },
      [el('sup')]: { insetBlockStart: '-0.5em' },
      [el('sub')]: { insetBlockEnd: '-0.25em' },
      [el('q')]: { quotes: '"“" "”" "‘" "’"' },

      // ── Code
      [el('code, kbd, samp, var')]: { fontFamily: 'mono', fontSize: '0.9em' },
      [el(':not(pre) > code')]: {
        backgroundColor: 'bg.subtle',
        borderWidth: 'thin',
        ...hairline,
        borderRadius: 'sm',
        paddingInline: '0.3em',
        paddingBlock: '0.1em',
      },
      [el('kbd')]: {
        backgroundColor: 'bg.raised',
        borderWidth: 'thin',
        borderBlockEndWidth: 'thick',
        borderStyle: 'solid',
        borderColor: 'border.strong',
        borderRadius: 'sm',
        paddingInline: '0.4em',
        paddingBlock: '0.05em',
        whiteSpace: 'nowrap',
      },
      [el('pre')]: {
        textStyle: 'code',
        // Astro's Shiki output sets color and background inline from the --astro-code-* variables
        // (see global-css.ts); these are the same values for a <pre> that did not go through Shiki.
        backgroundColor: 'bg.subtle',
        color: 'fg',
        borderWidth: 'thin',
        ...hairline,
        borderRadius: 'md',
        padding: '4',
        overflowX: 'auto',
        tabSize: '2',
        // The block scrolls sideways, so it is focusable (Astro adds tabindex="0") and shows the ring inside its edge.
        _focusVisible: { outlineOffset: '0px' },
      },
      [el('pre code')]: { fontSize: 'inherit' },

      // ── Lists
      [el('ul, ol')]: { paddingInlineStart: '6' },
      [el('ul')]: { listStyleType: 'disc' },
      [el('ul ul')]: { listStyleType: 'circle' },
      [el('ul ul ul')]: { listStyleType: 'square' },
      [el('ol')]: { listStyleType: 'decimal' },
      [el('ol ol')]: { listStyleType: 'lower-alpha' },
      [el('ol ol ol')]: { listStyleType: 'lower-roman' },
      [el('li')]: { paddingInlineStart: '1' },
      [el('li + li')]: { marginBlockStart: '2' },
      [el('li > ul, li > ol')]: { marginBlockStart: '2' },
      [`${el('li')}::marker`]: { color: 'fg.muted', fontVariantNumeric: 'tabular-nums' },

      // Task lists (GFM). The boxes are disabled inputs: they show state and take no focus,
      // so they are drawn at full contrast instead of the browser's grayed-out default.
      [el('ul.contains-task-list')]: { listStyleType: 'none', paddingInlineStart: '0' },
      [el('li.task-list-item')]: { paddingInlineStart: '0' },
      [el('li.task-list-item > input[type=checkbox]')]: {
        appearance: 'none',
        display: 'inline-grid',
        placeContent: 'center',
        width: '1.125em',
        height: '1.125em',
        marginInlineEnd: '2',
        verticalAlign: '-0.2em',
        backgroundColor: 'bg.raised',
        borderWidth: 'thin',
        borderStyle: 'solid',
        borderColor: 'border.strong',
        borderRadius: 'sm',
        _before: {
          content: '""',
          width: '0.7em',
          height: '0.7em',
          backgroundColor: 'accent.fg',
          clipPath: 'polygon(14% 44%, 0 65%, 43% 100%, 100% 18%, 84% 4%, 40% 66%)',
          transform: 'scale(0)',
        },
        '&:checked': { backgroundColor: 'accent', borderColor: 'accent' },
        '&:checked::before': { transform: 'scale(1)' },
        // Forced colors repaint backgrounds, which would erase the drawn tick: hand back the native box.
        _highContrast: { appearance: 'auto', _before: { display: 'none' } },
      },

      // Definition lists
      [el('dt')]: { fontWeight: 'bold' },
      [el('dd')]: { paddingInlineStart: '6' },
      [el('dd + dt')]: { marginBlockStart: '4' },

      // ── Quotations: an ink rule and the display family, a size up.
      [el('blockquote')]: {
        fontFamily: 'display',
        fontSize: 'xl',
        lineHeight: '1.45',
        borderInlineStartWidth: 'thick',
        borderInlineStartStyle: 'solid',
        borderInlineStartColor: 'fg',
        paddingInlineStart: '5',
      },
      [el('blockquote blockquote')]: { fontSize: 'inherit', borderInlineStartColor: 'border.strong' },
      [el('blockquote cite, blockquote footer')]: {
        textStyle: 'body.sm',
        fontStyle: 'normal',
        color: 'fg.muted',
      },

      // ── Rules
      [el('hr')]: {
        borderWidth: '0',
        borderBlockStartWidth: 'thin',
        ...hairline,
        marginBlock: '12',
      },

      // ── Tables: horizontal rules only, a heavy rule under the header, figures aligned.
      [el('table')]: {
        width: '100%',
        borderCollapse: 'collapse',
        textStyle: 'body.sm',
        fontVariantNumeric: 'tabular-nums',
      },
      [el('caption')]: {
        captionSide: 'top',
        textAlign: 'start',
        textStyle: 'caption',
        color: 'fg.muted',
        paddingBlockEnd: '2',
      },
      [el('th, td')]: {
        padding: '3',
        textAlign: 'start',
        verticalAlign: 'top',
        borderBlockEndWidth: 'thin',
        borderBlockEndStyle: 'solid',
        borderBlockEndColor: 'border',
      },
      [el('th')]: { textStyle: 'label' },
      [el('thead th')]: { verticalAlign: 'bottom', borderBlockEndWidth: 'thick', borderBlockEndColor: 'fg' },
      [el('tfoot td, tfoot th')]: { fontWeight: 'semibold' },
      [el('th:first-child, td:first-child')]: { paddingInlineStart: '0' },
      [el('th:last-child, td:last-child')]: { paddingInlineEnd: '0' },
      [el('[align=center]')]: { textAlign: 'center' },
      [el('[align=right]')]: { textAlign: 'end' },
      // A wide table scrolls inside a focusable region instead of pushing the page sideways.
      // The wrapper comes from satteri-stem-cell or rehype-stem-cell (in ./markdown); a bare table still works.
      [el('.table-scroll')]: { overflowX: 'auto', _focusVisible: { outlineOffset: '0px' } },
      // Inside the region a cell keeps its words whole; the table scrolls rather than breaking them.
      [el('.table-scroll > table')]: { overflowWrap: 'normal' },

      // ── Media
      [el('img, video, iframe')]: { maxWidth: '100%', borderRadius: 'md' },
      [el('img, video')]: { height: 'auto' },
      [el('figcaption')]: { textStyle: 'caption', color: 'fg.muted', marginBlockStart: '2' },

      // ── Disclosure
      [el('details')]: {
        borderWidth: 'thin',
        ...hairline,
        borderRadius: 'md',
        paddingInline: '4',
        '&[open]': { paddingBlockEnd: '4' },
      },
      [el('summary')]: {
        textStyle: 'label',
        paddingBlock: '3',
        cursor: 'pointer',
        borderRadius: 'sm',
      },
      [`${el('summary')}::marker`]: { color: 'fg.muted' },

      // ── Alerts: > [!NOTE] and friends, as satteri-stem-cell or remark-github-blockquote-alert emit them.
      [el('.markdown-alert')]: {
        borderWidth: 'thin',
        borderStyle: 'solid',
        borderRadius: 'md',
        padding: '4',
        backgroundColor: 'bg.subtle',
        borderColor: 'border',
      },
      [el('.markdown-alert-title')]: {
        display: 'flex',
        alignItems: 'center',
        gap: '2',
        textStyle: 'overline',
        textTransform: 'uppercase',
        color: 'fg',
        '& > svg': { flexShrink: '0', width: 'icon', height: 'icon' },
        // remark-github-blockquote-alert emits GitHub's filled Octicons; satteri-stem-cell draws stroked glyphs.
        '& > svg.octicon': { fill: 'currentColor' },
      },
      [el('.markdown-alert-tip')]: alertTone('success.subtle', 'success.border', 'success.text'),
      [el('.markdown-alert-important')]: alertTone('accent.subtle', 'accent.border', 'accent.text'),
      [el('.markdown-alert-warning')]: alertTone('warning.subtle', 'warning.border', 'warning.text'),
      [el('.markdown-alert-caution')]: alertTone('danger.subtle', 'danger.border', 'danger.text'),

      // ── Footnotes (GFM)
      [el('.footnotes')]: {
        textStyle: 'body.sm',
        color: 'fg.muted',
        marginBlockStart: '12',
        paddingBlockStart: '6',
        borderBlockStartWidth: 'thin',
        borderBlockStartStyle: 'solid',
        borderBlockStartColor: 'border',
      },
      [el('.sr-only')]: {
        position: 'absolute',
        width: '1px',
        height: '1px',
        margin: '-1px',
        padding: '0',
        overflow: 'hidden',
        clipPath: 'inset(50%)',
        whiteSpace: 'nowrap',
        borderWidth: '0',
      },
      [el('[data-footnote-ref]')]: { paddingInline: '0.25em', paddingBlock: '0.25em', scrollMarginBlockStart: '16' },
      [el('[data-footnote-backref]')]: {
        display: 'inline-grid',
        placeContent: 'center',
        minWidth: 'target.min',
        minHeight: 'target.min',
        textDecorationLine: 'none',
      },
      [el('.footnotes li')]: { scrollMarginBlockStart: '16' },
      [el('.footnotes li:target')]: { color: 'fg' },
    }),
  },

  variants: {
    size: {
      md: {},
      // Long-form reading: larger, looser, with more air between blocks.
      lg: { textStyle: 'body.lg', '--prose-flow': '{spacing.6}' },
    },
  },
  defaultVariants: { size: 'md' },
})
