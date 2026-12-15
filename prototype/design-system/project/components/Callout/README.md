# Callout

A boxed message in one of five tones, each with its own icon and word. Important and Caution also have a red edge and title.

## You provide

- **children**: the message. One or two short paragraphs; links are fine.
- **tone**: `note` (default), `tip`, `important`, `warning` or `caution`.
- **title**: optional, replaces the tone's word. Keep it to a few words.

In Markdown, write an alert and the plugin produces the same box: `> [!WARNING]` on one line, the message on the next.

## Use it

- `note` for context the reader can skip.
- `tip` for a better way to do something.
- `important` for what the next step depends on.
- `warning` for something that needs attention now.
- `caution` for an action that cannot be undone.

## Do not

- Do not stack callouts or use more than two on a page. If everything is called out, nothing is.
- Do not use one for an error on a form field. That is the Field's error.
- Do not use a tone for decoration. The tone is a claim about the content.

Callout has `role="note"` and opts out of Prose, so it looks the same inside an article and outside one.
