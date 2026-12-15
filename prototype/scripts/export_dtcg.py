#!/usr/bin/env python3
"""Export tokens.json to the Design Tokens Community Group format, version 2025.10.

    python3 scripts/export_dtcg.py            # writes tokens/*.json

Writes four files into tokens/:
    base.tokens.json          primitives and everything that is the same in every theme
    theme-light.tokens.json   color roles and shadows, light values
    theme-dark.tokens.json    color roles and shadows, dark values
    stem-cell.resolver.json   a Resolver Module document: base, then the theme (light by default)

One-way and generated: edit design-system/project/tokens.json, then run this again.

Naming: a DTCG path maps back to the system's token name by dropping a leading "color" or "text",
dropping "$root", and joining what is left with "-".  color.fg.muted -> fg-muted, space.4 -> space-4.
"""
import json
import os
import re
import sys
from collections import OrderedDict

from stemcell_tokens import ROOT, load, themes

OUT = os.path.join(ROOT, "tokens")
EXT = "stem-cell"  # vendor key for $extensions; the spec recommends a reverse-domain name once you have one
FORMAT_SCHEMA = "https://www.designtokens.org/schemas/2025.10/format.json"
RESOLVER_SCHEMA = "https://www.designtokens.org/schemas/2025.10/resolver.json"


# ── values ───────────────────────────────────────────────────────────────────
def color(hex_value):
    h = hex_value.lstrip("#")
    assert re.fullmatch(r"[0-9a-f]{6}", h), hex_value
    comps = [round(int(h[i:i + 2], 16) / 255, 6) for i in (0, 2, 4)]
    comps = [int(c) if c in (0, 1) else c for c in comps]
    return OrderedDict(colorSpace="srgb", components=comps, hex="#" + h)


def number(text):
    f = float(text)
    return int(f) if f == int(f) else f


def dimension(text):
    if text == "0":
        return OrderedDict(value=0, unit="px")
    m = re.fullmatch(r"(-?\d*\.?\d+)(px|rem)", text)
    if not m:
        raise ValueError("not a DTCG dimension (px or rem only): %r" % text)
    return OrderedDict(value=number(m.group(1)), unit=m.group(2))


def duration(text):
    m = re.fullmatch(r"(\d*\.?\d+)(ms|s)", text)
    assert m, text
    return OrderedDict(value=number(m.group(1)), unit=m.group(2))


def cubic_bezier(text):
    m = re.fullmatch(r"cubic-bezier\(([^)]+)\)", text)
    assert m, text
    pts = [number(p.strip()) for p in m.group(1).split(",")]
    assert len(pts) == 4 and 0 <= pts[0] <= 1 and 0 <= pts[2] <= 1, text
    return pts


