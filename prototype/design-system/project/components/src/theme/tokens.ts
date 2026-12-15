// Stem Cell's tokens for Panda CSS. They mirror the design system's tokens.json: change a value there and here together.
import { defineTokens } from '@pandacss/dev'

/** Primitive tokens: raw scales, named for what they are. Reach for a semantic token first. */
export const tokens = defineTokens({
  colors: {
    black: { value: '#000000' },
    white: { value: '#ffffff' },
    // The brand red and the three steps that hold contrast: 400 for text on black, 600 for fills, 700 for text on white.
    red: {
      400: { value: '#ff6666' },
      600: { value: '#e60000' },
      700: { value: '#ad0000' },
      DEFAULT: { value: '#ff0000' },
    },
    // Gray: black and white mixed, with no hue of its own.
    neutral: {
      50: { value: '#fafafa' },
      100: { value: '#f4f4f4' },
      200: { value: '#e6e6e6' },
      300: { value: '#d4d4d4' },
      400: { value: '#ababab' },
      500: { value: '#848484' },
      600: { value: '#646464' },
      700: { value: '#454545' },
      800: { value: '#2a2a2a' },
      900: { value: '#1c1c1c' },
      950: { value: '#101010' },
    },
  },
  fonts: {
    // One sans for headings and text. Two keys, so a display face can be added later without touching a recipe.
    display: { value: '"DM Sans Variable", "DM Sans", system-ui, "Segoe UI", Helvetica, Arial, sans-serif' },
    body: { value: '"DM Sans Variable", "DM Sans", system-ui, "Segoe UI", Helvetica, Arial, sans-serif' },
    mono: { value: '"Atkinson Hyperlegible Mono Variable", "Atkinson Hyperlegible Mono", ui-monospace, "SFMono-Regular", Menlo, Consolas, monospace' },
  },
  fontSizes: {
    xs: { value: '0.8125rem' },
    sm: { value: '0.875rem' },
    md: { value: '1rem' },
    lg: { value: '1.125rem' },
    xl: { value: '1.25rem' },
    '2xl': { value: '1.5rem' },
    '3xl': { value: '1.875rem' },
    '4xl': { value: '2.5rem' },
    '5xl': { value: '3.25rem' },
    '6xl': { value: '4rem' },
  },
  fontWeights: {
    regular: { value: '400' },
    medium: { value: '500' },
    semibold: { value: '600' },
    bold: { value: '700' },
  },
  lineHeights: {
    tight: { value: '1.1' },
    snug: { value: '1.25' },
    compact: { value: '1.35' },
    base: { value: '1.6' },
    relaxed: { value: '1.7' },
  },
  letterSpacings: {
    tighter: { value: '-0.02em' },
    tight: { value: '-0.01em' },
    flat: { value: '0' },
    wider: { value: '0.08em' },
  },
  spacing: {
    1: { value: '0.25rem' },
    2: { value: '0.5rem' },
    3: { value: '0.75rem' },
    4: { value: '1rem' },
    5: { value: '1.25rem' },
    6: { value: '1.5rem' },
    8: { value: '2rem' },
    10: { value: '2.5rem' },
    12: { value: '3rem' },
    16: { value: '4rem' },
    24: { value: '6rem' },
  },
  sizes: {
    1: { value: '{spacing.1}' },
    2: { value: '{spacing.2}' },
    3: { value: '{spacing.3}' },
    4: { value: '{spacing.4}' },
    5: { value: '{spacing.5}' },
    6: { value: '{spacing.6}' },
    8: { value: '{spacing.8}' },
    10: { value: '{spacing.10}' },
    12: { value: '{spacing.12}' },
    16: { value: '{spacing.16}' },
    24: { value: '{spacing.24}' },
    full: { value: '100%' },
    measure: { value: '68ch', description: 'Maximum line length of prose.' },
    content: { value: '72rem', description: 'Maximum width of a page.' },
    control: {
      sm: { value: '2rem', description: '32px. Height of small buttons and inputs.' },
      md: { value: '2.5rem', description: '40px. Default height of buttons and inputs.' },
      lg: { value: '3rem', description: '48px. Height of large buttons and inputs.' },
    },
    target: {
      min: { value: '24px', description: 'Smallest pointer target (WCAG 2.2 SC 2.5.8). Nothing clickable is smaller in either direction.' },
    },
    icon: { value: '1.25rem', description: '20px. Icons beside text.' },
  },
  radii: {
    sm: { value: '0.125rem', description: '2px. Inline code, keyboard keys, checkboxes, `<mark>`.' },
    md: { value: '0.25rem', description: '4px. Buttons, inputs, callouts, code blocks, images.' },
    lg: { value: '0.5rem', description: '8px. Cards, popovers, dialogs.' },
    full: { value: '9999px', description: 'Pills only: the switch track and thumb.' },
  },
  borderWidths: {
    thin: { value: '1px', description: 'Hairlines and control edges.' },
    thick: { value: '2px', description: 'Blockquote rule, the rule under a table header, the edge of an invalid control.' },
    focus: { value: '2px', description: 'Thickness of the focus ring.' },
    focusOffset: { value: '2px', description: 'Gap between an element and its focus ring.' },
  },
  durations: {
    fast: { value: '120ms', description: 'Color and border changes on hover and press.' },
    base: { value: '200ms', description: 'A thumb sliding, a check appearing, a popover opening.' },
    slow: { value: '320ms', description: 'Dialogs and drawers.' },
  },
  easings: {
    out: { value: 'cubic-bezier(0.2, 0, 0, 1)', description: 'Entering and state changes.' },
    in: { value: 'cubic-bezier(0.4, 0, 1, 1)', description: 'Leaving.' },
  },
  zIndex: {
    sticky: { value: '10', description: 'Sticky headers and table heads.' },
    popover: { value: '20', description: 'Popovers, menus, tooltips.' },
    modal: { value: '30', description: 'Dialogs and their backdrop.' },
    toast: { value: '40', description: 'Toasts, above everything.' },
  },
})

/** Breakpoints, as min-widths. */
export const breakpoints = {
  sm: '40rem', // 640px. Large phones.
  md: '48rem', // 768px. Tablets; prose gutters widen.
  lg: '64rem', // 1024px. Laptops; side navigation appears.
  xl: '80rem', // 1280px. Desktops.
}
