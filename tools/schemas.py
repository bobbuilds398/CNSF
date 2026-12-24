"""Transforme les blocs de schéma des fiches en SVG ou en HTML.

Un bloc commence par ```type et finit par ```. La syntaxe de chaque type est décrite dans
tools/SCHEMAS.md. Un texte trop large pour sa place provoque une erreur : rien ne déborde.
"""
import html
import math
import re

W = 344  # largeur du dessin, en unités SVG : celle d'un téléphone


class SchemaError(ValueError):
    pass


def text_width(s, size=12.5, bold=False):
    """Largeur approchée d'un texte, volontairement un peu large."""
    total = sum(.3 if c in "iljtf.,:;'|!()[] I" else .9 if c in "mwMW@—" else .68 if c.isupper() else .55 for c in s)
    return total * size * (1.06 if bold else 1)


def text(x, y, s, cls="", anchor="middle"):
    return f'<text x="{x:.1f}" y="{y:.1f}" text-anchor="{anchor}" class="{cls}">{html.escape(s, quote=False)}</text>'


def lines_of(s):
    return [p.strip() for p in s.split(" / ")]


def block(x, y, s, cls="", anchor="middle", step=14):
    """Texte sur une ou plusieurs lignes, centré verticalement sur y."""
    ls = lines_of(s)
    y0 = y - (len(ls) - 1) * step / 2 + 4
    return "".join(text(x, y0 + i * step, l, cls, anchor) for i, l in enumerate(ls))


def width_of(s, size=12.5, bold=False):
    return max(text_width(l, size, bold) for l in lines_of(s))


def fit(s, room, where, size=12.5, bold=False):
    if width_of(s, size, bold) > room:
        raise SchemaError(f"texte trop large dans « {where} » : « {s} » ({width_of(s, size, bold):.0f} pour {room:.0f})")


def line(x1, y1, x2, y2, cls="ln"):
    return f'<line x1="{x1:.1f}" y1="{y1:.1f}" x2="{x2:.1f}" y2="{y2:.1f}" class="{cls}"/>'


def rect(x, y, w, h, cls, r=6):
    return f'<rect x="{x:.1f}" y="{y:.1f}" width="{w:.1f}" height="{h:.1f}" rx="{r}" class="{cls}"/>'


def head(x, y, angle, cls="tip", size=9):
    pts = [(x, y)] + [(x - size * math.cos(angle + d), y - size * math.sin(angle + d)) for d in (.42, -.42)]
    return f'<polygon points="{" ".join(f"{a:.1f},{b:.1f}" for a, b in pts)}" class="{cls}"/>'


def arrow(x1, y1, x2, y2, cls="c1", tip="d1"):
    a = math.atan2(y2 - y1, x2 - x1)
    return line(x1, y1, x2 - 6 * math.cos(a), y2 - 6 * math.sin(a), cls) + head(x2, y2, a, tip)


def cross(x, y):
    return line(x - 6, y - 6, x + 6, y + 6, "ko") + line(x - 6, y + 6, x + 6, y - 6, "ko")


def badge(x, y, n):
    return f'<circle cx="{x:.1f}" cy="{y:.1f}" r="8.5" class="num"/>' + text(x, y + 4, str(n), "inv s2")


def svg(title, height, body, top=0):
    return (f'<svg viewBox="0 {top:.0f} {W} {height - top:.0f}" role="img" aria-label="{html.escape(title)}">{body}</svg>')


def figure(title, drawing, steps, inline):
    """Schéma, avec sa légende. S'il y a des explications, il se lit étape par étape."""
    cap = f"<figcaption>{inline(title)}</figcaption>"
    if not any(steps):
        return f"<figure>{drawing}{cap}</figure>"
    items = "".join(f'<li data-s="{i}">{inline(s)}</li>' for i, s in enumerate(steps, 1))
    return f'<figure class="pas" data-n="{len(steps)}">{cap}{drawing}<ol class="pas-txt">{items}</ol></figure>'


