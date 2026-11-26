/* ==========================================================================
   Chapitre 4 — exercices à valeurs aléatoires et corrigés automatiques.
   Convention : la classe positive est le défaut (Y = 1), sauf mention
   contraire (exercice 4.11, où la décision favorable est l’octroi).
   ========================================================================== */
(function () {
  'use strict';
  const FA = window.FA;
  const R = String.raw;
  const { nb, pct, eur, tx, txp, arrondi, somme } = FA;

  // Tableau HTML compact
  function tableau(legende, entetes, lignes, pied) {
    let h = '<div class="tableau-conteneur"><table>' + (legende ? '<caption>' + legende + '</caption>' : '') + '<thead><tr>';
    entetes.forEach((e, i) => { h += '<th' + (i > 0 ? ' class="n"' : '') + '>' + e + '</th>'; });
    h += '</tr></thead><tbody>';
    lignes.forEach((l) => { h += '<tr>' + l.map((c, i) => '<td' + (i > 0 ? ' class="n"' : '') + '>' + c + '</td>').join('') + '</tr>'; });
    h += '</tbody>';
    if (pied) h += '<tfoot><tr>' + pied.map((c, i) => '<td' + (i > 0 ? ' class="n"' : '') + '>' + c + '</td>').join('') + '</tr></tfoot>';
    return h + '</table></div>';
  }

  /* ======================================================================
     4.1 Matrice de confusion et paradoxe de l’exactitude
     ====================================================================== */
  FA.enregistrerExercice({
    id: '4.1', chapitre: 4, niveau: 'fondamental', duree: '20 minutes',
    titre: 'Matrice de confusion et paradoxe de l’exactitude',
    notions: 'rappel, précision, exactitude, score F1, taux de base',
    construire(alea) {
      const N = alea.pas(2000, 6000, 100);
      const pi = alea.pas(0.03, 0.12, 0.005);
      const tprCible = alea.pas(0.6, 0.88, 0.01);
      const tnrCible = alea.pas(0.75, 0.93, 0.01);
      const P = Math.round(N * pi), Nn = N - P;
      const TP = Math.round(tprCible * P), FN = P - TP;
      const TN = Math.round(tnrCible * Nn), FP = Nn - TN;
      const exact = (TP + TN) / N, rappel = TP / P, spec = TN / Nn, prec = TP / (TP + FP);
      const f1 = 2 * prec * rappel / (prec + rappel), naif = Nn / N;
      const fpr = FP / Nn;
      const enonce =
        '<p>Une banque de détail valide un modèle de probabilité de défaut sur un échantillon hors période de ' + nb(N, 0) +
        ' dossiers de crédit à la consommation. La classe positive est le défaut à douze mois. Le seuil retenu conduit à la matrice de confusion suivante.</p>' +
        tableau('Matrice de confusion (effectifs)', ['', 'Défaut observé', 'Absence de défaut observée', 'Total'], [
          ['Défaut prédit', nb(TP, 0), nb(FP, 0), nb(TP + FP, 0)],
          ['Absence de défaut prédite', nb(FN, 0), nb(TN, 0), nb(FN + TN, 0)]
        ], ['Total', nb(P, 0), nb(Nn, 0), nb(N, 0)]) +
        '<p>Calculez les indicateurs demandés, en pourcentage avec deux décimales. Le « classifieur naïf » prédit l’absence de défaut pour tous les dossiers.</p>';
      const questions = [
        { libelle: `a) Calculez l’exactitude du modèle.`, valeur: arrondi(100 * exact, 2), unite: '%', tolAbs: 0.05 },
        { libelle: `b) Calculez le rappel, ou sensibilité, sur la classe des défauts.`, valeur: arrondi(100 * rappel, 2), unite: '%', tolAbs: 0.05 },
        { libelle: `c) Calculez la précision, ou valeur prédictive positive.`, valeur: arrondi(100 * prec, 2), unite: '%', tolAbs: 0.05 },
        { libelle: `d) Calculez le score F1.`, valeur: arrondi(100 * f1, 2), unite: '%', tolAbs: 0.05 },
        { libelle: `e) Calculez l’exactitude du classifieur naïf qui prédit l’absence de défaut pour tous les dossiers.`, valeur: arrondi(100 * naif, 2), unite: '%', tolAbs: 0.05 }
      ];
      const meilleur = naif > exact;
      const corrige =
        R`<p>On note \(VP = ${tx(TP, 0)}\) les vrais positifs, \(FP = ${tx(FP, 0)}\) les faux positifs, \(FN = ${tx(FN, 0)}\) les faux négatifs et \(VN = ${tx(TN, 0)}\) les vrais négatifs. Le taux de défaut de l’échantillon vaut \(\pi = ${tx(P, 0)}/${tx(N, 0)} = ${txp(P / N)}\).</p>` +
        R`<p>a) L’exactitude est la part des décisions correctes : \(\text{Exactitude} = \tfrac{VP + VN}{N} = \tfrac{${tx(TP, 0)} + ${tx(TN, 0)}}{${tx(N, 0)}} = ${txp(exact)}\).</p>` +
        R`<p>b) Le rappel est la part des défauts effectivement détectés : \(\text{Rappel} = \tfrac{VP}{VP + FN} = \tfrac{${tx(TP, 0)}}{${tx(P, 0)}} = ${txp(rappel)}\).</p>` +
        R`<p>c) La précision est la part des défauts parmi les dossiers signalés : \(\text{Précision} = \tfrac{VP}{VP + FP} = \tfrac{${tx(TP, 0)}}{${tx(TP + FP, 0)}} = ${txp(prec)}\).</p>` +
        R`<p>d) Le score F1 est la moyenne harmonique de la précision et du rappel : \(F_1 = \tfrac{2 \times ${tx(prec, 4)} \times ${tx(rappel, 4)}}{${tx(prec, 4)} + ${tx(rappel, 4)}} = ${txp(f1)}\).</p>` +
        R`<p>e) Le classifieur naïf ne se trompe que sur les défauts, qu’il manque tous ; son exactitude est donc \(1 - \pi = ${txp(naif)}\).</p>` +
        '<p><b>Commentaire.</b> ' + (meilleur
          ? 'Le classifieur naïf obtient une exactitude supérieure à celle du modèle alors qu’il ne détecte aucun défaut. C’est le paradoxe de l’exactitude, qui disqualifie cet indicateur lorsque les classes sont déséquilibrées.'
          : 'Le modèle dépasse ici le classifieur naïf, mais l’écart d’exactitude est faible au regard de la différence de valeur économique entre les deux règles, puisque le classifieur naïf ne détecte aucun défaut.') +
        R` La précision se retrouve par la formule de Bayes, qui en montre le lien avec le taux de base : \(\text{Précision} = \tfrac{\pi \cdot \text{Rappel}}{\pi \cdot \text{Rappel} + (1 - \pi)(1 - \text{Spécificité})} = \tfrac{${tx(P / N, 4)} \times ${tx(rappel, 4)}}{${tx(P / N, 4)} \times ${tx(rappel, 4)} + ${tx(Nn / N, 4)} \times ${tx(fpr, 4)}} = ${txp(prec)}\). Avec une spécificité de ${pct(spec)}, les ${nb(FP, 0)} faux positifs proviennent de la population majoritaire et diluent les vrais positifs : la précision dépend du taux de défaut, contrairement au rappel et à la spécificité.</p>`;
      return { enonce, questions, corrige };
    }
  });

  /* ======================================================================
     4.2 AUC, Gini et Kolmogorov-Smirnov par la statistique de Mann-Whitney
     ====================================================================== */
  FA.enregistrerExercice({
    id: '4.2', chapitre: 4, niveau: 'approfondi', duree: '30 minutes',
    titre: 'Aire sous la courbe ROC par la statistique de Mann-Whitney',
    notions: 'courbe ROC, AUC, indice de Gini, statistique de Kolmogorov-Smirnov',
    construire(alea) {
      const n1 = 5, n0 = 7;
      let scores, ok = false, essais = 0;
      while (!ok && essais < 200) {
        essais++;
        const d = Array.from({ length: n1 }, () => Math.round(Math.min(97, Math.max(3, 58 + 17 * alea.normale()))));
        const s = Array.from({ length: n0 }, () => Math.round(Math.min(97, Math.max(3, 36 + 17 * alea.normale()))));
        const tous = d.concat(s);
        let conc = 0; d.forEach((x) => s.forEach((y) => { if (x > y) conc++; }));
        ok = new Set(tous).size === tous.length && conc / (n1 * n0) >= 0.6 && conc < n1 * n0;
        scores = { d, s };
      }
      const D = scores.d.slice().sort((a, b) => b - a), S = scores.s.slice().sort((a, b) => b - a);
      let C = 0; D.forEach((x) => S.forEach((y) => { if (x > y) C++; }));
      const auc = C / (n1 * n0), gini = 2 * auc - 1;
      const tous = D.map((v) => ({ v, y: 1 })).concat(S.map((v) => ({ v, y: 0 }))).sort((a, b) => a.v - b.v);
      tous.forEach((o, i) => { o.rang = i + 1; });
      const R1 = somme(tous.filter((o) => o.y === 1).map((o) => o.rang));
      // Courbe ROC : seuils décroissants
      const desc = tous.slice().sort((a, b) => b.v - a.v);
      const roc = [{ x: 0, y: 0 }]; let tp = 0, fp = 0, ks = 0, seuilKs = null;
      desc.forEach((o) => { if (o.y === 1) tp++; else fp++; roc.push({ x: fp / n0, y: tp / n1 }); if (tp / n1 - fp / n0 > ks + 1e-12) { ks = tp / n1 - fp / n0; seuilKs = o.v; } });
      const melange = alea.melanger(D.map((v) => ({ v, y: 1 })).concat(S.map((v) => ({ v, y: 0 }))));
      const enonce =
        '<p>Un modèle de détection du risque client attribue à chaque dossier une note de risque comprise entre 0 et 100 (plus la note est élevée, plus le risque est jugé fort). Sur un petit échantillon de contrôle, on observe les notes suivantes.</p>' +
        tableau('Notes attribuées et statut observé', ['Dossier', 'Note', 'Défaut observé'], melange.map((o, i) => ['D' + (i + 1), nb(o.v, 0), o.y ? 'oui' : 'non'])) +
        '<p>Il y a ' + n1 + ' défauts et ' + n0 + ' non-défauts. Les notes sont toutes distinctes.</p>';
      const questions = [
        { libelle: `a) Dénombrez les paires (défaut, non-défaut) concordantes.`, valeur: C, unite: '', tolAbs: 0 },
        { libelle: `b) Calculez la somme des rangs des défauts, les notes étant classées par ordre croissant.`, valeur: R1, unite: '', tolAbs: 0 },
        { libelle: `c) Calculez l’aire sous la courbe ROC, arrondie à trois décimales.`, valeur: arrondi(auc, 3), unite: '', tolAbs: 0.0015 },
        { libelle: `d) Calculez l’indice de Gini, arrondi à trois décimales.`, valeur: arrondi(gini, 3), unite: '', tolAbs: 0.003 },
        { libelle: `e) Calculez la statistique de Kolmogorov-Smirnov, arrondie à trois décimales.`, valeur: arrondi(ks, 3), unite: '', tolAbs: 0.0015 }
      ];
      const corrige =
        R`<p>a) Une paire est concordante lorsque le défaut reçoit une note strictement supérieure à celle du non-défaut. Le tableau suivant compare chacune des \(${n1} \times ${n0} = ${n1 * n0}\) paires possibles.</p>` +
        tableau('Nombre de non-défauts dépassés par chaque défaut', ['Note du défaut', 'Non-défauts de note inférieure'], D.map((x) => [nb(x, 0), nb(S.filter((y) => y < x).length, 0)]), ['Total', nb(C, 0)]) +
        R`<p>b) Lorsque les douze notes sont classées par ordre croissant, les défauts occupent les rangs ${tous.filter((o) => o.y === 1).map((o) => o.rang).join(', ')}, dont la somme vaut \(R_1 = ${R1}\). La statistique de Mann-Whitney s’en déduit : \(U = R_1 - \tfrac{n_1(n_1+1)}{2} = ${R1} - ${n1 * (n1 + 1) / 2} = ${R1 - n1 * (n1 + 1) / 2}\). Elle coïncide avec le nombre de paires concordantes, ce qui établit le lien entre statistique de rang et courbe ROC.</p>` +
        R`<p>c) L’aire sous la courbe est la proportion de paires concordantes : \(\text{AUC} = \tfrac{U}{n_1 n_0} = \tfrac{${C}}{${n1 * n0}} = ${tx(auc, 4)}\). Elle s’interprète comme la probabilité qu’un défaut tiré au hasard reçoive une note plus élevée qu’un non-défaut tiré au hasard.</p>` +
        R`<p>d) L’indice de Gini est une transformation affine de l’aire sous la courbe : \(\text{Gini} = 2\,\text{AUC} - 1 = ${tx(gini, 4)}\).</p>` +
        R`<p>e) La statistique de Kolmogorov-Smirnov est l’écart vertical maximal entre la courbe ROC et la diagonale, \(KS = \max_c [ TPR(c) - FPR(c) ] = ${tx(ks, 4)}\). Ce maximum est atteint pour un seuil de note égal à ${nb(seuilKs, 0)}, les dossiers de note supérieure ou égale étant classés en défaut. La courbe ROC empirique est représentée ci-dessous : chaque défaut la fait monter de \(1/${n1}\), et chaque non-défaut la fait avancer de \(1/${n0}\).</p>`;
      const graphiqueCorrige = (pal) => {
        const o = FA.optionsBase(pal, { titreX: 'Taux de faux positifs', titreY: 'Taux de vrais positifs' });
        o.scales.x.min = 0; o.scales.x.max = 1; o.scales.y.min = 0; o.scales.y.max = 1;
        return {
          type: 'scatter',
          data: { datasets: [
            { label: 'Courbe ROC empirique', data: roc, showLine: true, borderColor: pal.vert, backgroundColor: pal.vert, pointRadius: 3, stepped: false, borderWidth: 2 },
            { label: 'Modèle aléatoire', data: [{ x: 0, y: 0 }, { x: 1, y: 1 }], showLine: true, borderColor: pal.encre3, borderDash: [5, 4], pointRadius: 0, borderWidth: 1 }
          ] },
          options: o
        };
      };
      return { enonce, questions, corrige, graphiqueCorrige };
    }
  });

  /* ======================================================================
     4.3 Régression logistique : probabilité, rapport de cotes, effet marginal
     ====================================================================== */
  FA.enregistrerExercice({
    id: '4.3', chapitre: 4, niveau: 'fondamental', duree: '25 minutes',
    titre: 'Lire et exploiter une régression logistique',
    notions: 'logit, probabilité de défaut, rapport de cotes, effet marginal, seuil',
    construire(alea) {
      let p, ok = false, k = 0;
      while (!ok && k < 100) {
        k++;
        const b0 = alea.pas(-5.2, -3.4, 0.05), b1 = alea.pas(0.025, 0.06, 0.001), b2 = alea.pas(-0.16, -0.05, 0.005), b3 = alea.pas(0.7, 1.5, 0.05);
        const x1 = alea.pas(20, 55, 1), x2 = alea.entier(0, 15), x3 = alea.choix([0, 1]);
        const cible = alea.choix([0.05, 0.08, 0.1, 0.15]);
        const z = b0 + b1 * x1 + b2 * x2 + b3 * x3, pd = FA.logistique(z);
        const x1s = (Math.log(cible / (1 - cible)) - b0 - b2 * x2 - b3 * x3) / b1;
        p = { b0, b1, b2, b3, x1, x2, x3, cible, z, pd, x1s };
        ok = pd > 0.01 && pd < 0.35 && x1s > 0 && x1s < 90 && Math.abs(pd - cible) > 0.005;
      }
      const { b0, b1, b2, b3, x1, x2, x3, cible, z, pd, x1s } = p;
      const or3 = Math.exp(b3), em = b1 * pd * (1 - pd);
      const enonce =
        R`<p>Un établissement estime par maximum de vraisemblance le modèle suivant, où \(Y = 1\) désigne le défaut à douze mois, \(x_1\) le taux d’endettement en pourcentage du revenu, \(x_2\) l’ancienneté de la relation bancaire en années et \(x_3\) une indicatrice d’incident de paiement au cours des vingt-quatre derniers mois :</p>` +
        R`\[ \ln \frac{P(Y=1 \mid x)}{1 - P(Y=1 \mid x)} = ${tx(b0, 2)} + ${tx(b1, 3)}\, x_1 ${b2 < 0 ? '-' : '+'} ${tx(Math.abs(b2), 3)}\, x_2 + ${tx(b3, 2)}\, x_3 \]` +
        R`<p>Un client présente un taux d’endettement de ${nb(x1, 0)} %, une ancienneté de ${x2} an${x2 > 1 ? 's' : ''} et ${x3 ? 'un incident de paiement' : 'aucun incident de paiement'}. La politique de crédit refuse tout dossier dont la probabilité de défaut dépasse ${pct(cible, 0)}.</p>`;
      const questions = [
        { libelle: `a) Calculez la valeur du logit \\(z\\), arrondie à trois décimales.`, valeur: arrondi(z, 3), unite: '', tolAbs: 0.003 },
        { libelle: `b) Calculez la probabilité de défaut du client.`, valeur: arrondi(100 * pd, 2), unite: '%', tolAbs: 0.03 },
        { libelle: `c) Calculez le rapport de cotes associé à l’incident de paiement.`, valeur: arrondi(or3, 3), unite: '', tolAbs: 0.005 },
        { libelle: `d) Calculez l’effet marginal d’un point d’endettement sur la probabilité de défaut, en points de pourcentage.`, valeur: arrondi(100 * em, 3), unite: 'pt', tolAbs: 0.003 },
        { libelle: `e) Déterminez le taux d’endettement maximal compatible avec la politique d’octroi, toutes choses égales par ailleurs.`, valeur: arrondi(x1s, 2), unite: '%', tolAbs: 0.05 }
      ];
      const corrige =
        R`<p>a) Le logit est la combinaison linéaire des variables pondérées par leurs coefficients : \(z = ${tx(b0, 2)} + ${tx(b1, 3)} \times ${x1} ${b2 < 0 ? '-' : '+'} ${tx(Math.abs(b2), 3)} \times ${x2} + ${tx(b3, 2)} \times ${x3} = ${tx(z, 4)}\).</p>` +
        R`<p>b) La probabilité de défaut s’obtient en appliquant la fonction logistique au logit : \(\hat p = \Lambda(z) = \tfrac{1}{1 + e^{-z}} = \tfrac{1}{1 + e^{${tx(-z, 4)}}} = ${txp(pd, 3)}\).</p>` +
        R`<p>c) Le logit étant linéaire en \(x_3\), le passage de \(x_3 = 0\) à \(x_3 = 1\) multiplie la cote \(p/(1-p)\) par \(e^{\beta_3} = e^{${tx(b3, 2)}} = ${tx(or3, 4)}\), quel que soit le profil du client. Ce rapport de cotes ne se traduit pas par une multiplication de la probabilité dans la même proportion, car l’effet sur la probabilité dépend du point de départ.</p>` +
        R`<p>d) L’effet marginal est la dérivée de la probabilité par rapport à l’endettement : \(\tfrac{\partial p}{\partial x_1} = \beta_1\, p\,(1-p) = ${tx(b1, 3)} \times ${tx(pd, 4)} \times ${tx(1 - pd, 4)} = ${tx(em, 5)}\). Au voisinage du profil étudié, un point d’endettement supplémentaire accroît donc la probabilité de défaut de ${nb(100 * em, 3)} point. Cet effet est maximal lorsque \(p = 0{,}5\), où il vaut \(\beta_1/4 = ${tx(b1 / 4, 4)}\).</p>` +
        R`<p>e) Il faut résoudre \(\Lambda(z) = ${tx(cible, 2)}\), ce qui donne \(z^\ast = \ln\tfrac{${tx(cible, 2)}}{${tx(1 - cible, 2)}} = ${tx(Math.log(cible / (1 - cible)), 4)}\), puis isoler l’endettement : \(x_1^\ast = \tfrac{z^\ast - \beta_0 - \beta_2 x_2 - \beta_3 x_3}{\beta_1} = ${tx(x1s, 2)}\,\%\). ` +
        (pd > cible
          ? `L’endettement actuel du client, de ${nb(x1, 0)} %, dépasse ce plafond : le dossier est refusé, sauf réduction de l’endettement de ${nb(x1 - x1s, 2)} points, ce qui constitue une explication contrefactuelle directement actionnable.</p>`
          : `L’endettement actuel du client, de ${nb(x1, 0)} %, respecte ce plafond avec une marge de ${nb(x1s - x1, 2)} points.</p>`);
      const courbe = []; for (let v = 0; v <= 90; v += 1) courbe.push({ x: v, y: 100 * FA.logistique(b0 + b1 * v + b2 * x2 + b3 * x3) });
      const graphiqueCorrige = (pal) => {
        const o = FA.optionsBase(pal, { titreX: 'Taux d’endettement (%)', titreY: 'Probabilité de défaut (%)' });
        o.scales.x.min = 0; o.scales.x.max = 90;
        return { type: 'scatter', data: { datasets: [
          { label: 'Probabilité de défaut du profil', data: courbe, showLine: true, pointRadius: 0, borderColor: pal.vert, borderWidth: 2 },
          { label: 'Seuil de la politique', data: [{ x: 0, y: 100 * cible }, { x: 90, y: 100 * cible }], showLine: true, pointRadius: 0, borderColor: pal.rouge, borderDash: [5, 4], borderWidth: 1.5 },
          { label: 'Client étudié', data: [{ x: x1, y: 100 * pd }], pointRadius: 5, backgroundColor: pal.encre, borderColor: pal.encre }
        ] }, options: o };
      };
      return { enonce, questions, corrige, graphiqueCorrige };
    }
  });

  /* ======================================================================
     4.4 Grille de score : facteur, décalage et points pour doubler la cote
     ====================================================================== */
  FA.enregistrerExercice({
    id: '4.4', chapitre: 4, niveau: 'fondamental', duree: '20 minutes',
    titre: 'Construire une grille de score par la méthode des points pour doubler la cote',
    notions: 'cote, échelle logarithmique, facteur, décalage, lecture inverse d’un score',
    construire(alea) {
      const S0 = alea.choix([500, 600, 660]), O0 = alea.choix([20, 30, 50, 60]), PDO = alea.choix([20, 30, 40, 50]);
      const pd = alea.pas(0.01, 0.1, 0.005);
      const S1 = S0 + alea.pas(-60, 60, 5);
      const F = PDO / Math.LN2, Off = S0 - F * Math.log(O0);
      const sc = Off + F * Math.log((1 - pd) / pd);
      const odds1 = Math.exp((S1 - Off) / F), pd1 = 1 / (1 + odds1);
      const enonce =
        R`<p>Un établissement exprime ses probabilités de défaut sur une échelle de points définie par trois conventions : un score de ${S0} correspond à une cote (non-défaut contre défaut) de ${O0} contre 1, et la cote double tous les ${PDO} points. Le score est une fonction affine du logarithme de la cote : \(\text{Score} = \text{Décalage} + \text{Facteur} \times \ln(\text{cote})\).</p>` +
        `<p>On considère un client dont la probabilité de défaut estimée est ${pct(pd, 1)}, puis un second client dont le score est ${S1}.</p>`;
      const questions = [
        { libelle: `a) Calculez le facteur de la grille, arrondi à deux décimales.`, valeur: arrondi(F, 2), unite: '', tolAbs: 0.01 },
        { libelle: `b) Calculez le décalage de la grille, arrondi à deux décimales.`, valeur: arrondi(Off, 2), unite: '', tolAbs: 0.05 },
        { libelle: `c) Calculez le score du premier client, arrondi à une décimale.`, valeur: arrondi(sc, 1), unite: 'pts', tolAbs: 0.15 },
        { libelle: `d) Calculez la probabilité de défaut du second client.`, valeur: arrondi(100 * pd1, 3), unite: '%', tolAbs: 0.005 }
      ];
      const corrige =
        R`<p>a) Doubler la cote ajoute \(\text{Facteur} \times \ln 2\) points au score. La convention impose que ce supplément soit égal à ${PDO} points, d’où \(\text{Facteur} = ${PDO}/\ln 2 = ${tx(F, 4)}\).</p>` +
        R`<p>b) La convention d’ancrage impose que la cote de ${O0} corresponde au score de ${S0}, soit \(${S0} = \text{Décalage} + \text{Facteur} \times \ln ${O0}\). Il en résulte \(\text{Décalage} = ${S0} - ${tx(F, 4)} \times ${tx(Math.log(O0), 4)} = ${tx(Off, 4)}\).</p>` +
        R`<p>c) La cote du premier client, rapport de la probabilité de remboursement à la probabilité de défaut, vaut \((1 - ${tx(pd, 3)})/${tx(pd, 3)} = ${tx((1 - pd) / pd, 4)}\). Son score est donc \(${tx(Off, 4)} + ${tx(F, 4)} \times \ln ${tx((1 - pd) / pd, 4)} = ${tx(sc, 2)}\) points.</p>` +
        R`<p>d) Il suffit d’inverser la relation entre score et cote : \(\text{cote} = \exp(\tfrac{${S1} - ${tx(Off, 4)}}{${tx(F, 4)}}) = ${tx(odds1, 4)}\). La probabilité de défaut du second client en découle : \(p = \tfrac{1}{1 + \text{cote}} = ${txp(pd1, 4)}\).</p>` +
        R`<p><b>Commentaire.</b> La grille n’ajoute aucune information au modèle : elle en est une transformation monotone, retenue pour sa lisibilité commerciale. Elle laisse donc inchangés l’aire sous la courbe et l’indice de Gini, mais toute erreur de calibration de la probabilité sous-jacente se transmet intégralement au score.</p>`;
      return { enonce, questions, corrige };
    }
  });

  /* ======================================================================
     4.5 Poids de l’évidence et valeur d’information
     ====================================================================== */
  FA.enregistrerExercice({
    id: '4.5', chapitre: 4, niveau: 'approfondi', duree: '30 minutes',
    titre: 'Poids de l’évidence et valeur d’information d’une variable discrétisée',
    notions: 'discrétisation, poids de l’évidence, valeur d’information, divergence de Jeffreys',
    construire(alea) {
      const classes = ['moins d’un an', 'de un à trois ans', 'de trois à huit ans', 'plus de huit ans'];
      const N = alea.pas(6000, 10000, 100);
      const s1 = alea.pas(0.12, 0.2, 0.01), s2 = alea.pas(0.2, 0.3, 0.01), s3 = alea.pas(0.25, 0.33, 0.01);
      const parts = [s1, s2, s3, 1 - s1 - s2 - s3];
      const taux = [alea.pas(0.12, 0.18, 0.005), alea.pas(0.08, 0.115, 0.005), alea.pas(0.05, 0.075, 0.005), alea.pas(0.025, 0.045, 0.005)];
      const n = parts.map((s, i) => (i < 3 ? Math.round(N * s) : 0));
      n[3] = N - n[0] - n[1] - n[2];
      const b = n.map((v, i) => Math.round(v * taux[i])), g = n.map((v, i) => v - b[i]);
      const G = somme(g), B = somme(b);
      const dg = g.map((v) => v / G), db = b.map((v) => v / B);
      const woe = dg.map((v, i) => Math.log(v / db[i]));
      const contrib = woe.map((w, i) => (dg[i] - db[i]) * w);
      const iv = somme(contrib);
      const enonce =
        '<p>Pour construire une grille de score, l’équipe de modélisation discrétise l’ancienneté dans l’emploi en quatre classes. Sur l’échantillon de développement, on dénombre les bons payeurs et les défauts suivants.</p>' +
        tableau('Répartition par classe d’ancienneté', ['Classe', 'Bons payeurs', 'Défauts'], classes.map((c, i) => [c, nb(g[i], 0), nb(b[i], 0)]), ['Total', nb(G, 0), nb(B, 0)]) +
        R`<p>On adopte la convention \(\text{WoE}_j = \ln(\tfrac{g_j/G}{b_j/B})\), où \(g_j\) et \(b_j\) sont les effectifs de bons payeurs et de défauts de la classe \(j\).</p>`;
      const questions = [
        { libelle: `a) Calculez le poids de l’évidence de la classe « moins d’un an », arrondi à trois décimales.`, valeur: arrondi(woe[0], 3), unite: '', tolAbs: 0.004 },
        { libelle: `b) Calculez le poids de l’évidence de la classe « plus de huit ans », arrondi à trois décimales.`, valeur: arrondi(woe[3], 3), unite: '', tolAbs: 0.004 },
        { libelle: `c) Calculez la valeur d’information de la variable, arrondie à quatre décimales.`, valeur: arrondi(iv, 4), unite: '', tolAbs: 0.002 },
        { libelle: `d) Calculez le logarithme de la cote moyenne \\(\\ln(G/B)\\), arrondi à trois décimales.`, valeur: arrondi(Math.log(G / B), 3), unite: '', tolAbs: 0.003 }
      ];
      const lignes = classes.map((c, i) => [c, nb(100 * dg[i], 2) + ' %', nb(100 * db[i], 2) + ' %', nb(woe[i], 4), nb(contrib[i], 4)]);
      const force = iv < 0.02 ? 'négligeable' : iv < 0.1 ? 'faible' : iv < 0.3 ? 'moyen' : 'fort';
      const corrige =
        tableau('Calcul détaillé', ['Classe', 'Part des bons payeurs', 'Part des défauts', 'WoE', 'Contribution à la valeur d’information'], lignes, ['Total', '100,00 %', '100,00 %', '', nb(iv, 4)]) +
        R`<p>a) et b) Le poids de l’évidence d’une classe est le logarithme du rapport entre la part des bons payeurs et la part des défauts qui s’y trouvent. Pour la première classe, il vaut \(\text{WoE}_1 = \ln(${tx(dg[0], 4)}/${tx(db[0], 4)}) = ${tx(woe[0], 4)}\) ; les autres valeurs figurent dans le tableau. Un poids négatif signale une classe où les défauts sont surreprésentés par rapport aux bons payeurs.</p>` +
        R`<p>c) La valeur d’information somme, sur les classes, l’écart des parts pondéré par le poids de l’évidence : \(\text{IV} = \sum_j (\tfrac{g_j}{G} - \tfrac{b_j}{B}) \text{WoE}_j = ${tx(iv, 4)}\). Chaque terme est positif, car l’écart des parts et le logarithme de leur rapport ont le même signe. La valeur d’information est ainsi la divergence de Kullback-Leibler symétrisée, ou divergence de Jeffreys, entre la distribution des bons payeurs et celle des défauts.</p>` +
        R`<p>d) Le logarithme de la cote moyenne vaut \(\ln(G/B) = \ln(${G}/${B}) = ${tx(Math.log(G / B), 4)}\). Sous une hypothèse d’indépendance conditionnelle des variables, le logarithme de la cote d’un client s’écrit \(\ln(G/B) + \sum_k \text{WoE}_k(x)\) : c’est la lecture bayésienne naïve de la grille. La régression logistique sur des variables codées en poids de l’évidence corrige cette lecture en estimant un coefficient par variable, ce qui tient compte de leurs corrélations.</p>` +
        `<p><b>Interprétation.</b> Selon les conventions empiriques répandues dans la profession, une valeur d’information inférieure à 0,02 traduit un pouvoir prédictif négligeable, une valeur comprise entre 0,02 et 0,1 un pouvoir faible, entre 0,1 et 0,3 un pouvoir moyen, et une valeur supérieure un pouvoir fort. Avec ${nb(iv, 4)}, la variable présente ici un pouvoir prédictif ${force}. Ces seuils n’ont pas de fondement inférentiel : la valeur d’information croît mécaniquement avec le nombre de classes, ce qui impose de la comparer à nombre de classes égal.</p>`;
      return { enonce, questions, corrige };
    }
  });
})();
