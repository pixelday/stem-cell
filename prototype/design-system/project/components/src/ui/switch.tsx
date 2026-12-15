import { Switch as BaseSwitch } from '@base-ui/react/switch'
import { forwardRef, type ReactNode } from 'react'
import { cx } from '../../styled-system/css'
import { switchRecipe } from '../../styled-system/recipes'

export type SwitchProps = Omit<BaseSwitch.Root.Props, 'className' | 'children'> & {
  /** The visible label. Name the setting, not the action: "Email notifications", not "Turn on". */
  children: ReactNode
  className?: string
}

/** A Base UI switch inside its label. Use it for a setting that takes effect at once. */
export const Switch = forwardRef<HTMLElement, SwitchProps>(function Switch(
  { children, className, ...rest },
  ref,
) {
  const styles = switchRecipe()
  return (
    <label className={cx(styles.root, className)}>
      <BaseSwitch.Root ref={ref} className={styles.control} {...rest}>
        <BaseSwitch.Thumb className={styles.thumb} />
      </BaseSwitch.Root>
      <span className={styles.label}>{children}</span>
    </label>
  )
})
