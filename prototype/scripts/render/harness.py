#!/usr/bin/env python3
"""Build a local stand-in for the Design System page's preview frame, so previews can be looked at offline.

    npm install                                   (once: React 18 and Playwright)
    python3 scripts/render/harness.py             writes .render/
    node scripts/render/shoot.mjs                 screenshots into .render/shots/

The real page compiles tokens.css from tokens.json and preloads it, the fonts, bundle.css, React and
bundle.js into each preview. This does the same from the files in design-system/project. The tokens.css
written here follows the layout the type documents ("tokens.css as compiled"); it is a check, not the
page's own output, so treat a difference between the two as something to look into.
"""
import json
import os
import re
import shutil
import sys

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.dirname(os.path.dirname(HERE))
PROJECT = os.path.join(ROOT, "design-system", "project")
OUT = os.path.join(ROOT, ".render")


def main():
    tok = json.load(open(os.path.join(PROJECT, "tokens.json"), encoding="utf-8"))
    themes = [t["id"] for t in tok["color"]["themes"]]
    first = themes[0]

    def css_value(v):
        return "var(--%s)" % v[1:-1] if v.startswith("{") else v

    def per_theme(tokens, theme):
        lines = []
        for t in tokens:
            v = t["value"]
            if isinstance(v, dict):
                v = v.get(theme, v[first])
            elif theme != first and not v.startswith("{"):
                continue  # a plain value belongs to the first theme; later themes inherit it
            lines.append("  --%s: %s;" % (t["name"], css_value(v)))
        return lines

    css = ["/* %s — generated from tokens.json */" % tok["name"], ':root, [data-theme="%s"] {' % first]
    css += per_theme(tok["color"]["tokens"], first) + per_theme(tok["shadow"]["tokens"], first) + ["}"]
    for th in themes[1:]:
        css += ['[data-theme="%s"] {' % th] + per_theme(tok["color"]["tokens"], th) + per_theme(tok["shadow"]["tokens"], th) + ["}"]
    css.append(":root {")
    for fam in ("spacing", "radius", "size", "border", "transition", "zIndex", "breakpoint"):
        css += ["  --%s: %s;" % (t["name"], t["value"]) for t in tok[fam]["tokens"]]
    css += ["  --font-%s: %s;" % (k, v) for k, v in tok["type"]["families"].items()] + ["}"]
    for g in tok["type"]["groups"]:
        for s in g["styles"]:
            css.append(".%s { font-family: var(--font-%s); font-size: %s; line-height: %s; font-weight: %s; letter-spacing: %s; }" % (
                s["name"], s.get("family", g["family"]), s["fontSize"], s["lineHeight"], s["fontWeight"], s.get("letterSpacing", "normal")))
    for f in tok["type"]["fonts"]:
        css.append('@font-face { font-family: "%s"; src: url("%s") format("woff2"); font-weight: %s; font-style: %s; font-display: block; }' % (
            f["family"], f["file"], f["weight"], f["style"]))

    if os.path.isdir(OUT):
        shutil.rmtree(OUT)
    os.makedirs(os.path.join(OUT, "lib"))
    open(os.path.join(OUT, "tokens.css"), "w", encoding="utf-8").write("\n".join(css) + "\n")
    for name in ("bundle.css", "bundle.js"):
        shutil.copyfile(os.path.join(PROJECT, "components", name), os.path.join(OUT, name))
    shutil.copytree(os.path.join(PROJECT, "fonts"), os.path.join(OUT, "fonts"))
    for pkg, umd in (("react", "react.production.min.js"), ("react-dom", "react-dom.production.min.js")):
        src = os.path.join(ROOT, "node_modules", pkg, "umd", umd)
        if not os.path.isfile(src):
            sys.exit("missing %s: run `npm install` first (React 18 has the UMD build the previews expect)" % src)
        shutil.copyfile(src, os.path.join(OUT, "lib", pkg + ".js"))

    inject = ('<link rel="stylesheet" href="tokens.css"><link rel="stylesheet" href="bundle.css">'
              '<script src="lib/react.js"></script><script src="lib/react-dom.js"></script><script src="bundle.js"></script>')
    pages = []
    comps = os.path.join(PROJECT, "components")
    for comp in sorted(os.listdir(comps)):
        pv = os.path.join(comps, comp, "preview.html")
        if not os.path.isfile(pv):
            continue
        marker, rest = open(pv, encoding="utf-8").read().split("\n", 1)
        h = re.search(r"height=(\d+)", marker)
        assert rest.count('<meta charset="utf-8">') == 1 and rest.count('<html lang="en">') == 1, comp
        for th in themes:
            page = rest.replace('<html lang="en">', '<html lang="en" data-theme="%s">' % th).replace('<meta charset="utf-8">', '<meta charset="utf-8">' + inject)
            fn = "%s.%s.html" % (comp, th)
            open(os.path.join(OUT, fn), "w", encoding="utf-8").write(page)
            pages.append({"file": fn, "comp": comp, "theme": th, "height": int(h.group(1)) if h else 120})

    # a specimen for every font file the system ships, including faces no text style uses yet
    rows = "".join(
        '<p style="font-family:\'%s\';font-weight:%s;font-style:%s;font-size:40px;line-height:1.15;margin:0 0 4px">%s %s — Black, white and one red 0123456789</p>'
        '<p style="font:13px/1.6 var(--font-body);color:var(--fg-muted);margin:0 0 20px">%s</p>' % (
            f["family"], f["weight"].split()[0] if f["family"].startswith("Special") else "400", f["style"], f["family"], f["style"], f["file"])
        for f in tok["type"]["fonts"])
    for th in themes:
        fn = "Fonts.%s.html" % th
        open(os.path.join(OUT, fn), "w", encoding="utf-8").write(
            '<!doctype html><html lang="en" data-theme="%s"><head><meta charset="utf-8"><link rel="stylesheet" href="tokens.css"><link rel="stylesheet" href="bundle.css">'
            '<style>body{padding:24px}</style></head><body>%s</body></html>' % (th, rows))
        pages.append({"file": fn, "comp": "Fonts", "theme": th, "height": 150 * len(tok["type"]["fonts"]) + 48})

    json.dump(pages, open(os.path.join(OUT, "pages.json"), "w"), indent=1)
    print("%d pages in .render/ (%d-line tokens.css)" % (len(pages), len(css)))


if __name__ == "__main__":
    main()