def shadow(text):
    layers = []
    for part in re.findall(r"[^,(]+\([^)]*\)", text):
        m = re.fullmatch(r"\s*(\S+) (\S+) (\S+) rgba\((\d+), (\d+), (\d+), ([\d.]+)\)", part)
        assert m, part
        x, y, blur, r, g, b, a = m.groups()
        col = OrderedDict(colorSpace="srgb", components=[round(int(c) / 255, 6) if int(c) not in (0, 255) else int(c) // 255 for c in (r, g, b)], alpha=float(a))
        layers.append(OrderedDict(color=col, offsetX=dimension(x), offsetY=dimension(y), blur=dimension(blur), spread=dimension("0")))
    assert layers, text
    return layers


def font_family(stack):
    return [p.strip().strip('"') for p in stack.split(",")]


# ── structure ────────────────────────────────────────────────────────────────
def put(tree, path, token):
    node = tree
    for key in path[:-1]:
        node = node.setdefault(key, OrderedDict())
        assert "$value" not in node, path
    assert path[-1] not in node, path
    node[path[-1]] = token


def nested_paths(names):
    """Flat names -> paths. 'bg' with 'bg-subtle' beside it becomes ['bg', '$root']."""
    heads = {}
    for n in names:
        heads.setdefault(n.split("-", 1)[0], []).append(n)
    paths = {}
    for n in names:
        head, _, tail = n.partition("-")
        if not tail:
            paths[n] = [head, "$root"] if len(heads[head]) > 1 else [head]
        else:
            paths[n] = [head, tail]
    return paths


def flat_name(path):
    parts = [p for p in path if p != "$root"]
    if parts[0] in ("color", "text"):
        parts = parts[1:]
    return "-".join(parts)


def token(value, usage=None, ext=None):
    t = OrderedDict()
    t["$value"] = value
    if usage:
        t["$description"] = usage
    if ext:
        t["$extensions"] = OrderedDict([(EXT, ext)])
    return t


def main():
    tok = load()
    ths = themes(tok)
    first = ths[0]
    colors = tok["color"]["tokens"]
    cpaths = {n: ["color"] + p for n, p in nested_paths([c["name"] for c in colors]).items()}

    def alias(ref):
        assert ref.startswith("{") and ref[1:-1] in cpaths, ref
        return "{%s}" % ".".join(cpaths[ref[1:-1]])

    base = OrderedDict()
    base["$schema"] = FORMAT_SCHEMA
    base["$description"] = "%s: primitives and theme-independent tokens. Generated from design-system/project/tokens.json by scripts/export_dtcg.py; do not edit by hand." % tok["name"]
    base["$extensions"] = OrderedDict([(EXT, OrderedDict(fonts=tok["type"]["fonts"], note="Font files are self-hosted from design-system/project/fonts. DTCG has no font-file type yet, so they are listed here."))])
    theme_files = OrderedDict()
    for th in ths:
        t = OrderedDict()
        t["$schema"] = FORMAT_SCHEMA
        t["$description"] = "%s: color roles and shadows for the %s theme. Generated; do not edit by hand." % (tok["name"], th)
        theme_files[th] = t

    exported = []

    # color: primitives go to base, roles to each theme
    base["color"] = OrderedDict([("$type", "color")])
    for th in ths:
        theme_files[th]["color"] = OrderedDict([("$type", "color")])
    for c in colors:
        path = cpaths[c["name"]]
        if isinstance(c["value"], str):
            put(base, path, token(color(c["value"]), c.get("usage")))
        else:
            for th in ths:
                v = c["value"].get(th, c["value"][first])
                put(theme_files[th], path, token(alias(v) if v.startswith("{") else color(v), c.get("usage")))
        exported.append(c["name"])

    # shadows differ per theme
    for th in ths:
        theme_files[th]["shadow"] = OrderedDict([("$type", "shadow")])
        for s in tok["shadow"]["tokens"]:
            put(theme_files[th], s["name"].split("-", 1), token(shadow(s["value"].get(th, s["value"][first])), s.get("usage")))
    exported += [s["name"] for s in tok["shadow"]["tokens"]]

    # the simple scales: the first word of a token's name is its group, and the group decides the type
    GROUPS = {
        "space": ("dimension", dimension), "radius": ("dimension", dimension), "size": ("dimension", dimension),
        "border-width": ("dimension", dimension), "focus": ("dimension", dimension), "breakpoint": ("dimension", dimension),
        "duration": ("duration", duration), "ease": ("cubicBezier", cubic_bezier), "z": ("number", number),
    }
    for family in ("spacing", "radius", "size", "border", "transition", "zIndex", "breakpoint"):
        for t in tok[family]["tokens"]:
            name = t["name"]
            # border-width-thin keeps its hyphenated group name so the path still joins back to the token name
            path = ["border-width", name[len("border-width-"):]] if name.startswith("border-width-") else name.split("-")
            group_type, convert = GROUPS[path[0]]
            if path[0] not in base:
                base[path[0]] = OrderedDict([("$type", group_type)])
            if t["value"].endswith("ch"):
                # DTCG dimensions are px or rem only, so a measure in ch is exported as a bare number with its unit beside it
                put(base, path, OrderedDict([("$type", "number"), ("$value", number(t["value"][:-2])), ("$description", t.get("usage")),
                                             ("$extensions", OrderedDict([(EXT, OrderedDict(unit="ch", css=t["value"]))]))]))
            else:
                put(base, path, token(convert(t["value"]), t.get("usage")))
            exported.append(name)

    # type: families, then each text style as a typography token
    base["font"] = OrderedDict(family=OrderedDict([("$type", "fontFamily")]))
    for key, stack in tok["type"]["families"].items():
        base["font"]["family"][key] = token(font_family(stack))
    styles = [(g, s) for g in tok["type"]["groups"] for s in g["styles"]]
    spaths = nested_paths([s["name"] for _, s in styles])
    base["text"] = OrderedDict([("$type", "typography")])
    for g, s in styles:
        size = dimension(s["fontSize"])
        assert size["unit"] == "rem", s
        ls_raw = s.get("letterSpacing", "0")
        ext = OrderedDict()
        if ls_raw.endswith("em") and not ls_raw.endswith("rem"):
            # DTCG has no em: convert against this style's own size and keep the original
            ls = OrderedDict(value=round(float(ls_raw[:-2]) * size["value"], 5), unit="rem")
            ext["letterSpacing"] = ls_raw
        else:
            ls = OrderedDict(value=0, unit="rem") if ls_raw == "0" else dimension(ls_raw)
        if s.get("sample"):
            ext["sample"] = s["sample"]
        value = OrderedDict(fontFamily="{font.family.%s}" % s.get("family", g["family"]), fontSize=size,
                            fontWeight=s["fontWeight"], letterSpacing=ls, lineHeight=s["lineHeight"])
        put(base, ["text"] + spaths[s["name"]], token(value, s.get("usage"), ext or None))

    # every exported path joins back to the token name it came from
    def walk(node, path, found):
        for k, v in node.items():
            if k.startswith("$") and k != "$root":
                continue
            if isinstance(v, dict) and "$value" in v:
                found.append(path + [k])
            elif isinstance(v, dict):
                walk(v, path + [k], found)
    found = []
    walk(base, [], found)
    walk(theme_files[first], [], found)
    back = sorted(flat_name(p) for p in found if p[0] not in ("font", "text"))
    assert back == sorted(exported), sorted(set(back) ^ set(exported))
    assert sorted(flat_name(p) for p in found if p[0] == "text") == sorted(s["name"] for _, s in styles)

    resolver = OrderedDict()
    resolver["$schema"] = RESOLVER_SCHEMA
    resolver["name"] = tok["name"]
    resolver["version"] = "2025.10"
    resolver["description"] = "Base tokens, then one theme. Generated by scripts/export_dtcg.py."
    resolver["sets"] = OrderedDict(base=OrderedDict(description="Primitives and theme-independent tokens.", sources=[{"$ref": "base.tokens.json"}]))
    resolver["modifiers"] = OrderedDict(theme=OrderedDict(
        description="Color roles and shadows. Matches data-theme on the page.",
        contexts=OrderedDict((th, [{"$ref": "theme-%s.tokens.json" % th}]) for th in ths),
        default=first))
    resolver["resolutionOrder"] = [{"$ref": "#/sets/base"}, {"$ref": "#/modifiers/theme"}]

    os.makedirs(OUT, exist_ok=True)

    def write(name, data):
        with open(os.path.join(OUT, name), "w", encoding="utf-8") as f:
            json.dump(data, f, indent=2, ensure_ascii=False)
            f.write("\n")

    write("base.tokens.json", base)
    for th in ths:
        write("theme-%s.tokens.json" % th, theme_files[th])
    write("stem-cell.resolver.json", resolver)
    print("exported %d tokens and %d text styles to tokens/ (%s)" % (len(exported), len(styles), ", ".join(ths)))
    return 0


if __name__ == "__main__":
    sys.exit(main())
