# Switch

Turns one setting on or off, and the change applies at once.

## You provide

- **children**: the label. Name the setting: "Comments", not "Turn on comments".
- **name**, and `defaultChecked` or `checked` with `onCheckedChange`.
- Any other Base UI Switch prop: `disabled`, `readOnly`, `required`.

## Use it

- For a setting that takes effect without a save button.
- With a label that reads the same in both states. The thumb's position shows the state; the label does not change.

## Do not

- Do not use it in a form that is submitted later. That is a Checkbox.
- Do not add "On" and "Off" text beside it.
- Do not disable it without saying why nearby.
