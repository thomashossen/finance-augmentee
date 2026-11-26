/* ==========================================================================
   Chapitre 3 — figures interactives.
   ========================================================================== */
(function () {
  'use strict';
  const FA = window.FA;
  const { nb } = FA;
  const ecrire = (fig, nom, texte) => { const o = fig.querySelector('[data-sortie="' + nom + '"]'); if (o) o.textContent = texte; };

  /* ---------- Figure 3.1 : distance de Levenshtein ---------- */
  function figureLevenshtein(fig) {
    const ea = fig.querySelector('input[name="a"]'), eb = fig.querySelector('input[name="b"]'), es = fig.querySelector('input[name="seuil"]'), eu = fig.querySelector('select[name="usage"]');
    const zone = fig.querySelector('[data-sortie-html="matrice"]');
    const EXEMPLES = { criblage: ['MOHAMMED AL HASSAN', 'MOHAMED ALHASAN'], verification: ['SARL DUPONT BATIMENT', 'SARL DUPOND BATIMENTS'] };
    function maj() {
      const usage = eu.value;
      const a = ea.value.toUpperCase(), b = eb.value.toUpperCase(), seuil = parseFloat(es.value);
      const { d, D } = FA.levenshtein(a, b);
      const s = Math.max(a.length, b.length) ? 1 - d / Math.max(a.length, b.length) : 1;
      ecrire(fig, 'libelle-a', usage === 'criblage' ? 'Nom figurant sur la liste de gel des avoirs' : 'Titulaire du compte destinataire');
      ecrire(fig, 'seuil', nb(seuil, 2)); ecrire(fig, 'd', String(d)); ecrire(fig, 's', nb(s, 3));
      let decision;
      if (usage === 'criblage') {
        decision = s >= seuil ? 'correspondance probable avec une personne visée : alerte, virement suspendu jusqu’à son examen par un analyste'
                              : 'aucune correspondance avec la liste : le virement est exécuté';
      } else {
        decision = d === 0 ? 'concordance : le nom correspond au titulaire, le payeur autorise le virement'
                 : s >= seuil ? 'concordance partielle : la banque indique au payeur le nom du titulaire, et le payeur décide en connaissance de cause'
                 : 'absence de concordance : le payeur est averti que le nom ne correspond pas au titulaire avant d’autoriser le virement';
      }
      ecrire(fig, 'decision', decision);
      zone.innerHTML = a.length <= 16 && b.length <= 16 ? FA.matriceLevenshtein(a, b, D)
        : '<p class="note">Matrice masquée au-delà de seize caractères.</p>';
    }
    eu.addEventListener('change', () => { [ea.value, eb.value] = EXEMPLES[eu.value]; maj(); });
    [ea, eb, es].forEach((e) => e.addEventListener('input', maj));
    maj();
  }

  /* ---------- Figure 3.2 : plafonds d'amende ---------- */
  function figureSanctions(fig) {
    const canvas = fig.querySelector('canvas');
    const eca = fig.querySelector('input[name="logca"]'), epme = fig.querySelector('input[name="pme"]');
    const fmt = (x) => (x >= 1000 ? nb(x / 1000, 1) + ' Md€' : nb(x, x < 10 ? 2 : 1) + ' M€');
    function maj() {
      const ca = Math.pow(10, parseFloat(eca.value)), pme = epme.value === '1';
      const f = (fixe, taux, c) => (pme ? Math.min(fixe, taux * c) : Math.max(fixe, taux * c));
      ecrire(fig, 'ca', fmt(ca)); ecrire(fig, 'statut', pme ? 'petite ou moyenne entreprise' : 'grande entreprise');
      ecrire(fig, 'p1', fmt(f(35, 0.07, ca))); ecrire(fig, 'p2', fmt(f(15, 0.03, ca))); ecrire(fig, 'p3', fmt(Math.max(20, 0.04 * ca)));
      const xs = []; for (let l = 0; l <= 5.0001; l += 0.05) xs.push(Math.pow(10, l));
      FA.graphique(canvas, (pal) => {
        const o = FA.optionsBase(pal, { titreX: 'Chiffre d’affaires annuel mondial (M€)', titreY: 'Plafond d’amende (M€)' });
        o.scales.x.type = 'logarithmic'; o.scales.y.type = 'logarithmic';
        o.scales.x.min = 1; o.scales.x.max = 100000;
        const serie = (fn) => xs.map((x) => ({ x, y: fn(x) }));
        return { type: 'scatter', data: { datasets: [
          { label: 'Intelligence artificielle, pratique interdite', data: serie((x) => f(35, 0.07, x)), showLine: true, pointRadius: 0, borderColor: pal.rouge, borderWidth: 2 },
          { label: 'Intelligence artificielle, obligations des opérateurs', data: serie((x) => f(15, 0.03, x)), showLine: true, pointRadius: 0, borderColor: pal.ambre, borderWidth: 2 },
          { label: 'Protection des données, palier supérieur', data: serie((x) => Math.max(20, 0.04 * x)), showLine: true, pointRadius: 0, borderColor: pal.lien, borderWidth: 2, borderDash: [6, 4] },
          { label: 'Entreprise étudiée', data: [{ x: ca, y: f(35, 0.07, ca) }, { x: ca, y: f(15, 0.03, ca) }, { x: ca, y: Math.max(20, 0.04 * ca) }], pointRadius: 4, backgroundColor: pal.encre, borderColor: pal.encre }
        ] }, options: o };
      });
    }
    [eca, epme].forEach((e) => e.addEventListener('input', maj));
    maj();
  }

  const FIGURES = { levenshtein: figureLevenshtein, sanctions: figureSanctions };
  document.addEventListener('fa:pret', () => {
    document.querySelectorAll('[data-figure]').forEach((fig) => {
      const f = FIGURES[fig.getAttribute('data-figure')];
      if (f) f(fig);
    });
  });
})();
