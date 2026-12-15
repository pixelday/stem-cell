# Field

A label, one control, an optional hint, and an error that says what to fix.

## You provide

- **Field.Root**: `name`, and optionally `size` (`sm`, `md`, `lg`), `disabled`, `invalid`, `validate`.
- **Field.Label**: the label text. Every field has one, and it stays visible.
- **Field.Control**: the input. Takes native input attributes (`type`, `required`, `autoComplete`, `placeholder`).
- **Field.Description**: an optional hint, shown under the control.
- **Field.Error**: the message, with `match` set to the validity state it answers (`valueMissing`, `typeMismatch`, or `true` to always show when invalid).

Base UI connects the parts: the label points at the control, and the hint and error are announced with it.

## Use it

- Wrap fields in Base UI's `Form` so errors appear on submit and clear as the value is corrected.
- Name the thing in the label, give the reason or format in the hint.
- Write an error that says what to do: "Enter an email address with a domain, like ada@example.com."
- Set `autoComplete` on anything a browser can fill.

## Do not

- Do not use a placeholder as the label. It disappears on typing.
- Do not signal an error with the red edge alone. The message is the error.
- Do not compose the parts in an `.astro` file. They share React context, so build the field in one `.tsx` file and mount that.
