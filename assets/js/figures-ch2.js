/* ==========================================================================
   Chapitre 2 — figures interactives.
   ========================================================================== */
(function () {
  'use strict';
  const FA = window.FA;
  const { nb } = FA;
  const ecrire = (fig, nom, texte) => { const o = fig.querySelector('[data-sortie="' + nom + '"]'); if (o) o.textContent = texte; };

  /* ---------- Figure 2.1 : économie unitaire ---------- */
  function figureEconomie(fig) {
    const canvas = fig.querySelector('canvas');
    const champs = ['R', 'm', 'd', 'cac'].map((n) => fig.querySelector('input[name="' + n + '"]'));
    function maj() {
      const [R, m, d, cac] = champs.map((c) => parseFloat(c.value));
      const marge = R * m / 100, delta = d / 100, ltv = marge / delta;
      ecrire(fig, 'R', nb(R, 2) + ' €'); ecrire(fig, 'm', nb(m, 0) + ' %'); ecrire(fig, 'd', nb(d, 1) + ' %'); ecrire(fig, 'cac', nb(cac, 0) + ' €');
      ecrire(fig, 'vie', nb(1 / delta, 1) + ' mois'); ecrire(fig, 'ltv', nb(ltv, 0) + ' €'); ecrire(fig, 'ratio', nb(ltv / cac, 2));
      const cumul = []; let s = 0, recup = null;
      for (let t = 1; t <= 60; t++) { s += marge * Math.pow(1 - delta, t - 1); cumul.push({ x: t, y: s }); if (recup === null && s >= cac) recup = t; }
      ecrire(fig, 'recup', recup ? recup + 'e mois' : (ltv < cac ? 'jamais (la valeur vie est inférieure au coût)' : 'au-delà de soixante mois'));
      FA.graphique(canvas, (pal) => {
        const o = FA.optionsBase(pal, { titreX: 'Mois depuis le recrutement', titreY: 'Euros par client recruté' });
        o.scales.x.min = 0; o.scales.x.max = 60; o.scales.y.min = 0;
        return { type: 'scatter', data: { datasets: [
          { label: 'Marge brute cumulée espérée', data: cumul, showLine: true, pointRadius: 0, borderColor: pal.vert, borderWidth: 2.5 },
          { label: 'Coût d’acquisition', data: [{ x: 0, y: cac }, { x: 60, y: cac }], showLine: true, pointRadius: 0, borderColor: pal.rouge, borderDash: [6, 4], borderWidth: 1.5 },
          { label: 'Valeur vie client (limite)', data: [{ x: 0, y: ltv }, { x: 60, y: ltv }], showLine: true, pointRadius: 0, borderColor: pal.encre3, borderDash: [2, 3], borderWidth: 1 }
        ] }, options: o };
      });
    }
    champs.forEach((c) => c.addEventListener('input', maj));
    maj();
  }

  /* ---------- Figure 2.2 : preuve de travail ---------- */
  function figurePreuve(fig) {
    const eb = fig.querySelector('input[name="bloc"]'), ek = fig.querySelector('input[name="k"]'), bouton = fig.querySelector('[data-action="miner"]');
    let jeton = 0;
    const hex = (buf) => Array.from(new Uint8Array(buf)).map((b) => b.toString(16).padStart(2, '0')).join('');
    function majK() {
      const k = parseInt(ek.value, 10);
      ecrire(fig, 'k', String(k)); ecrire(fig, 'attendu', nb(Math.pow(16, k), 0));
    }
    async function miner() {
      if (!(window.crypto && window.crypto.subtle)) { ecrire(fig, 'etat', 'Le calcul cryptographique n’est pas disponible dans ce contexte de navigation.'); return; }
      const mon = ++jeton, k = parseInt(ek.value, 10), cible = '0'.repeat(k), texte = eb.value, enc = new TextEncoder();
      const debut = performance.now(); let nonce = 0;
      ecrire(fig, 'etat', 'Recherche en cours…'); ecrire(fig, 'nonce', '—'); ecrire(fig, 'hash', '—');
      while (mon === jeton) {
        const lot = [];
        for (let i = 0; i < 256; i++) lot.push(crypto.subtle.digest('SHA-256', enc.encode(texte + '|' + (nonce + i))));
        const res = await Promise.all(lot);
        for (let i = 0; i < res.length; i++) {
          const h = hex(res[i]);
          if (h.startsWith(cible)) {
            const n = nonce + i, s = (performance.now() - debut) / 1000;
            ecrire(fig, 'nonce', nb(n, 0)); ecrire(fig, 'essais', nb(n + 1, 0)); ecrire(fig, 'hash', h);
            ecrire(fig, 'etat', 'Trouvé en ' + nb(s, 2) + ' seconde' + (s >= 2 ? 's' : '') + '.');
            return;
          }
        }
        nonce += 256;
        if (nonce % 8192 === 0) ecrire(fig, 'essais', nb(nonce, 0));
      }
    }
    ek.addEventListener('input', () => { jeton++; majK(); ecrire(fig, 'etat', ''); });
    eb.addEventListener('input', () => { jeton++; ecrire(fig, 'etat', 'Bloc modifié : relancez la recherche.'); ecrire(fig, 'nonce', '—'); ecrire(fig, 'hash', '—'); });
    bouton.addEventListener('click', miner);
    majK();
  }

  const FIGURES = { 'economie-unitaire': figureEconomie, 'preuve-travail': figurePreuve };
  document.addEventListener('fa:pret', () => {
    document.querySelectorAll('[data-figure]').forEach((fig) => {
      const f = FIGURES[fig.getAttribute('data-figure')];
      if (f) f(fig);
    });
  });
})();
