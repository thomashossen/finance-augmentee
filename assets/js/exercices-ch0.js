/* ==========================================================================
   Chapitre 0 — exercices de remise à niveau à valeurs aléatoires :
   taux et croissance, actualisation, Bayes, loi binomiale, intervalles de
   confiance, fonction logistique, soldes intermédiaires de gestion.
   ========================================================================== */
(function () {
  'use strict';
  const FA = window.FA;
  const R = String.raw;
  const { nb, pct, eur, tx, txp, arrondi } = FA;
  const lnFact = (k) => { let s = 0; for (let i = 2; i <= k; i++) s += Math.log(i); return s; };
  const binom = (n, k, p) => Math.exp(lnFact(n) - lnFact(k) - lnFact(n - k) + k * Math.log(p) + (n - k) * Math.log(1 - p));
  const Phi = (x) => { const t = 1 / (1 + 0.2316419 * Math.abs(x)), d = 0.3989422804 * Math.exp(-x * x / 2), q = d * t * (0.3193815 + t * (-0.3565638 + t * (1.781478 + t * (-1.821256 + t * 1.330274)))); return x >= 0 ? 1 - q : q; };

  /* ---------- 0.1 Taux et croissance ---------- */
  FA.enregistrerExercice({
    id: '0.1', chapitre: 0, niveau: 'fondamental', duree: '15 minutes',
    titre: 'Taux, points de base et croissance composée',
    notions: 'taux de croissance annuel composé, temps de doublement, taux équivalent, points de base',
    construire(alea) {
      const V0 = alea.pas(2, 50, 0.5), n = alea.entier(3, 8), g = alea.pas(0.04, 0.35, 0.005), Vn = arrondi(V0 * Math.pow(1 + g, n), 2);
      const r1 = alea.pas(1.5, 5, 0.05), r2 = arrondi(r1 + alea.pas(-0.6, 0.8, 0.05), 2), ra = alea.pas(0.03, 0.12, 0.005);
      const tcac = Math.pow(Vn / V0, 1 / n) - 1, dbl = Math.log(2) / Math.log(1 + tcac), rm = Math.pow(1 + ra, 1 / 12) - 1, pb = Math.round((r2 - r1) * 100);
      const enonce = `<p>Le chiffre d’affaires d’une fintech fictive est passé de ${nb(V0, 1)} à ${nb(Vn, 2)} millions d’euros en ${n} ans. Par ailleurs, le taux de son financement est passé de ${nb(r1, 2)} % à ${nb(r2, 2)} %, et elle place sa trésorerie à un taux annuel de ${pct(ra, 1)}.</p>`;
      const questions = [
        { libelle: `a) Calculez le taux de croissance annuel composé du chiffre d’affaires.`, valeur: arrondi(100 * tcac, 3), unite: '%', tolAbs: 0.01 },
        { libelle: `b) Calculez le temps de doublement du chiffre d’affaires à ce rythme, en années.`, valeur: arrondi(dbl, 3), unite: 'ans', tolAbs: 0.01 },
        { libelle: `c) Exprimez la variation du taux de financement en points de base.`, valeur: pb, unite: 'pb', tolAbs: 0 },
        { libelle: `d) Calculez le taux mensuel équivalent au taux de placement, en pourcentage arrondi à quatre décimales.`, valeur: arrondi(100 * rm, 4), unite: '%', tolAbs: 0.0005 }
      ];
      const corrige =
        R`<p>a) Le taux de croissance annuel composé est le taux constant qui, appliqué ${n} années de suite, fait passer le chiffre d’affaires de sa valeur initiale à sa valeur finale : \(g = (${tx(Vn, 2)} / ${tx(V0, 1)})^{1/${n}} - 1 = ${txp(tcac, 3)}\).</p>` +
        R`<p>b) À ce rythme, le chiffre d’affaires double en \(\ln 2 / \ln(1 + ${tx(tcac, 5)}) = ${tx(dbl, 3)}\) ans. La règle approchée \(0{,}7 / g\) donnerait ${nb(0.7 / tcac, 2)} ans ; elle perd en précision à mesure que le taux s’élève.</p>` +
        R`<p>c) Un point de base valant un centième de point de pourcentage, la variation s’établit à \((${tx(r2, 2)} - ${tx(r1, 2)}) \times 100 = ${pb}\) points de base, soit une variation relative de ${pct((r2 - r1) / r1, 1)}.</p>` +
        R`<p>d) Le taux mensuel équivalent est celui qui, capitalisé douze fois, redonne le taux annuel : \(r_m = (1 + ${tx(ra, 3)})^{1/12} - 1 = ${txp(rm, 4)}\). Il est légèrement inférieur au taux proportionnel \(${tx(ra, 3)} / 12 = ${txp(ra / 12, 4)}\), en raison de la capitalisation des intérêts.</p>`;
      return { enonce, questions, corrige };
    }
  });

  /* ---------- 0.2 Actualisation ---------- */
  FA.enregistrerExercice({
    id: '0.2', chapitre: 0, niveau: 'fondamental', duree: '20 minutes',
    titre: 'Actualiser : flux unique, annuité, perpétuité et mensualité',
    notions: 'valeur actuelle, facteur d’annuité, perpétuité croissante, mensualité d’emprunt',
    construire(alea) {
      const F = alea.pas(1000, 50000, 500), t = alea.entier(2, 10), r = alea.pas(0.03, 0.12, 0.005), A = alea.pas(500, 20000, 100), T = alea.entier(3, 10);
      const g = alea.pas(0, r - 0.01, 0.005), F1 = alea.pas(100, 5000, 50), K = alea.pas(20000, 300000, 1000), ra = alea.pas(0.02, 0.07, 0.0025), n = alea.choix([36, 60, 84, 120, 180, 240]);
      const va = F / Math.pow(1 + r, t), ann = A * (1 - Math.pow(1 + r, -T)) / r, perp = F1 / (r - g), rm = Math.pow(1 + ra, 1 / 12) - 1, M = K * rm / (1 - Math.pow(1 + rm, -n));
      const enonce = `<p>Le taux d’actualisation annuel est de ${pct(r, 1)}. On demande la valeur actuelle : d’un flux de ${eur(F)} reçu dans ${t} ans ; d’une annuité de ${eur(A)} versée en fin d’année pendant ${T} ans ; d’une perpétuité dont le premier flux, dans un an, vaut ${eur(F1)} et qui croît ensuite de ${pct(g, 1)} par an. On demande enfin la mensualité constante d’un emprunt de ${eur(K)} sur ${n} mois au taux annuel de ${pct(ra, 2)}, converti en taux mensuel équivalent.</p>`;
      const questions = [
        { libelle: `a) Calculez la valeur actuelle du flux unique.`, valeur: arrondi(va, 2), unite: '€', tolAbs: 0.05 },
        { libelle: `b) Calculez la valeur actuelle de l’annuité.`, valeur: arrondi(ann, 2), unite: '€', tolAbs: 0.05 },
        { libelle: `c) Calculez la valeur actuelle de la perpétuité croissante.`, valeur: arrondi(perp, 2), unite: '€', tolAbs: 0.05 },
        { libelle: `d) Calculez la mensualité de l’emprunt.`, valeur: arrondi(M, 2), unite: '€', tolAbs: 0.02 }
      ];
      const corrige =
        R`<p>a) La valeur actuelle d’un flux unique s’obtient en le divisant par le facteur de capitalisation correspondant à sa date : \(${tx(F, 0)} \times (1 + ${tx(r, 3)})^{-${t}} = ${tx(va, 2)}\) euros.</p>` +
        R`<p>b) La valeur actuelle de l’annuité est le produit du flux annuel et du facteur d’annuité : \(${tx(A, 0)} \times \tfrac{1 - (1 + ${tx(r, 3)})^{-${T}}}{${tx(r, 3)}} = ${tx(A, 0)} \times ${tx(ann / A, 4)} = ${tx(ann, 2)}\) euros.</p>` +
        R`<p>c) La valeur actuelle d’une perpétuité croissante est le premier flux divisé par l’écart entre le taux d’actualisation et le taux de croissance : \(\tfrac{${tx(F1, 0)}}{${tx(r, 3)} - ${tx(g, 3)}} = ${tx(perp, 2)}\) euros. Lorsque le taux de croissance s’approche du taux d’actualisation, cette valeur croît sans limite, ce qui fait la fragilité des évaluations fondées sur une croissance perpétuelle.</p>` +
        R`<p>d) Le taux mensuel équivalent vaut \(r_m = (1 + ${tx(ra, 4)})^{1/12} - 1 = ${tx(rm, 6)}\). La mensualité constante est alors \(M = \tfrac{${tx(K, 0)} \times ${tx(rm, 6)}}{1 - (1 + ${tx(rm, 6)})^{-${n}}} = ${tx(M, 2)}\) euros, et le coût total des intérêts s’élève à ${eur(M * n - K, 2)}.</p>`;
      return { enonce, questions, corrige };
    }
  });

  /* ---------- 0.3 Bayes ---------- */
  FA.enregistrerExercice({
    id: '0.3', chapitre: 0, niveau: 'fondamental', duree: '15 minutes',
    titre: 'Que vaut une alerte ? La formule de Bayes appliquée à la détection de fraude',
    notions: 'prévalence, sensibilité, spécificité, valeur prédictive positive, erreur du taux de base',
    construire(alea) {
      const pi = alea.choix([0.0005, 0.001, 0.002, 0.005, 0.01, 0.02]), s = alea.pas(0.8, 0.99, 0.01), c = alea.pas(0.95, 0.999, 0.001), N = alea.choix([100000, 500000, 1000000]);
      const vpp = s * pi / (s * pi + (1 - c) * (1 - pi)), alertes = N * (s * pi + (1 - c) * (1 - pi)), vrais = N * s * pi, ratio = alertes / vrais, vpn = c * (1 - pi) / (c * (1 - pi) + (1 - s) * pi);
      const enonce = `<p>Un système fictif de détection de la fraude aux virements analyse ${nb(N, 0)} opérations par mois. La prévalence de la fraude est de ${pct(pi, 2)}. Le système détecte ${pct(s, 0)} des fraudes (sensibilité) et ne déclenche pas d’alerte sur ${pct(c, 1)} des opérations légitimes (spécificité).</p>`;
      const questions = [
        { libelle: `a) Calculez le nombre mensuel d’alertes.`, valeur: arrondi(alertes, 1), unite: '', tolAbs: 1 },
        { libelle: `b) Calculez la probabilité qu’une alerte corresponde à une fraude.`, valeur: arrondi(100 * vpp, 3), unite: '%', tolAbs: 0.01 },
        { libelle: `c) Calculez le nombre d’alertes à traiter, en moyenne, pour découvrir une fraude.`, valeur: arrondi(ratio, 2), unite: '', tolAbs: 0.02 },
        { libelle: `d) Calculez la probabilité qu’une opération sans alerte soit légitime, en pourcentage arrondi à quatre décimales.`, valeur: arrondi(100 * vpn, 4), unite: '%', tolAbs: 0.0005 }
      ];
      const corrige =
        R`<p>a) Les alertes comprennent les vraies alertes, émises sur les fraudes détectées, et les fausses alertes, émises sur les opérations légitimes : \(${tx(N, 0)} \times (${tx(s, 2)} \times ${tx(pi, 4)} + ${tx(1 - c, 3)} \times ${tx(1 - pi, 4)}) = ${tx(alertes, 1)}\) alertes par mois, dont \(${tx(vrais, 1)}\) portent sur des fraudes.</p>` +
        R`<p>b) La formule de Bayes donne la valeur prédictive positive : \(\tfrac{s\pi}{s\pi + (1 - c)(1 - \pi)} = ${txp(vpp, 3)}\).</p>` +
        R`<p>c) En moyenne, il faut traiter \(1 / ${tx(vpp, 5)} = ${tx(ratio, 2)}\) alertes pour découvrir une fraude.</p>` +
        R`<p>d) La valeur prédictive négative vaut \(\tfrac{c(1 - \pi)}{c(1 - \pi) + (1 - s)\pi} = ${txp(vpn, 4)}\).</p>` +
        `<p><b>Discussion.</b> L’absence d’alerte est très rassurante, alors que l’alerte l’est peu, puisque la plupart des alertes concernent des opérations légitimes. Le dimensionnement des équipes de traitement et le choix du seuil d’alerte doivent donc tenir compte de la prévalence, conformément à l’arbitrage entre coûts des faux positifs et des faux négatifs étudié au chapitre 4.</p>`;
      return { enonce, questions, corrige };
    }
  });

  /* ---------- 0.4 Loi binomiale ---------- */
  FA.enregistrerExercice({
    id: '0.4', chapitre: 0, niveau: 'approfondi', duree: '20 minutes',
    titre: 'Nombre de défauts dans un portefeuille : loi binomiale et approximation normale',
    notions: 'loi binomiale, espérance, écart-type, approximation normale, indépendance',
    construire(alea) {
      const n = alea.pas(50, 600, 10), p = alea.pas(0.01, 0.08, 0.005), k = Math.max(1, Math.round(n * p * alea.unif(1.3, 2)));
      const m = n * p, sd = Math.sqrt(n * p * (1 - p)), p0 = Math.pow(1 - p, n);
      let cdf = 0; for (let i = 0; i <= k; i++) cdf += binom(n, i, p);
      const sup = 1 - cdf, approx = 1 - Phi((k + 0.5 - m) / sd);
      const enonce = `<p>Une banque fictive détient un portefeuille de ${n} crédits aux entreprises, chacun de probabilité de défaut annuelle ${pct(p, 1)}. On suppose les défauts indépendants.</p>`;
      const questions = [
        { libelle: `a) Calculez le nombre espéré de défauts.`, valeur: arrondi(m, 3), unite: '', tolAbs: 0.005 },
        { libelle: `b) Calculez l’écart-type du nombre de défauts.`, valeur: arrondi(sd, 4), unite: '', tolAbs: 0.001 },
        { libelle: `c) Calculez la probabilité qu’aucun défaut ne survienne.`, valeur: arrondi(100 * p0, 4), unite: '%', tolAbs: 0.001 },
        { libelle: `d) Calculez la probabilité exacte d’observer plus de ${k} défauts.`, valeur: arrondi(100 * sup, 3), unite: '%', tolAbs: 0.01 },
        { libelle: `e) Calculez la même probabilité au moyen de l’approximation normale avec correction de continuité.`, valeur: arrondi(100 * approx, 3), unite: '%', tolAbs: 0.05 }
      ];
      const corrige =
        R`<p>a) Le nombre de défauts suit une loi binomiale de paramètres \(n = ${n}\) et \(p = ${tx(p, 3)}\). Son espérance vaut \(np = ${tx(m, 3)}\).</p>` +
        R`<p>b) Son écart-type vaut \(\sqrt{np(1 - p)} = ${tx(sd, 4)}\).</p>` +
        R`<p>c) L’absence de défaut suppose que chacun des ${n} crédits soit remboursé ; sa probabilité est \((1 - p)^n = ${tx(1 - p, 3)}^{${n}} = ${txp(p0, 4)}\).</p>` +
        R`<p>d) La probabilité exacte s’obtient par complément de la fonction de répartition binomiale : \(P(X > ${k}) = 1 - \sum_{i=0}^{${k}} \tbinom{${n}}{i} p^i (1 - p)^{${n} - i} = ${txp(sup, 3)}\). Le calcul s’effectue au tableur.</p>` +
        R`<p>e) L’approximation normale avec correction de continuité donne \(P(X > ${k}) \approx 1 - \Phi(\tfrac{${k} + 0{,}5 - ${tx(m, 3)}}{${tx(sd, 4)}}) = ${txp(approx, 3)}\). ${n * p * (1 - p) < 10 ? 'Comme le produit np(1 − p) est inférieur à 10, l’approximation est imprécise, la loi binomiale étant asymétrique.' : 'Comme le produit np(1 − p) dépasse 10, l’approximation est satisfaisante.'}</p>` +
        `<p><b>Discussion.</b> En réalité, les défauts sont corrélés par la conjoncture. La probabilité d’un nombre élevé de défauts est alors bien supérieure à celle calculée sous l’hypothèse d’indépendance, ce que les modèles de capital réglementaire prennent en compte au moyen d’une corrélation entre emprunteurs.</p>`;
      return { enonce, questions, corrige };
    }
  });

  /* ---------- 0.5 Intervalles de confiance ---------- */
  FA.enregistrerExercice({
    id: '0.5', chapitre: 0, niveau: 'fondamental', duree: '15 minutes',
    titre: 'Intervalles de confiance d’une moyenne et d’une proportion',
    notions: 'erreur type, intervalle de confiance à 95 %, taille d’échantillon',
    construire(alea) {
      const n = alea.pas(50, 600, 10), xb = alea.pas(20, 120, 0.5), s = alea.pas(5, 60, 0.5), ph = alea.pas(0.03, 0.3, 0.005), e = alea.choix([0.01, 0.02, 0.03]);
      const bm = xb - 1.96 * s / Math.sqrt(n), hm = xb + 1.96 * s / Math.sqrt(n), se = Math.sqrt(ph * (1 - ph) / n), bp = ph - 1.96 * se, hp = ph + 1.96 * se, nreq = Math.ceil(1.96 * 1.96 * ph * (1 - ph) / (e * e));
      const enonce = `<p>Un contrôleur de gestion fictif mesure, sur ${n} factures fournisseurs tirées au hasard, un délai de traitement moyen de ${nb(xb, 1)} heures, avec un écart-type de ${nb(s, 1)} heures. Sur le même échantillon, ${pct(ph, 1)} des factures présentent une anomalie de saisie.</p>`;
      const questions = [
        { libelle: `a) Calculez la borne inférieure de l’intervalle de confiance à 95 % du délai moyen.`, valeur: arrondi(bm, 3), unite: 'h', tolAbs: 0.01 },
        { libelle: `b) Calculez la borne supérieure de cet intervalle.`, valeur: arrondi(hm, 3), unite: 'h', tolAbs: 0.01 },
        { libelle: `c) Calculez la borne supérieure de l’intervalle de confiance à 95 % du taux d’anomalie.`, valeur: arrondi(100 * hp, 3), unite: '%', tolAbs: 0.01 },
        { libelle: `d) Déterminez la taille d’échantillon nécessaire pour estimer ce taux à plus ou moins ${nb(100 * e, 0)} point${e > 0.01 ? 's' : ''} près.`, valeur: nreq, unite: '', tolAbs: 2 }
      ];
      const corrige =
        R`<p>a) et b) L’erreur type de la moyenne vaut \(${tx(s, 1)} / \sqrt{${n}} = ${tx(s / Math.sqrt(n), 4)}\) heure. L’intervalle de confiance à 95 % s’en déduit : \(${tx(xb, 1)} \pm 1{,}96 \times ${tx(s / Math.sqrt(n), 4)} = [${tx(bm, 3)} ; ${tx(hm, 3)}]\) heures.</p>` +
        R`<p>c) L’erreur type de la proportion vaut \(\sqrt{${tx(ph, 3)} \times ${tx(1 - ph, 3)} / ${n}} = ${tx(se, 5)}\). L’intervalle de confiance à 95 % du taux d’anomalie est donc \([${txp(Math.max(0, bp), 3)} ; ${txp(hp, 3)}]\).</p>` +
        R`<p>d) La taille nécessaire s’obtient en égalant la demi-largeur de l’intervalle à la marge visée : \(n = 1{,}96^2 \times ${tx(ph, 3)} \times ${tx(1 - ph, 3)} / ${tx(e, 2)}^2 = ${nreq}\) factures.</p>` +
        `<p><b>Discussion.</b> La largeur de l’intervalle décroît comme l’inverse de la racine de la taille de l’échantillon : diviser la marge par deux exige quatre fois plus d’observations. ${n * ph < 10 ? 'Le nombre d’anomalies observées étant ici faible, l’approximation normale est fragile, et un intervalle de Wilson serait préférable.' : ''}</p>`;
      return { enonce, questions, corrige };
    }
  });

  /* ---------- 0.6 Fonction logistique ---------- */
  FA.enregistrerExercice({
    id: '0.6', chapitre: 0, niveau: 'approfondi', duree: '20 minutes',
    titre: 'Probabilité, cote et logarithme de la cote dans un modèle logistique',
    notions: 'fonction logistique, cote, rapport de cotes, effet marginal, seuil de 50 %',
    construire(alea) {
      const b0 = arrondi(alea.unif(-5, -2), 2), b1 = arrondi(alea.unif(0.2, 1.2), 2), x = arrondi(alea.unif(0.5, 4), 1);
      const z = b0 + b1 * x, p = 1 / (1 + Math.exp(-z)), cote = p / (1 - p), rc = Math.exp(b1), xs = -b0 / b1, marg = b1 * p * (1 - p);
      const enonce = R`<p>Un modèle logistique fictif estime la probabilité de défaut d’une entreprise en fonction de son ratio d’endettement \(x\) (dettes financières rapportées à l’excédent brut d’exploitation) : \(\ln(p/(1 - p)) = ${tx(b0, 2)} + ${tx(b1, 2)}\, x\). L’entreprise étudiée a un ratio de ${nb(x, 1)}.</p>`;
      const questions = [
        { libelle: `a) Calculez la probabilité de défaut de l’entreprise.`, valeur: arrondi(100 * p, 3), unite: '%', tolAbs: 0.01 },
        { libelle: `b) Calculez la cote du défaut.`, valeur: arrondi(cote, 4), unite: '', tolAbs: 0.0005 },
        { libelle: `c) Calculez le facteur par lequel une hausse d’une unité du ratio multiplie la cote.`, valeur: arrondi(rc, 4), unite: '', tolAbs: 0.0005 },
        { libelle: `d) Déterminez la valeur du ratio pour laquelle la probabilité de défaut atteint 50 %.`, valeur: arrondi(xs, 3), unite: '', tolAbs: 0.005 },
        { libelle: `e) Calculez l’effet marginal d’une hausse d’une unité du ratio sur la probabilité de défaut, en points de pourcentage.`, valeur: arrondi(100 * marg, 3), unite: 'points', tolAbs: 0.01 }
      ];
      const corrige =
        R`<p>a) Le logarithme de la cote vaut \(z = ${tx(b0, 2)} + ${tx(b1, 2)} \times ${tx(x, 1)} = ${tx(z, 3)}\), et la probabilité de défaut s’obtient par la fonction logistique : \(p = 1/(1 + e^{-z}) = ${txp(p, 3)}\).</p>` +
        R`<p>b) La cote est l’exponentielle du logit : \(p/(1 - p) = e^{z} = ${tx(cote, 4)}\).</p>` +
        R`<p>c) Une hausse d’une unité du ratio augmente le logit de \(\beta_1\) et multiplie donc la cote par \(e^{${tx(b1, 2)}} = ${tx(rc, 4)}\), quel que soit le niveau de départ.</p>` +
        R`<p>d) La probabilité vaut 50 % lorsque le logit est nul, c’est-à-dire pour \(x = ${tx(-b0, 2)} / ${tx(b1, 2)} = ${tx(xs, 3)}\).</p>` +
        R`<p>e) L’effet marginal est la dérivée de la probabilité : \(\partial p / \partial x = \beta_1\, p(1 - p) = ${tx(b1, 2)} \times ${tx(p, 4)} \times ${tx(1 - p, 4)} = ${tx(marg, 5)}\), soit ${nb(100 * marg, 3)} point de pourcentage. Cet effet serait maximal au voisinage d’une probabilité de 50 %, où il atteint \(\beta_1 / 4\).</p>`;
      return { enonce, questions, corrige };
    }
  });

  /* ---------- 0.7 Soldes intermédiaires de gestion ---------- */
  FA.enregistrerExercice({
    id: '0.7', chapitre: 0, niveau: 'fondamental', duree: '25 minutes',
    titre: 'Soldes intermédiaires de gestion, capacité d’autofinancement et délai client',
    notions: 'marge commerciale, valeur ajoutée, excédent brut d’exploitation, résultat d’exploitation, capacité d’autofinancement',
    construire(alea) {
      const vm = alea.pas(500, 4000, 10), cam = arrondi(vm * alea.unif(0.55, 0.75), 0), pv = alea.pas(1000, 8000, 10), ce = arrondi((vm + pv) * alea.unif(0.15, 0.3), 0);
      const it = arrondi((vm + pv) * alea.unif(0.01, 0.03), 0), cp = arrondi((vm + pv) * alea.unif(0.18, 0.32), 0), dot = arrondi((vm + pv) * alea.unif(0.02, 0.06), 0), rep = arrondi(dot * alea.unif(0, 0.3), 0);
      const rf = -arrondi((vm + pv) * alea.unif(0.003, 0.015), 0), is = 0.25, cc = arrondi((vm + pv) * 1.2 * alea.unif(0.1, 0.2), 0);
      const mc = vm - cam, va = mc + pv - ce, ebe = va - it - cp, rex = ebe - dot + rep, rcai = rex + rf, impot = Math.max(0, rcai) * is, rn = rcai - impot, caf = rn + dot - rep, dso = cc / ((vm + pv) * 1.2) * 365;
      const enonce = '<p>Le compte de résultat simplifié d’une entreprise fictive, en milliers d’euros, comporte : ventes de marchandises ' + nb(vm, 0) + ' ; coût d’achat des marchandises vendues ' + nb(cam, 0) + ' ; production vendue ' + nb(pv, 0) + ' ; autres achats et charges externes ' + nb(ce, 0) + ' ; impôts et taxes ' + nb(it, 0) + ' ; charges de personnel ' + nb(cp, 0) + ' ; dotations aux amortissements et provisions ' + nb(dot, 0) + ' ; reprises sur provisions ' + nb(rep, 0) + ' ; résultat financier ' + nb(rf, 0) + '. Il n’y a ni résultat exceptionnel ni participation, et l’impôt sur les bénéfices est de 25 % du résultat courant avant impôts. Les créances clients s’élèvent à ' + nb(cc, 0) + ' milliers d’euros toutes taxes comprises, et la TVA est de 20 % sur toutes les ventes.</p>';
      const questions = [
        { libelle: `a) Calculez la valeur ajoutée.`, valeur: va, unite: 'k€', tolAbs: 0.5 },
        { libelle: `b) Calculez l’excédent brut d’exploitation.`, valeur: ebe, unite: 'k€', tolAbs: 0.5 },
        { libelle: `c) Calculez le résultat d’exploitation.`, valeur: rex, unite: 'k€', tolAbs: 0.5 },
        { libelle: `d) Calculez le résultat net.`, valeur: arrondi(rn, 2), unite: 'k€', tolAbs: 0.5 },
        { libelle: `e) Calculez la capacité d’autofinancement selon la méthode additive.`, valeur: arrondi(caf, 2), unite: 'k€', tolAbs: 0.5 },
        { libelle: `f) Calculez le délai moyen de paiement des clients, en jours.`, valeur: arrondi(dso, 2), unite: 'jours', tolAbs: 0.05 }
      ];
      const corrige =
        R`<p>a) La marge commerciale vaut \(${tx(vm, 0)} - ${tx(cam, 0)} = ${tx(mc, 0)}\). La valeur ajoutée ajoute à cette marge la production et en retranche les consommations en provenance de tiers : \(${tx(mc, 0)} + ${tx(pv, 0)} - ${tx(ce, 0)} = ${tx(va, 0)}\) milliers d’euros.</p>` +
        R`<p>b) L’excédent brut d’exploitation retranche de la valeur ajoutée les impôts et taxes et les charges de personnel : \(${tx(va, 0)} - ${tx(it, 0)} - ${tx(cp, 0)} = ${tx(ebe, 0)}\) milliers d’euros, soit ${pct(ebe / (vm + pv), 1)} du chiffre d’affaires hors taxes.</p>` +
        R`<p>c) Le résultat d’exploitation tient compte des dotations et des reprises : \(${tx(ebe, 0)} - ${tx(dot, 0)} + ${tx(rep, 0)} = ${tx(rex, 0)}\) milliers d’euros.</p>` +
        R`<p>d) Le résultat courant avant impôts intègre le résultat financier : \(${tx(rex, 0)} ${rf < 0 ? '-' : '+'} ${tx(Math.abs(rf), 0)} = ${tx(rcai, 0)}\). Après un impôt de \(${tx(impot, 2)}\), le résultat net s’établit à \(${tx(rn, 2)}\) milliers d’euros.</p>` +
        R`<p>e) La méthode additive ajoute au résultat net les dotations et en retranche les reprises : \(${tx(rn, 2)} + ${tx(dot, 0)} - ${tx(rep, 0)} = ${tx(caf, 2)}\) milliers d’euros.</p>` +
        R`<p>f) Le chiffre d’affaires toutes taxes comprises vaut \(${tx(vm + pv, 0)} \times 1{,}2 = ${tx((vm + pv) * 1.2, 0)}\) milliers d’euros. Le délai moyen de paiement des clients est donc \(${tx(cc, 0)} / ${tx((vm + pv) * 1.2, 0)} \times 365 = ${tx(dso, 2)}\) jours.</p>` +
        `<p><b>Discussion.</b> Un projet qui réduit les charges externes ou de personnel améliore directement l’excédent brut d’exploitation, tandis qu’un projet qui réduit le délai de paiement des clients améliore la trésorerie sans modifier le résultat. Les deux effets se chiffrent différemment dans un business case, comme le montre le chapitre 6.</p>`;
      return { enonce, questions, corrige };
    }
  });
})();
