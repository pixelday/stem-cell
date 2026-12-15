#!/usr/bin/env python3
"""Check every foreground/ground pair the system promises, in every theme.

    python3 scripts/check_contrast.py          # table, exit 1 if any pair fails
    python3 scripts/check_contrast.py --md     # rows for guides/2-accessibility.md

Add a pair here when a token's usage note names a new ground for it.
"""
import sys

from stemcell_tokens import contrast, floor2, load, resolve, themes

# (foreground, ground, ratio it must hold)  4.5 = text, 3 = large text and marks that carry meaning
PAIRS = [
    ("fg", "bg", 4.5), ("fg", "bg-subtle", 4.5), ("fg", "bg-raised", 4.5), ("fg", "highlight", 4.5),
    ("fg", "accent-subtle", 4.5), ("fg", "success-subtle", 4.5), ("fg", "warning-subtle", 4.5), ("fg", "danger-subtle", 4.5),
    ("fg-muted", "bg", 4.5), ("fg-muted", "bg-subtle", 4.5), ("fg-muted", "bg-raised", 4.5),
    ("border-strong", "bg", 3), ("border-strong", "bg-subtle", 3), ("border-strong", "bg-raised", 3),
    ("accent", "bg", 3), ("accent", "bg-subtle", 3), ("accent", "bg-raised", 3),
    ("accent-fg", "accent", 4.5), ("accent-fg", "accent-hover", 4.5),
    ("accent-text", "bg", 4.5), ("accent-text", "bg-subtle", 4.5), ("accent-text", "bg-raised", 4.5), ("accent-text", "accent-subtle", 4.5),
    ("focus", "bg", 3), ("focus", "bg-subtle", 3), ("focus", "bg-raised", 3),
    ("success-text", "bg", 4.5), ("success-text", "bg-subtle", 4.5), ("success-text", "bg-raised", 4.5), ("success-text", "success-subtle", 4.5),
    ("warning-text", "bg", 4.5), ("warning-text", "bg-subtle", 4.5), ("warning-text", "bg-raised", 4.5), ("warning-text", "warning-subtle", 4.5),
    ("danger-text", "bg", 4.5), ("danger-text", "bg-subtle", 4.5), ("danger-text", "bg-raised", 4.5), ("danger-text", "danger-subtle", 4.5),
    ("danger", "bg", 3), ("danger", "bg-subtle", 3), ("danger", "bg-raised", 3),
    ("danger-fg", "danger", 4.5), ("danger-fg", "danger-hover", 4.5),
    ("syntax-comment", "bg-subtle", 4.5), ("syntax-keyword", "bg-subtle", 4.5), ("syntax-string", "bg-subtle", 4.5),
    ("syntax-constant", "bg-subtle", 4.5), ("syntax-function", "bg-subtle", 4.5), ("syntax-punctuation", "bg-subtle", 4.5),
]

# The reds, on the two grounds they were chosen for: (name, ground, WCAG level it must reach, ratio)
REDS = [
    ("red", "white", "AA large", 3), ("red-600", "white", "AA", 4.5), ("red-700", "white", "AAA", 7),
    ("red", "black", "AA", 4.5), ("red-400", "black", "AAA", 7),
]


def main():
    tok = load()
    ths = themes(tok)
    md = "--md" in sys.argv
    failures = 0
    if md:
        print("| Foreground | On | Needs | " + " | ".join(t.capitalize() for t in ths) + " |")
        print("| --- | --- | --- | " + " | ".join("---" for _ in ths) + " |")
    for fg, ground, need in PAIRS:
        ratios = [contrast(resolve(tok, fg, th), resolve(tok, ground, th)) for th in ths]
        ok = all(r >= need for r in ratios)
        failures += not ok
        cells = ["%.2f" % floor2(r) for r in ratios]
        if md:
            print("| `%s` | `%s` | %g:1 | %s |" % (fg, ground, need, " | ".join(cells)))
        else:
            print("%-20s on %-16s needs %-4g %s%s" % (fg, ground, need, "  ".join("%s %6s" % (t, c) for t, c in zip(ths, cells)), "" if ok else "   <-- FAIL"))
    if not md:
        print()
        for name, ground, level, need in REDS:
            r = contrast(resolve(tok, name, ths[0]), resolve(tok, ground, ths[0]))
            ok = r >= need
            failures += not ok
            print("%-8s on %-6s %5.2f  %-9s (needs %g)%s" % (name, ground, floor2(r), level, need, "" if ok else "   <-- FAIL"))
        print("\n%d pairs in %d themes, %d reds: %s" % (len(PAIRS), len(ths), len(REDS), "all hold" if not failures else "%d FAIL" % failures))
    return 1 if failures else 0


if __name__ == "__main__":
    sys.exit(main())
