/* ==========================================================================
   Chapitre 6 — figures interactives : profil de VAN, simulation de Monte-Carlo.
   ========================================================================== */
(function () {
  'use strict';
  const FA = window.FA;
  const { nb } = FA;
  const ecrire = (fig, nom, texte) => { const o = fig.querySelector('[data-sortie="' + nom + '"]'); if (o) o.textContent = texte; };
  const van = (I, F, r) => -I + F.reduce((s, f, t) => s + f / Math.pow(1 + r, t + 1), 0);

  function figureProfil(fig) {
    const canvas = fig.querySelector('canvas');
    const ch = ['I', 'G', 'C', 'a1'].map((n) => fig.querySelector('input[name="' + n + '"]'));
    function maj() {
      const [I, G, C, a1] = ch.map((c) => parseFloat(c.value));
      ecrire(fig, 'I', nb(I, 0) + ' k€'); ecrire(fig, 'G', nb(G, 0) + ' k€'); ecrire(fig, 'C', nb(C, 0) + ' k€'); ecrire(fig, 'a1', nb(a1, 0) + ' %');
      const F = [a1 / 100, 0.7, 0.9, 1, 1].map((a) => a * G - C);
      ecrire(fig, 'van10', nb(van(I, F, 0.1), 1) + ' k€');
      const t = FA.tri ? FA.tri(I, F) : NaN;
      ecrire(fig, 'tri', isFinite(t) ? nb(100 * t, 1) + ' %' : 'inexistant sur l’intervalle étudié');
      const pts = []; for (let r = 0; r <= 0.4001; r += 0.005) pts.push({ x: 100 * r, y: van(I, F, r) });
      FA.graphique(canvas, (pal) => {
        const o = FA.optionsBase(pal, { titreX: 'Taux d’actualisation (%)', titreY: 'VAN (milliers d’euros)' });
        o.scales.x.min = 0; o.scales.x.max = 40; o.plugins.legend.display = false;
        return { type: 'scatter', data: { datasets: [
          { data: pts, showLine: true, pointRadius: 0, borderColor: pal.vert, borderWidth: 2.5 },
          { data: [{ x: 0, y: 0 }, { x: 40, y: 0 }], showLine: true, pointRadius: 0, borderColor: pal.encre3, borderWidth: 1 },
          { data: isFinite(t) && t >= 0 && t <= 0.4 ? [{ x: 100 * t, y: 0 }] : [], pointRadius: 5, backgroundColor: pal.rouge, borderColor: pal.rouge }
        ] }, options: o };
      });
    }
    ch.forEach((c) => c.addEventListener('input', maj)); maj();
  }

  function figureMonteCarlo(fig) {
    const canvas = fig.querySelector('canvas');
    const ch = ['mu', 'sg', 'sa', 'dep'].map((n) => fig.querySelector('input[name="' + n + '"]'));
    function maj() {
      const [mu, sg, sa, dep] = ch.map((c) => parseFloat(c.value));
      ecrire(fig, 'mu', nb(mu, 0)); ecrire(fig, 'sg', nb(sg, 0) + ' %'); ecrire(fig, 'sa', nb(sa, 0) + ' points'); ecrire(fig, 'dep', nb(dep, 0) + ' %');
      const alea = FA.creerAlea(2026), n = 5000, I0 = 600, C = 90, r = 0.1, prof = [0.4, 0.7, 0.9, 1, 1], res = [];
      for (let k = 0; k < n; k++) {
        const G = Math.max(0, mu * (1 + (sg / 100) * alea.normale()));
        const ad = Math.min(1, Math.max(0, 0.85 + (sa / 100) * alea.normale()));
        const I = I0 * (1 + (dep / 100) * alea.u());
        res.push(van(I, prof.map((a) => a * ad * G - C), r));
      }
      res.sort((a, b) => a - b);
      const esp = res.reduce((s, x) => s + x, 0) / n, pp = res.filter((x) => x < 0).length / n, q05 = res[Math.floor(0.05 * n)];
      ecrire(fig, 'esp', nb(esp, 0) + ' k€'); ecrire(fig, 'pperte', nb(100 * pp, 1) + ' %'); ecrire(fig, 'q05', nb(q05, 0) + ' k€');
      const mn = res[0], mx = res[n - 1], nb_ = 30, w = (mx - mn) / nb_ || 1, bins = new Array(nb_).fill(0);
      res.forEach((x) => { bins[Math.min(nb_ - 1, Math.floor((x - mn) / w))]++; });
      const labels = bins.map((_, i) => nb(mn + (i + 0.5) * w, 0));
      FA.graphique(canvas, (pal) => {
        const o = FA.optionsBase(pal, { titreX: 'VAN simulée (milliers d’euros)', titreY: 'Nombre de tirages' }); o.plugins.legend.display = false;
        return { type: 'bar', data: { labels, datasets: [{ data: bins, backgroundColor: bins.map((_, i) => (mn + (i + 0.5) * w < 0 ? pal.rouge : pal.vert)), barPercentage: 1, categoryPercentage: 1 }] }, options: o };
      });
    }
    ch.forEach((c) => c.addEventListener('input', maj)); maj();
  }


  function figureTornade(fig) {
    const canvas = fig.querySelector('canvas'), ev = fig.querySelector('input[name="v"]');
    const base = { I: 600, G: 320, C: 90, a1: 0.4, r: 0.1 };
    const calc = (h) => van(h.I, [h.a1, 0.7, 0.9, 1, 1].map((a) => a * h.G - h.C), h.r);
    const hyp = [['Gain de croisière', 'G', 1], ['Coûts annuels', 'C', -1], ['Investissement', 'I', -1], ['Taux d’actualisation', 'r', -1], ['Montée en charge initiale', 'a1', 1]];
    function maj() {
      const v = parseFloat(ev.value) / 100, v0 = calc(base);
      ecrire(fig, 'v', '± ' + nb(100 * v, 0) + ' %'); ecrire(fig, 'base', nb(v0, 0) + ' k€');
      const lignes = hyp.map(([nom, cle, sens]) => {
        const bas = calc({ ...base, [cle]: base[cle] * (1 - v * sens) }), haut = calc({ ...base, [cle]: base[cle] * (1 + v * sens) });
        return { nom, bas: Math.min(bas, haut), haut: Math.max(bas, haut) };
      }).sort((a, b) => (b.haut - b.bas) - (a.haut - a.bas));
      ecrire(fig, 'crit', lignes[0].nom.toLowerCase());
      FA.graphique(canvas, (pal) => {
        const o = FA.optionsBase(pal, { titreX: 'VAN (milliers d’euros)' });
        o.indexAxis = 'y'; o.plugins.legend.display = false;
        o.scales.x.title = { display: true, text: 'VAN (milliers d’euros)', color: pal.encre2 };
        return { type: 'bar', data: { labels: lignes.map((l) => l.nom), datasets: [
          { label: 'Défavorable', data: lignes.map((l) => [l.bas, v0]), backgroundColor: pal.rouge },
          { label: 'Favorable', data: lignes.map((l) => [v0, l.haut]), backgroundColor: pal.vert }
        ] }, options: { ...o, scales: { ...o.scales, x: { ...o.scales.x, stacked: false }, y: { ...o.scales.y, stacked: true } } } };
      });
    }
    ev.addEventListener('input', maj); maj();
  }

  const FIGURES = { 'profil-van': figureProfil, 'monte-carlo': figureMonteCarlo, tornade: figureTornade };
  document.addEventListener('fa:pret', () => {
    document.querySelectorAll('[data-figure]').forEach((fig) => { const f = FIGURES[fig.getAttribute('data-figure')]; if (f) f(fig); });
  });
})();
