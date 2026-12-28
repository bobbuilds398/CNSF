#!/usr/bin/env python3
"""Contrôle le contenu et génère data/questions.js et data/fiches.js.

Usage : python3 tools/build.py   (nécessite : pip install markdown)
- questions/*.json : les questions.
- fiches/<catégorie>--<NN>-<nom>.md : une fiche par sujet. « {{fig:nom}} » insère
  figures/nom.svg. Une fiche avancée commence par « <!-- avancé --> ». Dans « Questions types », « ? » ouvre une question, « ! » sa réponse.
- data/termes.json : termes à dire en anglais ou en français, avec leur traduction. Le contrôle
  refuse la forme française d'un terme anglais, sauf entre parenthèses.
- data/liens.json : la ou les fiches qui expliquent chaque sigle et chaque terme. Le contrôle
  refuse un sigle sans fiche, et une fiche qui ne contient pas le sigle.
- data/glossaire.js : seule source des développés. La fiche des acronymes en est tirée.
Le script s'arrête à la première série d'erreurs, sans rien écrire.
"""
import hashlib
import html
import json
import pathlib
import re
import sys

import schemas

ROOT = pathlib.Path(__file__).resolve().parent.parent
REQUIRED = {"id", "category", "theme", "question", "options", "answers",
            "explanation", "options_explanations", "source", "level", "fiche"}
# Le contenu parle du sujet, jamais du support dont il vient.
FORBIDDEN = re.compile(r"\b(cours|slides?|diapos?|diapositives?|vidéos?|polycopié|chapitre|professeur|support de|PDF)\b", re.I)
# Sigles compris sans développé : codes, types à une lettre, noms propres.
KNOWN = {"A", "AAAA", "NODATA", "NOERROR", "REFUSED", "AUTHORITY", "TXT", "IN", "N", "S", "G", "U", "F", "K", "M", "B", "C", "R", "P", "T",
         "D", "I", "II", "J", "L", "W", "V", "Y", "ALOHA", "ALOHANET", "Q", "H",
         "CA", "ISO",  # ISO est un nom (du grec isos), pas un sigle
         "HELLO", "HELO", "NOTIFY", "GET", "POST", "CLOSING", "CUBIC", "OK", "ANSWER", "WAIT", "CLOSE", "TIME", "LAST", "LISTEN", "SENT", "RCVD", "ESTABLISHED", "CLOSED",
         "ACM", "TOCS", "CACM", "SIGCOMM", "USENIX", "BIND", "RAND", "QUIC"}  # QUIC est un nom depuis la RFC 9000


def js_value(path):
    text = path.read_text(encoding="utf-8")
    return text[text.index("=") + 1:].strip().rstrip(";")


def load_glossary():
    return json.loads(js_value(ROOT / "data" / "glossaire.js"))


def letters_match(key, meaning, glossary):
    """Les lettres du sigle se retrouvent-elles, dans l'ordre, dans le développé ?"""
    it = iter(meaning.lower())
    return all(ch in it for ch in re.sub(r"[^a-z0-9]", "", key.lower()))


def unknown_acronyms(text, glossary, extra=()):
    text = re.sub(r"`[^`]*`|\{\{.*?\}\}|https?://\S+", " ", text)
    keys = sorted(glossary, key=len, reverse=True)
    for k in keys:
        text = re.sub(r"(?<![\w/])" + re.escape(k) + r"(?![\w/])", " ", text)
    found = set(re.findall(r"(?<![\w.])[A-Z][A-Z0-9]+(?![\w])", text))
    return {f for f in found if f not in KNOWN and f not in extra and not f.isdigit()}


TERMS = json.loads((ROOT / "data" / "termes.json").read_text(encoding="utf-8"))
FRENCH = [(t["terme"], re.compile(r"(?<!\w)(?:" + "|".join(t["refuse"]) + r")(?!\w)", re.I)) for t in TERMS["anglais"] if t["refuse"]]


