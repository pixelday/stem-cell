import { definePreset } from '@pandacss/dev'
import { conditions } from './conditions'
import { globalCss } from './global-css'
import { recipes, slotRecipes } from './recipes'
import { semanticTokens } from './semantic-tokens'
import { textStyles } from './text-styles'
import { breakpoints, tokens } from './tokens'

/**
 * Stem Cell as a Panda CSS preset.
 *
 * Use it with `@pandacss/preset-base` (utilities and conditions) and without `@pandacss/preset-panda`:
 * Stem Cell brings its own scales, so the only tokens that resolve are Stem Cell's.
 */
export const stemCell = definePreset({
  name: 'stem-cell',
  conditions,
  globalCss,
  theme: {
    breakpoints,
    tokens,
    semanticTokens,
    textStyles,
    recipes,
    slotRecipes,
  },
})

export default stemCell
