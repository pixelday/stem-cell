import type { SVGProps } from 'react'

/**
 * The handful of glyphs Stem Cell's own components need. 24px grid, 1.75 stroke, drawn with currentColor.
 * They are decorative: the word beside them carries the meaning, so each is aria-hidden.
 */
const Glyph = (props: SVGProps<SVGSVGElement>) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.75"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
    focusable="false"
    {...props}
  />
)

export const CheckIcon = (props: SVGProps<SVGSVGElement>) => (
  <Glyph strokeWidth="2.5" {...props}>
    <path d="M5 12.5l4.5 4.5L19 7.5" />
  </Glyph>
)

export const DashIcon = (props: SVGProps<SVGSVGElement>) => (
  <Glyph strokeWidth="2.5" {...props}>
    <path d="M6 12h12" />
  </Glyph>
)

export const NoteIcon = (props: SVGProps<SVGSVGElement>) => (
  <Glyph {...props}>
    <circle cx="12" cy="12" r="9" />
    <path d="M12 11v5.5M12 7.5v.01" />
  </Glyph>
)

export const TipIcon = (props: SVGProps<SVGSVGElement>) => (
  <Glyph {...props}>
    <path d="M9.5 18h5M10.5 21h3" />
    <path d="M12 3a6 6 0 0 0-3.7 10.7c.7.6 1.2 1.4 1.2 2.3h5c0-.9.5-1.7 1.2-2.3A6 6 0 0 0 12 3z" />
  </Glyph>
)

export const ImportantIcon = (props: SVGProps<SVGSVGElement>) => (
  <Glyph {...props}>
    <path d="M4 5.5h16v11H13l-4 3.5v-3.5H4z" />
    <path d="M12 8.5v3M12 14v.01" />
  </Glyph>
)

export const WarningIcon = (props: SVGProps<SVGSVGElement>) => (
  <Glyph {...props}>
    <path d="M12 3.5 21.5 20h-19z" />
    <path d="M12 10v4.5M12 17v.01" />
  </Glyph>
)

export const CautionIcon = (props: SVGProps<SVGSVGElement>) => (
  <Glyph {...props}>
    <path d="M8.3 3h7.4L21 8.3v7.4L15.7 21H8.3L3 15.7V8.3z" />
    <path d="M12 7.5v5.5M12 16v.01" />
  </Glyph>
)
