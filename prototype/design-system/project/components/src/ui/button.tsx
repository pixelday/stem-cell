import { Button as BaseButton } from '@base-ui/react/button'
import { forwardRef } from 'react'
import { cx } from '../../styled-system/css'
import { button, type ButtonVariantProps } from '../../styled-system/recipes'

export type ButtonProps = Omit<BaseButton.Props, 'className'> &
  ButtonVariantProps & {
    className?: string
  }

/**
 * A Base UI button with Stem Cell's `button` recipe.
 *
 * For a link that looks like a button, pass the anchor to `render` and turn off native button behavior:
 * `<Button variant="solid" nativeButton={false} render={<a href="/start" />}>Get started</Button>`
 */
export const Button = forwardRef<HTMLElement, ButtonProps>(function Button(
  { variant, size, className, ...rest },
  ref,
) {
  return <BaseButton ref={ref} className={cx(button({ variant, size }), className)} {...rest} />
})