def parse(src, kind):
    """Sépare le titre, les options « clé: valeur » connues et les lignes de contenu."""
    opts, rows = {}, []
    for raw in src.strip("\n").splitlines():
        m = re.match(r"(titre|acteurs|hauteur|pente|pas|x|y|axe)\s*:\s*(.+)$", raw)
        if m and m[1] not in opts:
            opts[m[1]] = m[2].strip()
        elif raw.strip():
            rows.append(raw.rstrip())
    if "titre" not in opts:
        raise SchemaError(f"bloc {kind} sans « titre: »")
    return opts, rows


def split_note(s):
    a, _, b = s.partition(" :: ")
    return a.strip(), b.strip()


ARROWS = {">": ("c1", "d1"), "!>": ("ko", "kof"), "~>": ("mu", "muf"), "x>": ("ko", "kof")}


def echange(src, inline):
    opts, rows = parse(src, "echange")
    title = opts["titre"]
    actors = [a.strip() for a in opts["acteurs"].split("|")]
    slope = float(opts.get("pente", 0))
    n = len(actors)
    margin = 48 if n < 4 else 36
    gap = (W - 2 * margin) / (n - 1)
    pos = {}
    out, body, steps = "", "", []
    for i, a in enumerate(actors):
        x = margin + i * gap
        pos[a.replace(" / ", " ")] = x
        fit(a, min(gap - 3, 2 * margin - 4), title, 12, True)
        w = min(max(width_of(a, 12, True) + 10, 40), gap - 2, 2 * margin - 2)
        body += rect(x - w / 2, 4, w, 34, "soft") + block(x, 21, a, "b s2", step=13)
    y = 58
    for raw in rows:
        content, note = split_note(raw)
        m = re.match(r"(.+?)\s+(x>|!>|~>|>)\s+(.+?)\s*:\s+(.+)$", content)
        if content.startswith("---"):
            label = content.strip("- ")
            out += line(4, y - 6, W - 4, y - 6, "grid") + text(W / 2, y + 8, label, "s halo")
            y += 24
            continue
        num = len(steps) + 1
        if m:
            a, kind, b, label = m[1].strip(), m[2], m[3].strip(), m[4]
            if a not in pos or b not in pos:
                raise SchemaError(f"acteur inconnu dans « {title} » : {content}")
            fit(label, W - 8, title)
            xa, xb = pos[a], pos[b]
            d = 1 if xb > xa else -1
            nl = len(lines_of(label))
            half = width_of(label) / 2
            # Le libellé évite la pastille du numéro, puis reste dans le cadre.
            cx = min(max((xa + xb) / 2 + d * 5, half + 3), W - half - 3)
            y += (nl - 1) * 14
            ya, yb = y + 12, y + 12 + slope
            cls, tip = ARROWS[kind]
            g = block(cx, y - (nl - 1) * 7 + slope / 2 - (6 if slope else 0), label, "halo")
            if kind == "x>":
                xm, ym = xa + (xb - xa) * .62, ya + (yb - ya) * .62
                g += line(xa + d * 9, ya, xm, ym, cls) + cross(xm, ym)
            else:
                g += arrow(xa + d * 9, ya, xb - d * 2, yb, cls, tip)
            g += badge(xa, ya, num)
            y += 36 + slope
        else:
            m = re.match(r"(.+?)\s+=\s+(.+)$", content)
            if not m or m[1].strip() not in pos:
                raise SchemaError(f"ligne non comprise dans « {title} » : {content}")
            label = m[2]
            fit(label, W - 40, title)
            w = width_of(label) + 28
            h = 14 * len(lines_of(label)) + 10
            x = min(max(pos[m[1].strip()], w / 2 + 14), W - w / 2 - 3)
            g = rect(x - w / 2, y - 6, w, h, "fond") + rect(x - w / 2, y - 6, w, h, "cadre") + block(x + 3, y - 6 + h / 2, label)
            g += badge(x - w / 2, y - 6 + h / 2, num)
            y += h + 18
        out += f'<g data-s="{num}">{g}</g>'
        steps.append(note)
    lifelines = "".join(line(x, 38, x, y - 10, "vie") for x in pos.values())
    return figure(title, svg(title, y - 4, body + lifelines + out), steps, inline)


