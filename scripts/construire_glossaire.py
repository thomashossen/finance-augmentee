#!/usr/bin/env python3
"""Trie le glossaire, attribue des identifiants stables (g-slug) et génère
assets/js/glossaire-donnees.js, utilisé pour lier automatiquement les termes."""
import re, json, pathlib, unicodedata, html
RACINE = pathlib.Path(__file__).resolve().parent.parent
P = RACINE / 'ressources' / 'glossaire.html'

def slug(t):
    t = unicodedata.normalize('NFD', t.lower()).encode('ascii', 'ignore').decode()
    return 'g-' + re.sub(r'[^a-z0-9]+', '-', t).strip('-')

def texte(h):
    return html.unescape(re.sub(r'<[^>]+>', '', h)).replace('\u00a0', ' ').replace('\u202f', ' ').strip()

s = P.read_text(encoding='utf-8')
paires = re.findall(r'<dt id="[^"]*">(.*?)</dt><dd>(.*?)</dd>', s, flags=re.S)
paires.sort(key=lambda p: unicodedata.normalize('NFD', texte(p[0]).lower()).encode('ascii', 'ignore'))
dl = '\n'.join(f'<dt id="{slug(texte(t))}">{t}</dt><dd>{d}</dd>' for t, d in paires)
s = re.sub(r'<dl class="glossaire">.*?</dl>', lambda m: '<dl class="glossaire">\n' + dl + '\n</dl>', s, flags=re.S)
P.write_text(s, encoding='utf-8')
donnees = [{'t': texte(t), 'id': slug(texte(t)), 'd': texte(d)} for t, d in paires]
(RACINE / 'assets' / 'js' / 'glossaire-donnees.js').write_text(
    '/* Fichier généré par scripts/construire_glossaire.py : ne pas modifier à la main. */\nwindow.FA_GLOSSAIRE = ' + json.dumps(donnees, ensure_ascii=False, indent=0) + ';\n', encoding='utf-8')
print(len(donnees), 'termes')