def french_terms(text):
    """Termes à dire en anglais, trouvés en français ailleurs qu'entre parenthèses."""
    text = re.sub(r"(?m)^(\* \S+) commutateur ", r"\1 ", text)  # type d'icône des schémas
    text = re.sub(r"`[^`\n]*`|\([^()]*\)", " ", text)
    return [f"« {m[0]} » (dire « {english} »)" for english, rx in FRENCH for m in rx.finditer(text)]


LINKS = json.loads((ROOT / "data" / "liens.json").read_text(encoding="utf-8"))


def check_links(glossary, texts):
    """Chaque sigle et chaque terme mène à une fiche existante, qui en parle vraiment."""
    names = set(glossary) | {t["terme"] for t in TERMS["anglais"] + TERMS["francais"]}
    errors = [f"liens.json : « {n} » n'a pas de fiche" for n in sorted(names - {k for k, v in LINKS.items() if v})]
    errors += [f"liens.json : « {n} » est inconnu" for n in sorted(LINKS.keys() - names)]
    for name, ids in LINKS.items():
        rx = re.compile(r"(?<!\w)" + re.escape(name.split(",")[0]) + r"(?:s|es)?(?!\w)", 0 if name in glossary else re.I)
        for i in ids:
            if i not in texts:
                errors.append(f"liens.json : fiche « {i} » introuvable pour « {name} »")
            elif not rx.search(texts[i]):
                errors.append(f"liens.json : « {name} » n'apparaît pas dans {i}")
    return errors


def check_questions(questions, glossary, cats):
    errors, seen = [], set()
    for q in questions:
        def err(msg):
            errors.append(f"{q.get('id')} : {msg}")
        missing = REQUIRED - q.keys()
        if missing:
            err(f"champs manquants {missing}")
            continue
        n = len(q["options"])
        if q["id"] in seen:
            err("identifiant en double")
        seen.add(q["id"])
        if q["category"] not in cats:
            err("catégorie inconnue")
        if n != 4 or len(q["options_explanations"]) != n:
            err("il faut 4 propositions et 4 explications")
            continue
        if len(set(q["options"])) != n:
            err("propositions identiques")
        if not q["answers"] or len(q["answers"]) == n or any(not 0 <= a < n for a in q["answers"]):
            err("index de réponse invalide")
        for i, why in enumerate(q["options_explanations"]):
            if not why.startswith("Juste : " if i in q["answers"] else "Faux : "):
                err(f"l'explication {i} contredit la réponse")
        if q["level"] not in ("base", "avance"):
            err("niveau inconnu")
        if len(q["source"].strip()) < 6:
            err("source vide")
        everything = " ".join([q["question"], q["explanation"], *q["options"], *q["options_explanations"]])
        if FORBIDDEN.search(everything):
            err(f"mention interdite « {FORBIDDEN.search(everything).group(0)} »")
        wrong = [len(o) for i, o in enumerate(q["options"]) if i not in q["answers"]]
        right = [len(q["options"][i]) for i in q["answers"]]
        if max(right) > 1.25 * max(wrong) and max(right) - max(wrong) > 12:
            err(f"bonne réponse trop longue ({max(right)} contre {max(wrong)})")
        for found in french_terms(everything + " " + q["theme"]):
            err(f"terme français {found}")
        extra = set(q.get("glossary", {})) | set(q.get("no_expand", []))
        unknown = unknown_acronyms(everything + " " + q["source"], glossary, extra)
        if unknown:
            err(f"sigles absents du glossaire {sorted(unknown)}")
        if q["category"] != "acronymes":
            for k, meaning in glossary.items():
                if len(meaning) > 12 and meaning.lower() in everything.lower():
                    err(f"développé écrit en dur « {meaning} »")
    return errors