PICTOS = {"pc", "serveur", "routeur", "commutateur", "parefeu", "attaquant", "antenne"}


def icon(kind, x, y, label, title):
    """Dessine un nœud. Renvoie le dessin et sa demi-taille (rx, ry)."""
    if kind == "rond":
        fit(label, 30, title, 12.5, True)
        return f'<circle cx="{x:.1f}" cy="{y:.1f}" r="17" class="node"/>' + text(x, y + 4.5, label, "b"), 17, 17
    if kind in ("boite", "boite!", "boite~", "etat"):
        w = max(width_of(label, 12.5, True) + 14, 34)
        h = 14 * len(lines_of(label)) + 14
        cls = {"boite": "box", "boite!": "hot", "boite~": "soft", "etat": "node"}[kind]
        return (rect(x - w / 2, y - h / 2, w, h, cls, 14 if kind == "etat" else 6)
                + block(x, y, label, "inv" if kind == "boite!" else "b")), w / 2, h / 2
    if kind == "nuage":
        w = max(width_of(label, 12.5, True) / 2 + 16, 40)
        h = 10 + 9 * len(lines_of(label)) + 4
        return f'<ellipse cx="{x:.1f}" cy="{y:.1f}" rx="{w:.1f}" ry="{h}" class="zone2"/>' + block(x, y, label, "b"), w, h
    g = {
        "pc": rect(x - 15, y - 13, 30, 20, "node", 3) + line(x - 8, y + 12, x + 8, y + 12, "c1") + line(x, y + 7, x, y + 12, "c1"),
        "serveur": rect(x - 11, y - 16, 22, 32, "node", 3) + "".join(line(x - 6, y + d, x + 6, y + d, "c1") for d in (-9, -2, 5)),
        "routeur": f'<circle cx="{x:.1f}" cy="{y:.1f}" r="16" class="hot"/>'
                   + "".join(line(x + 3 * dx, y + 3 * dy, x + 10 * dx, y + 10 * dy, "invl")
                             + head(x + 12 * dx, y + 12 * dy, math.atan2(dy, dx), "invf", 6)
                             for dx, dy in ((1, 0), (-1, 0), (0, 1), (0, -1))),
        "commutateur": rect(x - 19, y - 12, 38, 24, "hot", 4) + line(x - 12, y - 4, x + 8, y - 4, "invl")
                       + head(x + 13, y - 4, 0, "invf", 6) + line(x - 8, y + 4, x + 12, y + 4, "invl") + head(x - 13, y + 4, math.pi, "invf", 6),
        "parefeu": rect(x - 14, y - 16, 28, 32, "warn", 2) + "".join(line(x - 14, y + d, x + 14, y + d, "invl") for d in (-8, 0, 8))
                   + "".join(line(x + dx, y + a, x + dx, y + a + 8, "invl") for dx, a in ((-5, -16), (5, -8), (-5, 0), (5, 8))),
        "attaquant": f'<circle cx="{x:.1f}" cy="{y:.1f}" r="16" class="kof"/>' + text(x, y + 6, "!", "inv big"),
        "antenne": line(x, y - 6, x, y + 15, "c1") + f'<circle cx="{x:.1f}" cy="{y - 7:.1f}" r="4" class="d1"/>'
                   + "".join(f'<path d="M{x + s * r:.1f} {y - 7 - r:.1f} A{r * 1.4:.1f} {r * 1.4:.1f} 0 0 {1 if s > 0 else 0} {x + s * r:.1f} {y - 7 + r:.1f}" class="c1"/>'
                             for r in (7, 11) for s in (1, -1)),
    }.get(kind)
    if g is None:
        raise SchemaError(f"type de nœud inconnu « {kind} » dans « {title} »")
    ls = lines_of(label) if label else []
    g += "".join(text(x, y + 30 + i * 13, l, "s2 b halo" if i == 0 else "s halo") for i, l in enumerate(ls))
    return g, 19, 18


