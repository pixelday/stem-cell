"""Shared helpers: load Stem Cell's tokens.json, resolve a color role per theme, compute WCAG 2 contrast.

tokens.json (design-system/project/tokens.json) is the file the Design System artifact reads.
Every script here treats it as the source and derives or checks the other representations from it.
"""
import json
import math
import os
from collections import OrderedDict

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
PROJECT = os.path.join(ROOT, "design-system", "project")
TOKENS = os.path.join(PROJECT, "tokens.json")


def load(path=TOKENS):
    with open(path, encoding="utf-8") as f:
        return json.load(f, object_pairs_hook=OrderedDict)


def themes(tok):
    return [t["id"] for t in tok["color"]["themes"]]


def color_index(tok):
    return OrderedDict((c["name"], c) for c in tok["color"]["tokens"])


def raw_value(token, theme, first_theme):
    """The token's own value in a theme: a hex string or an alias like '{neutral-100}'.

    A plain string belongs to every theme; a per-theme map falls back to the first theme.
    """
    v = token["value"]
    if isinstance(v, dict):
        return v.get(theme, v[first_theme])
    return v


def resolve(tok, name, theme, _depth=0):
    """Follow aliases until a literal color; returns the hex string."""
    if _depth > 16:
        raise ValueError("alias chain too deep at %s" % name)
    index = color_index(tok)
    if name not in index:
        raise KeyError("no color token named %s" % name)
    v = raw_value(index[name], theme, themes(tok)[0])
    if v.startswith("{") and v.endswith("}"):
        return resolve(tok, v[1:-1], theme, _depth + 1)
    return v


def _linear(channel):
    c = channel / 255
    return c / 12.92 if c <= 0.04045 else ((c + 0.055) / 1.055) ** 2.4


def luminance(hex_value):
    h = hex_value.lstrip("#")
    if len(h) != 6:
        raise ValueError("expected #rrggbb, got %s" % hex_value)
    r, g, b = (int(h[i:i + 2], 16) for i in (0, 2, 4))
    return 0.2126 * _linear(r) + 0.7152 * _linear(g) + 0.0722 * _linear(b)


def contrast(a, b):
    la, lb = luminance(a), luminance(b)
    hi, lo = max(la, lb), min(la, lb)
    return (hi + 0.05) / (lo + 0.05)


def floor2(x):
    """Round down to two decimals, so a reported ratio never overstates."""
    return math.floor(x * 100 + 1e-9) / 100
