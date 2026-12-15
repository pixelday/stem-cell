# Button

Starts an action, or takes someone to the next step as a link styled as a button.

## You provide

- **children**: the label. Start with a verb, in sentence case: "Save draft".
- **variant**: `outline` (default), `solid`, `ghost` or `danger`.
- **size**: `sm` (32px), `md` (default, 40px) or `lg` (48px).
- Any Base UI Button prop: `disabled`, `focusableWhenDisabled`, `render`, `nativeButton`, and native button attributes.

For a link, render an anchor: `<Button variant="solid" nativeButton={false} render={<a href="/start" />}>Get started</Button>`. In an `.astro` file use the class on the anchor: `<a class={button({ variant: 'solid' })} href="/start">`.

## Use it

- `solid` for the one action a view is for. At most one per view.
- `outline` for every other action.
- `ghost` for low-emphasis actions in toolbars and beside other controls.
- `danger` for an action that destroys something. Say what: "Delete page", not "Delete".

## Do not

- Do not use a button to navigate without rendering it as a link.
- Do not disable a button to explain a rule. Leave it enabled and say what is missing when it is pressed.
- Do not put two `solid` buttons side by side.
- Do not put `solid` and `danger` side by side either. They are the same red, so only the label tells them apart.
- Do not use an icon alone without an `aria-label`.
