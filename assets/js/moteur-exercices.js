/* ==========================================================================
   Moteur d’exercices à valeurs aléatoires reproductibles.

   Principe : chaque exercice est décrit une seule fois par une fonction
   construire(alea) qui tire ses paramètres, calcule la solution et renvoie
   l’énoncé, les questions (valeurs attendues et tolérances), le corrigé
   détaillé et, si besoin, un graphique. La graine rend chaque variante
   reproductible : ?ex=4.3&graine=1234 dans l’adresse ouvre exactement la
   même variante, ce qui permet de distribuer des sujets différents par
   groupe et d’en retrouver le corrigé.

   Pour ajouter un exercice : FA.enregistrerExercice({ id, chapitre, titre,
   niveau, duree, notions, construire }) dans un fichier exercices-chN.js.
   ========================================================================== */
(function () {
  'use strict';
  const FA = (window.FA = window.FA || {});

  /* ---------- Générateur pseudo-aléatoire (mulberry32) ---------- */
  FA.creerAlea = function (graine) {
    let etat = graine >>> 0;
    function u() {
      etat = (etat + 0x6d2b79f5) | 0;
      let t = Math.imul(etat ^ (etat >>> 15), 1 | etat);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    }
    const alea = {
      u,
      unif: (a, b) => a + (b - a) * u(),
      entier: (a, b) => Math.floor(a + (b - a + 1) * u()),
      pas: (a, b, p) => { const n = Math.round((b - a) / p); return FA.arrondi(a + p * Math.floor((n + 1) * u()), 10); },
      choix: (liste) => liste[Math.floor(liste.length * u())],
      normale: () => { let x = 0; while (x === 0) x = u(); return Math.sqrt(-2 * Math.log(x)) * Math.cos(2 * Math.PI * u()); },
      melanger: (liste) => { const l = liste.slice(); for (let i = l.length - 1; i > 0; i--) { const j = Math.floor(u() * (i + 1)); [l[i], l[j]] = [l[j], l[i]]; } return l; },
      multinomiale: (n, probas) => {
        const comptes = probas.map(() => 0);
        const cumul = []; probas.reduce((s, p, i) => (cumul[i] = s + p), 0);
        const total = cumul[cumul.length - 1];
        for (let k = 0; k < n; k++) { const x = u() * total; let i = 0; while (x > cumul[i]) i++; comptes[i]++; }
        return comptes;
      }
    };
    return alea;
  };

  /* ---------- Outils numériques ---------- */
  FA.arrondi = (x, d = 2) => { const f = Math.pow(10, d); return Math.round(x * f) / f; };
  FA.Phi = function (x) { // fonction de répartition de la loi normale centrée réduite
    const t = 1 / (1 + 0.2316419 * Math.abs(x));
    const d = 0.3989422804014327 * Math.exp(-x * x / 2);
    const p = d * t * (0.319381530 + t * (-0.356563782 + t * (1.781477937 + t * (-1.821255978 + t * 1.330274429))));
    return x >= 0 ? 1 - p : p;
  };
  FA.PhiInv = function (p) { // algorithme d’Acklam, erreur relative inférieure à 1,2e-9
    const a = [-3.969683028665376e+01, 2.209460984245205e+02, -2.759285104469687e+02, 1.383577518672690e+02, -3.066479806614716e+01, 2.506628277459239e+00];
    const b = [-5.447609879822406e+01, 1.615858368580409e+02, -1.556989798598866e+02, 6.680131188771972e+01, -1.328068155288572e+01];
    const c = [-7.784894002430293e-03, -3.223964580411365e-01, -2.400758277161838e+00, -2.549732539343734e+00, 4.374664141464968e+00, 2.938163982698783e+00];
    const d = [7.784695709041462e-03, 3.224671290700398e-01, 2.445134137142996e+00, 3.754408661907416e+00];
    const pl = 0.02425;
    let q, r;
    if (p < pl) { q = Math.sqrt(-2 * Math.log(p)); return (((((c[0] * q + c[1]) * q + c[2]) * q + c[3]) * q + c[4]) * q + c[5]) / ((((d[0] * q + d[1]) * q + d[2]) * q + d[3]) * q + 1); }
    if (p > 1 - pl) { q = Math.sqrt(-2 * Math.log(1 - p)); return -(((((c[0] * q + c[1]) * q + c[2]) * q + c[3]) * q + c[4]) * q + c[5]) / ((((d[0] * q + d[1]) * q + d[2]) * q + d[3]) * q + 1); }
    q = p - 0.5; r = q * q;
    return (((((a[0] * r + a[1]) * r + a[2]) * r + a[3]) * r + a[4]) * r + a[5]) * q / (((((b[0] * r + b[1]) * r + b[2]) * r + b[3]) * r + b[4]) * r + 1);
  };
  FA.logistique = (z) => 1 / (1 + Math.exp(-z));
  FA.somme = (l) => l.reduce((s, x) => s + x, 0);

  /* ---------- Formatage à la française ---------- */
  // Texte courant : 1 234,56 (espace fine insécable pour les milliers)
  FA.nb = function (x, d = 2) {
    if (!isFinite(x)) return '—';
    return x.toLocaleString('fr-FR', { minimumFractionDigits: d, maximumFractionDigits: d }).replace(/\u00a0/g, '\u202f').replace(/^-/, '\u2212');
  };
  FA.pct = (x, d = 2) => FA.nb(100 * x, d) + '\u00a0%';
  FA.eur = (x, d = 0) => FA.nb(x, d) + '\u00a0€';
  // Dans une formule KaTeX : la virgule décimale doit être protégée par des accolades
  FA.tx = function (x, d = 2) {
    if (!isFinite(x)) return '\\text{—}';
    const s = x.toLocaleString('fr-FR', { minimumFractionDigits: d, maximumFractionDigits: d });
    // La virgule décimale est protégée avant l’insertion des espaces fines des milliers
    return s.replace(',', '{,}').replace(/[\u202f\u00a0\s]/g, '\\,');
  };
  FA.txp = (x, d = 2) => FA.tx(100 * x, d) + '\\,\\%';

  /* ---------- Registre des exercices ---------- */
  FA.EXERCICES = FA.EXERCICES || [];
  FA.enregistrerExercice = function (def) { FA.EXERCICES.push(def); };
  FA.trouverExercice = (id) => FA.EXERCICES.find((e) => e.id === id);

  const lireParam = (nom) => new URLSearchParams(window.location.search).get(nom);
  const nouvelleGraine = () => Math.floor(1 + Math.random() * 99998);
  const ancre = (id) => 'exercice-' + id.replace(/\./g, '-');

  // Lecture d’une saisie : accepte la virgule ou le point, les espaces, %, €
  FA.lireNombre = function (texte) {
    if (texte == null) return NaN;
    const s = String(texte).replace(/[\s\u00a0\u202f%€]/g, '').replace(',', '.').replace(/[−–]/g, '-');
    if (s === '' || s === '-' || s === '.') return NaN;
    return Number(s);
  };

  /* ---------- Graphiques (Chart.js), recolorés au changement de thème ---------- */
  const graphiques = new Map();
  FA.palette = () => ({
    encre: FA.couleur('encre'), encre2: FA.couleur('encre-2'), encre3: FA.couleur('encre-3'),
    filet: FA.couleur('filet'), vert: FA.couleur('vert'), rouge: FA.couleur('rouge'),
    ambre: FA.couleur('ambre'), lien: FA.couleur('lien'), surface: FA.couleur('surface')
  });
  FA.optionsBase = function (pal, extra) {
    const axe = (titre) => ({
      grid: { color: pal.filet }, border: { color: pal.filet },
      ticks: { color: pal.encre2, font: { family: 'system-ui, sans-serif', size: 11 } },
      title: titre ? { display: true, text: titre, color: pal.encre2, font: { family: 'system-ui, sans-serif', size: 11 } } : { display: false }
    });
    const base = {
      responsive: true, maintainAspectRatio: false, animation: false, locale: 'fr-FR',
      plugins: {
        legend: { labels: { color: pal.encre2, boxWidth: 12, font: { family: 'system-ui, sans-serif', size: 11 } } },
        tooltip: { callbacks: {} }
      },
      scales: { x: axe(extra && extra.titreX), y: axe(extra && extra.titreY) }
    };
    return base;
  };
  // fabrique(pal) renvoie la configuration Chart.js complète
  FA.graphique = function (canvas, fabrique) {
    if (typeof window.Chart !== 'function' || !canvas) return null;
    if (graphiques.has(canvas)) graphiques.get(canvas).chart.destroy();
    const chart = new window.Chart(canvas.getContext('2d'), fabrique(FA.palette()));
    graphiques.set(canvas, { chart, fabrique });
    return chart;
  };
  FA.retracerGraphiques = function () {
    graphiques.forEach((g, canvas) => {
      if (!document.body.contains(canvas)) { g.chart.destroy(); graphiques.delete(canvas); return; }
      g.chart.destroy();
      g.chart = new window.Chart(canvas.getContext('2d'), g.fabrique(FA.palette()));
    });
  };
  if (FA.surChangementTheme) FA.surChangementTheme(() => FA.retracerGraphiques());

  /* ---------- Rendu d’un exercice ---------- */
  FA.rendreExercice = function (conteneur, def, graine) {
    const alea = FA.creerAlea(graine);
    const ex = def.construire(alea);
    const idA = ancre(def.id);
    conteneur.id = idA;
    conteneur.classList.add('exercice');
    conteneur.dataset.graine = String(graine);

    const questions = ex.questions || [];
    const lignes = questions.map((q, i) => {
      const idChamp = idA + '-q' + i;
      return '<div class="ex-ligne">' +
        '<label for="' + idChamp + '">' + q.libelle + '</label>' +
        '<span class="ex-champ"><input id="' + idChamp + '" inputmode="decimal" autocomplete="off" data-i="' + i + '"><span class="unite">' + (q.unite || '') + '</span></span>' +
        '<span class="ex-retour" id="' + idChamp + '-retour" aria-live="polite"></span></div>';
    }).join('');

    conteneur.innerHTML =
      '<header><p class="ex-num">Exercice ' + def.id + '</p><h3>' + def.titre + '</h3>' +
      '<p class="ex-meta">Niveau ' + def.niveau + '. Durée indicative : ' + def.duree + '. Notions : ' + def.notions + '.</p></header>' +
      '<div class="ex-commandes">' +
      '<label>Graine <input type="number" min="1" max="99999" value="' + graine + '" aria-label="Graine de la variante"></label>' +
      '<button type="button" class="bouton discret" data-action="charger">Charger cette graine</button>' +
      '<button type="button" class="bouton discret" data-action="nouveau">Nouvel énoncé</button>' +
      '<button type="button" class="bouton discret" data-action="lien">Copier le lien</button>' +
      '<button type="button" class="bouton discret" data-action="imprimer">Imprimer avec le corrigé</button>' +
      '<span class="ex-annonce" aria-live="polite"></span></div>' +
      '<div class="ex-corps"><div class="ex-enonce">' + ex.enonce + '</div>' +
      (ex.graphiqueEnonce ? '<div class="ex-figure"><canvas aria-label="Graphique de l’énoncé" role="img"></canvas></div>' : '') +
      (questions.length ? '<form class="ex-reponses" novalidate><p class="note">Saisissez vos résultats ; la virgule et le point sont acceptés comme séparateur décimal, et les écarts d’arrondi sont tolérés.</p>' + lignes + '</form>' : '') +
      '</div>' +
      '<div class="ex-actions">' +
      (questions.length ? '<button type="button" class="bouton principal" data-action="verifier">Vérifier mes réponses</button>' : '') +
      '<button type="button" class="bouton" data-action="corrige" aria-expanded="false">Afficher le corrigé</button>' +
      '<span class="ex-bilan" aria-live="polite"></span></div>' +
      '<section class="ex-corrige" hidden><h4>Corrigé détaillé</h4>' + ex.corrige +
      (ex.graphiqueCorrige ? '<div class="ex-figure"><canvas aria-label="Graphique du corrigé" role="img"></canvas></div>' : '') +
      '</section>';

    // Graphiques
    const canvasEnonce = conteneur.querySelector('.ex-enonce + .ex-figure canvas');
    if (ex.graphiqueEnonce && canvasEnonce) FA.graphique(canvasEnonce, ex.graphiqueEnonce);
    const corrige = conteneur.querySelector('.ex-corrige');
    let corrigeTrace = false;

    // Formules et typographie
    FA.rendreMaths(conteneur);
    if (FA.typographie) FA.typographie(conteneur);

    const annonce = conteneur.querySelector('.ex-annonce');
    const champGraine = conteneur.querySelector('.ex-commandes input');
    const bilan = conteneur.querySelector('.ex-bilan');
    const boutonCorrige = conteneur.querySelector('[data-action="corrige"]');

    function ouvrirCorrige(ouvrir) {
      corrige.hidden = !ouvrir;
      boutonCorrige.textContent = ouvrir ? 'Masquer le corrigé' : 'Afficher le corrigé';
      boutonCorrige.setAttribute('aria-expanded', String(ouvrir));
      if (ouvrir && ex.graphiqueCorrige && !corrigeTrace) {
        FA.graphique(corrige.querySelector('canvas'), ex.graphiqueCorrige);
        corrigeTrace = true;
      }
    }

    conteneur.querySelectorAll('[data-action]').forEach((b) => b.addEventListener('click', () => {
      const action = b.getAttribute('data-action');
      if (action === 'nouveau') FA.rendreExercice(conteneur, def, nouvelleGraine());
      if (action === 'charger') {
        const g = parseInt(champGraine.value, 10);
        if (g >= 1 && g <= 99999) FA.rendreExercice(conteneur, def, g);
        else annonce.textContent = 'La graine doit être un entier compris entre 1 et 99 999.';
      }
      if (action === 'lien') {
        const url = window.location.origin + window.location.pathname + '?ex=' + def.id + '&graine=' + graine + '#' + idA;
        const fin = () => { annonce.textContent = 'Lien de cette variante copié.'; };
        if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(url).then(fin, () => { annonce.textContent = url; });
        else annonce.textContent = url;
      }
      if (action === 'imprimer') {
        ouvrirCorrige(true);
        // Isoler l'exercice : masquer, à chaque niveau de l'arborescence,
        // tous les éléments qui ne contiennent pas l'exercice imprimé.
        const masques = [];
        let n = conteneur;
        while (n && n !== document.body) {
          const parent = n.parentElement;
          if (!parent) break;
          Array.from(parent.children).forEach((frere) => {
            if (frere !== n && !frere.classList.contains('impression-masque')) { frere.classList.add('impression-masque'); masques.push(frere); }
          });
          n = parent;
        }
        conteneur.classList.add('impression-cible');
        document.body.classList.add('impression-corriges', 'impression-exercice');
        const nettoyer = () => {
          masques.forEach((e) => e.classList.remove('impression-masque'));
          conteneur.classList.remove('impression-cible');
          document.body.classList.remove('impression-corriges', 'impression-exercice');
          window.removeEventListener('afterprint', nettoyer);
        };
        window.addEventListener('afterprint', nettoyer);
        setTimeout(() => { window.print(); setTimeout(nettoyer, 500); }, 150);
      }
      if (action === 'corrige') ouvrirCorrige(corrige.hidden);
      if (action === 'verifier') verifier();
    }));
    const form = conteneur.querySelector('form');
    if (form) form.addEventListener('submit', (e) => { e.preventDefault(); verifier(); });

    function verifier() {
      let justes = 0, remplies = 0;
      questions.forEach((q, i) => {
        const champ = conteneur.querySelector('input[data-i="' + i + '"]');
        const retour = conteneur.querySelector('#' + champ.id + '-retour');
        const x = FA.lireNombre(champ.value);
        champ.classList.remove('juste', 'faux');
        retour.className = 'ex-retour';
        if (isNaN(x)) { retour.textContent = champ.value.trim() ? 'Saisie illisible : entrez un nombre.' : ''; return; }
        remplies++;
        const tol = Math.max(q.tolAbs != null ? q.tolAbs : 0, (q.tolRel != null ? q.tolRel : 0.01) * Math.abs(q.valeur));
        const ok = Math.abs(x - q.valeur) <= tol + 1e-12;
        if (ok) { justes++; champ.classList.add('juste'); retour.classList.add('juste'); retour.textContent = 'Résultat juste.'; }
        else {
          champ.classList.add('faux'); retour.classList.add('faux');
          const sens = x > q.valeur ? 'trop élevé' : 'trop faible';
          retour.textContent = 'Résultat ' + sens + '. Reprenez le raisonnement avant d’ouvrir le corrigé.';
        }
      });
      bilan.textContent = remplies ? justes + ' réponse' + (justes > 1 ? 's' : '') + ' juste' + (justes > 1 ? 's' : '') + ' sur ' + questions.length + '.' : 'Aucune réponse saisie.';
    }

    // Retour à la graine courante dans l’adresse, sans recharger
    return ex;
  };

  /* ---------- Montage automatique : <div data-exercice="4.3"></div> ---------- */
  FA.monterExercices = function (racineDom) {
    const exParam = lireParam('ex');
    const graineParam = parseInt(lireParam('graine'), 10);
    (racineDom || document).querySelectorAll('[data-exercice]').forEach((el) => {
      const def = FA.trouverExercice(el.getAttribute('data-exercice'));
      if (!def) { el.innerHTML = '<p class="chantier">Exercice ' + el.getAttribute('data-exercice') + ' introuvable.</p>'; return; }
      const graine = (exParam === def.id && graineParam >= 1) ? graineParam :
        (parseInt(el.getAttribute('data-graine'), 10) || nouvelleGraine());
      FA.rendreExercice(el, def, graine);
    });
    if (exParam) {
      const cible = document.getElementById(ancre(exParam));
      if (cible) setTimeout(() => cible.scrollIntoView(), 60);
    }
  };

  document.addEventListener('fa:pret', () => FA.monterExercices(document));
})();