def reseau(src, inline):
    opts, rows = parse(src, "reseau")
    title = opts["titre"]
    nodes, zones, links, steps = {}, [], [], []
    for raw in rows:
        content, note = split_note(raw)
        if m := re.match(r"\*\s+(\S+)\s+(\S+)\s+([\d.]+)\s+([\d.]+)\s*(.*)$", content):
            nodes[m[1]] = (m[2], float(m[3]), float(m[4]), m[5].strip())
        elif m := re.match(r"zone\s+([\d.-]+)\s+([\d.-]+)\s+([\d.-]+)\s+([\d.-]+)\s*(.*)$", content):
            zones.append((*map(float, m.groups()[:4]), m[5]))
        elif m := re.match(r"[ée]tape\s*(!)?\s*(.*?)\s*(?::\s+(.*))?$", content):
            steps.append(([p.strip() for p in m[2].split(">")] if m[2] else [], m[3] or "", bool(m[1]), note))
        elif m := re.match(r"(\S+)\s+(-|=|>|!>|~>|~|x-)\s+(\S+?)(?:\s*:\s+(.*))?$", content):
            links.append((m[1], m[2], m[3], m[4] or ""))
        else:
            raise SchemaError(f"ligne non comprise dans « {title} » : {content}")
    maxc = max((n[1] for n in nodes.values()), default=1) or 1
    unit = float(opts.get("hauteur", 78))
    X = lambda c: 44 + c * (W - 88) / maxc
    Y = lambda r: 30 + r * unit
    size, drawn = {}, ""
    for k, (kind, c, r, label) in nodes.items():
        g, rx, ry = icon(kind, X(c), Y(r), label, title)
        size[k] = (X(c), Y(r), rx, ry)
        w = max(rx, width_of(label, 11.5, True) / 2) if label else rx
        if X(c) - w < 0 or X(c) + w > W:
            raise SchemaError(f"nœud « {label} » trop large au bord dans « {title} »")
        drawn += g

    def edge(a, b, shift=0.0):
        for k in (a, b):
            if k not in size:
                raise SchemaError(f"nœud inconnu « {k} » dans « {title} »")
        (xa, ya, rxa, rya), (xb, yb, rxb, ryb) = size[a], size[b]
        t = math.atan2(yb - ya, xb - xa)
        ox, oy = -math.sin(t) * shift, math.cos(t) * shift

        def cut(k, rx, ry, down):
            # Vers le bas, le trait commence sous le nom de la machine.
            if down > .5 and nodes[k][0] in PICTOS and nodes[k][3]:
                ry += 5 + 13 * len(lines_of(nodes[k][3]))
            c, s = abs(math.cos(t)) or 1e-9, abs(math.sin(t)) or 1e-9
            return min(rx / c, ry / s) + 3
        ca, cb = cut(a, rxa, rya, math.sin(t)), cut(b, rxb, ryb, -math.sin(t))
        return (xa + ox + ca * math.cos(t), ya + oy + ca * math.sin(t), xb + ox - cb * math.cos(t), yb + oy - cb * math.sin(t))

    def tag(x1, y1, x2, y2, label, cls="halo", at=.5):
        if not label:
            return ""
        t = math.atan2(y2 - y1, x2 - x1)
        mx, my = x1 + (x2 - x1) * at, y1 + (y2 - y1) * at
        sin, cos = abs(math.sin(t)), abs(math.cos(t))
        half, tall = width_of(label, bold="b" in cls.split()) / 2, (8 if "b" in cls.split() else 6) + 7 * (len(lines_of(label)) - 1)
        dx = dy = 0
        if sin < .4:  # lien presque plat : libellé au-dessus, assez haut pour ne pas couper le trait
            dy = -(tall + 4 + half * sin / cos)
        else:  # lien penché : libellé à côté, du côté où il ne coupe pas le trait
            side = 1 if sin > .95 or math.cos(t) * math.sin(t) <= 0 else -1
            dx = side * (half + (tall * cos + 5) / sin)
        x = min(max(mx + dx, half + 2), W - half - 2)
        return block(x, my + dy, label, cls)

    pairs = {(a, b) for a, k, b, _ in links if k.endswith(">")}
    under = ""
    for a, k, b, label in links:
        twin = k.endswith(">") and (b, a) in pairs
        p = edge(a, b, 7 if twin else 0)
        if k in ARROWS:
            under += arrow(*p, *ARROWS[k])
        else:
            under += line(*p, {"-": "ln", "=": "c1", "~": "mu", "x-": "mu"}[k])
            if k == "x-":
                under += cross((p[0] + p[2]) / 2, (p[1] + p[3]) / 2)
        if twin and label:
            # Deux flèches opposées : chaque libellé reste de son côté.
            t = math.atan2(p[3] - p[1], p[2] - p[0])
            mx, my = (p[0] + p[2]) / 2 - math.sin(t) * 11, (p[1] + p[3]) / 2 + math.cos(t) * 11
            if abs(math.sin(t)) > .35:
                mx += math.copysign(width_of(label) / 2, -math.sin(t))
            half = width_of(label) / 2
            under += block(min(max(mx, half + 2), W - half - 2), my, label, "halo")
        else:
            under += tag(*p, label)
    back = ""
    for c1, r1, c2, r2, label in zones:
        x1, x2 = max(X(c1), 3), min(X(c2), W - 3)
        back += rect(x1, Y(r1), x2 - x1, Y(r2) - Y(r1), "zone", 10) + rect(x1, Y(r1), x2 - x1, Y(r2) - Y(r1), "cadre", 10)
        if label:
            back += text(x1 + 8, Y(r1) + 15, label, "s2 b", "start")
    over, ceiling = "", min([0] + [Y(z[1]) - 2 for z in zones])
    for i, (path, label, bad, _) in enumerate(steps, 1):
        g = ""
        for j, (a, b) in enumerate(zip(path, path[1:])):
            p = edge(a, b)
            g += arrow(*p, "ko big" if bad else "c1 big", "kof" if bad else "d1")
            if j == 0:
                g += tag(*p, label, "halo b")
        if len(path) == 1:
            x, y, rx, ry = size[path[0]]
            kind, _, _, name = nodes[path[0]]
            down = 0
            if kind in PICTOS and name:  # le cadre entoure aussi le nom de la machine
                rx, down = max(rx, width_of(name, 11.5, True) / 2), 5 + 13 * len(lines_of(name))
            x1, x2 = max(x - rx - 5, 2), min(x + rx + 5, W - 2)
            g += rect(x1, y - ry - 5, x2 - x1, 2 * ry + 10 + down, "ko big" if bad else "c1 big", 10)
            ceiling = min(ceiling, y - ry - 7)
            if label:
                half = width_of(label, bold=True) / 2
                ceiling = min(ceiling, y - ry - 24 - 7 * (len(lines_of(label)) - 1))
                g += block(min(max(x, half + 2), W - half - 2), y - ry - 14, label, "halo b")
        over += f'<g data-s="{i}" class="seul">{g}</g>'
    bottom = max([y + ry + (14 + 13 * len(lines_of(nodes[k][3])) if nodes[k][0] in PICTOS and nodes[k][3] else 0)
                  for k, (x, y, rx, ry) in size.items()] + [Y(z[3]) for z in zones]) + 8
    return figure(title, svg(title, bottom, back + under + drawn + over, ceiling), [s[3] for s in steps], inline)


