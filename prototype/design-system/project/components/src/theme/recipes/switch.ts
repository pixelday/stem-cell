import { defineSlotRecipe } from '@pandacss/dev'

/** Switch: an immediate on/off setting. On and off differ by thumb position, not only by color. */
export const switchRecipe = defineSlotRecipe({
  className: 'switch',
  // The recipe key is `switchRecipe` (`switch` is reserved), so tell Panda which JSX name uses it.
  jsx: ['Switch'],
  description: 'A switch with its label. Pairs with Base UI Switch.',
  slots: ['root', 'control', 'thumb', 'label'],
  base: {
    root: {
      display: 'inline-flex',
      alignItems: 'center',
      gap: '3',
      minHeight: 'target.min',
      cursor: 'pointer',
      '&:has([data-disabled])': { cursor: 'not-allowed' },
    },
    control: {
      flexShrink: '0',
      display: 'inline-flex',
      alignItems: 'center',
      width: '10',
      height: '6',
      padding: '2px',
      backgroundColor: 'bg.raised',
      borderWidth: 'thin',
      borderStyle: 'solid',
      borderColor: 'border.strong',
      borderRadius: 'full',
      transitionProperty: 'background-color, border-color',
      transitionDuration: 'base',
      transitionTimingFunction: 'out',
      _checked: { backgroundColor: 'accent', borderColor: 'accent' },
      _disabled: { backgroundColor: 'bg.subtle', borderColor: 'border' },
    },
    thumb: {
      // Track height (24px) less its 1px edge and 2px padding on both sides.
      width: 'calc({spacing.6} - 6px)',
      height: 'calc({spacing.6} - 6px)',
      backgroundColor: 'border.strong',
      borderRadius: 'full',
      transitionProperty: 'translate, background-color',
      transitionDuration: 'base',
      transitionTimingFunction: 'out',
      _checked: { backgroundColor: 'accent.fg', translate: '{spacing.4} 0' },
      _disabled: { backgroundColor: 'fg.disabled' },
    },
    label: {
      textStyle: 'body',
      color: 'fg',
      '[data-disabled] ~ &': { color: 'fg.disabled' },
    },
  },
})
