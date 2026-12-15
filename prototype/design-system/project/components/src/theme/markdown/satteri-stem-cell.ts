/**
 * satteri-stem-cell: Stem Cell's Markdown fixes for Sätteri, the default Markdown processor since Astro 7.
 * (For the unified processor, use rehype-stem-cell.ts and remark-github-blockquote-alert instead.)
 *
 * 1. GitHub alerts: `> [!NOTE]` and friends become <div class="markdown-alert markdown-alert-note">
 *    with a titled first line, the markup Prose styles.
 * 2. Task-list checkboxes get an accessible name (WCAG 4.1.2).
 * 3. Tables are wrapped in a focusable, labeled scroll region (WCAG 1.4.10, 2.1.1).
 *
 * Add it to `satteri({ hastPlugins: [satteriStemCell] })` in astro.config.
 */
import { defineHastPlugin } from 'satteri'
import type { Element, ElementContent, Text } from 'hast'

const ALERTS = {
  note: ['Note', '<circle cx="12" cy="12" r="9"/><path d="M12 11v5.5M12 7.5v.01"/>'],
  tip: ['Tip', '<path d="M9.5 18h5M10.5 21h3"/><path d="M12 3a6 6 0 0 0-3.7 10.7c.7.6 1.2 1.4 1.2 2.3h5c0-.9.5-1.7 1.2-2.3A6 6 0 0 0 12 3z"/>'],
  important: ['Important', '<path d="M4 5.5h16v11H13l-4 3.5v-3.5H4z"/><path d="M12 8.5v3M12 14v.01"/>'],
  warning: ['Warning', '<path d="M12 3.5 21.5 20h-19z"/><path d="M12 10v4.5M12 17v.01"/>'],
  caution: ['Caution', '<path d="M8.3 3h7.4L21 8.3v7.4L15.7 21H8.3L3 15.7V8.3z"/><path d="M12 7.5v5.5M12 16v.01"/>'],
} as const

const MARKER = /^\[!(NOTE|TIP|IMPORTANT|WARNING|CAUTION)\][^\S\n]*\n?/i

const isElement = (node: ElementContent | undefined, tag: string): node is Element =>
  node?.type === 'element' && node.tagName === tag
const clean = (s: string) => s.replace(/\s+/g, ' ').trim()

export const satteriStemCell = defineHastPlugin({
  name: 'stem-cell',
  element: [
    {
      // 1 ── alerts
      filter: ['blockquote'],
      visit(node, ctx) {
        const blocks = node.children.filter((child) => child.type !== 'text' || child.value.trim() !== '')
        const first = blocks[0]
        if (!isElement(first, 'p')) return
        const lead = first.children[0]
        if (lead?.type !== 'text') return
        const match = MARKER.exec(lead.value)
        if (!match) return

        const kind = match[1].toLowerCase() as keyof typeof ALERTS
        const [label, glyph] = ALERTS[kind]
        const rest: Text = { type: 'text', value: lead.value.slice(match[0].length) }
        const body = [rest, ...first.children.slice(1)].filter((child) => child.type !== 'text' || child.value !== '')

        const title: ElementContent[] = [
          {
            type: 'raw',
            value: `<p class="markdown-alert-title"><svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${glyph}</svg>${label}</p>`,
          } as unknown as ElementContent,
        ]
        ctx.replaceNode(node, {
          type: 'element',
          tagName: 'div',
          properties: { className: ['markdown-alert', `markdown-alert-${kind}`] },
          children: [
            ...title,
            ...(body.length ? [{ ...first, children: body } as Element] : []),
            ...blocks.slice(1),
          ],
        })
      },
    },
    {
      // 2 ── name each task-list checkbox after its item
      filter: ['input'],
      visit(node, ctx) {
        if (node.properties.type !== 'checkbox') return
        const item = ctx.parent(node)
        if (!item || item.type !== 'element' || item.tagName !== 'li') return
        const name = clean(
          item.children
            .filter((child) => !(child.type === 'element' && (child.tagName === 'ul' || child.tagName === 'ol')))
            .map((child) => ctx.textContent(child))
            .join(''),
        )
        if (name) ctx.setProperty(node, 'ariaLabel', name)
      },
    },
    {
      // 3 ── wrap each table in a scroll region
      filter: ['table'],
      visit(node, ctx) {
        const parts = node.children.filter((child): child is Element => child.type === 'element')
        const caption = parts.find((child) => child.tagName === 'caption')
        const headRow = parts.find((child) => child.tagName === 'thead')?.children.find((child) => isElement(child, 'tr')) as Element | undefined
        const headers = (headRow?.children ?? []).filter((c) => c.type === 'element').map((c) => clean(ctx.textContent(c))).filter(Boolean)
        const label = caption ? clean(ctx.textContent(caption)) : headers.length ? `Table: ${headers.join(', ')}` : 'Table'
        ctx.wrapNode(node, {
          type: 'element',
          tagName: 'div',
          properties: { className: ['table-scroll'], role: 'region', tabIndex: 0, ariaLabel: label },
          children: [],
        })
      },
    },
  ],
})

export default satteriStemCell