def render_fiche(text):
    import markdown

    def md(s):
        return markdown.markdown(s, extensions=["tables", "sane_lists"])

    def inline(s):
        return re.sub(r"^<p>(.*)</p>$", r"\1", markdown.markdown(s), flags=re.S)

    def figure(m):
        svg = (ROOT / "figures" / f"{m.group(1)}.svg").read_text(encoding="utf-8")
        return "<figure>" + svg.replace("\n", "") + "</figure>"

    def qa(m):
        q = markdown.markdown(m.group(1))[3:-4]
        return f"<details><summary>{q}</summary>{markdown.markdown(m.group(2))}</details>"

    text = re.sub(r"^\? (.+)\n! (.+)$", qa, text, flags=re.M)
    text, drawn = schemas.render_blocks(text, md, inline)
    drawn += len(re.findall(r"\{\{fig:", text))
    text = re.sub(r"\{\{fig:([\w-]+)\}\}", figure, text)
    page = markdown.markdown(text, extensions=["tables", "sane_lists", "fenced_code"])
    # Espaces insécables : pas de « ? » ni de guillemet seul en début ou en fin de ligne.
    return drawn, re.sub(r" (?=[?!:;»])|(?<=«) ", "\u00a0", page)


def load_fiches(glossary, cats, pattern="*.md"):
    fiches, errors = [], []
    for path in sorted((ROOT / "fiches").glob(pattern)):
        text = path.read_text(encoding="utf-8")
        section = path.stem.partition("--")[0]
        title = next((l[2:].strip() for l in text.splitlines() if l.startswith("# ")), None)
        if section not in cats or not title:
            errors.append(f"{path.name} : catégorie inconnue ou titre absent")
        if FORBIDDEN.search(text):
            errors.append(f"{path.name} : mention interdite « {FORBIDDEN.search(text).group(0)} »")
        if "## Questions types" not in text:
            errors.append(f"{path.name} : questions types absentes")
        errors += [f"{path.name} : terme français {found}" for found in dict.fromkeys(french_terms(text))]
        unknown = unknown_acronyms(text, glossary)
        if unknown:
            errors.append(f"{path.name} : sigles absents du glossaire {sorted(unknown)}")
        for k, meaning in glossary.items():
            if len(meaning) > 12 and meaning.lower() in text.lower():
                errors.append(f"{path.name} : développé écrit en dur « {meaning} »")
        level = "avance" if text.startswith("<!-- avancé -->") else "base"
        text = text.replace("<!-- avancé -->", "", 1)
        try:
            drawn, page = render_fiche(text)
        except schemas.SchemaError as e:
            errors.append(f"{path.name} : {e}")
            continue
        for need in ("## À retenir", ":::situation"):
            if need not in text:
                errors.append(f"{path.name} : « {need} » absent")
        if drawn < 2:
            errors.append(f"{path.name} : {drawn} schéma, il en faut au moins 2")
        fiches.append({"id": path.stem, "section": section, "title": title, "level": level, "html": page})
    if pattern == "*.md":
        errors += check_links(glossary, {f["id"]: (ROOT / "fiches" / f"{f['id']}.md").read_text(encoding="utf-8") for f in fiches})
    titles = {f["id"]: f["title"] for f in fiches}

    def links(term):
        """Liens vers les fiches qui expliquent ce terme. Le script de la page ouvre la fiche au bon endroit."""
        return "".join(f'<a class="vers" href="#{i}" data-terme="{html.escape(term)}">{html.escape(titles.get(i, i))}</a>'
                       for i in LINKS.get(term, []))
    rows = "".join(f"<tr><td><strong>{html.escape(k)}</strong></td><td>{html.escape(v)}{links(k)}</td></tr>"
                   for k, v in sorted(glossary.items(), key=lambda kv: kv[0].lower()))
    fiches.append({
        "id": "acronymes--01-liste", "section": "acronymes", "title": "Liste des acronymes", "level": "base",
        "html": "<h1>Liste des acronymes</h1><p>Chaque sigle, avec son sens dans sa langue d'origine. "
                "Les majuscules correspondent aux lettres du sigle. Le lien ouvre la fiche à l'endroit où le sigle est expliqué.</p>"
                f"<table class=\"no-acr\"><thead><tr><th>Sigle</th><th>Sens</th></tr></thead><tbody>{rows}</tbody></table>",
    })
    def table(head, lines):
        cells = lambda tag, row: "".join(f"<{tag}>{html.escape(c)}{links(row[0]) if n and tag == 'td' else ''}</{tag}>" for n, c in enumerate(row))
        return (f"<table class=\"no-acr\"><thead><tr>{cells('th', head)}</tr></thead><tbody>"
                + "".join(f"<tr>{cells('td', row)}</tr>" for row in lines) + "</tbody></table>")
    by_name = lambda t: t["terme"].lower()
    fiches.append({
        "id": "acronymes--02-termes", "section": "acronymes", "title": "Termes anglais et français", "level": "base",
        "html": "<h1>Termes anglais et français</h1><p>Les normes, les outils et les commandes sont en anglais. "
                "Un terme reste donc en anglais quand c'est le nom exact à retenir. Il reste en français quand le mot est courant et sans ambiguïté. Le lien ouvre la fiche qui explique le terme.</p>"
                "<h2>À connaître en anglais</h2>"
                + table(("Terme", "En français"), [(f"{t['terme']}", t["traduction"]) for t in sorted(TERMS["anglais"], key=by_name)])
                + "<h2>Se disent bien en français</h2>"
                + table(("Terme", "En anglais"), [(t["terme"], t["traduction"]) for t in sorted(TERMS["francais"], key=by_name)]),
    })
    return fiches, errors


