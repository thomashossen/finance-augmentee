#!/usr/bin/env python3
"""Construit l'index de recherche plein texte (assets/js/index-recherche.js).

Chaque page HTML est découpée en sections (titres h1, h2 et h3 munis d'un
identifiant) ; chaque section devient une entrée {t: titre, p: page, h: lien,
x: texte}. Les exercices générés par JavaScript ne sont pas indexés.
À relancer après toute modification du contenu :
    python3 scripts/construire_index.py
"""
import html, json, pathlib, re
from html.parser import HTMLParser

RACINE = pathlib.Path(__file__).resolve().parent.parent

class Decoupeur(HTMLParser):
    def __init__(self):
        super().__init__(convert_charrefs=True)
        self.sections, self.courante, self.dans_titre = [], None, None
        self.ignore = 0; self.titre_page = ''; self.dans_title = False; self.dans_main = False
    def handle_starttag(self, tag, attrs):
        a = dict(attrs)
        if tag == 'main': self.dans_main = True
        if tag == 'title': self.dans_title = True
        if tag in ('script', 'style', 'nav', 'aside'): self.ignore += 1
        if self.dans_main and tag in ('h1', 'h2', 'h3'):
            self.courante = {'id': a.get('id', ''), 't': '', 'x': ''}
            self.sections.append(self.courante); self.dans_titre = tag
    def handle_endtag(self, tag):
        if tag == 'main': self.dans_main = False
        if tag == 'title': self.dans_title = False
        if tag in ('script', 'style', 'nav', 'aside') and self.ignore: self.ignore -= 1
        if tag == self.dans_titre: self.dans_titre = None
    def handle_data(self, d):
        if self.dans_title: self.titre_page += d
        if self.ignore or not self.dans_main or self.courante is None: return
        cle = 't' if self.dans_titre else 'x'
        self.courante[cle] += d

def nettoyer(s):
    s = re.sub(r'\\\(|\\\)|\\\[|\\\]', '', s)
    return re.sub(r'\s+', ' ', s).strip()

entrees = []
for f in sorted(RACINE.rglob('*.html')):
    rel = f.relative_to(RACINE).as_posix()
    d = Decoupeur(); d.feed(f.read_text(encoding='utf-8'))
    page = nettoyer(d.titre_page.split('|')[0])
    for s in d.sections:
        texte = nettoyer(s['x'])
        if not texte: continue
        entrees.append({'t': nettoyer(s['t']) or page, 'p': page, 'h': rel + ('#' + s['id'] if s['id'] else ''), 'x': texte[:6000]})

sortie = RACINE / 'assets' / 'js' / 'index-recherche.js'
sortie.write_text('/* Fichier généré par scripts/construire_index.py : ne pas modifier à la main. */\nwindow.FA_INDEX = '
                  + json.dumps(entrees, ensure_ascii=False) + ';\n', encoding='utf-8')
print(len(entrees), 'sections indexées')
