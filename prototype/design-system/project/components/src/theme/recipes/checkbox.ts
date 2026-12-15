import { defineSlotRecipe } from '@pandacss/dev'

/** Checkbox: a 20px box inside a label. The whole label is the target. */
export const checkbox = defineSlotRecipe({
  className: 'checkbox',
  description: 'A checkbox with its label. Pairs with Base UI Checkbox.',
  slots: ['root', 'control', 'indicator', 'label'],
  base: {
    root: {
      display: 'inline-flex',
      alignItems: 'flex-start',
      gap: '2',
      minHeight: 'target.min',
      cursor: 'pointer',
      '&:has([data-disabled])': { cursor: 'not-allowed' },
    },
    control: {
      position: 'relative',
      flexShrink: '0',
      display: 'inline-grid',
      placeContent: 'center',
      width: '5',
      height: '5',
      // Centers the box on the first line of the label.
      marginBlockStart: 'calc((1lh - {spacing.5}) / 2)',
      color: 'accent.fg',
      backgroundColor: 'bg.raised',
      borderWidth: 'thin',
      borderStyle: 'solid',
      borderColor: 'border.strong',
      borderRadius: 'sm',
      transitionProperty: 'background-color, border-color',
      transitionDuration: 'fast',
      // Extends the pointer target to 24px without changing the 20px box (SC 2.5.8).
      _after: { content: '""', position: 'absolute', inset: '-2px' },
      _checked: { backgroundColor: 'accent', borderColor: 'accent' },
      _indeterminate: { backgroundColor: 'accent', borderColor: 'accent' },
      _invalid: { borderColor: 'danger', boxShadow: 'inset 0 0 0 1px {colors.danger}' },
      _disabled: {
        backgroundColor: 'bg.subtle',
        borderColor: 'border',
        color: 'fg.disabled',
      },
    },
    indicator: {
      display: 'grid',
      placeContent: 'center',
      '& > svg': { width: '4', height: '4' },
    },
    label: {
      textStyle: 'body',
      color: 'fg',
      '[data-disabled] ~ &': { color: 'fg.disabled' },
    },
  },
})
