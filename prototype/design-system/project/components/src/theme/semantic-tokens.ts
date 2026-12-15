// Stem Cell's tokens for Panda CSS. They mirror the design system's tokens.json: change a value there and here together.
import { defineSemanticTokens } from '@pandacss/dev'

/** Semantic tokens: named for the role they play, with a value per theme. This is the only place light and dark differ. */
export const semanticTokens = defineSemanticTokens({
  colors: {
    bg: {
      DEFAULT: { value: { base: '{colors.white}', _dark: '{colors.black}' }, description: 'Page background: white paper in the light theme, black in the dark.' },
      subtle: { value: { base: '{colors.neutral.100}', _dark: '{colors.neutral.950}' }, description: 'Quiet bands: code blocks, inline code, table header rows, disabled inputs.' },
      raised: { value: { base: '{colors.white}', _dark: '{colors.neutral.900}' }, description: 'Surfaces that sit above the page: cards, popovers, dialogs, text inputs. In the light theme it is the same white as bg, so give a raised surface a border edge.' },
    },
    fg: {
      DEFAULT: { value: { base: '{colors.black}', _dark: '{colors.white}' }, description: 'Headings and body copy on bg, bg-subtle, bg-raised, highlight, accent-subtle and every other *-subtle surface.' },
      muted: { value: { base: '{colors.neutral.600}', _dark: '{colors.neutral.400}' }, description: 'Secondary copy on bg, bg-subtle and bg-raised: captions, hints, placeholders, list markers, table captions.' },
      disabled: { value: { base: '{colors.neutral.400}', _dark: '{colors.neutral.600}' }, description: 'Labels of disabled controls only. Below 4.5:1 on purpose (WCAG exempts inactive controls); never use it for text someone must read.' },
    },
    border: {
      DEFAULT: { value: { base: '{colors.neutral.300}', _dark: '{colors.neutral.700}' }, description: 'Hairlines that organize but carry no meaning: dividers, table rules, card and code-block edges.' },
      strong: { value: { base: '{colors.neutral.500}', _dark: '{colors.neutral.500}' }, description: 'Edges that identify a control on bg, bg-subtle and bg-raised: inputs, checkboxes, the off switch track, keyboard keys.' },
    },
    accent: {
      DEFAULT: { value: { base: '{colors.red.600}', _dark: '{colors.red}' }, description: 'Solid brand fill on bg, bg-subtle and bg-raised: primary button, checked checkbox, on switch. One primary action per view.' },
      hover: { value: { base: '{colors.red.700}', _dark: '{colors.red.400}' }, description: 'Hover and pressed state of an accent fill.' },
      fg: { value: { base: '{colors.white}', _dark: '{colors.black}' }, description: 'Text and icons on accent and accent-hover. It turns black in the dark theme, where the fill is the full red.' },
      text: { value: { base: '{colors.red.700}', _dark: '{colors.red.400}' }, description: 'Links and red text or icons on bg, bg-subtle, bg-raised and accent-subtle.' },
      subtle: { value: { base: '{colors.neutral.200}', _dark: '{colors.neutral.800}' }, description: 'Marked surface: Important callout, selected row, text selection, the hover ground of a ghost button. A gray step: the palette has no red tint yet.' },
      border: { value: { base: '{colors.red.600}', _dark: '{colors.red}' }, description: 'Edge of an accent-subtle surface.' },
    },
    focus: { value: { base: '{colors.black}', _dark: '{colors.white}' }, description: 'Keyboard focus ring on bg, bg-subtle and bg-raised: solid, focus-width thick, focus-offset clear of the element. Ink rather than red, so a focused field never looks like an invalid one.' },
    success: {
      subtle: { value: { base: '{colors.neutral.100}', _dark: '{colors.neutral.950}' }, description: 'Surface of a Tip callout or success message. Gray until a success color is added.' },
      border: { value: { base: '{colors.neutral.300}', _dark: '{colors.neutral.700}' }, description: 'Edge of a success-subtle surface. Gray until a success color is added.' },
      text: { value: { base: '{colors.black}', _dark: '{colors.white}' }, description: 'Success text and icons on bg, bg-subtle, bg-raised and success-subtle. Ink until a success color is added, so always pair it with a word or an icon.' },
    },
    warning: {
      subtle: { value: { base: '{colors.neutral.100}', _dark: '{colors.neutral.950}' }, description: 'Surface of a Warning callout. Gray until a warning color is added.' },
      border: { value: { base: '{colors.neutral.300}', _dark: '{colors.neutral.700}' }, description: 'Edge of a warning-subtle surface. Gray until a warning color is added.' },
      text: { value: { base: '{colors.black}', _dark: '{colors.white}' }, description: 'Warning text and icons on bg, bg-subtle, bg-raised and warning-subtle. Ink until a warning color is added, so always pair it with a word or an icon.' },
    },
    danger: {
      subtle: { value: { base: '{colors.neutral.100}', _dark: '{colors.neutral.950}' }, description: 'Surface of a Caution callout or error summary. Gray: danger-border and danger-text carry the red.' },
      border: { value: { base: '{colors.red.600}', _dark: '{colors.red}' }, description: 'Edge of a danger-subtle surface.' },
      text: { value: { base: '{colors.red.700}', _dark: '{colors.red.400}' }, description: 'Error text and icons on bg, bg-subtle, bg-raised and danger-subtle: field errors, destructive links.' },
      DEFAULT: { value: { base: '{colors.red.600}', _dark: '{colors.red}' }, description: 'Solid destructive fill and the edge of an invalid control on bg, bg-subtle and bg-raised. The same red as accent for now, so the label has to say what is destroyed.' },
      hover: { value: { base: '{colors.red.700}', _dark: '{colors.red.400}' }, description: 'Hover and pressed state of a danger fill.' },
      fg: { value: { base: '{colors.white}', _dark: '{colors.black}' }, description: 'Text and icons on danger and danger-hover.' },
    },
    highlight: { value: { base: '{colors.neutral.300}', _dark: '{colors.neutral.700}' }, description: 'Background of <mark>. Text on it stays fg. Gray until a highlight color is added.' },
    syntax: {
      comment: { value: { base: '{colors.neutral.600}', _dark: '{colors.neutral.400}' }, description: 'Code comments on bg-subtle.' },
      keyword: { value: { base: '{colors.red.700}', _dark: '{colors.red.400}' }, description: 'Keywords and operators in code on bg-subtle. The one red in a code block.' },
      string: { value: { base: '{colors.neutral.700}', _dark: '{colors.neutral.300}' }, description: 'Strings and template expressions in code on bg-subtle. Gray until a supplementary color is added.' },
      constant: { value: { base: '{colors.black}', _dark: '{colors.white}' }, description: 'Numbers, booleans and constants in code on bg-subtle. Ink until a supplementary color is added.' },
      function: { value: { base: '{colors.black}', _dark: '{colors.white}' }, description: 'Function and type names in code on bg-subtle. Ink until a supplementary color is added.' },
      punctuation: { value: { base: '{colors.neutral.700}', _dark: '{colors.neutral.300}' }, description: 'Brackets, commas and other punctuation in code on bg-subtle.' },
    },
  },
  shadows: {
    raised: { value: { base: '0 1px 2px rgba(0, 0, 0, 0.06), 0 4px 12px rgba(0, 0, 0, 0.08)', _dark: '0 1px 2px rgba(0, 0, 0, 0.4), 0 4px 12px rgba(0, 0, 0, 0.4)' }, description: 'Popovers and menus on bg-raised. Everything else separates with a hairline, not a shadow.' },
    overlay: { value: { base: '0 2px 4px rgba(0, 0, 0, 0.06), 0 16px 40px rgba(0, 0, 0, 0.16)', _dark: '0 2px 4px rgba(0, 0, 0, 0.4), 0 16px 40px rgba(0, 0, 0, 0.56)' }, description: 'Dialogs and drawers.' },
  },
})
