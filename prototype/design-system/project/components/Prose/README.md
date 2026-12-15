# Prose

Wraps rendered Markdown or MDX and styles every element inside it, so content needs no class names.

## You provide

- **children**: rendered Markdown, MDX, or any long-form HTML.
- **size**: `md` (default, 16px) for documentation and interface copy; `lg` (18px) for articles.
- **as**: `div` (default), `article`, `section` or `main`.

In an `.astro` file skip the component and use the class: `<article class={prose({ size: 'lg' })}><slot /></article>`.

## Use it

- Once around a body of content, not around each paragraph.
- Inside a container that sets the page gutter. Prose sets its own maximum width (`size-measure`) and nothing else about layout.

## Do not

- Do not nest one Prose in another.
- Do not use it for interface layout: forms, navigation and cards have their own components.
- Do not restyle an element from outside. If a subtree needs its own look, mark it `class="not-prose"`.

The full list of what each element gets is in the **Markdown** section.
