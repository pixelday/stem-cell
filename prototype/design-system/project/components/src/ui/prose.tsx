import { forwardRef, type ComponentPropsWithoutRef } from 'react'
import { cx } from '../../styled-system/css'
import { prose, type ProseVariantProps } from '../../styled-system/recipes'

export type ProseProps = ComponentPropsWithoutRef<'div'> &
  ProseVariantProps & {
    /** The element to render. Use `article` for a post, `section` for part of a page. */
    as?: 'div' | 'article' | 'section' | 'main'
  }

/**
 * Wraps rendered Markdown or MDX and styles every element inside it.
 *
 * In an .astro file you do not need the component, only the class:
 * `<article class={prose({ size: 'lg' })}><Content /></article>`
 */
export const Prose = forwardRef<HTMLDivElement, ProseProps>(function Prose(
  { as: Tag = 'div', size, className, ...rest },
  ref,
) {
  return <Tag ref={ref} className={cx(prose({ size }), className)} {...rest} />
})
