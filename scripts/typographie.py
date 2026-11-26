#!/usr/bin/env python3
"""Applique la typographie française aux fichiers HTML du site.

Apostrophe courbe entre deux lettres, espace insécable avant « : » et « % »,
espace fine insécable avant « ; », « ! » et « ? », espaces insécables dans les
guillemets, entre un nombre et le mot qui le suit, entre un mot d’appel et son numéro,
et espace fine insécable comme séparateur de milliers. Seuls les nœuds de texte sont modifiés : les balises, les attributs,
les blocs <script>, <style>, <pre> et <code> ainsi que les formules \\( \\) et
\\[ \\] sont laissés intacts. Le script est idempotent.

Usage : python3 scripts/typographie.py   (depuis la racine du dépôt)
"""
import pathlib, re

RACINE = pathlib.Path(__file__).resolve().parent.parent
PROTEGES = ('script', 'style', 'pre', 'code', 'textarea')
APPELS = re.compile(r'(?<![\\wÀ-ÿ])((?:[Cc]hapitres?|[Ss]ections?|[Aa]rticles?|[Aa]nnexes?|[Ss]éances?|[Ee]xercices?|[Ff]igures?|[Tt]ableaux?|[Ss]chémas?|[Pp]ropositions?|[Dd]éfinitions?|[Qq]uestions?|[Pp]arties|[Pp]artie|[Pp]aragraphe|[Nn]iveau|n°|p\\.|pp\\.|art\\.|\\(UE\\)|[Ss]ujet n°)) (?=[0-9IVX])')
MATHS = re.compile(r'(\\\(.*?\\\)|\\\[.*?\\\])', re.S)

def corriger_texte(t):
    morceaux = MATHS.split(t)
    for i in range(0, len(morceaux), 2):
        s = morceaux[i]
        s = re.sub(r"([A-Za-zÀ-ÿ])'([A-Za-zÀ-ÿ])", '\\1\u2019\\2', s)
        s = re.sub(r' ([:%])', '\u00a0\\1', s)
        s = re.sub(r' ([;!?])', '\u202f\\1', s)
        s = s.replace('« ', '«\u00a0').replace(' »', '\u00a0»')
        # Nombres : séparateur de milliers (espace fine insécable), nombre suivi d’une unité ou d’un mot,
        # et mot d’appel suivi d’un numéro (chapitre 4, section 2.1, n° 24-013, (UE) 2024/1689).
        s = re.sub(r'(\d)[ \u00a0](?=\d{3}(?!\d))', '\\1\u202f', s)
        s = re.sub(r'(\d) (?=[a-zà-ÿ€]|k€|M€|Md€)', '\\1\u00a0', s)
        s = re.sub(APPELS, '\\1\u00a0', s)
        morceaux[i] = s
    return ''.join(morceaux)

def nettoyer_formules(html):
    return MATHS.sub(lambda m: m.group(0).replace('\u00a0', ' ').replace('\u202f', ' '), html)

def traiter(html):
    parties = re.split(r'(<[^>]+>)', html)
    pile = []
    for i, p in enumerate(parties):
        if p.startswith('<'):
            m = re.match(r'<\s*(/?)\s*([a-zA-Z0-9]+)', p)
            if m:
                ferme, nom = m.group(1), m.group(2).lower()
                if nom in PROTEGES:
                    if ferme and pile and pile[-1] == nom: pile.pop()
                    elif not ferme and not p.endswith('/>'): pile.append(nom)
            continue
        if not pile and p.strip():
            parties[i] = corriger_texte(p)
    return ''.join(parties)

if __name__ == '__main__':
    for f in sorted(RACINE.rglob('*.html')):
        avant = f.read_text(encoding='utf-8')
        apres = nettoyer_formules(traiter(avant))
        if apres != avant:
            f.write_text(apres, encoding='utf-8')
            print('corrigé :', f.relative_to(RACINE))
