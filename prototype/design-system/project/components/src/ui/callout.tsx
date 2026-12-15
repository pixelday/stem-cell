import { forwardRef, type ComponentPropsWithoutRef, type ReactNode } from 'react'
import { cx } from '../../styled-system/css'
import { callout } from '../../styled-system/recipes'
import { CautionIcon, ImportantIcon, NoteIcon, TipIcon, WarningIcon } from './icons'

const tones = {
  note: { label: 'Note', Icon: NoteIcon },
  tip: { label: 'Tip', Icon: TipIcon },
  important: { label: 'Important', Icon: ImportantIcon },
  warning: { label: 'Warning', Icon: WarningIcon },
  caution: { label: 'Caution', Icon: CautionIcon },
} as const

export type CalloutProps = Omit<ComponentPropsWithoutRef<'div'>, 'title'> & {
  /** Which of the five GitHub alert tones to use. */
  tone?: keyof typeof tones
  /** Replaces the tone's default word. Keep it to one or two words. */
  title?: ReactNode
}

/**
 * The component form of a Markdown alert (`> [!NOTE]`), for MDX and for messages in the interface.
 * It opts out of Prose, so it looks the same inside an article and outside one.
 */
export const Callout = forwardRef<HTMLDivElement, CalloutProps>(function Callout(
  { tone = 'note', title, children, className, ...rest },
  ref,
) {
  const styles = callout({ tone })
  const { label, Icon } = tones[tone]
  return (
    <div ref={ref} role="note" className={cx(styles.root, 'not-prose', className)} {...rest}>
      <p className={styles.title}>
        <Icon className={styles.icon} />
        {title ?? label}
      </p>
      <div className={styles.body}>{children}</div>
    </div>
  )
})
