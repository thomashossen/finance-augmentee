/* ==========================================================================
   Chapitre 5 — exercices à valeurs aléatoires et corrigés automatiques :
   écarts sur chiffre d'affaires et sur coûts, coût d'une chaîne de
   traitement par IA générative, qualité d'extraction, sondage d'audit,
   facturation électronique et besoin en fonds de roulement.
   ========================================================================== */
(function () {
  'use strict';
  const FA = window.FA;
  const R = String.raw;
  const { nb, pct, eur, tx, txp, arrondi, somme } = FA;
  function tableau(legende, entetes, lignes, pied) {
    let h = '<div class="tableau-conteneur"><table>' + (legende ? '<caption>' + legende + '</caption>' : '') + '<thead><tr>';
    entetes.forEach((e, i) => { h += '<th' + (i > 0 ? ' class="n"' : '') + '>' + e + '</th>'; });
    h += '</tr></thead><tbody>';
    lignes.forEach((l) => { h += '<tr>' + l.map((c, i) => '<td' + (i > 0 ? ' class="n"' : '') + '>' + c + '</td>').join('') + '</tr>'; });
    h += '</tbody>';
    if (pied) h += '<tfoot><tr>' + pied.map((c, i) => '<td' + (i > 0 ? ' class="n"' : '') + '>' + c + '</td>').join('') + '</tr></tfoot>';
    return h + '</table></div>';
  }

  /* ---------- 5.1 Écarts sur chiffre d'affaires ---------- */
  FA.enregistrerExercice({
    id: '5.1', chapitre: 5, niveau: 'fondamental', duree: '30 minutes',
    titre: 'Analyser l’écart de chiffre d’affaires : prix, volume et mix',
    notions: 'écart sur prix, écart sur volume, écart sur composition des ventes, exhaustivité de la décomposition',
    construire(alea) {
      const noms = ['Gamme essentielle', 'Gamme confort', 'Gamme premium'];
      const pb = [alea.pas(20, 60, 1), alea.pas(70, 140, 1), alea.pas(160, 320, 1)];
      const qb = [alea.pas(1200, 2400, 50), alea.pas(600, 1400, 50), alea.pas(200, 700, 50)];
      const qr = qb.map((q) => Math.round(q * alea.unif(0.8, 1.22) / 10) * 10);
      const pr = pb.map((p) => arrondi(p * alea.unif(0.93, 1.07), 0));
      const Qb = somme(qb), Qr = somme(qr), CAb = somme(qb.map((q, i) => q * pb[i])), CAr = somme(qr.map((q, i) => q * pr[i]));
      const s = qb.map((q) => q / Qb), pbar = somme(s.map((x, i) => x * pb[i]));
      const Eprix = somme(qr.map((q, i) => (pr[i] - pb[i]) * q)), Evol = (Qr - Qb) * pbar, Emix = somme(qr.map((q, i) => (q - s[i] * Qr) * pb[i]));
      const enonce = '<p>Une entreprise fictive commercialise trois gammes de produits. Le contrôleur de gestion dispose du budget et du réalisé du mois.</p>' +
        tableau('Budget et réalisé du mois', ['Gamme', 'Quantité budgétée', 'Prix budgété (€)', 'Quantité réalisée', 'Prix réalisé (€)'], noms.map((n, i) => [n, nb(qb[i], 0), nb(pb[i], 0), nb(qr[i], 0), nb(pr[i], 0)])) +
        R`<p>Décomposez l’écart de chiffre d’affaires selon la définition 5.1 du cours (prix moyen budgété \(\bar p^b\) calculé avec la composition budgétée).</p>`;
      const questions = [
        { libelle: `a) Calculez le chiffre d’affaires budgété.`, valeur: CAb, unite: '€', tolAbs: 1 },
        { libelle: `b) Calculez le chiffre d’affaires réalisé.`, valeur: CAr, unite: '€', tolAbs: 1 },
        { libelle: `c) Calculez l’écart sur prix.`, valeur: arrondi(Eprix, 0), unite: '€', tolAbs: 2 },
        { libelle: `d) Calculez l’écart sur volume.`, valeur: arrondi(Evol, 0), unite: '€', tolAbs: 2 },
        { libelle: `e) Calculez l’écart sur mix.`, valeur: arrondi(Emix, 0), unite: '€', tolAbs: 2 }
      ];
      const lignes = noms.map((n, i) => [n, nb(s[i] * 100, 2) + ' %', nb(s[i] * Qr, 1), nb((qr[i] - s[i] * Qr) * pb[i], 0), nb((pr[i] - pb[i]) * qr[i], 0)]);
      const corrige =
        R`<p>a) et b) Le chiffre d’affaires budgété s’élève à \(CA^b = ${tx(CAb, 0)}\) euros et le chiffre d’affaires réalisé à \(CA^r = ${tx(CAr, 0)}\) euros, soit un écart total de \(${tx(CAr - CAb, 0)}\) euros.</p>` +
        R`<p>Les quantités totales valent \(Q^b = ${tx(Qb, 0)}\) et \(Q^r = ${tx(Qr, 0)}\), et le prix moyen budgété, calculé avec la composition budgétée, vaut \(\bar p^b = ${tx(CAb, 0)} / ${tx(Qb, 0)} = ${tx(pbar, 4)}\) euros. Le tableau suivant détaille le calcul par gamme.</p>` +
        tableau('Calcul par gamme', ['Gamme', 'Part budgétée', 'Quantité réalisée au mix budgété', 'Contribution au mix (€)', 'Contribution au prix (€)'], lignes, ['Total', '100,00 %', nb(Qr, 1), nb(Emix, 0), nb(Eprix, 0)]) +
        R`<p>c) L’écart sur prix valorise aux quantités réalisées la différence entre prix réalisés et prix budgétés : \(E_{\text{prix}} = \sum_i (p_i^r - p_i^b)\, q_i^r = ${tx(Eprix, 0)}\) euros.</p>` +
        R`<p>d) L’écart sur volume valorise au prix moyen budgété la variation des quantités totales : \(E_{\text{volume}} = (${tx(Qr, 0)} - ${tx(Qb, 0)}) \times ${tx(pbar, 4)} = ${tx(Evol, 0)}\) euros.</p>` +
        R`<p>e) L’écart sur mix valorise aux prix budgétés la différence entre les quantités réalisées et celles qu’aurait données la composition budgétée : \(E_{\text{mix}} = \sum_i (q_i^r - s_i^b Q^r)\, p_i^b = ${tx(Emix, 0)}\) euros.</p>` +
        R`<p>La somme des trois écarts redonne l’écart total : \(${[Eprix, Evol, Emix].map((x, i) => (i === 0 ? tx(x, 0) : (x < 0 ? ' - ' + tx(-x, 0) : ' + ' + tx(x, 0)))).join('')} = ${tx(Eprix + Evol + Emix, 0)} = CA^r - CA^b\). ` + `${Emix < 0 ? 'Le mix est défavorable, la part des gammes les plus chères ayant reculé.' : 'Le mix est favorable, la part des gammes les plus chères ayant progressé.'} Le commentaire de gestion doit hiérarchiser ces trois effets et ne leur attribuer que des causes établies.</p>`;
      return { enonce, questions, corrige };
    }
  });

  /* ---------- 5.2 Écarts sur coût de matière ---------- */
  FA.enregistrerExercice({
    id: '5.2', chapitre: 5, niveau: 'fondamental', duree: '15 minutes',
    titre: 'Écart sur coût de matière : prix et rendement',
    notions: 'coût préétabli, écart sur prix, écart sur quantité',
    construire(alea) {
      const Pn = alea.pas(2000, 20000, 100), qs = alea.pas(0.5, 4, 0.1), Ps = alea.pas(2, 30, 0.5);
      const Qr = Math.round(Pn * qs * alea.unif(0.95, 1.1)), Pr = arrondi(Ps * alea.unif(0.9, 1.15), 2);
      const Qs = Pn * qs, Ep = (Pr - Ps) * Qr, Eq = (Qr - Qs) * Ps, Et = Pr * Qr - Ps * Qs;
      const enonce = `<p>Une usine fictive a produit ${nb(Pn, 0)} unités au cours du mois. La fiche de coût préétabli prévoit ${nb(qs, 1)} kilogramme de matière par unité, au prix standard de ${eur(Ps, 2)} le kilogramme. La consommation réelle a été de ${nb(Qr, 0)} kilogrammes, achetés ${eur(Pr, 2)} le kilogramme.</p>`;
      const questions = [
        { libelle: `a) Calculez le coût préétabli de la production réelle.`, valeur: arrondi(Ps * Qs, 2), unite: '€', tolAbs: 0.5 },
        { libelle: `b) Calculez l’écart sur prix, compté positivement s’il est défavorable.`, valeur: arrondi(Ep, 2), unite: '€', tolAbs: 0.5 },
        { libelle: `c) Calculez l’écart sur quantité, compté positivement s’il est défavorable.`, valeur: arrondi(Eq, 2), unite: '€', tolAbs: 0.5 },
        { libelle: `d) Calculez l’écart total.`, valeur: arrondi(Et, 2), unite: '€', tolAbs: 0.5 }
      ];
      const corrige =
        R`<p>a) La quantité standard allouée à la production réelle vaut \(Q^s = ${tx(Pn, 0)} \times ${tx(qs, 1)} = ${tx(Qs, 1)}\) kilogrammes. Le coût préétabli de la production réelle s’élève donc à \(${tx(Qs, 1)} \times ${tx(Ps, 2)} = ${tx(Ps * Qs, 2)}\) euros.</p>` +
        R`<p>b) L’écart sur prix valorise la quantité réellement consommée à la différence entre prix réel et prix standard : \((P^r - P^s)\,Q^r = (${tx(Pr, 2)} - ${tx(Ps, 2)}) \times ${tx(Qr, 0)} = ${tx(Ep, 2)}\) euros. Il est ${Ep > 0 ? 'défavorable' : 'favorable'}.</p>` +
        R`<p>c) L’écart sur quantité valorise au prix standard la différence entre quantité réelle et quantité standard : \((Q^r - Q^s)\,P^s = (${tx(Qr, 0)} - ${tx(Qs, 1)}) \times ${tx(Ps, 2)} = ${tx(Eq, 2)}\) euros. Il est ${Eq > 0 ? 'défavorable et traduit une surconsommation de matière' : 'favorable'}.</p>` +
        R`<p>d) L’écart total vaut \(${tx(Pr * Qr, 2)} - ${tx(Ps * Qs, 2)} = ${tx(Et, 2)}\) euros ; il est bien égal à la somme des deux écarts précédents. L’écart sur prix relève en principe du service des achats et l’écart sur quantité de la production, de sorte que la décomposition attribue chaque écart à un responsable.</p>`;
      return { enonce, questions, corrige };
    }
  });

  /* ---------- 5.3 Coût d'une chaîne de traitement par IA générative ---------- */
  FA.enregistrerExercice({
    id: '5.3', chapitre: 5, niveau: 'approfondi', duree: '25 minutes',
    titre: 'Ce que coûte vraiment l’analyse documentaire par IA générative',
    notions: 'facturation au jeton, coût de vérification humaine, seuil de rentabilité',
    construire(alea) {
      let p, k = 0;
      do {
        k++;
        p = { N: alea.pas(1000, 40000, 500), pg: alea.pas(5, 60, 1), tp: alea.pas(400, 700, 50), out: alea.pas(300, 1500, 100), pin: alea.pas(0.5, 5, 0.25), pout: alea.pas(2, 20, 1), v: alea.pas(0.05, 0.4, 0.05), mr: alea.pas(10, 30, 5), w: alea.pas(40, 90, 5), mm: alea.pas(30, 90, 5) };
        p.api = p.N * (p.pg * p.tp * p.pin + p.out * p.pout) / 1e6;
        p.rev = p.v * p.N * p.mr / 60 * p.w; p.man = p.N * p.mm / 60 * p.w; p.gain = p.man - p.api - p.rev;
        p.vs = (p.man - p.api) / (p.N * p.mr / 60 * p.w);
      } while ((p.gain <= 0 || p.vs > 1) && k < 300);
      const { N, pg, tp, out, pin, pout, v, mr, w, mm, api, rev, man, gain, vs } = p;
      const enonce = `<p>Une direction financière fictive doit analyser ${nb(N, 0)} contrats fournisseurs de ${pg} pages en moyenne, comptant environ ${tp} jetons par page. Pour chaque contrat, l’outil produit une fiche d’environ ${nb(out, 0)} jetons. Hypothèses tarifaires : ${eur(pin, 2)} par million de jetons en entrée et ${eur(pout, 2)} par million de jetons en sortie. Une proportion ${pct(v, 0)} des contrats, tirés au hasard ou signalés, est revue par un juriste en ${mr} minutes, pour un coût complet de ${eur(w)} l’heure. Sans outil, la revue complète d’un contrat prend ${mm} minutes au même coût horaire.</p>`;
      const questions = [
        { libelle: `a) Calculez le coût de traitement facturé par le fournisseur.`, valeur: arrondi(api, 2), unite: '€', tolRel: 0.005, tolAbs: 0.05 },
        { libelle: `b) Calculez le coût de la revue humaine.`, valeur: arrondi(rev, 0), unite: '€', tolRel: 0.005 },
        { libelle: `c) Calculez le coût d’une revue entièrement manuelle.`, valeur: arrondi(man, 0), unite: '€', tolRel: 0.005 },
        { libelle: `d) Calculez l’économie nette procurée par l’outil.`, valeur: arrondi(gain, 0), unite: '€', tolRel: 0.005, tolAbs: 1 },
        { libelle: `e) Déterminez la part maximale de contrats revus au-delà de laquelle l’outil cesse d’être rentable.`, valeur: arrondi(100 * vs, 2), unite: '%', tolAbs: 0.05 }
      ];
      const corrige =
        R`<p>a) Les contrats représentent \(${tx(N, 0)} \times ${pg} \times ${tp} = ${tx(N * pg * tp, 0)}\) jetons en entrée et \(${tx(N * out, 0)}\) jetons en sortie. Aux tarifs retenus, le coût de traitement s’élève à \(${tx(N * pg * tp / 1e6, 2)} \times ${tx(pin, 2)} + ${tx(N * out / 1e6, 2)} \times ${tx(pout, 2)} = ${tx(api, 2)}\) euros.</p>` +
        R`<p>b) La revue humaine porte sur ${pct(v, 0)} des contrats ; son coût vaut \(${tx(v, 2)} \times ${tx(N, 0)} \times \tfrac{${mr}}{60} \times ${tx(w, 0)} = ${tx(rev, 0)}\) euros.</p>` +
        R`<p>c) Une revue entièrement manuelle coûterait \(${tx(N, 0)} \times \tfrac{${mm}}{60} \times ${tx(w, 0)} = ${tx(man, 0)}\) euros.</p>` +
        R`<p>d) L’économie nette est le coût de la revue manuelle diminué du coût de traitement et du coût de la revue humaine : \(${tx(man, 0)} - ${tx(api, 2)} - ${tx(rev, 0)} = ${tx(gain, 0)}\) euros.</p>` +
        R`<p>e) L’économie s’annule lorsque la part des contrats revus atteint \(v^\ast = \tfrac{${tx(man, 0)} - ${tx(api, 2)}}{${tx(N, 0)} \times \tfrac{${mr}}{60} \times ${tx(w, 0)}} = ${txp(vs)}\).</p>` +
        `<p><b>Discussion.</b> Le coût facturé par le fournisseur ne représente que ${pct(api / (api + rev), 1)} du coût total de la solution, l’essentiel tenant à la vérification humaine. La qualité de l’outil, qui détermine la part des contrats à revoir et le risque d’erreur résiduelle, importe donc bien davantage que son tarif. Le calcul ignore l’intégration, la gouvernance et la conformité, que le chapitre 6 intègre au coût total de possession.</p>`;
      return { enonce, questions, corrige };
    }
  });

  /* ---------- 5.4 Qualité d'un outil d'extraction ---------- */
  FA.enregistrerExercice({
    id: '5.4', chapitre: 5, niveau: 'approfondi', duree: '25 minutes',
    titre: 'Mesurer la fiabilité d’un outil d’extraction de clauses',
    notions: 'précision, rappel, intervalle de confiance d’une proportion, taille d’échantillon',
    construire(alea) {
      const P = alea.pas(150, 500, 10), rap = alea.pas(0.75, 0.97, 0.01), pre = alea.pas(0.8, 0.98, 0.01), m = alea.choix([0.02, 0.03]);
      const C = Math.round(P * rap), E = Math.round(C / pre), H = E - C;
      const precision = C / E, recall = C / P, err = H / E, se = Math.sqrt(err * (1 - err) / E), bs = err + 1.96 * se, nreq = Math.ceil(1.96 * 1.96 * err * (1 - err) / (m * m));
      const enonce = `<p>Un cabinet d’audit fictif teste un outil d’extraction des clauses de baux commerciaux (durée, options, indexation, pénalités). Sur un échantillon de contrats revus intégralement par un auditeur, on dénombre ${nb(P, 0)} clauses pertinentes réellement présentes. L’outil a extrait ${nb(E, 0)} clauses, dont ${nb(C, 0)} correspondent exactement à des clauses présentes ; les ${nb(H, 0)} autres sont erronées ou inexistantes.</p>`;
      const questions = [
        { libelle: `a) Calculez la précision de l’outil.`, valeur: arrondi(100 * precision, 2), unite: '%', tolAbs: 0.05 },
        { libelle: `b) Calculez le rappel de l’outil.`, valeur: arrondi(100 * recall, 2), unite: '%', tolAbs: 0.05 },
        { libelle: `c) Calculez la borne supérieure de l’intervalle de confiance à 95 % du taux d’extraction erronée.`, valeur: arrondi(100 * bs, 2), unite: '%', tolAbs: 0.05 },
        { libelle: `d) Déterminez le nombre de clauses extraites à contrôler pour estimer ce taux à plus ou moins ${nb(100 * m, 0)} points près.`, valeur: nreq, unite: '', tolAbs: 2 }
      ];
      const corrige =
        R`<p>a) La précision est la part des clauses extraites qui sont exactes : \(${C} / ${E} = ${txp(precision)}\).</p>` +
        R`<p>b) Le rappel est la part des clauses présentes que l’outil a retrouvées : \(${C} / ${P} = ${txp(recall)}\). L’outil manque donc ${nb(P - C, 0)} clauses.</p>` +
        R`<p>c) Le taux d’extraction erronée vaut \(\hat e = ${H} / ${E} = ${txp(err)}\), avec une erreur type de \(\sqrt{\hat e (1 - \hat e) / ${E}} = ${tx(se, 4)}\). La borne supérieure de l’intervalle de confiance à 95 % est donc \(\hat e + 1{,}96 \times ${tx(se, 4)} = ${txp(bs)}\). L’approximation normale suppose un nombre d’erreurs suffisant ; pour des taux très faibles, on lui préfère un intervalle exact ou un intervalle de Wilson.</p>` +
        R`<p>d) La taille nécessaire s’obtient en égalant la demi-largeur de l’intervalle à la marge visée : \(n = \tfrac{1{,}96^2\, \hat e (1 - \hat e)}{${tx(m, 2)}^2} = ${nreq}\) clauses.</p>` +
        `<p><b>Discussion.</b> Les deux types d’erreur n’ont pas la même gravité. Une clause manquée peut conduire à omettre une obligation, tandis qu’une clause inventée peut conduire à comptabiliser une option qui n’existe pas. La conception du contrôle doit en tenir compte, par exemple en confrontant systématiquement chaque clause extraite à l’extrait du contrat cité par l’outil.</p>`;
      return { enonce, questions, corrige };
    }
  });

  /* ---------- 5.5 Taille d'un sondage d'audit ---------- */
  FA.enregistrerExercice({
    id: '5.5', chapitre: 5, niveau: 'fondamental', duree: '20 minutes',
    titre: 'Dimensionner un sondage de test des contrôles',
    notions: 'taux tolérable, niveau de confiance, absence d’anomalie attendue, probabilité de détection',
    construire(alea) {
      const pt = alea.choix([0.01, 0.02, 0.03, 0.04, 0.05, 0.08, 0.1]), conf = alea.choix([0.9, 0.95, 0.99]), fr = alea.choix([0.25, 0.5]), mn = alea.pas(5, 20, 1);
      const a = 1 - conf, n = Math.ceil(Math.log(a) / Math.log(1 - pt)), approx = -Math.log(a) / pt, pr = pt * fr, det = 1 - Math.pow(1 - pr, n), heures = n * mn / 60;
      const enonce = `<p>Un auditeur teste le contrôle d’approbation des factures fournisseurs. Il juge tolérable un taux de défaillance du contrôle de ${pct(pt, 0)} et souhaite conclure avec une confiance de ${pct(conf, 0)}. Il n’attend aucune anomalie. Chaque facture testée lui demande ${mn} minutes.</p>`;
      const questions = [
        { libelle: `a) Déterminez la taille minimale de l’échantillon.`, valeur: n, unite: '', tolAbs: 0 },
        { libelle: `b) Calculez la taille donnée par l’approximation \\(-\\ln \\alpha / p\\).`, valeur: arrondi(approx, 1), unite: '', tolAbs: 0.2 },
        { libelle: `c) Calculez la probabilité de détecter au moins une anomalie si le taux réel de défaillance vaut ${pct(pr, 1)}.`, valeur: arrondi(100 * det, 2), unite: '%', tolAbs: 0.05 },
        { libelle: `d) Calculez le temps de test, en heures.`, valeur: arrondi(heures, 2), unite: 'h', tolAbs: 0.05 }
      ];
      const corrige =
        R`<p>a) En l’absence d’anomalie constatée, il faut que la probabilité d’un tel résultat sous le taux tolérable soit au plus égale au risque accepté, ce qui donne \(n^\ast = \lceil \ln ${tx(a, 2)} / \ln ${tx(1 - pt, 2)} \rceil = \lceil ${tx(Math.log(a) / Math.log(1 - pt), 3)} \rceil = ${n}\) factures.</p>` +
        R`<p>b) L’approximation donne \(-\ln ${tx(a, 2)} / ${tx(pt, 2)} = ${tx(approx, 2)}\), valeur très proche du résultat exact lorsque le taux tolérable est faible.</p>` +
        R`<p>c) La probabilité de détecter au moins une anomalie vaut \(1 - (1 - ${tx(pr, 3)})^{${n}} = ${txp(det)}\). Même lorsque le contrôle est défaillant dans ${pct(pr, 1)} des cas, l’échantillon a donc une probabilité de ${pct(1 - det, 1)} de ne révéler aucune anomalie.</p>` +
        R`<p>d) Le test mobilise \(${n} \times ${mn} / 60 = ${tx(heures, 2)}\) heures.</p>` +
        `<p><b>Discussion.</b> Lorsque les données des factures et des approbations sont disponibles sous forme structurée, grâce au circuit de validation du logiciel et aux factures électroniques, un test exhaustif identifie toutes les factures payées sans approbation conforme pour un coût marginal faible. L’effort se reporte alors sur l’investigation des exceptions.</p>`;
      return { enonce, questions, corrige };
    }
  });

  /* ---------- 5.6 Facturation électronique et besoin en fonds de roulement ---------- */
  FA.enregistrerExercice({
    id: '5.6', chapitre: 5, niveau: 'fondamental', duree: '20 minutes',
    titre: 'Facturation électronique : effet sur le besoin en fonds de roulement',
    notions: 'délai de paiement des clients, besoin en fonds de roulement, coût de financement, coût de traitement des factures',
    construire(alea) {
      const CA = alea.pas(5, 200, 1), dso = alea.pas(45, 75, 1), dd = alea.pas(3, 12, 1), r = alea.pas(0.03, 0.07, 0.005), nf = alea.pas(5000, 200000, 1000), c0 = alea.pas(8, 15, 0.5), c1 = alea.pas(1, 4, 0.5);
      const dB = CA * 1e6 / 365 * dd, gf = dB * r, gt = nf * (c0 - c1), tot = gf + gt;
      const enonce = `<p>Une entreprise fictive réalise un chiffre d’affaires annuel toutes taxes comprises de ${nb(CA, 0)} millions d’euros, encaissé avec un délai moyen de ${dso} jours. Elle estime que le passage à la facturation électronique (émission sans délai, réduction des litiges sur factures, rapprochement automatique) réduira ce délai de ${dd} jours. Son coût de financement du besoin en fonds de roulement est de ${pct(r, 1)} par an. Elle émet et reçoit ${nb(nf, 0)} factures par an ; selon ses hypothèses internes, le coût de traitement unitaire passerait de ${eur(c0, 2)} à ${eur(c1, 2)}.</p>`;
      const questions = [
        { libelle: `a) Calculez la réduction du besoin en fonds de roulement.`, valeur: arrondi(dB, 0), unite: '€', tolRel: 0.002 },
        { libelle: `b) Calculez l’économie annuelle de frais financiers.`, valeur: arrondi(gf, 0), unite: '€', tolRel: 0.002 },
        { libelle: `c) Calculez l’économie annuelle de traitement des factures.`, valeur: arrondi(gt, 0), unite: '€', tolRel: 0.002 },
        { libelle: `d) Calculez le gain annuel total.`, valeur: arrondi(tot, 0), unite: '€', tolRel: 0.002 }
      ];
      const corrige =
        R`<p>a) Le chiffre d’affaires journalier toutes taxes comprises vaut \(${tx(CA * 1e6, 0)} / 365 = ${tx(CA * 1e6 / 365, 0)}\) euros. Une réduction du délai de paiement de ${dd} jours libère donc \(${tx(dB, 0)}\) euros de trésorerie, en une seule fois.</p>` +
        R`<p>b) Cette trésorerie, financée au taux de ${pct(r, 1)}, procure une économie annuelle de frais financiers de \(${tx(dB, 0)} \times ${tx(r, 3)} = ${tx(gf, 0)}\) euros.</p>` +
        R`<p>c) L’économie de traitement est le produit du nombre de factures et de la baisse du coût unitaire : \(${tx(nf, 0)} \times (${tx(c0, 2)} - ${tx(c1, 2)}) = ${tx(gt, 0)}\) euros par an.</p>` +
        R`<p>d) Le gain annuel total s’établit à \(${tx(gf, 0)} + ${tx(gt, 0)} = ${tx(tot, 0)}\) euros.</p>` +
        `<p><b>Discussion.</b> La trésorerie libérée à la question a constitue un gain ponctuel, qui ne peut être additionné aux gains annuels sans actualisation ; le chapitre 6 traite cette différence. Les coûts unitaires de traitement sont des hypothèses internes, qu’il convient d’étayer par une mesure des temps passés avant et après la réforme.</p>`;
      return { enonce, questions, corrige };
    }
  });
})();