def cell_flags(s):
    s = s.strip()
    # Le « x » d'erreur est séparé par une espace : « deux » n'en porte pas.
    flag = r"([!~_]|(?<=[\s}])x)?"
    m = re.match(rf"(.*?)\s*{flag}\s*(?:\{{([\d.]+)\}})?\s*{flag}$", s)
    return m[1].strip(), float(m[3]) if m[3] else 1.0, m[2] or m[4] or ""


CELL = {"!": ("hot", "inv"), "~": ("soft", ""), "_": ("vide", "s2"), "x": ("kof", "inv"), "": ("box", "")}


def champs(src, inline):
    """Rangées de cases : trames, en-têtes, fenêtres, tampons."""
    opts, rows = parse(src, "champs")
    title, y, body, steps = opts["titre"], 4, "", []
    for raw in rows:
        content, note = split_note(raw)
        label, _, cells = content.partition(" : ") if " : " in content else ("", "", content)
        g = ""
        if label:
            fit(label, W - 8, title, 12, True)
            g += text(4, y + 12, label.strip(), "s2 b", "start")
            y += 18
        parts = [cell_flags(c) for c in cells.split("|")]
        total, x = sum(p[1] for p in parts), 3.0
        h = 14 * max(len(lines_of(p[0])) for p in parts) + 14
        for t, weight, flag in parts:
            w = (W - 6) * weight / total
            box, cls = CELL[flag]
            fit(t, w - 3, title)
            g += rect(x + 1, y, w - 2, h, box, 4) + block(x + w / 2, y + h / 2, t, cls)
            x += w
        y += h + 10
        steps.append(note)
        body += f'<g data-s="{len(steps)}">{g}</g>'
    return figure(title, svg(title, y, body), steps, inline)


