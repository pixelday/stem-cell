import { defineSlotRecipe } from '@pandacss/dev'

/** Callout: the five GitHub alert tones as a component, for MDX and for interface messages. */
export const callout = defineSlotRecipe({
  className: 'callout',
  description: 'A boxed message in one of five tones. Each tone carries a word and an icon; Important and Caution also carry red.',
  slots: ['root', 'title', 'icon', 'body'],
  base: {
    root: {
      display: 'grid',
      gap: '2',
      padding: '4',
      color: 'fg',
      borderWidth: 'thin',
      borderStyle: 'solid',
      borderRadius: 'md',
    },
    title: {
      display: 'flex',
      alignItems: 'center',
      gap: '2',
      textStyle: 'overline',
      textTransform: 'uppercase',
    },
    icon: { flexShrink: '0', width: 'icon', height: 'icon' },
    body: {
      textStyle: 'body',
      '& > * + *': { marginBlockStart: '3' },
      '& a': { color: 'accent.text', textDecorationLine: 'underline', textUnderlineOffset: '0.2em' },
    },
  },
  variants: {
    tone: {
      note: { root: { backgroundColor: 'bg.subtle', borderColor: 'border' }, title: { color: 'fg' } },
      tip: { root: { backgroundColor: 'success.subtle', borderColor: 'success.border' }, title: { color: 'success.text' } },
      important: { root: { backgroundColor: 'accent.subtle', borderColor: 'accent.border' }, title: { color: 'accent.text' } },
      warning: { root: { backgroundColor: 'warning.subtle', borderColor: 'warning.border' }, title: { color: 'warning.text' } },
      caution: { root: { backgroundColor: 'danger.subtle', borderColor: 'danger.border' }, title: { color: 'danger.text' } },
    },
  },
  defaultVariants: { tone: 'note' },
})
