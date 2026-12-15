#!/usr/bin/env python3
"""Check that the three hand-mirrored token representations agree.

tokens.json is the source. The Panda preset (components/src/theme/*.ts) and the token layer at the top of
components/bundle.css repeat its values by hand; nothing generates one from another yet. This script is the
only thing that catches drift between them. Exit 1 on any mismatch.

    python3 scripts/check_sync.py
"""
import os
import re
import sys

from stemcell_tokens import PROJECT, load


def read(rel):
    with open(os.path.join(PROJECT, rel), encoding="utf-8") as f:
        return f.read()


def main():
    tok = load()
    css = read("components/bundle.css")
    prim_ts = read("components/src/theme/tokens.ts")
    sem_ts = read("components/src/theme/semantic-tokens.ts")
    text_ts = read("components/src/theme/text-styles.ts")
    problems = []

    def panda_ref(alias):
        return "{colors.%s}" % alias[1:-1].replace("-", ".")

    scales_with_default = set()
    names = [c["name"] for c in tok["color"]["tokens"]]
    for n in names:
        if any(o.startswith(n + "-") for o in names):
            scales_with_default.add(n)

    for c in tok["color"]["tokens"]:
        n, v = c["name"], c["value"]
        m = re.search(r"--colors-%s: var\(--%s, ([^;]+)\);" % (re.escape(n), re.escape(n)), css)
        if not m:
            problems.append("bundle.css does not declare --colors-%s" % n)
            continue
        if isinstance(v, str):  # a primitive
            if m.group(1) != v:
                problems.append("bundle.css fallback for %s is %s, tokens.json has %s" % (n, m.group(1), v))
            key = "DEFAULT" if n in scales_with_default else n.split("-")[-1]
            if not re.search(r"\b%s: \{ value: '%s' \}" % (re.escape(key), re.escape(v)), prim_ts):
                problems.append("tokens.ts has no %s: { value: '%s' } for %s" % (key, v, n))
        else:  # a role with a value per theme
            want = "var(--colors-%s)" % v["light"][1:-1]
            if m.group(1) != want:
                problems.append("bundle.css fallback for %s is %s, tokens.json light is %s" % (n, m.group(1), v["light"]))
            frag = "value: { base: '%s', _dark: '%s' }" % (panda_ref(v["light"]), panda_ref(v["dark"]))
            head, _, tail = n.partition("-")
            key = "DEFAULT" if n in scales_with_default else (tail or head)
            if not re.search(r"\b%s: \{ %s" % (re.escape(key), re.escape(frag)), sem_ts):
                problems.append("semantic-tokens.ts disagrees with tokens.json on %s" % n)

    for key, stack in tok["type"]["families"].items():
        if "--fonts-%s: var(--font-%s, %s);" % (key, key, stack) not in css:
            problems.append("bundle.css font stack for %s differs from tokens.json" % key)
        if "%s: { value: '%s' }," % (key, stack) not in prim_ts:
            problems.append("tokens.ts font stack for %s differs from tokens.json" % key)

    for f in tok["type"]["fonts"]:
        if not os.path.isfile(os.path.join(PROJECT, f["file"])):
            problems.append("font file missing: %s" % f["file"])

    for s in tok["shadow"]["tokens"]:
        if s["value"]["light"] not in css:
            problems.append("bundle.css fallback for %s differs from tokens.json" % s["name"])
        if s["value"]["light"] not in sem_ts or s["value"]["dark"] not in sem_ts:
            problems.append("semantic-tokens.ts disagrees with tokens.json on %s" % s["name"])

    weight_names = {400: "regular", 500: "medium", 600: "semibold", 700: "bold"}
    for g in tok["type"]["groups"]:
        for s in g["styles"]:
            head, _, tail = s["name"].partition("-")
            key = "DEFAULT" if (not tail and any(o["name"].startswith(head + "-") for gg in tok["type"]["groups"] for o in gg["styles"])) else (tail or head)
            pat = r"\b%s: \{ description: .*fontFamily: '%s'.*fontWeight: '%s'" % (re.escape(key), s.get("family", g["family"]), weight_names[s["fontWeight"]])
            if not re.search(pat, text_ts):
                problems.append("text-styles.ts disagrees with tokens.json on the family or weight of %s" % s["name"])

    for fam, prefix, panda in (("spacing", "space", "spacing"), ("radius", "radius", "radii")):
        for t in tok[fam]["tokens"]:
            step = t["name"][len(prefix) + 1:]
            if "--%s-%s: var(--%s, %s);" % (panda, step, t["name"], t["value"]) not in css:
                problems.append("bundle.css fallback for %s differs from tokens.json" % t["name"])

    read_vars = set(re.findall(r"var\((--colors-[a-z0-9-]+)", css))
    declared = set(re.findall(r"^\s*(--colors-[a-z0-9-]+):", css, flags=re.M))
    for v in sorted(read_vars - declared):
        problems.append("bundle.css reads %s but never declares it" % v)

    if problems:
        print("\n".join(problems))
        print("\n%d mismatch(es)" % len(problems))
        return 1
    print("tokens.json, the Panda preset and bundle.css agree (%d colors, %d font stacks, %d text styles)" % (
        len(tok["color"]["tokens"]), len(tok["type"]["families"]), sum(len(g["styles"]) for g in tok["type"]["groups"])))
    return 0


if __name__ == "__main__":
    sys.exit(main())
