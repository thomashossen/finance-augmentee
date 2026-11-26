/* ==========================================================================
   Chapitre 4 — figures interactives (curseurs et graphiques recalculés).
   Chaque figure est montée sur un élément <figure data-figure="...">.
   ========================================================================== */
(function () {
  'use strict';
  const FA = window.FA;
  const { nb } = FA;

  function lier(fig, noms, maj) {
    const champs = {};
    noms.forEach((n) => { champs[n] = fig.querySelector('input[name="' + n + '"]'); });
    const lire = () => { const v = {}; noms.forEach((n) => { v[n] = parseFloat(champs[n].value); }); return v; };
    noms.forEach((n) => champs[n].addEventListener('input', () => maj(lire())));
    maj(lire());
  }
  const ecrire = (fig, nom, texte) => { const o = fig.querySelector('[data-sortie="' + nom + '"]'); if (o) o.textContent = texte; };

  /* ---------- Figure 4.1 : fonction logistique ---------- */
  function figureLogistique(fig) {
    const canvas = fig.querySelector('canvas');
    lier(fig, ['b0', 'b1'], (v) => {
      ecrire(fig, 'b0', nb(v.b0, 2)); ecrire(fig, 'b1', nb(v.b1, 3));
      const pts = []; for (let x = 0; x <= 100; x += 1) pts.push({ x, y: 100 * FA.logistique(v.b0 + v.b1 * x) });
      const x50 = -v.b0 / v.b1;
      ecrire(fig, 'p35', nb(100 * FA.logistique(v.b0 + v.b1 * 35), 2) + ' %');
      ecrire(fig, 'x50', x50 >= 0 && x50 <= 100 ? nb(x50, 1) + ' %' : 'hors de l’intervalle');
      ecrire(fig, 'pente', nb(100 * v.b1 / 4, 2) + ' point par point');
      FA.graphique(canvas, (pal) => {
        const o = FA.optionsBase(pal, { titreX: 'Taux d’endettement (%)', titreY: 'Probabilité de défaut (%)' });
        o.scales.x.min = 0; o.scales.x.max = 100; o.scales.y.min = 0; o.scales.y.max = 100;
        o.plugins.legend.display = false;
        return { type: 'scatter', data: { datasets: [{ data: pts, showLine: true, pointRadius: 0, borderColor: pal.vert, borderWidth: 2.5 }] }, options: o };
      });
    });
  }

  /* ---------- Figure 4.2 : modèle binormal, courbe ROC et seuil de coût minimal ---------- */
  function figureROC(fig) {
    const cROC = fig.querySelector('canvas[data-role="roc"]');
    const cCout = fig.querySelector('canvas[data-role="cout"]');
    lier(fig, ['d', 'pi', 'ratio'], (v) => {
      const d = v.d, pi = v.pi / 100, k = v.ratio; // k = C_FN / C_FP, avec C_FP = 1
      ecrire(fig, 'd', nb(d, 2)); ecrire(fig, 'pi', nb(v.pi, 1) + ' %'); ecrire(fig, 'ratio', nb(k, 0));
      const roc = [], cout = [];
      let meilleur = { c: 0, cout: Infinity, tpr: 0, fpr: 0 };
      for (let c = -4; c <= d + 4.0001; c += 0.02) {
        const tpr = 1 - FA.Phi(c - d), fpr = 1 - FA.Phi(c);
        const ct = pi * (1 - tpr) * k + (1 - pi) * fpr;
        roc.push({ x: fpr, y: tpr }); cout.push({ x: c, y: ct });
        if (ct < meilleur.cout) meilleur = { c, cout: ct, tpr, fpr };
      }
      roc.reverse();
      const auc = FA.Phi(d / Math.SQRT2), ks = 2 * FA.Phi(d / 2) - 1;
      const cAnalytique = d > 0 ? d / 2 + Math.log((1 - pi) / (pi * k)) / d : NaN;
      ecrire(fig, 'auc', nb(auc, 3)); ecrire(fig, 'gini', nb(2 * auc - 1, 3)); ecrire(fig, 'ks', nb(ks, 3));
      ecrire(fig, 'seuil', isFinite(cAnalytique) ? nb(cAnalytique, 2) : 'indéfini');
      ecrire(fig, 'point', 'rappel ' + nb(100 * meilleur.tpr, 1) + ' %, faux positifs ' + nb(100 * meilleur.fpr, 1) + ' %');
      const pente = (1 - pi) / (pi * k);
      FA.graphique(cROC, (pal) => {
        const o = FA.optionsBase(pal, { titreX: 'Taux de faux positifs', titreY: 'Taux de vrais positifs' });
        o.scales.x.min = 0; o.scales.x.max = 1; o.scales.y.min = 0; o.scales.y.max = 1;
        const iso = [];
        for (let x = 0; x <= 1.0001; x += 0.05) { const y = meilleur.tpr + pente * (x - meilleur.fpr); if (y >= 0 && y <= 1) iso.push({ x, y }); }
        return { type: 'scatter', data: { datasets: [
          { label: 'Courbe ROC', data: roc, showLine: true, pointRadius: 0, borderColor: pal.vert, borderWidth: 2.5 },
          { label: 'Droite d’iso-coût tangente', data: iso, showLine: true, pointRadius: 0, borderColor: pal.ambre, borderDash: [6, 4], borderWidth: 1.5 },
          { label: 'Seuil de coût minimal', data: [{ x: meilleur.fpr, y: meilleur.tpr }], pointRadius: 5, backgroundColor: pal.rouge, borderColor: pal.rouge },
          { label: 'Modèle aléatoire', data: [{ x: 0, y: 0 }, { x: 1, y: 1 }], showLine: true, pointRadius: 0, borderColor: pal.encre3, borderDash: [3, 3], borderWidth: 1 }
        ] }, options: o };
      });
      FA.graphique(cCout, (pal) => {
        const o = FA.optionsBase(pal, { titreX: 'Seuil sur le score (unités d’écart-type)', titreY: 'Coût espéré par dossier' });
        o.plugins.legend.display = false;
        return { type: 'scatter', data: { datasets: [
          { data: cout, showLine: true, pointRadius: 0, borderColor: pal.lien, borderWidth: 2 },
          { data: [{ x: meilleur.c, y: meilleur.cout }], pointRadius: 5, backgroundColor: pal.rouge, borderColor: pal.rouge }
        ] }, options: o };
      });
    });
  }

  /* ---------- Figure 4.3 : loi de Benford et signature d’un fractionnement ---------- */
  function figureBenford(fig) {
    const canvas = fig.querySelector('canvas');
    const B = [1, 2, 3, 4, 5, 6, 7, 8, 9].map((d) => Math.log10(1 + 1 / d));
    lier(fig, ['delta'], (v) => {
      const delta = v.delta / 100;
      ecrire(fig, 'delta', nb(v.delta, 1) + ' point' + (v.delta >= 2 ? 's' : ''));
      const masse = B.slice(4).reduce((s, p) => s + p, 0);
      const m = B.map((p, i) => (i === 3 ? p + delta : i >= 4 ? p - delta * p / masse : p));
      const mad = m.reduce((s, p, i) => s + Math.abs(p - B[i]), 0) / 9;
      ecrire(fig, 'mad', nb(mad, 4));
      ecrire(fig, 'classe', mad < 0.006 ? 'conformité étroite' : mad < 0.012 ? 'conformité acceptable' : mad < 0.015 ? 'conformité marginale' : 'non-conformité');
      FA.graphique(canvas, (pal) => {
        const o = FA.optionsBase(pal, { titreX: 'Premier chiffre significatif', titreY: 'Proportion (%)' });
        return { type: 'bar', data: { labels: ['1', '2', '3', '4', '5', '6', '7', '8', '9'], datasets: [
          { label: 'Population avec fractionnement', data: m.map((p) => 100 * p), backgroundColor: pal.vert },
          { label: 'Loi de Benford', type: 'line', data: B.map((p) => 100 * p), borderColor: pal.rouge, backgroundColor: pal.rouge, pointRadius: 3, borderWidth: 2 }
        ] }, options: o };
      });
    });
  }

  /* ---------- Figure 4.4 : lissage exponentiel simple ---------- */
  function figureLissage(fig) {
    const canvas = fig.querySelector('canvas');
    const y = [612, 588, 640, 655, 603, 671, 702, 664, 690, 735, 708, 742];
    const mois = ['jan.', 'fév.', 'mars', 'avr.', 'mai', 'juin', 'juil.', 'août', 'sept.', 'oct.', 'nov.', 'déc.'];
    const lisser = (a) => { const l = [y[0]], p = [null]; for (let t = 1; t < y.length; t++) { p.push(l[t - 1]); l.push(a * y[t] + (1 - a) * l[t - 1]); } return { l, p }; };
    const sce = (a) => { const { p } = lisser(a); return p.reduce((s, x, t) => (t ? s + (y[t] - x) ** 2 : s), 0); };
    let aOpt = 0.05, best = Infinity;
    for (let a = 0.01; a <= 0.99; a += 0.01) { const s = sce(a); if (s < best) { best = s; aOpt = a; } }
    lier(fig, ['alpha'], (v) => {
      const a = v.alpha;
      const { l, p } = lisser(a);
      const rmse = Math.sqrt(sce(a) / (y.length - 1));
      ecrire(fig, 'alpha', nb(a, 2)); ecrire(fig, 'rmse', nb(rmse, 1) + ' k€'); ecrire(fig, 'opt', nb(aOpt, 2)); ecrire(fig, 'prev', nb(l[l.length - 1], 1) + ' k€');
      FA.graphique(canvas, (pal) => {
        const o = FA.optionsBase(pal, { titreY: 'Encaissements (k€)' });
        return { type: 'line', data: { labels: mois.concat(['jan. N+1']), datasets: [
          { label: 'Observé', data: y.concat([null]), borderColor: pal.encre, backgroundColor: pal.encre, pointRadius: 3, borderWidth: 2 },
          { label: 'Prévision à un pas', data: p.concat([l[l.length - 1]]), borderColor: pal.vert, backgroundColor: pal.vert, borderDash: [6, 4], pointRadius: 3, borderWidth: 2 }
        ] }, options: o };
      });
    });
  }

  const FIGURES = { logistique: figureLogistique, roc: figureROC, benford: figureBenford, lissage: figureLissage };
  document.addEventListener('fa:pret', () => {
    document.querySelectorAll('[data-figure]').forEach((fig) => {
      const f = FIGURES[fig.getAttribute('data-figure')];
      if (f) f(fig);
    });
  });
})();
