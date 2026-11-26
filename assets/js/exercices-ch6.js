/* ==========================================================================
   Chapitre 6 — exercices à valeurs aléatoires et corrigés automatiques :
   VAN, TRI et délai de récupération ; coût total de possession ;
   sensibilité ; scénarios et valeur de l'information ; option réelle.
   Montants en milliers d'euros.
   ========================================================================== */
(function () {
  'use strict';
  const FA = window.FA;
  const R = String.raw;
  const { nb, pct, tx, txp, arrondi, somme } = FA;
  function tableau(legende, entetes, lignes, pied) {
    let h = '<div class="tableau-conteneur"><table>' + (legende ? '<caption>' + legende + '</caption>' : '') + '<thead><tr>';
    entetes.forEach((e, i) => { h += '<th' + (i > 0 ? ' class="n"' : '') + '>' + e + '</th>'; });
    h += '</tr></thead><tbody>';
    lignes.forEach((l) => { h += '<tr>' + l.map((c, i) => '<td' + (i > 0 ? ' class="n"' : '') + '>' + c + '</td>').join('') + '</tr>'; });
    h += '</tbody>';
    if (pied) h += '<tfoot><tr>' + pied.map((c, i) => '<td' + (i > 0 ? ' class="n"' : '') + '>' + c + '</td>').join('') + '</tr></tfoot>';
    return h + '</table></div>';
  }
  const van = (I, F, r) => -I + somme(F.map((f, t) => f / Math.pow(1 + r, t + 1)));
  FA.tri = function (I, F) { let a = -0.99, b = 10; if (van(I, F, a) * van(I, F, b) > 0) return NaN; for (let k = 0; k < 200; k++) { const m = (a + b) / 2; if (van(I, F, m) > 0) a = m; else b = m; } return (a + b) / 2; };
  const af = (r, T) => (1 - Math.pow(1 + r, -T)) / r;

  /* ---------- 6.1 VAN, TRI, délai de récupération actualisé ---------- */
  FA.enregistrerExercice({
    id: '6.1', chapitre: 6, niveau: 'fondamental', duree: '30 minutes',
    titre: 'Évaluer un projet d’automatisation : VAN, TRI et délai de récupération',
    notions: 'actualisation, montée en charge, taux de rentabilité interne, délai de récupération actualisé, indice de profitabilité',
    construire(alea) {
      let p, k = 0;
      do {
        k++;
        p = { I: alea.pas(200, 1200, 10), G: alea.pas(150, 600, 10), C: alea.pas(20, 150, 5), r: alea.choix([0.08, 0.1, 0.12]), a1: alea.choix([0.3, 0.4, 0.5]) };
        p.prof = [p.a1, 0.7, 0.9, 1, 1];
        p.F = p.prof.map((a) => a * p.G - p.C);
        p.v = van(p.I, p.F, p.r);
      } while ((p.v < 0.05 * p.I || p.F[0] < -p.C) && k < 300);
      const { I, G, C, r, prof, F, v } = p;
      const t = FA.tri(I, F);
      const act = F.map((f, i) => f / Math.pow(1 + r, i + 1)); let cum = -I, drc = NaN;
      for (let i = 0; i < 5; i++) { const avant = cum; cum += act[i]; if (isNaN(drc) && cum >= 0) drc = i + (-avant) / act[i]; }
      const ip = 1 + v / I;
      const enonce = `<p>Une direction financière fictive envisage d’automatiser son processus de rapprochement et de reporting. L’investissement initial (licences, intégration, formation) est de ${nb(I, 0)} milliers d’euros. En régime de croisière, le projet économise ${nb(G, 0)} milliers d’euros par an ; la montée en charge atteint ${pct(prof[0], 0)} de ce gain la première année, puis 70 %, 90 %, 100 % et 100 %. Les coûts annuels de fonctionnement s’élèvent à ${nb(C, 0)} milliers d’euros. L’horizon est de cinq ans, sans valeur résiduelle, et le taux d’actualisation de ${pct(r, 0)}.</p>`;
      const questions = [
        { libelle: `a) Calculez la valeur actuelle nette du projet.`, valeur: arrondi(v, 2), unite: 'k€', tolAbs: 0.1 },
        { libelle: `b) Calculez le taux de rentabilité interne.`, valeur: arrondi(100 * t, 2), unite: '%', tolAbs: 0.05 },
        { libelle: `c) Calculez le délai de récupération actualisé, en années, par interpolation linéaire.`, valeur: isNaN(drc) ? 99 : arrondi(drc, 2), unite: 'ans', tolAbs: 0.03 },
        { libelle: `d) Calculez l’indice de profitabilité.`, valeur: arrondi(ip, 3), unite: '', tolAbs: 0.002 }
      ];
      let cumul = -I;
      const lignes = F.map((f, i) => { cumul += act[i]; return [String(i + 1), nb(prof[i] * 100, 0) + ' %', nb(f, 1), nb(act[i], 2), nb(cumul, 2)]; });
      const corrige =
        tableau('Flux et actualisation (milliers d’euros)', ['Année', 'Montée en charge', 'Flux net', 'Flux actualisé', 'Cumul actualisé'], lignes) +
        R`<p>a) Chaque flux net est le gain de l’année, compte tenu de la montée en charge, diminué des coûts de fonctionnement. La valeur actuelle nette s’établit à \(\text{VAN} = -${tx(I, 0)} + \sum_{t=1}^{5} F_t\,(1 + ${tx(r, 2)})^{-t} = ${tx(v, 2)}\) milliers d’euros.</p>` +
        R`<p>b) Le taux de rentabilité interne, obtenu par dichotomie, vaut \(${txp(t)}\). Les flux ne changeant de signe qu’une fois, il est unique en vertu de la proposition 6.1.</p>` +
        (isNaN(drc) ? '<p>c) L’investissement n’est pas récupéré en cinq ans ; la valeur demandée est conventionnellement fixée à 99.</p>'
          : R`<p>c) Le cumul des flux actualisés devient positif au cours de l’année ${Math.ceil(drc)}. Par interpolation linéaire, le délai de récupération actualisé vaut \(${tx(drc, 2)}\) années.</p>`) +
        R`<p>d) L’indice de profitabilité vaut \(1 + ${tx(v, 2)} / ${tx(I, 0)} = ${tx(ip, 3)}\) : chaque euro investi crée ${nb(ip - 1, 2)} euro de valeur actuelle nette.</p>` +
        `<p><b>Discussion.</b> ${v > 0 ? 'Le projet crée de la valeur au taux retenu.' : 'Le projet détruit de la valeur au taux retenu.'} La montée en charge pèse lourdement sur ce résultat : si le gain de croisière était atteint dès la première année, la valeur actuelle nette s’élèverait à ${nb(van(I, [1, 1, 1, 1, 1].map((a) => a * G - C), r), 2)} milliers d’euros. C’est la traduction chiffrée de la courbe en J, selon laquelle la vitesse d’appropriation de l’outil compte autant que le gain de croisière.</p>`;
      return { enonce, questions, corrige };
    }
  });

  /* ---------- 6.2 Coût total de possession ---------- */
  FA.enregistrerExercice({
    id: '6.2', chapitre: 6, niveau: 'fondamental', duree: '25 minutes',
    titre: 'Développer en interne ou s’abonner ? Coût total de possession et coût annuel équivalent',
    notions: 'coût total de possession, facteur d’annuité, coût annuel équivalent, durées différentes',
    construire(alea) {
      const B0 = alea.pas(300, 900, 10), mb = alea.pas(40, 150, 5), Tb = 5, s0 = alea.pas(20, 120, 5), u = alea.pas(50, 400, 10), pu = alea.pas(0.3, 1.5, 0.05), Ta = 3, r = alea.choix([0.08, 0.1, 0.12]);
      const tcoB = B0 + mb * af(r, Tb), caeB = tcoB / af(r, Tb);
      const abo = u * pu, tcoA = s0 + abo * af(r, Ta), caeA = tcoA / af(r, Ta);
      const choix = caeB < caeA ? 'le développement interne' : 'l’abonnement';
      const enonce = `<p>Une entreprise fictive compare deux solutions pour un outil d’analyse de ses contrats. Le développement interne coûte ${nb(B0, 0)} milliers d’euros, puis ${nb(mb, 0)} milliers d’euros par an de maintenance et d’hébergement, pour une durée d’utilisation de ${Tb} ans. L’abonnement à un logiciel en ligne exige ${nb(s0, 0)} milliers d’euros de paramétrage initial, puis ${nb(pu, 2)} millier d’euros par utilisateur et par an pour ${u} utilisateurs ; le contrat est conclu pour ${Ta} ans, et l’on suppose qu’il pourra être renouvelé aux mêmes conditions. Le taux d’actualisation est de ${pct(r, 0)}, et les coûts annuels sont payés en fin d’année.</p>`;
      const questions = [
        { libelle: `a) Calculez le coût total de possession actualisé du développement interne sur ${Tb} ans.`, valeur: arrondi(tcoB, 2), unite: 'k€', tolAbs: 0.1 },
        { libelle: `b) Calculez le coût annuel équivalent du développement interne.`, valeur: arrondi(caeB, 2), unite: 'k€', tolAbs: 0.05 },
        { libelle: `c) Calculez le coût total de possession actualisé de l’abonnement sur ${Ta} ans.`, valeur: arrondi(tcoA, 2), unite: 'k€', tolAbs: 0.1 },
        { libelle: `d) Calculez le coût annuel équivalent de l’abonnement.`, valeur: arrondi(caeA, 2), unite: 'k€', tolAbs: 0.05 }
      ];
      const corrige =
        R`<p>a) Le facteur d’annuité sur ${Tb} ans vaut \(a_{${Tb}} = \tfrac{1 - (1 + ${tx(r, 2)})^{-${Tb}}}{${tx(r, 2)}} = ${tx(af(r, Tb), 4)}\). Le coût total de possession du développement interne s’établit donc à \(${tx(B0, 0)} + ${tx(mb, 0)} \times ${tx(af(r, Tb), 4)} = ${tx(tcoB, 2)}\) milliers d’euros.</p>` +
        R`<p>b) Le coût annuel équivalent est le coût total de possession divisé par le facteur d’annuité : \(${tx(tcoB, 2)} / ${tx(af(r, Tb), 4)} = ${tx(caeB, 2)}\) milliers d’euros par an.</p>` +
        R`<p>c) L’abonnement annuel coûte \(${u} \times ${tx(pu, 2)} = ${tx(abo, 2)}\) milliers d’euros, et le facteur d’annuité sur ${Ta} ans vaut \(a_{${Ta}} = ${tx(af(r, Ta), 4)}\). Le coût total de possession de l’abonnement s’établit à \(${tx(s0, 0)} + ${tx(abo, 2)} \times ${tx(af(r, Ta), 4)} = ${tx(tcoA, 2)}\) milliers d’euros.</p>` +
        R`<p>d) Son coût annuel équivalent vaut \(${tx(tcoA, 2)} / ${tx(af(r, Ta), 4)} = ${tx(caeA, 2)}\) milliers d’euros par an.</p>` +
        `<p><b>Décision.</b> Les coûts totaux de possession ne sont pas comparables, puisque les durées diffèrent ; les coûts annuels équivalents le sont, sous l’hypothèse d’un renouvellement à l’identique. La solution la moins coûteuse est ${choix}. Le choix doit aussi intégrer des éléments non chiffrés : la maîtrise des données, la dépendance au prestataire et la réversibilité au sens de DORA, le rythme d’évolution fonctionnelle et les compétences internes nécessaires à la maintenance.</p>`;
      return { enonce, questions, corrige };
    }
  });

  /* ---------- 6.3 Sensibilité et point mort ---------- */
  FA.enregistrerExercice({
    id: '6.3', chapitre: 6, niveau: 'approfondi', duree: '25 minutes',
    titre: 'Sensibilité d’un business case : point mort d’adoption et élasticités',
    notions: 'analyse de sensibilité, point mort, élasticité de la valeur actuelle nette',
    construire(alea) {
      let p, k = 0;
      do {
        k++;
        p = { I: alea.pas(200, 800, 10), N: alea.pas(50, 600, 10), g: alea.pas(1, 6, 0.1), a: alea.pas(0.5, 0.95, 0.05), C: alea.pas(20, 200, 5), r: alea.choix([0.08, 0.1, 0.12]), T: alea.choix([3, 4, 5]) };
        p.A = af(p.r, p.T); p.G = p.N * p.g; p.v = -p.I + (p.a * p.G - p.C) * p.A;
      } while ((p.v <= 20 || p.v > 3 * p.I) && k < 300);
      const { I, N, g, a, C, r, T, A, G, v } = p;
      const astar = (I / A + C) / G, v80 = -I + (a * 0.8 * G - C) * A, eG = a * G * A / v, eC = -C * A / v;
      const enonce = `<p>Un assistant d’intelligence artificielle fictif est déployé auprès de ${N} collaborateurs. Chaque utilisateur actif fait économiser ${nb(g, 1)} milliers d’euros par an ; le taux d’adoption attendu est de ${pct(a, 0)}. L’investissement initial est de ${nb(I, 0)} milliers d’euros, les coûts annuels de ${nb(C, 0)} milliers d’euros, l’horizon de ${T} ans et le taux d’actualisation de ${pct(r, 0)}.</p>`;
      const questions = [
        { libelle: `a) Calculez la valeur actuelle nette du scénario central.`, valeur: arrondi(v, 2), unite: 'k€', tolAbs: 0.1 },
        { libelle: `b) Déterminez le taux d’adoption au point mort.`, valeur: arrondi(100 * astar, 2), unite: '%', tolAbs: 0.05 },
        { libelle: `c) Calculez la valeur actuelle nette si le gain par utilisateur est inférieur de 20 % à l’hypothèse centrale.`, valeur: arrondi(v80, 2), unite: 'k€', tolAbs: 0.1 },
        { libelle: `d) Calculez l’élasticité de la valeur actuelle nette au gain par utilisateur.`, valeur: arrondi(eG, 3), unite: '', tolAbs: 0.005 },
        { libelle: `e) Calculez l’élasticité de la valeur actuelle nette aux coûts annuels.`, valeur: arrondi(eC, 3), unite: '', tolAbs: 0.005 }
      ];
      const corrige =
        R`<p>Le facteur d’annuité vaut \(a_{${T}} = ${tx(A, 4)}\), et le gain potentiel annuel, si tous les collaborateurs utilisaient l’outil, s’élève à \(${N} \times ${tx(g, 1)} = ${tx(G, 1)}\) milliers d’euros.</p>` +
        R`<p>a) La valeur actuelle nette du scénario central vaut \(-${tx(I, 0)} + (${tx(a, 2)} \times ${tx(G, 1)} - ${tx(C, 0)}) \times ${tx(A, 4)} = ${tx(v, 2)}\) milliers d’euros.</p>` +
        R`<p>b) La valeur actuelle nette s’annule pour un taux d’adoption \(a^\ast = \tfrac{I / a_T + C}{N g} = \tfrac{${tx(I / A, 3)} + ${tx(C, 0)}}{${tx(G, 1)}} = ${txp(astar)}\). Le projet dispose ainsi d’une marge de sécurité de ${nb(100 * (a - astar), 1)} points d’adoption.</p>` +
        R`<p>c) Avec un gain par utilisateur inférieur de 20 %, la valeur actuelle nette tombe à \(-${tx(I, 0)} + (${tx(a, 2)} \times 0{,}8 \times ${tx(G, 1)} - ${tx(C, 0)}) \times ${tx(A, 4)} = ${tx(v80, 2)}\) milliers d’euros.</p>` +
        R`<p>d) La valeur actuelle nette étant linéaire en \(g\), son élasticité vaut \(\varepsilon_g = \tfrac{\partial \text{VAN}}{\partial g} \tfrac{g}{\text{VAN}} = \tfrac{a\,N g\, a_T}{\text{VAN}} = ${tx(eG, 3)}\). Une erreur de 1 % sur le gain par utilisateur modifie donc la valeur actuelle nette de ${nb(Math.abs(eG), 2)} %.</p>` +
        R`<p>e) De même, l’élasticité aux coûts annuels vaut \(\varepsilon_C = -\tfrac{C\, a_T}{\text{VAN}} = ${tx(eC, 3)}\).</p>` +
        `<p><b>Discussion.</b> ${Math.abs(eG) > Math.abs(eC) ? 'Le gain par utilisateur est l’hypothèse la plus critique ; c’est elle qu’un pilote doit mesurer en priorité.' : 'Les coûts annuels constituent l’hypothèse la plus critique ; c’est sur leur estimation que l’effort doit porter.'} Les élasticités sont d’autant plus fortes que la valeur actuelle nette est faible : un projet marginalement rentable est très sensible aux erreurs d’hypothèse.</p>`;
      return { enonce, questions, corrige };
    }
  });

  /* ---------- 6.4 Scénarios et valeur de l'information ---------- */
  FA.enregistrerExercice({
    id: '6.4', chapitre: 6, niveau: 'approfondi', duree: '25 minutes',
    titre: 'Raisonner par scénarios : espérance, risque et valeur de l’information',
    notions: 'espérance, écart-type, probabilité de perte, valeur espérée de l’information parfaite',
    construire(alea) {
      let p, k = 0;
      do {
        k++;
        const pp = alea.pas(0.15, 0.35, 0.05), po = alea.pas(0.15, 0.3, 0.05);
        p = { pr: [pp, 1 - pp - po, po], V: [-alea.pas(100, 500, 10), alea.pas(-50, 250, 10), alea.pas(250, 900, 10)] };
        p.E = somme(p.V.map((x, i) => x * p.pr[i]));
      } while (k < 200 && (p.E < -150 || p.V[1] >= p.V[2]));
      const { pr, V, E } = p;
      const sd = Math.sqrt(somme(V.map((x, i) => pr[i] * (x - E) ** 2))), pl = somme(V.map((x, i) => (x < 0 ? pr[i] : 0)));
      const Epos = somme(V.map((x, i) => pr[i] * Math.max(x, 0))), evpi = Epos - Math.max(E, 0);
      const noms = ['pessimiste', 'central', 'optimiste'];
      const enonce = '<p>Un comité examine un projet fictif d’agent d’intelligence artificielle pour le traitement des réclamations. L’équipe projet a évalué la valeur actuelle nette dans trois scénarios cohérents, et leur a attribué des probabilités.</p>' +
        tableau('Scénarios (milliers d’euros)', ['Scénario', 'Probabilité', 'Valeur actuelle nette'], noms.map((n, i) => [n, nb(100 * pr[i], 0) + ' %', nb(V[i], 0)]));
      const questions = [
        { libelle: `a) Calculez l’espérance de la valeur actuelle nette.`, valeur: arrondi(E, 2), unite: 'k€', tolAbs: 0.05 },
        { libelle: `b) Calculez l’écart-type de la valeur actuelle nette.`, valeur: arrondi(sd, 2), unite: 'k€', tolAbs: 0.1 },
        { libelle: `c) Calculez la probabilité de perte.`, valeur: arrondi(100 * pl, 2), unite: '%', tolAbs: 0.05 },
        { libelle: `d) Calculez la valeur espérée de l’information parfaite.`, valeur: arrondi(evpi, 2), unite: 'k€', tolAbs: 0.05 }
      ];
      const corrige =
        R`<p>a) L’espérance est la moyenne des valeurs actuelles nettes pondérée par les probabilités des scénarios : \(\mathbb{E}[\text{VAN}] = ${V.map((x, i) => tx(pr[i], 2) + R` \times (${tx(x, 0)})`).join(' + ')} = ${tx(E, 2)}\) milliers d’euros.</p>` +
        R`<p>b) L’écart-type mesure la dispersion des scénarios autour de cette espérance : \(\sigma = \sqrt{\sum_s p_s (\text{VAN}_s - \mathbb{E})^2} = ${tx(sd, 2)}\) milliers d’euros.</p>` +
        R`<p>c) La probabilité de perte est la somme des probabilités des scénarios dont la valeur actuelle nette est négative, soit \(${txp(pl)}\).</p>` +
        R`<p>d) Avec une information parfaite, on n’investirait que dans les scénarios favorables, ce qui procurerait en espérance \(\mathbb{E}[\max(\text{VAN}, 0)] = ${tx(Epos, 2)}\) milliers d’euros. Sans information, la meilleure décision procure \(\max(\mathbb{E}[\text{VAN}], 0) = ${tx(Math.max(E, 0), 2)}\) milliers d’euros. La valeur espérée de l’information parfaite est la différence entre ces deux montants, soit \(${tx(evpi, 2)}\) milliers d’euros.</p>` +
        `<p><b>Décision.</b> ${E > 0 ? 'L’espérance est positive : le projet est acceptable en moyenne, mais la probabilité de perte atteint ' + pct(pl, 0) + '.' : 'L’espérance est négative : un engagement immédiat n’est pas justifié.'} Un pilote coûtant moins de ${nb(evpi, 0)} milliers d’euros et capable de révéler le scénario mérite d’être envisagé. S’il ne révèle l’information qu’imparfaitement, sa valeur est plus faible, et ce montant n’en constitue qu’un plafond.</p>`;
      return { enonce, questions, corrige };
    }
  });

  /* ---------- 6.5 Option réelle : pilote ou déploiement immédiat ---------- */
  FA.enregistrerExercice({
    id: '6.5', chapitre: 6, niveau: 'expert', duree: '35 minutes',
    titre: 'Faut-il commencer par un pilote ? Une option réelle dans le modèle binomial',
    notions: 'probabilité neutre au risque, valeur d’une option d’investir, valeur de la flexibilité',
    construire(alea) {
      let p, k = 0;
      do {
        k++;
        p = { V: alea.pas(800, 2000, 10), u: alea.pas(1.3, 1.8, 0.05), d: alea.pas(0.5, 0.8, 0.05), rf: alea.choix([0.02, 0.03, 0.04]), Kr: alea.pas(0.85, 1.15, 0.01), P: alea.pas(20, 120, 5) };
        p.K = Math.round(p.V * p.Kr / 10) * 10;
        p.q = (1 + p.rf - p.d) / (p.u - p.d);
        p.C = (p.q * Math.max(p.u * p.V - p.K, 0) + (1 - p.q) * Math.max(p.d * p.V - p.K, 0)) / (1 + p.rf);
      } while ((p.d * p.V >= p.K || p.u * p.V <= p.K) && k < 300);
      const { V, u, d, rf, K, P, q, C } = p;
      const vanNow = V - K, avecPilote = C - P, flex = avecPilote - Math.max(vanNow, 0);
      const enonce = `<p>Une banque fictive hésite à déployer immédiatement un outil d’analyse automatisée des dossiers de crédit des entreprises. La valeur actuelle des gains du déploiement est estimée à ${nb(V, 0)} milliers d’euros, pour un investissement de ${nb(K, 0)} milliers d’euros. Elle peut aussi conduire d’abord un pilote d’un an, coûtant ${nb(P, 0)} milliers d’euros, à l’issue duquel la valeur des gains du déploiement sera connue : ${nb(u * V, 1)} milliers d’euros si le pilote est concluant (facteur \\(u = ${tx(u, 2)}\\)), ${nb(d * V, 1)} sinon (facteur \\(d = ${tx(d, 2)}\\)). L’investissement de déploiement resterait de ${nb(K, 0)} milliers d’euros, payé dans un an. Le taux sans risque est de ${pct(rf, 0)}. On évalue le droit d’investir dans un an par le modèle binomial de la proposition 6.2.</p>`;
      const questions = [
        { libelle: `a) Calculez la valeur actuelle nette d’un déploiement immédiat.`, valeur: arrondi(vanNow, 2), unite: 'k€', tolAbs: 0.05 },
        { libelle: `b) Calculez la probabilité neutre au risque q, arrondie à quatre décimales.`, valeur: arrondi(q, 4), unite: '', tolAbs: 0.0005 },
        { libelle: `c) Calculez la valeur du droit d’investir dans un an.`, valeur: arrondi(C, 2), unite: 'k€', tolAbs: 0.1 },
        { libelle: `d) Calculez la valeur de la stratégie avec pilote, nette du coût du pilote.`, valeur: arrondi(avecPilote, 2), unite: 'k€', tolAbs: 0.1 },
        { libelle: `e) Calculez la valeur de la flexibilité par rapport à la meilleure décision immédiate.`, valeur: arrondi(flex, 2), unite: 'k€', tolAbs: 0.1 }
      ];
      const corrige =
        R`<p>a) Un déploiement immédiat procure une valeur actuelle nette de \(V - K = ${tx(V, 0)} - ${tx(K, 0)} = ${tx(vanNow, 2)}\) milliers d’euros.</p>` +
        R`<p>b) La probabilité neutre au risque est celle qui fait croître la valeur du projet, en espérance, au taux sans risque : \(q = \tfrac{1 + r_f - d}{u - d} = \tfrac{${tx(1 + rf, 2)} - ${tx(d, 2)}}{${tx(u, 2)} - ${tx(d, 2)}} = ${tx(q, 4)}\).</p>` +
        R`<p>c) Dans l’état favorable, la valeur du projet atteint \(uV\), et l’investissement procure \(uV - K = ${tx(u * V - K, 1)}\) milliers d’euros. Dans l’état défavorable, \(dV - K = ${tx(d * V - K, 1)}\) est négatif, si bien que l’on renonce à investir. Le droit d’investir vaut donc \(C = \tfrac{${tx(q, 4)} \times ${tx(u * V - K, 1)} + ${tx(1 - q, 4)} \times 0}{${tx(1 + rf, 2)}} = ${tx(C, 2)}\) milliers d’euros.</p>` +
        R`<p>d) Nette du coût du pilote, la stratégie avec pilote vaut \(C - P = ${tx(C, 2)} - ${tx(P, 0)} = ${tx(avecPilote, 2)}\) milliers d’euros.</p>` +
        R`<p>e) La meilleure décision immédiate consiste à investir si la valeur actuelle nette est positive et à renoncer sinon ; elle vaut \(\max(V - K, 0) = ${tx(Math.max(vanNow, 0), 2)}\) milliers d’euros. La valeur de la flexibilité s’établit donc à \(${tx(avecPilote, 2)} - ${tx(Math.max(vanNow, 0), 2)} = ${tx(flex, 2)}\) milliers d’euros.</p>` +
        `<p><b>Décision.</b> ${flex > 0 ? 'Le pilote crée de la valeur : il évite d’investir dans l’état défavorable, et cet avantage excède son coût ainsi que le décalage d’un an du déploiement.' : 'Le pilote ne se justifie pas : son coût et le décalage d’un an du déploiement excèdent la valeur de l’information qu’il apporte.'} La probabilité q n’est pas la probabilité réelle de succès du pilote ; elle découle de l’hypothèse de réplication, fragile pour un projet interne, ce qui invite à confronter ce résultat à un arbre de décision fondé sur des probabilités subjectives.</p>`;
      return { enonce, questions, corrige };
    }
  });
})();
