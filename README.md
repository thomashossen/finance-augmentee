# Finance augmentée, technologies émergentes et intelligence artificielle en finance

Site de cours (Bachelor 3 Finance, comptabilité et contrôle de gestion en alternance, porté au niveau Master 2).
Site statique, sans étape de compilation : il fonctionne tel quel sur GitHub Pages et s'ouvre aussi en local
en double-cliquant sur `index.html`.

## Mise en ligne sur GitHub Pages

1. Créez un dépôt (par exemple `finance-augmentee`) et déposez-y le contenu de ce dossier à la racine.
2. Dans le dépôt : **Settings > Pages > Build and deployment > Source : Deploy from a branch**,
   branche `main`, dossier `/ (root)`, puis **Save**.
3. Le site est publié après une à deux minutes à l'adresse `https://<votre-compte>.github.io/finance-augmentee/`.

Remarque : avec un compte GitHub gratuit, GitHub Pages n'est disponible que pour un dépôt public ; le site publié est alors accessible à tous.

## Organisation

```
index.html                     accueil et mode d'emploi
chapitres/                     un fichier par chapitre (ch0 à ch6)
exercices/                     laboratoire d'exercices, examen blanc
ressources/                    glossaire, calendrier réglementaire, bibliographie
projet/                        guide du projet de groupe
assets/css/style.css           feuille de style (thèmes clair et sombre, impression)
assets/js/site.js              plan du site (FA.PLAN), navigation, recherche, citations, typographie
assets/js/refs.js              bibliographie unique au format APA
assets/js/moteur-exercices.js  moteur d'exercices à graine
assets/js/exercices-ch4*.js    exercices du chapitre 4
assets/js/figures-ch4.js       figures interactives du chapitre 4
assets/js/index-recherche.js   index de recherche (généré)
assets/vendor/                 KaTeX 0.16.11 et Chart.js 4.4.4 (licences MIT incluses)
scripts/                       typographie française et construction de l'index
.github/workflows/             contrôle mensuel des liens
```

## Tâches courantes

**Ajouter ou renommer une page dans le menu** : modifier le tableau `FA.PLAN` au début de `assets/js/site.js`.
Retirer la propriété `statut` d'une page la fait apparaître comme rédigée.

**Citer une source** : ajouter l'entrée dans `assets/js/refs.js`, puis écrire dans le texte
`<cite data-ref="cle">(Auteur, année)</cite>`. La liste des références de la page se construit seule dans
l'élément `<ol class="references" id="references-page">`.

**Ajouter un exercice** : dans un fichier `assets/js/exercices-chN.js`, appeler
`FA.enregistrerExercice({ id, chapitre, titre, niveau, duree, notions, construire(alea) { … } })`,
où `construire` tire ses paramètres avec `alea` et renvoie `{ enonce, questions, corrige, graphiqueCorrige }`.
Placer ensuite `<div data-exercice="N.k"></div>` dans la page. Les fichiers du chapitre 4 servent de modèle.

**Distribuer une variante** : l'adresse `…/chapitres/ch4-ia-scoring.html?ex=4.6&graine=1234` rouvre toujours
la même variante de l'exercice 4.6.

**Après toute modification de texte** :

```
python3 scripts/typographie.py        # apostrophes courbes et espaces insécables
python3 scripts/construire_index.py   # mise à jour de la recherche
```

### Glossaire et liens automatiques

Le glossaire (`ressources/glossaire.html`) est la source unique des définitions. Après tout ajout ou modification d'un terme, exécuter :

```
python3 scripts/construire_glossaire.py
```

Le script trie les termes, leur attribue un identifiant stable (`g-` suivi du terme normalisé) et régénère `assets/js/glossaire-donnees.js`. Au chargement de chaque page, `site.js` lie la première occurrence de chaque terme à sa définition (hors titres, schémas, formules, exercices et références). Pour empêcher la liaison d'un terme ambigu, l'ajouter à la constante `NON_LIES` de `site.js`.

### Composants illustratifs

Les schémas sont écrits en HTML et mis en forme par `style.css` : flux (`.flux`, option `.vertical`), organigrammes et arbres (`.organigramme`), matrices (`.matrice`), frises (`.frise`), le tout dans une `<figure class="schema">`. Les outils de décision pas à pas (`<div class="outil" data-outil="…">`) et les tris interactifs (`data-tri="…"`) sont définis dans `assets/js/composants.js`.

### Exercices dans le fil du cours

Chaque exercice est placé à la fin de la section qu'il met en pratique, dans un bloc `<div class="pratique" id="pratique-X-Y"><div data-exercice="X.Y"></div></div>`. La section « Exercices du chapitre » en tient l'index.

## Licences

Contenu pédagogique : tous droits réservés à l'auteur du cours.
KaTeX et Chart.js : licence MIT (fichiers `LICENSE` dans `assets/vendor/`).
