/* ==========================================================================
   Finance augmentée — script commun à toutes les pages
   Plan du site, navigation, thème, sommaire, recherche, citations APA,
   typographie française et rendu des formules.
   ========================================================================== */
(function () {
  'use strict';
  const FA = (window.FA = window.FA || {});

  /* ---------- Plan du site : unique source de vérité pour la navigation ---------- */
  FA.PLAN = [
    {
      groupe: 'Le cours',
      pages: [
        { id: 'accueil', folio: '', titre: 'Accueil et mode d’emploi', href: 'index.html' },
        { id: 'ch0', folio: '0', titre: 'Prérequis quantitatifs', href: 'chapitres/ch0-prerequis.html' },
        { id: 'ch1', folio: '1', titre: 'De la Fintech à l’IA générative', href: 'chapitres/ch1-donnee-innovation.html' },
        { id: 'ch2', folio: '2', titre: 'Fintechs, néobanques et open banking', href: 'chapitres/ch2-fintechs-open-banking.html' },
        { id: 'ch3', folio: '3', titre: 'RegTech, régulation et éthique', href: 'chapitres/ch3-regtech-regulation.html' },
        { id: 'ch4', folio: '4', titre: 'IA, apprentissage automatique et scoring', href: 'chapitres/ch4-ia-scoring.html' },
        { id: 'ch5', folio: '5', titre: 'Reporting automatisé et IA générative', href: 'chapitres/ch5-reporting-ia-generative.html' },
        { id: 'ch6', folio: '6', titre: 'Du cas d’usage au business case', href: 'chapitres/ch6-business-case.html' }
      ]
    },
    {
      groupe: 'S’entraîner',
      pages: [
        { id: 'labo', folio: '', titre: 'Laboratoire d’exercices', href: 'exercices/laboratoire.html' },
        { id: 'examen', folio: '', titre: 'Examen blanc', href: 'exercices/examen-blanc.html' }
      ]
    },
    {
      groupe: 'Ressources',
      pages: [
        { id: 'glossaire', folio: '', titre: 'Glossaire', href: 'ressources/glossaire.html' },
        { id: 'reglementation', folio: '', titre: 'Calendrier réglementaire', href: 'ressources/reglementation.html' },
        { id: 'bibliographie', folio: '', titre: 'Bibliographie', href: 'ressources/bibliographie.html' }
      ]
    },
    {
      groupe: 'Projet de groupe',
      pages: [{ id: 'projet', folio: '', titre: 'Guide du cas d’usage chiffré', href: 'projet/guide-projet.html' }]
    }
  ];

  const racine = () => document.body.getAttribute('data-root') || '';
  const pageCourante = () => document.body.getAttribute('data-page') || '';

  /* ---------- Thème clair ou sombre, mémorisé par visiteur ---------- */
  function lireTheme() {
    try { return localStorage.getItem('fa-theme'); } catch (e) { return null; }
  }
  function ecrireTheme(valeur) {
    try { localStorage.setItem('fa-theme', valeur); } catch (e) { /* stockage indisponible */ }
  }
  function themeEffectif() {
    const force = document.documentElement.getAttribute('data-theme');
    if (force) return force;
    return window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  }
  FA.themeEffectif = themeEffectif;
  const ecouteursTheme = [];
  FA.surChangementTheme = function (fn) { ecouteursTheme.push(fn); };
  function appliquerTheme(valeur) {
    document.documentElement.setAttribute('data-theme', valeur);
    ecrireTheme(valeur);
    majBoutonTheme();
    ecouteursTheme.forEach((fn) => { try { fn(); } catch (e) { console.error(e); } });
  }
  function majBoutonTheme() {
    const b = document.getElementById('bouton-theme');
    if (!b) return;
    const sombre = themeEffectif() === 'dark';
    b.textContent = sombre ? 'Thème clair' : 'Thème sombre';
    b.setAttribute('aria-pressed', String(sombre));
  }
  document.documentElement.setAttribute('data-theme', 'light');
  if (window.matchMedia) {
    window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', () => {
      if (!lireTheme()) ecouteursTheme.forEach((fn) => fn());
    });
  }

  /* ---------- Couleurs lues dans les variables CSS (pour les graphiques) ---------- */
  FA.couleur = function (nom) {
    return getComputedStyle(document.documentElement).getPropertyValue('--' + nom).trim();
  };

  /* ---------- Navigation latérale ---------- */
  function construireNavigation() {
    const nav = document.getElementById('navigation');
    if (!nav) return;
    const r = racine();
    let html = '<div class="recherche" role="search"><label class="saut" for="champ-recherche">Rechercher dans le cours</label>' +
      '<input id="champ-recherche" type="search" placeholder="Rechercher une notion" autocomplete="off">' +
      '<ul class="resultats" id="resultats-recherche" aria-live="polite"></ul></div>';
    FA.PLAN.forEach((g) => {
      html += '<div class="nav-groupe"><h2>' + g.groupe + '</h2><ul>';
      g.pages.forEach((p) => {
        const courant = p.id === pageCourante() ? ' aria-current="page"' : '';
        const statut = p.statut ? '<span class="statut">' + p.statut + '</span>' : '';
        const folio = p.folio !== '' ? '<span class="folio-mini">' + p.folio + '</span>' : '';
        html += '<li><a href="' + r + p.href + '"' + courant + '>' + folio + '<span>' + p.titre + '</span>' + statut + '</a></li>';
      });
      html += '</ul></div>';
    });
    nav.innerHTML = html;
    initialiserRecherche();
  }

  function construireBarre() {
    const b = document.getElementById('bouton-menu');
    if (b) {
      b.addEventListener('click', () => {
        const ouvert = document.body.classList.toggle('menu-ouvert');
        b.setAttribute('aria-expanded', String(ouvert));
        b.textContent = ouvert ? 'Fermer' : 'Menu';
      });
    }
    document.querySelectorAll('.navigation a').forEach((a) => a.addEventListener('click', () => {
      document.body.classList.remove('menu-ouvert');
    }));
  }

  /* ---------- Sommaire de la page (colonne de droite) ---------- */
  function construireSommaire() {
    const zone = document.getElementById('sommaire-page');
    const contenu = document.getElementById('contenu');
    if (!zone || !contenu) return;
    const titres = Array.from(contenu.querySelectorAll('h2[id], h3[id]')).filter((h) => !h.closest('.exercice'));
    if (titres.length < 2) { zone.remove(); return; }
    let html = '<p>Sur cette page</p><ol>';
    titres.forEach((h) => {
      const num = h.querySelector('.num');
      const brut = num ? num.textContent.trim() + '\u00a0\u00a0' + h.textContent.slice(num.textContent.length) : h.textContent;
      const texte = brut.replace(/\s+/g, ' ').trim();
      html += '<li class="niv' + h.tagName.charAt(1) + '"><a href="#' + h.id + '">' + texte + '</a></li>';
    });
    zone.innerHTML = html + '</ol>';
    const liens = Array.from(zone.querySelectorAll('a'));
    if (!('IntersectionObserver' in window)) return;
    const obs = new IntersectionObserver((entrees) => {
      entrees.forEach((e) => {
        if (e.isIntersecting) {
          liens.forEach((l) => l.classList.toggle('actif', l.getAttribute('href') === '#' + e.target.id));
        }
      });
    }, { rootMargin: '-15% 0px -75% 0px' });
    titres.forEach((h) => obs.observe(h));
  }

  /* ---------- Recherche plein texte (index généré par scripts/construire_index.py) ---------- */
  const normaliser = (s) => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[’']/g, ' ');
  function initialiserRecherche() {
    const champ = document.getElementById('champ-recherche');
    const sortie = document.getElementById('resultats-recherche');
    if (!champ || !sortie) return;
    let delai = null;
    champ.addEventListener('input', () => {
      clearTimeout(delai);
      delai = setTimeout(() => rechercher(champ.value, sortie), 120);
    });
    champ.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') { champ.value = ''; sortie.innerHTML = ''; }
    });
  }
  function rechercher(requete, sortie) {
    const index = window.FA_INDEX || [];
    const mots = normaliser(requete).split(/\s+/).filter((m) => m.length > 1);
    if (!mots.length) { sortie.innerHTML = ''; return; }
    const res = [];
    index.forEach((e) => {
      const titre = normaliser(e.t);
      const corps = normaliser(e.x);
      if (!mots.every((m) => titre.includes(m) || corps.includes(m))) return;
      let score = 0;
      mots.forEach((m) => { if (titre.includes(m)) score += 5; score += Math.min(3, corps.split(m).length - 1); });
      res.push({ e, score });
    });
    res.sort((a, b) => b.score - a.score);
    if (!res.length) { sortie.innerHTML = '<li class="vide">Aucun passage ne contient ces termes.</li>'; return; }
    sortie.innerHTML = res.slice(0, 8).map(({ e }) => {
      const corps = e.x;
      const pos = normaliser(corps).indexOf(mots[0]);
      const debut = Math.max(0, pos - 50);
      const extrait = (debut > 0 ? '… ' : '') + corps.slice(debut, debut + 120) + ' …';
      return '<li><a href="' + racine() + e.h + '">' + e.t + '<small>' + e.p + ' — ' + extrait + '</small></a></li>';
    }).join('');
  }

  /* ---------- Citations : lien vers la référence et bibliographie du chapitre ---------- */
  function traiterCitations() {
    const refs = window.FA_REFS || {};
    const cites = Array.from(document.querySelectorAll('cite[data-ref]'));
    const vus = [];
    cites.forEach((c) => {
      c.getAttribute('data-ref').split(/\s*,\s*/).forEach((id) => {
        if (!refs[id]) { console.warn('Référence inconnue : ' + id); return; }
        if (!vus.includes(id)) vus.push(id);
      });
      const premier = c.getAttribute('data-ref').split(/\s*,\s*/)[0];
      const a = document.createElement('a');
      a.className = 'citation';
      a.href = '#ref-' + premier;
      a.innerHTML = c.innerHTML;
      const r = refs[premier];
      if (r) a.title = r.apa.replace(/<[^>]+>/g, '');
      c.innerHTML = '';
      c.appendChild(a);
    });
    const liste = document.getElementById('references-page');
    if (liste) {
      const tri = vus.slice().sort((a, b) => FA.cleTri(refs[a]).localeCompare(FA.cleTri(refs[b]), 'fr'));
      liste.innerHTML = tri.map((id) => '<li id="ref-' + id + '">' + FA.lierUrls(refs[id].apa) + '</li>').join('');
    }
  }
  FA.cleTri = (r) => (r ? r.apa.replace(/<[^>]+>/g, '') : '');
  FA.lierUrls = (texte) => texte.replace(/(https?:\/\/[^\s<]+[^\s<.,;)])/g, '<a href="$1" rel="noopener">$1</a>');

  /* ---------- Typographie française appliquée aux nœuds de texte ---------- */
  const EXCLUS = new Set(['SCRIPT', 'STYLE', 'CODE', 'PRE', 'TEXTAREA', 'INPUT', 'KBD']);
  // Espace insécable (U+00A0) devant les deux-points, le pourcentage et l’euro, et à l’intérieur des guillemets ;
  // espace fine insécable (U+202F) devant le point-virgule, le point d’exclamation et le point d’interrogation.
  const exclu = (n, racine) => {
    let p = n.parentNode;
    while (p && p !== racine && p !== document.body) {
      if (EXCLUS.has(p.nodeName) || (p.classList && (p.classList.contains('katex') || p.classList.contains('brut')))) return true;
      p = p.parentNode;
    }
    return false;
  };
  const APPELS = /(?<![\wÀ-ÿ])((?:[Cc]hapitres?|[Ss]ections?|[Aa]rticles?|[Aa]nnexes?|[Ss]éances?|[Ee]xercices?|[Ff]igures?|[Tt]ableaux?|[Ss]chémas?|[Pp]ropositions?|[Dd]éfinitions?|[Qq]uestions?|[Pp]arties|[Pp]artie|[Pp]aragraphe|[Nn]iveau|n°|p\.|pp\.|art\.|\(UE\)|[Ss]ujet n°)) (?=[0-9IVX])/g;
  const corriger = (n) => {
    const avant = n.nodeValue;
    if (!avant || /\\\(|\\\[/.test(avant)) return; // formule non encore rendue : ne rien toucher
    const apres = avant
      .replace(/([A-Za-zÀ-ÿ])'([A-Za-zÀ-ÿ])/g, '$1’$2')
      .replace(/[ \u202f]([:%»€])/g, '\u00a0$1')
      .replace(/[ \u00a0]([;!?])/g, '\u202f$1')
      .replace(/«[ \u202f]/g, '«\u00a0')
      .replace(/(\d)[ \u00a0](?=\d{3}(?!\d))/g, '$1\u202f')
      .replace(/(\d) (?=[a-zà-ÿ€]|k€|M€|Md€)/g, '$1\u00a0')
      .replace(APPELS, '$1\u00a0');
    if (apres !== avant) n.nodeValue = apres;
  };
  FA.typographie = function (racineDom) {
    const racine = racineDom || document.body;
    const marcheur = document.createTreeWalker(racine, NodeFilter.SHOW_TEXT);
    const noeuds = [];
    while (marcheur.nextNode()) noeuds.push(marcheur.currentNode);
    noeuds.forEach((n) => { if (!exclu(n, document.body)) corriger(n); });
  };
  // Les figures, outils et exercices réécrivent leur texte dynamiquement : la règle est réappliquée à chaque modification.
  FA.observerTypographie = function (racine) {
    if (!racine || !window.MutationObserver) return;
    const obs = new MutationObserver((mutations) => {
      mutations.forEach((m) => {
        if (m.type === 'characterData') { if (!exclu(m.target, document.body)) corriger(m.target); return; }
        m.addedNodes.forEach((n) => {
          if (n.nodeType === 3) { if (!exclu(n, document.body)) corriger(n); }
          else if (n.nodeType === 1 && !(n.classList && n.classList.contains('katex'))) FA.typographie(n);
        });
      });
    });
    obs.observe(racine, { childList: true, subtree: true, characterData: true });
  };

  /* ---------- Rendu des formules ---------- */
  FA.rendreMaths = function (el) {
    if (typeof window.renderMathInElement !== 'function') return;
    window.renderMathInElement(el || document.body, {
      delimiters: [
        { left: '\\[', right: '\\]', display: true },
        { left: '\\(', right: '\\)', display: false }
      ],
      throwOnError: false,
      ignoredTags: ['script', 'noscript', 'style', 'textarea', 'pre', 'code', 'option', 'input']
    });
  };

  /* ---------- Liens automatiques vers le glossaire ----------
     Chaque terme défini au glossaire est lié à sa première occurrence dans
     le texte de la page (hors titres, liens, formules, figures interactives,
     exercices et références). La définition s'affiche au survol. */
  const NON_LIES = new Set(['Augmentation']);
  const EXCLUS_GLOSSAIRE = new Set(['A', 'H1', 'H2', 'H3', 'H4', 'BUTTON', 'LABEL', 'SELECT', 'OPTION', 'CODE', 'PRE', 'SCRIPT', 'STYLE', 'SUMMARY', 'CAPTION', 'TH', 'CITE', 'OUTPUT', 'NAV']);
  const CLASSES_EXCLUES = ['katex', 'schema', 'exercice', 'test-diagnostique', 'references', 'curseurs', 'lecture', 'outil', 'tri', 'examen', 'brut', 'ex-corrige', 'pied-chapitre', 'chapeau', 'objectifs', 'bareme'];
  FA.lierGlossaire = function (racineDom) {
    const g = window.FA_GLOSSAIRE;
    if (!g || !racineDom || document.body.getAttribute('data-page') === 'glossaire') return;
    const echapper = (t) => t.replace(/[.*+?^${}()|[\]\\]/g, '\\$&').replace(/[’']/g, "[’']");
    const termes = g.filter((e) => !NON_LIES.has(e.t)).sort((a, b) => b.t.length - a.t.length);
    const motif = new RegExp('(?<![\\p{L}\\p{N}])(' + termes.map((e) => echapper(e.t)).join('|') + ')(s|x)?(?![\\p{L}\\p{N}])', 'giu');
    const parNorm = new Map(termes.map((e) => [e.t.toLowerCase().replace(/'/g, '’'), e]));
    const dejaLies = new Set();
    const marcheur = document.createTreeWalker(racineDom, NodeFilter.SHOW_TEXT, {
      acceptNode(n) {
        let p = n.parentNode;
        while (p && p !== racineDom) {
          if (EXCLUS_GLOSSAIRE.has(p.nodeName)) return NodeFilter.FILTER_REJECT;
          if (p.classList && CLASSES_EXCLUES.some((c) => p.classList.contains(c))) return NodeFilter.FILTER_REJECT;
          p = p.parentNode;
        }
        return n.nodeValue.trim().length > 2 ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_REJECT;
      }
    });
    const noeuds = [];
    while (marcheur.nextNode()) noeuds.push(marcheur.currentNode);
    const href = racine() + 'ressources/glossaire.html#';
    noeuds.forEach((n) => {
      const txt = n.nodeValue; motif.lastIndex = 0;
      let m, dernier = 0, frag = null;
      while ((m = motif.exec(txt)) !== null) {
        const e = parNorm.get(m[1].toLowerCase().replace(/'/g, '’'));
        if (!e || dejaLies.has(e.id)) continue;
        dejaLies.add(e.id);
        frag = frag || document.createDocumentFragment();
        frag.appendChild(document.createTextNode(txt.slice(dernier, m.index)));
        const a = document.createElement('a');
        a.className = 'terme'; a.href = href + e.id; a.title = e.t + ' : ' + e.d; a.textContent = m[0];
        frag.appendChild(a);
        dernier = m.index + m[0].length;
      }
      if (frag) { frag.appendChild(document.createTextNode(txt.slice(dernier))); n.parentNode.replaceChild(frag, n); }
    });
  };

  /* ---------- Démarrage ---------- */
  document.addEventListener('DOMContentLoaded', () => {
    construireNavigation();
    construireBarre();
    traiterCitations();
    construireSommaire();
    FA.rendreMaths(document.getElementById('contenu'));
    FA.typographie(document.getElementById('contenu'));
    FA.lierGlossaire(document.getElementById('contenu'));
    document.dispatchEvent(new CustomEvent('fa:pret'));
    FA.typographie(document.getElementById('contenu'));
    FA.observerTypographie(document.getElementById('contenu'));
  });
})();
