/**
 * rehype-stem-cell: the two things Markdown's HTML needs that a stylesheet cannot give it.
 *
 * 1. Task-list checkboxes get an accessible name. GFM renders `- [x] Done` as a bare
 *    <input type="checkbox" disabled> with no label, which fails WCAG 4.1.2.
 * 2. Tables are wrapped in a focusable, labeled scroll region, so a wide table scrolls
 *    inside the page instead of breaking reflow (WCAG 1.4.10) and can be scrolled from the
 *    keyboard (WCAG 2.1.1).
 *
 * No dependencies. Add it to `markdown.rehypePlugins` in astro.config.
 */

interface Node {
  type: string
  tagName?: string
  value?: string
  properties?: Record<string, unknown>
  children?: Node[]
}

const isElement = (node: Node, tag?: string) => node.type === 'element' && (!tag || node.tagName === tag)
const classes = (node: Node) => ([] as unknown[]).concat(node.properties?.className ?? []).map(String)

/** Text of a node, skipping any nested element named in `skip`. */
function text(node: Node, skip: string[] = []): string {
  if (node.type === 'text') return node.value ?? ''
  if (isElement(node) && skip.includes(node.tagName!)) return ''
  return (node.children ?? []).map((child) => text(child, skip)).join('')
}

const clean = (s: string) => s.replace(/\s+/g, ' ').trim()

function firstByTag(node: Node, tag: string): Node | undefined {
  for (const child of node.children ?? []) {
    if (isElement(child, tag)) return child
    const found = firstByTag(child, tag)
    if (found) return found
  }
}

export function rehypeStemCell() {
  return function transform(tree: Node) {
    let tables = 0

    const walk = (node: Node) => {
      const children = node.children
      if (!children) return

      for (let i = 0; i < children.length; i++) {
        const child = children[i]

        // 1 ── name each task-list checkbox after its item
        if (isElement(child, 'li') && classes(child).includes('task-list-item')) {
          const box = firstByTag(child, 'input')
          const name = clean(text(child, ['ul', 'ol']))
          if (box && name) box.properties = { ...box.properties, ariaLabel: name }
        }

        // 2 ── wrap each table in a scroll region
        if (isElement(child, 'table')) {
          tables += 1
          const caption = firstByTag(child, 'caption')
          const head = firstByTag(child, 'thead')
          const label = caption
            ? clean(text(caption))
            : head
              ? `Table: ${(firstByTag(head, 'tr')?.children ?? []).filter((c) => isElement(c)).map((c) => clean(text(c))).filter(Boolean).join(', ')}`
              : `Table ${tables}`
          children[i] = {
            type: 'element',
            tagName: 'div',
            properties: { className: ['table-scroll'], role: 'region', tabIndex: 0, ariaLabel: label },
            children: [child],
          }
          continue // the table's own cells need no further changes
        }

        walk(child)
      }
    }

    walk(tree)
  }
}

export default rehypeStemCell
