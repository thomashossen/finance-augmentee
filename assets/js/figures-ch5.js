/* ==========================================================================
   Chapitre 5 — figures interactives : décomposition des écarts, sondage.
   ========================================================================== */
(function () {
  'use strict';
  const FA = window.FA;
  const { nb } = FA;
  const ecrire = (fig, nom, texte) => { const o = fig.querySelector('[data-sortie="' + nom + '"]'); if (o) o.textContent = texte; };
  const signe = (x) => (x >= 0 ? '+' : '−') + nb(Math.abs(x), 0) + ' €';

  function figureEcarts(fig) {
    const canvas = fig.querySelector('canvas');
    const ch = ['qa', 'qb', 'pa', 'pb'].map((n) => fig.querySelector('input[name="' + n + '"]'));
    const qb = [1000, 500], pb = [100, 250];
    function maj() {
      const [qa, qbr, pa, pbr] = ch.map((c) => parseFloat(c.value));
      const qr = [qa, qbr], pr = [pa, pbr];
      ecrire(fig, 'qa', nb(qa, 0)); ecrire(fig, 'qb', nb(qbr, 0)); ecrire(fig, 'pa', nb(pa, 0) + ' €'); ecrire(fig, 'pb', nb(pbr, 0) + ' €');
      const Qb = qb[0] + qb[1], Qr = qr[0] + qr[1], CAb = qb[0] * pb[0] + qb[1] * pb[1], CAr = qr[0] * pr[0] + qr[1] * pr[1];
      const s = [qb[0] / Qb, qb[1] / Qb], pbar = CAb / Qb;
      const Evol = (Qr - Qb) * pbar, Emix = (qr[0] - s[0] * Qr) * pb[0] + (qr[1] - s[1] * Qr) * pb[1], Eprix = (pr[0] - pb[0]) * qr[0] + (pr[1] - pb[1]) * qr[1];
      ecrire(fig, 'total', signe(CAr - CAb)); ecrire(fig, 'vol', signe(Evol)); ecrire(fig, 'mix', signe(Emix)); ecrire(fig, 'prix', signe(Eprix));
      const n1 = CAb + Evol, n2 = n1 + Emix;
      FA.graphique(canvas, (pal) => {
        const o = FA.optionsBase(pal, { titreY: 'Euros' }); o.plugins.legend.display = false;
        const vals = [[0, CAb], [CAb, n1], [n1, n2], [n2, CAr], [0, CAr]];
        const couleurs = [pal.encre3, Evol >= 0 ? pal.vert : pal.rouge, Emix >= 0 ? pal.vert : pal.rouge, Eprix >= 0 ? pal.vert : pal.rouge, pal.lien];
        const mn = Math.min(CAb, CAr, n1, n2), mx = Math.max(CAb, CAr, n1, n2);
        o.scales.y.min = Math.floor((mn - 0.15 * (mx - mn + 1000)) / 1000) * 1000;
        o.scales.y.max = Math.ceil((mx + 0.1 * (mx - mn + 1000)) / 1000) * 1000;
        return { type: 'bar', data: { labels: ['Chiffre d’affaires budgété', 'Effet volume', 'Effet mix', 'Effet prix', 'Chiffre d’affaires réalisé'], datasets: [{ data: vals, backgroundColor: couleurs }] }, options: o };
      });
    }
    ch.forEach((c) => c.addEventListener('input', maj)); maj();
  }

  function figureSondage(fig) {
    const canvas = fig.querySelector('canvas');
    const ep = fig.querySelector('input[name="p"]'), en = fig.querySelector('input[name="n"]');
    function maj() {
      const p = parseFloat(ep.value) / 100, n = parseInt(en.value, 10);
      ecrire(fig, 'p', nb(100 * p, 1) + ' %'); ecrire(fig, 'n', String(n));
      ecrire(fig, 'det', nb(100 * (1 - Math.pow(1 - p, n)), 1) + ' %');
      ecrire(fig, 'n95', nb(Math.ceil(Math.log(0.05) / Math.log(1 - p)), 0) + ' éléments');
      const pts = []; for (let k = 0; k <= 500; k += 5) pts.push({ x: k, y: 100 * (1 - Math.pow(1 - p, k)) });
      FA.graphique(canvas, (pal) => {
        const o = FA.optionsBase(pal, { titreX: 'Taille de l’échantillon', titreY: 'Probabilité de détection (%)' });
        o.scales.x.min = 0; o.scales.x.max = 500; o.scales.y.min = 0; o.scales.y.max = 100; o.plugins.legend.display = false;
        return { type: 'scatter', data: { datasets: [
          { data: pts, showLine: true, pointRadius: 0, borderColor: pal.vert, borderWidth: 2.5 },
          { data: [{ x: n, y: 100 * (1 - Math.pow(1 - p, n)) }], pointRadius: 5, backgroundColor: pal.rouge, borderColor: pal.rouge },
          { data: [{ x: 0, y: 95 }, { x: 500, y: 95 }], showLine: true, pointRadius: 0, borderColor: pal.encre3, borderDash: [4, 4], borderWidth: 1 }
        ] }, options: o };
      });
    }
    [ep, en].forEach((c) => c.addEventListener('input', maj)); maj();
  }

  const FIGURES = { ecarts: figureEcarts, sondage: figureSondage };
  document.addEventListener('fa:pret', () => {
    document.querySelectorAll('[data-figure]').forEach((fig) => { const f = FIGURES[fig.getAttribute('data-figure')]; if (f) f(fig); });
  });
})();