def temps(src, inline):
    """Une ligne de temps par machine : trames, collisions, attentes."""
    opts, rows = parse(src, "temps")
    title = opts["titre"]
    m = re.match(r"([\d.]+)\s*\.\.\s*([\d.]+)\s*(.*)$", opts.get("axe", ""))
    if not m:
        raise SchemaError(f"« axe: début..fin unité » absent dans « {title} »")
    lo, hi, unit = float(m[1]), float(m[2]), m[3]
    tracks, zones = [], []
    for raw in rows:
        content, note = split_note(raw)
        if z := re.match(r"zone\s+([\d.]+)-([\d.]+)\s*(.*)$", content):
            zones.append((float(z[1]), float(z[2]), z[3]))
            continue
        name, _, items = content.partition(" : ")
        tracks.append((name.strip(), items, note))
    left = max(text_width(t[0], 12, True) for t in tracks) + 12
    X = lambda t: left + (t - lo) * (W - 8 - left) / (hi - lo)
    top = 22 if any(z[2] for z in zones) else 6
    body, back, steps, y = "", "", [], top
    for name, items, note in tracks:
        g = text(4, y + 20, name, "s2 b", "start") + line(left, y + 32, W - 4, y + 32, "ln")
        for item in filter(None, (i.strip() for i in items.split("|"))):
            t = re.match(r"([\d.]+)-([\d.]+)\s*(.*)$", item)
            if not t:
                raise SchemaError(f"créneau non compris dans « {title} » : {item}")
            label, _, flag = cell_flags(t[3])
            x1, x2 = X(float(t[1])), X(float(t[2]))
            box, cls = CELL[flag]
            if label:
                fit(label, x2 - x1 - 1, title, 11.5)
            g += rect(x1, y + 4, x2 - x1, 28, box, 3) + (block((x1 + x2) / 2, y + 18, label, cls + " s2", step=12) if label else "")
        steps.append(note)
        body += f'<g data-s="{len(steps)}">{g}</g>'
        y += 44
    for a, b, label in zones:
        fit(label, W - 8, title, 11.5)
        half = text_width(label, 11.5) / 2
        back += rect(X(a), top - 2, X(b) - X(a), y - top - 6, "zone", 4) + rect(X(a), top - 2, X(b) - X(a), y - top - 6, "cadre", 4)
        back += text(min(max((X(a) + X(b)) / 2, half + 2), W - half - 2), 14, label, "s2 b")
    span = hi - lo
    step = next(s for s in (1, 2, 5, 10, 20, 50, 100, 200, 500, 1000) if span / s <= 10)
    k = math.ceil(lo / step) * step
    while k <= hi:
        body += line(X(k), y - 6, X(k), y - 1, "ln") + text(X(k), y + 11, f"{k:g}", "s")
        k += step
    body += text(W / 2 + left / 2, y + 27, unit, "s")
    return figure(title, svg(title, y + 34, back + body), steps, inline)


