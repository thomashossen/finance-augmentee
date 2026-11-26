/* ==========================================================================
   Chapitre 0 — figures interactives : Bayes en fréquences naturelles,
   loi binomiale et approximation normale.
   ========================================================================== */
(function () {
  'use strict';
  const FA = window.FA;
  const { nb } = FA;
  const ecrire = (fig, nom, texte) => { const o = fig.querySelector('[data-sortie="' + nom + '"]'); if (o) o.textContent = texte; };

  function figureBayes(fig) {
    const grille = fig.querySelector('.grille-bayes');
    const ch = ['pi', 's', 'c'].map((n) => fig.querySelector('input[name="' + n + '"]'));
    let cases = '';
    for (let i = 0; i < 1000; i++) cases += '<span></span>';
    grille.innerHTML = cases;
    const el = grille.children;
    function maj() {
      const [pi, s, c] = ch.map((x) => parseFloat(x.value) / 100);
      ecrire(fig, 'pi', nb(100 * pi, 1) + ' %'); ecrire(fig, 's', nb(100 * s, 0) + ' %'); ecrire(fig, 'c', nb(100 * c, 1) + ' %');
      const nf = Math.round(1000 * pi), vp = Math.round(nf * s), fn = nf - vp, fp = Math.round((1000 - nf) * (1 - c));
      for (let i = 0; i < 1000; i++) {
        el[i].className = i < vp ? 'vp' : i < nf ? 'fn' : i < nf + fp ? 'fp' : 'vn';
      }
      ecrire(fig, 'alertes', nb(vp + fp, 0)); ecrire(fig, 'vp', nb(vp, 0));
      const vpp = (s * pi) / (s * pi + (1 - c) * (1 - pi));
      ecrire(fig, 'vpp', nb(100 * vpp, 1) + ' %');
    }
    ch.forEach((x) => x.addEventListener('input', maj)); maj();
  }

  function figureBinomiale(fig) {
    const canvas = fig.querySelector('canvas');
    const en = fig.querySelector('input[name="n"]'), ep = fig.querySelector('input[name="p"]');
    const lnF = (k) => { let s = 0; for (let i = 2; i <= k; i++) s += Math.log(i); return s; };
    function maj() {
      const n = parseInt(en.value, 10), p = parseFloat(ep.value) / 100, m = n * p, sd = Math.sqrt(n * p * (1 - p));
      ecrire(fig, 'n', String(n)); ecrire(fig, 'p', nb(100 * p, 1) + ' %'); ecrire(fig, 'esp', nb(m, 2)); ecrire(fig, 'et', nb(sd, 2)); ecrire(fig, 'cond', nb(n * p * (1 - p), 2));
      const kmax = Math.min(n, Math.ceil(m + 5 * sd + 2)), lab = [], bar = [], nor = [];
      for (let k = 0; k <= kmax; k++) {
        lab.push(String(k));
        bar.push(Math.exp(lnF(n) - lnF(k) - lnF(n - k) + k * Math.log(p) + (n - k) * Math.log(1 - p)));
        nor.push(Math.exp(-((k - m) ** 2) / (2 * sd * sd)) / (sd * Math.sqrt(2 * Math.PI)));
      }
      FA.graphique(canvas, (pal) => {
        const o = FA.optionsBase(pal, { titreX: 'Nombre de défauts', titreY: 'Probabilité' });
        return { type: 'bar', data: { labels: lab, datasets: [
          { type: 'bar', label: 'Loi binomiale', data: bar, backgroundColor: pal.vert, barPercentage: 0.9, categoryPercentage: 1 },
          { type: 'line', label: 'Approximation normale', data: nor, borderColor: pal.rouge, borderWidth: 2, pointRadius: 0, tension: 0.3 }
        ] }, options: o };
      });
    }
    [en, ep].forEach((x) => x.addEventListener('input', maj)); maj();
  }

  const FIGURES = { bayes: figureBayes, binomiale: figureBinomiale };
  document.addEventListener('fa:pret', () => {
    document.querySelectorAll('[data-figure]').forEach((fig) => { const f = FIGURES[fig.getAttribute('data-figure')]; if (f) f(fig); });
  });
})();
