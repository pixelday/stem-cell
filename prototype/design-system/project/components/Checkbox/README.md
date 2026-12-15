# Checkbox

A yes-or-no choice, or one of several that can be chosen together.

## You provide

- **children**: the label. Required: the whole label is the pointer target.
- **name**, and `defaultChecked` or `checked` with `onCheckedChange`.
- **indeterminate** for a parent whose children are partly selected.
- Any other Base UI Checkbox prop: `disabled`, `required`, `value`, `readOnly`.

## Use it

- For a choice that takes effect when a form is submitted.
- Phrase the label as the thing being agreed to, so that checked means yes.
- Stack several with `space-2` between them.

## Do not

- Do not use it for a setting that applies at once. That is a Switch.
- Do not use it for one-of-many. That is a radio group.
- Do not write a negative label ("Do not email me"), where checking means no.