def courbe(src, inline):
    opts, rows = parse(src, "courbe")
    title = opts["titre"]
    axes = {}
    for k in "xy":
        m = re.match(r"([\d.]+)\s*\.\.\s*([\d.]+)\s*(.*)$", opts.get(k, ""))
        if not m:
            raise SchemaError(f"« {k}: début..fin nom » absent dans « {title} »")
        axes[k] = (float(m[1]), float(m[2]), m[3])
    (x0, x1, xn), (y0, y1, yn) = axes["x"], axes["y"]
    top, bottom, left = 26, 190, 36
    X = lambda v: left + (v - x0) * (W - 14 - left) / (x1 - x0)
    Y = lambda v: bottom - (v - y0) * (bottom - top) / (y1 - y0)
    nice = lambda span, n: next(s for e in range(-3, 6) for s in (10**e, 2 * 10**e, 5 * 10**e) if span / s <= n)
    g = text(4, 13, yn, "s", "start")
    v, s = y0, nice(y1 - y0, 5)
    while v <= y1 + 1e-9:
        g += line(left, Y(v), W - 14, Y(v), "grid") + text(left - 5, Y(v) + 4, f"{v:g}".replace(".", ","), "s", "end")
        v += s
    v, s = x0, float(opts.get("pas", 0)) or nice(x1 - x0, 8)
    while v <= x1 + 1e-9:
        g += text(X(v), bottom + 15, f"{v:g}".replace(".", ","), "s")
        v += s
    g += text((left + W) / 2, bottom + 31, xn, "s")
    colors, k, steps, marks, series = ["c1", "c2", "c3"], 0, [], "", []
    for raw in rows:
        content, note = split_note(raw)
        if m := re.match(r"serie\s+(.+?)\s+:\s+(.+)$", content):
            pts = m[2].split()
            pts = [tuple(map(float, p.split(","))) if "," in p else (x0 + i, float(p)) for i, p in enumerate(pts)]
            series.append(pts)
            d = "M" + "L".join(f"{X(a):.1f} {Y(b):.1f}" for a, b in pts)
            g += f'<path d="{d}" class="{colors[k % 3]}"/>'
            g += line(left + 4 + k * 100, bottom + 44, left + 22 + k * 100, bottom + 44, colors[k % 3])
            fit(m[1], 78, title, 11.5)
            g += text(left + 27 + k * 100, bottom + 48, m[1], "s2", "start")
            k += 1
        elif m := re.match(r"seuil\s+([\d.]+)\s*(.*)$", content):
            g += line(left, Y(float(m[1])), W - 14, Y(float(m[1])), "dash") + text(W - 16, Y(float(m[1])) - 5, m[2], "s halo", "end")
        elif m := re.match(r"repere\s+([\d.]+),([\d.]+)\s+(.+)$", content):
            steps.append(note)
            px, py = X(float(m[1])), Y(float(m[2]))
            half = width_of(m[3]) / 2
            here = (float(m[1]), float(m[2]))
            # Le point prend la couleur de sa courbe : la première qui y passe.
            owner = next((i for i, pts in enumerate(series) if here in pts), 1)
            fit(m[3], W - 10, title)
            up = py - 16 if py > top + 12 else py + 20
            marks += (f'<g data-s="{len(steps)}"><circle cx="{px:.1f}" cy="{py:.1f}" r="5" class="{("d1", "d2")[owner % 2]}"/>'
                      + block(min(max(px, half + 3), W - half - 3), up, m[3], "halo b") + "</g>")
        else:
            raise SchemaError(f"ligne non comprise dans « {title} » : {content}")
    return figure(title, svg(title, bottom + 56, g + marks), steps, inline)


