// Stem Cell's tokens for Panda CSS. They mirror the design system's tokens.json: change a value there and here together.
import { defineTextStyles } from '@pandacss/dev'

/** Text styles: the type scale as named bundles. Use these rather than setting size, leading and weight one by one. */
export const textStyles = defineTextStyles({
  display: { description: 'One per page at most: a landing headline or a section opener.', value: { fontFamily: 'display', fontSize: '6xl', lineHeight: 'tight', fontWeight: 'semibold', letterSpacing: 'tighter' } },
  h1: { description: 'Page title. Markdown #. One per page.', value: { fontFamily: 'display', fontSize: '4xl', lineHeight: 'tight', fontWeight: 'bold', letterSpacing: 'tight' } },
  h2: { description: 'Section heading. Markdown ##.', value: { fontFamily: 'display', fontSize: '3xl', lineHeight: 'snug', fontWeight: 'bold', letterSpacing: 'tight' } },
  h3: { description: 'Sub-section heading. Markdown ###.', value: { fontFamily: 'display', fontSize: '2xl', lineHeight: 'snug', fontWeight: 'bold' } },
  h4: { description: 'Markdown ####. Also card and dialog titles.', value: { fontFamily: 'body', fontSize: 'xl', lineHeight: 'compact', fontWeight: 'bold' } },
  h5: { description: 'Markdown #####.', value: { fontFamily: 'body', fontSize: 'lg', lineHeight: 'compact', fontWeight: 'bold' } },
  h6: { description: 'Markdown ######. Set in fg-muted so it sits below h5 at the same size as body.', value: { fontFamily: 'body', fontSize: 'md', lineHeight: 'compact', fontWeight: 'bold' } },
  lead: { description: 'The intro under a page title. One per page.', value: { fontFamily: 'body', fontSize: 'xl', lineHeight: 'base', fontWeight: 'regular' } },
  body: {
    lg: { description: 'Article body: Prose at size="lg".', value: { fontFamily: 'body', fontSize: 'lg', lineHeight: 'relaxed', fontWeight: 'regular' } },
    DEFAULT: { description: 'Default copy everywhere. Never below this size for running text.', value: { fontFamily: 'body', fontSize: 'md', lineHeight: 'base', fontWeight: 'regular' } },
    sm: { description: 'Table cells, footnotes, hints under a field.', value: { fontFamily: 'body', fontSize: 'sm', lineHeight: 'base', fontWeight: 'regular' } },
  },
  caption: { description: 'Figure and table captions, timestamps. Short lines only.', value: { fontFamily: 'body', fontSize: 'xs', lineHeight: 'base', fontWeight: 'regular' } },
  label: { description: 'Form labels, button text, table headers, callout titles.', value: { fontFamily: 'body', fontSize: 'sm', lineHeight: 'compact', fontWeight: 'semibold' } },
  overline: { description: 'An eyebrow above a heading. Set in capitals with CSS, never typed in capitals.', value: { fontFamily: 'body', fontSize: 'xs', lineHeight: 'compact', fontWeight: 'bold', letterSpacing: 'wider' } },
  code: { description: 'Code blocks. Inline code takes 0.9em of the text around it.', value: { fontFamily: 'mono', fontSize: 'sm', lineHeight: 'base', fontWeight: 'regular' } },
})
