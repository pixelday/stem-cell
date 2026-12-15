import { defineGlobalStyles } from '@pandacss/dev'

/**
 * The few rules that apply to every page: the page ground, one focus ring for everything,
 * reduced motion, and the bridge from Astro's Shiki output to Stem Cell's syntax tokens.
 */
export const globalCss = defineGlobalStyles({
  ':root': {
    colorScheme: 'light',

    // Astro's `css-variables` Shiki theme reads these. Code blocks follow the theme with no second stylesheet.
    '--astro-code-foreground': '{colors.fg}',
    '--astro-code-background': '{colors.bg.subtle}',
    '--astro-code-token-comment': '{colors.syntax.comment}',
    '--astro-code-token-keyword': '{colors.syntax.keyword}',
    '--astro-code-token-string': '{colors.syntax.string}',
    '--astro-code-token-string-expression': '{colors.syntax.string}',
    '--astro-code-token-constant': '{colors.syntax.constant}',
    '--astro-code-token-function': '{colors.syntax.function}',
    '--astro-code-token-parameter': '{colors.fg}',
    '--astro-code-token-punctuation': '{colors.syntax.punctuation}',
    '--astro-code-token-link': '{colors.accent.text}',
  },
  '[data-theme=dark]': {
    colorScheme: 'dark',
  },

  html: {
    fontFamily: 'body',
    color: 'fg',
    backgroundColor: 'bg',
    textSizeAdjust: '100%',
    fontOpticalSizing: 'auto',
    // In-page links land clear of a sticky header (WCAG 2.2 SC 2.4.11 Focus Not Obscured).
    scrollPaddingBlockStart: 'var(--sticky-offset, 0px)',
  },
  body: {
    textStyle: 'body',
  },

  '::selection': {
    backgroundColor: 'accent.subtle',
    color: 'fg',
  },

  // One focus ring for every focusable element: solid, 2px, 2px clear of the element.
  // A real outline (not a box-shadow) so it survives forced-colors mode.
  ':focus-visible': {
    outlineStyle: 'solid',
    outlineWidth: 'focus',
    outlineColor: 'focus',
    outlineOffset: '{borderWidths.focusOffset}',
  },

  '@media (prefers-reduced-motion: reduce)': {
    '*, *::before, *::after': {
      animationDuration: '0.01ms !important',
      animationIterationCount: '1 !important',
      transitionDuration: '0.01ms !important',
      scrollBehavior: 'auto !important',
    },
  },
})
