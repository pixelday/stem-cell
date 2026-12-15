import { defineConditions } from '@pandacss/dev'

/**
 * Conditions Stem Cell adds to Panda's base preset.
 *
 * Themes follow a `data-theme` attribute, so a theme can be set on <html> or on any subtree.
 * The rest are Base UI state attributes the base preset has no name for.
 */
export const conditions = defineConditions({
  extend: {
    light: '[data-theme=light] &',
    dark: '[data-theme=dark] &',

    // Base UI marks a field invalid only after it has been validated. The browser's own
    // :invalid fires on an untouched required field, which would show errors before anyone typed.
    invalid: '&:is([data-invalid], [aria-invalid=true])',

    // A control that can be used: hover and press styles nest inside this so they never beat `_disabled`.
    usable: '&:not(:disabled, [data-disabled], [aria-disabled=true])',

    unchecked: '&[data-unchecked]',
    touched: '&[data-touched]',
    dirty: '&[data-dirty]',
    filled: '&[data-filled]',
    focused: '&[data-focused]',
    startingStyle: '&[data-starting-style]',
    endingStyle: '&[data-ending-style]',
  },
})
