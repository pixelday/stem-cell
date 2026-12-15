import { Checkbox as BaseCheckbox } from '@base-ui/react/checkbox'
import { forwardRef, type ReactNode } from 'react'
import { cx } from '../../styled-system/css'
import { checkbox } from '../../styled-system/recipes'
import { CheckIcon, DashIcon } from './icons'

export type CheckboxProps = Omit<BaseCheckbox.Root.Props, 'className' | 'children'> & {
  /** The visible label. A checkbox is never shown without one. */
  children: ReactNode
  className?: string
}

/** A Base UI checkbox inside its label, so the words are part of the target. */
export const Checkbox = forwardRef<HTMLElement, CheckboxProps>(function Checkbox(
  { children, className, ...rest },
  ref,
) {
  const styles = checkbox()
  return (
    <label className={cx(styles.root, className)}>
      <BaseCheckbox.Root ref={ref} className={styles.control} {...rest}>
        <BaseCheckbox.Indicator className={styles.indicator}>
          {rest.indeterminate ? <DashIcon /> : <CheckIcon />}
        </BaseCheckbox.Indicator>
      </BaseCheckbox.Root>
      <span className={styles.label}>{children}</span>
    </label>
  )
})