def write_js(name, variable, value):
    out = ROOT / "data" / name
    out.write_text("// Fichier généré par tools/build.py. Ne pas éditer.\n"
                   f"window.{variable} = {json.dumps(value, ensure_ascii=False, indent=1)};\n", encoding="utf-8")
    print(f"{len(value)} éléments -> data/{name}")


def stamp_index():
    """Marque les fichiers du site dans index.html, pour qu'un navigateur ne mélange pas deux versions."""
    page = ROOT / "index.html"
    text = page.read_text(encoding="utf-8")
    names = re.findall(r'(?:src|href)="([a-z/]+\.(?:js|css))(?:\?v=\w+)?"', text)
    mark = hashlib.sha256(b"".join((ROOT / n).read_bytes() for n in names)).hexdigest()[:8]
    page.write_text(re.sub(r'((?:src|href)="[a-z/]+\.(?:js|css))(?:\?v=\w+)?"', rf'\1?v={mark}"', text), encoding="utf-8")


def inline_figures(questions):
    """Remplace le nom d'un schéma de question par son contenu, pour l'affichage."""
    out = []
    for q in questions:
        if "figure" in q:
            q = {**q, "figure": (ROOT / "figures" / f"{q['figure']}.svg").read_text(encoding="utf-8").replace("\n", "")}
        out.append(q)
    return out


def main():
    glossary = load_glossary()
    cats = re.findall(r'id: "([\w-]+)"', (ROOT / "data" / "categories.js").read_text(encoding="utf-8"))
    questions = []
    for cat in cats:
        for path in sorted((ROOT / "questions").glob("*.json")):
            questions += [q for q in json.loads(path.read_text(encoding="utf-8")) if q["category"] == cat]
    errors = [f"glossaire : lettres introuvables pour {k}" for k, v in glossary.items() if not letters_match(k, v, glossary)]
    errors += check_questions(questions, glossary, cats)
    fiches, fiche_errors = load_fiches(glossary, cats)
    errors += fiche_errors
    texts = {f["id"]: f["html"] for f in fiches}
    for q in questions:
        if q.get("fiche") not in texts:
            errors.append(f"{q['id']} : fiche « {q.get('fiche')} » introuvable")
        elif q.get("fiche_terme", "") not in texts[q["fiche"]]:
            errors.append(f"{q['id']} : « {q['fiche_terme']} » n'apparaît pas dans {q['fiche']}")
    if errors:
        sys.exit("\n".join(errors) + f"\n{len(errors)} erreur(s), rien n'a été écrit.")
    write_js("questions.js", "QUIZ_QUESTIONS", inline_figures(questions))
    write_js("fiches.js", "QUIZ_FICHES", fiches)
    stamp_index()


if __name__ == "__main__":
    main()
