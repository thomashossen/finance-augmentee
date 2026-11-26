/* ==========================================================================
   Chapitre 1 — figures interactives (disruption, Bass) et test diagnostique.
   ========================================================================== */
(function () {
  'use strict';
  const FA = window.FA;
  const { nb } = FA;
  const ecrire = (fig, nom, texte) => { const o = fig.querySelector('[data-sortie="' + nom + '"]'); if (o) o.textContent = texte; };

  function figureDisruption(fig) {
    const canvas = fig.querySelector('canvas');
    const ch = ['gi', 'ge', 'gd'].map((n) => fig.querySelector('input[name="' + n + '"]'));
    function maj() {
      const [gi, ge, gd] = ch.map((c) => parseFloat(c.value) / 100);
      ecrire(fig, 'gi', nb(100 * gi, 0) + ' %'); ecrire(fig, 'ge', nb(100 * ge, 0) + ' %'); ecrire(fig, 'gd', nb(100 * gd, 0) + ' %');
      const t1 = ge > gd ? Math.log(100 / 50) / Math.log((1 + ge) / (1 + gd)) : Infinity;
      ecrire(fig, 't1', isFinite(t1) ? nb(t1, 1) + ' ans' : 'jamais (croissance insuffisante)');
      ecrire(fig, 't0', gi >= gd ? 'la date initiale (et l’écart se creuse)' : 'la date initiale (l’écart se réduit)');
      const H = 20, s = (v0, g) => { const a = []; for (let t = 0; t <= H; t += 0.5) a.push({ x: t, y: v0 * Math.pow(1 + g, t) }); return a; };
      FA.graphique(canvas, (pal) => {
        const o = FA.optionsBase(pal, { titreX: 'Années', titreY: 'Performance (indice, échelle logarithmique)' });
        o.scales.x.min = 0; o.scales.x.max = H; o.scales.y.type = 'logarithmic';
        return { type: 'scatter', data: { datasets: [
          { label: 'Exigences du cœur de marché', data: s(100, gd), showLine: true, pointRadius: 0, borderColor: pal.encre3, borderDash: [6, 4], borderWidth: 2 },
          { label: 'Offre des acteurs établis', data: s(110, gi), showLine: true, pointRadius: 0, borderColor: pal.lien, borderWidth: 2.5 },
          { label: 'Offre de l’entrant', data: s(50, ge), showLine: true, pointRadius: 0, borderColor: pal.rouge, borderWidth: 2.5 }
        ] }, options: o };
      });
    }
    ch.forEach((c) => c.addEventListener('input', maj)); maj();
  }

  function figureBass(fig) {
    const canvas = fig.querySelector('canvas');
    const ep = fig.querySelector('input[name="p"]'), eq = fig.querySelector('input[name="q"]');
    function maj() {
      const p = parseFloat(ep.value), q = parseFloat(eq.value);
      ecrire(fig, 'p', nb(p, 3)); ecrire(fig, 'q', nb(q, 2));
      const F = (t) => (1 - Math.exp(-(p + q) * t)) / (1 + (q / p) * Math.exp(-(p + q) * t));
      const ts = q > p ? Math.log(q / p) / (p + q) : 0;
      ecrire(fig, 'tpic', q > p ? nb(ts, 1) + ' ans' : 'dès le lancement');
      ecrire(fig, 'fpic', q > p ? nb(100 * (0.5 - p / (2 * q)), 1) + ' %' : '0 %');
      ecrire(fig, 't50', nb(Math.log(2 + q / p) / (p + q), 1) + ' ans');
      const H = 30, cum = [], fl = [];
      for (let t = 0; t <= H; t += 0.25) { const f = F(t); cum.push({ x: t, y: 100 * f }); fl.push({ x: t, y: 100 * (p + q * f) * (1 - f) }); }
      FA.graphique(canvas, (pal) => {
        const o = FA.optionsBase(pal, { titreX: 'Années depuis le lancement', titreY: 'Part cumulée (%)' });
        o.scales.x.min = 0; o.scales.x.max = H; o.scales.y.min = 0; o.scales.y.max = 100;
        o.scales.y2 = { position: 'right', min: 0, grid: { drawOnChartArea: false }, ticks: { color: pal.encre2 }, title: { display: true, text: 'Adoptions (% du marché par an)', color: pal.encre2 } };
        return { type: 'scatter', data: { datasets: [
          { label: 'Part cumulée', data: cum, showLine: true, pointRadius: 0, borderColor: pal.vert, borderWidth: 2.5 },
          { label: 'Adoptions par an', data: fl, showLine: true, pointRadius: 0, borderColor: pal.rouge, borderDash: [5, 4], borderWidth: 2, yAxisID: 'y2' }
        ] }, options: o };
      });
    }
    [ep, eq].forEach((c) => c.addEventListener('input', maj)); maj();
  }

  /* ---------- Test diagnostique ---------- */
  const TEST = [
    { q: 'Que signifie la non-rivalité de la donnée ?', o: ['Elle ne peut appartenir à personne', 'Elle peut être utilisée simultanément par plusieurs acteurs sans s’épuiser', 'Elle ne peut pas être vendue', 'Elle perd sa valeur dès qu’elle est partagée'], c: 1, e: 'Un même jeu de données peut servir à plusieurs usages simultanés ; d’où des rendements croissants (chapitre 1).' },
    { q: 'Un référentiel compte 1 000 clients et 4 champs obligatoires ; 200 champs sont vides. Quelle est la complétude ?', o: ['80 %', '95 %', '96 %', '20 %'], c: 1, e: '1 − 200 / 4 000 = 95 % (chapitre 1).' },
    { q: 'La moitié du temps d’un processus est accélérée d’un facteur 10. Quel est le facteur d’accélération global ?', o: ['Environ 5', 'Environ 1,8', '10', '2'], c: 1, e: '1 / (0,5 + 0,05) ≈ 1,82 : loi d’Amdahl (chapitre 1).' },
    { q: 'Un prestataire d’initiation de paiement…', o: ['tient le compte du client', 'agrège les comptes de plusieurs banques', 'déclenche un virement depuis le compte du client sans détenir les fonds', 'émet des cartes de paiement'], c: 2, e: 'Rôle défini par la deuxième directive sur les services de paiement (chapitre 2).' },
    { q: 'Dans l’Union, la commission d’interchange sur une carte de débit de consommateur est plafonnée à…', o: ['0,2 %', '0,3 %', '1 %', 'elle n’est pas plafonnée'], c: 0, e: 'Règlement (UE) 2015/751 : 0,2 % pour le débit, 0,3 % pour le crédit (chapitre 2).' },
    { q: 'Quel article du RGPD encadre les décisions fondées exclusivement sur un traitement automatisé ?', o: ['Article 5', 'Article 15', 'Article 22', 'Article 83'], c: 2, e: 'Article 22, interprété par la Cour de justice dans l’arrêt SCHUFA (chapitres 3 et 4).' },
    { q: 'Au sens du règlement européen sur l’IA, un système d’évaluation de la solvabilité des particuliers est…', o: ['interdit', 'à haut risque', 'à risque limité', 'hors champ'], c: 1, e: 'Il figure à l’annexe III ; ses obligations ont été reportées au 2 décembre 2027 (chapitres 3 et 4).' },
    { q: 'Une aire sous la courbe ROC de 0,5 signifie que le modèle…', o: ['est parfait', 'classe les individus au hasard', 'se trompe une fois sur deux sur les défauts mais jamais sur les sains', 'a un seuil mal choisi'], c: 1, e: 'L’AUC est la probabilité qu’un défaillant tiré au hasard ait un score plus risqué qu’un sain : 0,5 correspond au hasard (chapitre 4).' },
    { q: 'L’écart sur mix d’un chiffre d’affaires mesure…', o: ['la variation des prix', 'la variation du volume total', 'la modification de la composition des ventes à volume total donné', 'l’effet de change'], c: 2, e: 'Voir la définition 5.1 (chapitre 5).' },
    { q: 'Un outil d’IA générative produit un commentaire de gestion. La bonne pratique consiste à…', o: ['le publier s’il est bien rédigé', 'lui fournir les seuls chiffres et faits validés et vérifier chaque affirmation', 'lui demander de recalculer les écarts', 'le relire seulement si les écarts sont importants'], c: 1, e: 'Ancrer la génération et vérifier : chiffres traçables, causes rattachées à des faits fournis (chapitre 5).' },
    { q: 'Pour comparer deux projets de tailles très différentes, le critère le plus fiable est…', o: ['le taux de rentabilité interne', 'la valeur actuelle nette', 'le délai de récupération', 'le retour sur investissement comptable'], c: 1, e: 'La VAN mesure la création de valeur en euros ; le TRI ignore la taille et peut être multiple (chapitre 6).' },
    { q: 'Pourquoi lancer un pilote avant un déploiement complet ?', o: ['Pour retarder la décision', 'Parce qu’il est toujours moins cher', 'Pour acquérir l’option d’investir après avoir réduit l’incertitude', 'Pour éviter l’analyse de conformité'], c: 2, e: 'Un pilote a la valeur d’une option réelle, d’autant plus élevée que l’incertitude est forte (chapitre 6).' }
  ];
  function testDiagnostique(zone) {
    let h = '<ol class="test-liste">';
    TEST.forEach((it, i) => {
      h += '<li class="test-item"><p class="test-q">' + it.q + '</p>';
      it.o.forEach((opt, j) => { h += '<label class="test-opt"><input type="radio" name="tq' + i + '" value="' + j + '"> ' + opt + '</label>'; });
      h += '<p class="test-retour" hidden></p></li>';
    });
    h += '</ol><p><button type="button" class="bouton principal" data-action="corriger-test">Afficher mon résultat</button> <button type="button" class="bouton" data-action="effacer-test">Recommencer</button></p><p class="test-score" aria-live="polite"></p>';
    zone.innerHTML = h;
    zone.querySelector('[data-action="corriger-test"]').addEventListener('click', () => {
      let s = 0;
      zone.querySelectorAll('.test-item').forEach((li, i) => {
        const c = li.querySelector('input:checked'), r = li.querySelector('.test-retour'), ok = c && parseInt(c.value, 10) === TEST[i].c;
        if (ok) s++;
        r.hidden = false; r.className = 'test-retour ' + (ok ? 'juste' : 'faux');
        r.textContent = (ok ? 'Exact. ' : (c ? 'Inexact. ' : 'Sans réponse. ') + 'Réponse attendue : ' + TEST[i].o[TEST[i].c] + '. ') + TEST[i].e;
      });
      zone.querySelector('.test-score').textContent = 'Résultat : ' + s + ' sur ' + TEST.length + '. Ce test n’est pas noté ; notez votre score pour le comparer en séance 6.';
    });
    zone.querySelector('[data-action="effacer-test"]').addEventListener('click', () => testDiagnostique(zone));
  }

  const FIGURES = { disruption: figureDisruption, bass: figureBass };
  document.addEventListener('fa:pret', () => {
    document.querySelectorAll('[data-figure]').forEach((fig) => { const f = FIGURES[fig.getAttribute('data-figure')]; if (f) f(fig); });
    const z = document.getElementById('test-diagnostique'); if (z) testDiagnostique(z);
  });
})();
