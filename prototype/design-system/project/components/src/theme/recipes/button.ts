import { defineRecipe } from '@pandacss/dev'

// Panda puts variants in a later cascade layer than base, so a state that must override a variant's
// fill is declared with the variant, not in base.
const disabled = {
  backgroundColor: 'bg.subtle',
  borderColor: 'border',
  color: 'fg.disabled',
} as const

/** Button: one solid action per view; everything else is outline or ghost. */
export const button = defineRecipe({
  className: 'button',
  description: 'A button, or a link styled as one.',
  base: {
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: '2',
    textStyle: 'label',
    textDecorationLine: 'none',
    whiteSpace: 'nowrap',
    userSelect: 'none',
    cursor: 'pointer',
    borderWidth: 'thin',
    borderStyle: 'solid',
    borderColor: 'transparent',
    borderRadius: 'md',
    // min-height, not height: the label can wrap or grow when a reader changes text spacing (SC 1.4.12).
    minWidth: 'target.min',
    paddingBlock: '1',
    transitionProperty: 'background-color, border-color, color',
    transitionDuration: 'fast',
    transitionTimingFunction: 'out',
    _disabled: { cursor: 'not-allowed' },
  },
  variants: {
    variant: {
      solid: {
        backgroundColor: 'accent',
        color: 'accent.fg',
        _usable: { _hover: { backgroundColor: 'accent.hover' }, _active: { backgroundColor: 'accent.hover' } },
        _disabled: disabled,
      },
      outline: {
        backgroundColor: 'bg.raised',
        borderColor: 'border.strong',
        color: 'fg',
        _usable: { _hover: { backgroundColor: 'bg.subtle' }, _active: { backgroundColor: 'bg.subtle' } },
        _disabled: disabled,
      },
      ghost: {
        backgroundColor: 'transparent',
        color: 'accent.text',
        _usable: { _hover: { backgroundColor: 'accent.subtle' }, _active: { backgroundColor: 'accent.subtle' } },
        _disabled: { color: 'fg.disabled' },
      },
      danger: {
        backgroundColor: 'danger',
        color: 'danger.fg',
        _usable: { _hover: { backgroundColor: 'danger.hover' }, _active: { backgroundColor: 'danger.hover' } },
        _disabled: disabled,
      },
    },
    size: {
      sm: { minHeight: 'control.sm', paddingInline: '3' },
      md: { minHeight: 'control.md', paddingInline: '4' },
      lg: { minHeight: 'control.lg', paddingInline: '6', fontSize: 'md' },
    },
  },
  defaultVariants: { variant: 'outline', size: 'md' },
})