def arbre(src, inline):
    """Arbre décrit par l'indentation (2 espaces par niveau)."""
    opts, rows = parse(src, "arbre")
    title = opts["titre"]
    items = []
    for raw in rows:
        content = raw
        depth = (len(content) - len(content.lstrip())) // 2
        name, _, flag = cell_flags(content)
        items.append([depth, name, flag, [], 0.0])
    stack, root = [], items[0]
    for it in items:
        stack = stack[:it[0]]
        if stack:
            stack[-1][3].append(it)
        stack.append(it)
    leaves = 0

    def place(it):
        nonlocal leaves
        for c in it[3]:
            place(c)
        if it[3]:
            it[4] = (it[3][0][4] + it[3][-1][4]) / 2
        else:
            it[4] = leaves
            leaves += 1
    place(root)
    slot = (W - 8) / leaves
    X = lambda it: 4 + (it[4] + .5) * slot
    Y = lambda it: 20 + it[0] * 54
    g = "".join(line(X(it), Y(it) + 13, X(c), Y(c) - 13, "ln") for it in items for c in it[3])
    for it in items:
        box, cls = CELL[it[2]]
        w = max(width_of(it[1], 12.5, True) + 12, 30)
        room = slot * (1 if not it[3] else 2)
        fit(it[1], room - 4, title)
        g += rect(X(it) - w / 2, Y(it) - 13, w, 26, box) + text(X(it), Y(it) + 4, it[1], cls or "b")
    return figure(title, svg(title, 20 + max(i[0] for i in items) * 54 + 20, g), [], inline)


def flux(src, inline):
    """Étapes l'une sous l'autre, en HTML : « Titre :: explication »."""
    opts, rows = parse(src, "flux")
    items = ""
    for raw in rows:
        t, note = split_note(raw.strip())
        items += f"<li><strong>{inline(t)}</strong>" + (f"<span>{inline(note)}</span>" if note else "") + "</li>"
    return f'<figure class="flux"><figcaption>{inline(opts["titre"])}</figcaption><ol>{items}</ol></figure>'


def chrono(src, inline):
    """Frise : « date : fait :: explication »."""
    opts, rows = parse(src, "chrono")
    items = ""
    for raw in rows:
        t, note = split_note(raw.strip())
        date, _, fact = t.partition(" : ")
        items += f"<li><b>{inline(date)}</b><div><strong>{inline(fact)}</strong>" + (f"<span>{inline(note)}</span>" if note else "") + "</div></li>"
    return f'<figure class="chrono"><figcaption>{inline(opts["titre"])}</figcaption><ol>{items}</ol></figure>'


def duel(src, inline):
    """Deux ou trois colonnes à comparer. « # Titre » ouvre une colonne, « - » ajoute un point."""
    opts, rows = parse(src, "duel")
    cols = []
    for raw in rows:
        raw = raw.strip()
        if raw.startswith("# "):
            cols.append((raw[2:], []))
        elif raw.startswith("- ") and cols:
            cols[-1][1].append(raw[2:])
        else:
            raise SchemaError(f"ligne non comprise dans « {opts['titre']} » : {raw}")
    body = "".join(f"<div><strong>{inline(t)}</strong><ul>{''.join(f'<li>{inline(p)}</li>' for p in ps)}</ul></div>" for t, ps in cols)
    return f'<figure class="duel"><figcaption>{inline(opts["titre"])}</figcaption><div class="cols">{body}</div></figure>'


KINDS = {f.__name__: f for f in (echange, reseau, champs, temps, courbe, arbre, flux, chrono, duel)}
NOTES = {"idee": "L'idée", "situation": "La situation", "analogie": "Pour se représenter", "exemple": "Exemple chiffré",
         "piege": "Le piège", "pourquoi": "Pourquoi ?"}


def render_blocks(text, markdown_block, inline):
    """Remplace les blocs de schéma et les encadrés. Renvoie le texte et le nombre de schémas."""
    count = 0

    def draw(m):
        nonlocal count
        count += 1
        return "\n" + KINDS[m[1]](m[2], inline) + "\n"

    def note(m):
        if m[1] not in NOTES:
            raise SchemaError(f"encadré inconnu « {m[1]} »")
        return (f'\n<aside class="note {m[1]}"><p class="note-t">{NOTES[m[1]]}</p>'
                + markdown_block(m[2]).replace("\n", " ") + "</aside>\n")

    text = re.sub(rf"^```({'|'.join(KINDS)})\n(.*?)^```$", draw, text, flags=re.M | re.S)
    text = re.sub(r"^:::(\w+)\n(.*?)^:::$", note, text, flags=re.M | re.S)
    return text, count
