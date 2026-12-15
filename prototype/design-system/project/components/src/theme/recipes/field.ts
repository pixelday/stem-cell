import { defineSlotRecipe } from '@pandacss/dev'

/** Field: a label, one control, an optional hint, and an error that says what to fix. */
export const field = defineSlotRecipe({
  className: 'field',
  description: 'A labeled form control with hint and error text. Pairs with Base UI Field.',
  slots: ['root', 'label', 'control', 'description', 'error'],
  base: {
    root: {
      display: 'grid',
      gap: '2',
      justifyItems: 'start',
    },
    label: {
      textStyle: 'label',
      color: 'fg',
      _disabled: { color: 'fg.disabled' },
    },
    control: {
      width: '100%',
      minHeight: 'control.md',
      paddingInline: '3',
      paddingBlock: '2',
      textStyle: 'body',
      color: 'fg',
      backgroundColor: 'bg.raised',
      borderWidth: 'thin',
      borderStyle: 'solid',
      borderColor: 'border.strong',
      borderRadius: 'md',
      transitionProperty: 'border-color, box-shadow',
      transitionDuration: 'fast',
      _placeholder: { color: 'fg.muted', opacity: '1' },
      _usable: { _hover: { borderColor: 'fg.muted' } },
      // The edge thickens as well as changing color, so the error state does not rest on hue.
      _invalid: {
        borderColor: 'danger',
        boxShadow: 'inset 0 0 0 1px {colors.danger}',
      },
      _disabled: {
        cursor: 'not-allowed',
        backgroundColor: 'bg.subtle',
        borderColor: 'border',
        color: 'fg.disabled',
      },
    },
    description: {
      textStyle: 'body.sm',
      color: 'fg.muted',
    },
    error: {
      display: 'flex',
      alignItems: 'flex-start',
      gap: '1',
      textStyle: 'body.sm',
      color: 'danger.text',
      // A drawn mark as well as a color (SC 1.4.1). It is a mask, so it takes the text color in both themes.
      _before: {
        content: '""',
        flexShrink: '0',
        width: 'icon',
        height: '1lh',
        backgroundColor: 'currentColor',
        maskImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='black' stroke-width='1.75' stroke-linecap='round'%3E%3Ccircle cx='12' cy='12' r='9'/%3E%3Cpath d='M12 7.5v5.5M12 16v.01'/%3E%3C/svg%3E")`,
        maskRepeat: 'no-repeat',
        maskPosition: 'center',
        maskSize: '{sizes.icon}',
      },
    },
  },
  variants: {
    size: {
      sm: { control: { minHeight: 'control.sm', paddingBlock: '1', fontSize: 'sm' } },
      md: {},
      lg: { control: { minHeight: 'control.lg', paddingInline: '4' } },
    },
  },
  defaultVariants: { size: 'md' },
})
