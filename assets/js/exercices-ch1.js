/* ==========================================================================
   Chapitre 1 — exercices à valeurs aléatoires et corrigés automatiques :
   qualité des données, trajectoires de disruption, loi d'Amdahl,
   diffusion selon le modèle de Bass.
   ========================================================================== */
(function () {
  'use strict';
  const FA = window.FA;
  const R = String.raw;
  const { nb, pct, tx, txp, arrondi } = FA;

  /* ---------- 1.1 Qualité des données ---------- */
  FA.enregistrerExercice({
    id: '1.1', chapitre: 1, niveau: 'fondamental', duree: '20 minutes',
    titre: 'Mesurer la qualité d’un référentiel clients',
    notions: 'complétude, validité, unicité, actualité, indicateur composite',
    construire(alea) {
      const N = alea.pas(5000, 80000, 500), ch = 4;
      const manq = alea.pas(0.01, 0.12, 0.005), inval = alea.pas(0.005, 0.06, 0.005), dbl = alea.pas(0.005, 0.05, 0.0025), obso = alea.pas(0.05, 0.3, 0.01);
      const vides = Math.round(N * ch * manq), invalides = Math.round(N * alea.unif(0.5, 1) * inval * 2), doublons = Math.round(N * dbl), anciens = Math.round(N * obso);
      const w = [0.3, 0.25, 0.25, 0.2];
      const compl = 1 - vides / (N * ch), valid = 1 - invalides / (N * ch - vides), uniq = 1 - doublons / N, actu = 1 - anciens / N;
      const score = w[0] * compl + w[1] * valid + w[2] * uniq + w[3] * actu;
      const enonce = `<p>Le référentiel clients fictif d’une entreprise compte ${nb(N, 0)} enregistrements comportant chacun ${ch} champs obligatoires (raison sociale, identifiant SIREN, adresse, adresse électronique de facturation). Un contrôle automatisé relève ${nb(vides, 0)} champs obligatoires vides, ${nb(invalides, 0)} champs renseignés mais non conformes au format attendu, ${nb(doublons, 0)} enregistrements en double d’un autre client et ${nb(anciens, 0)} enregistrements non mis à jour depuis plus de trois ans.</p>` +
        `<p>On mesure la complétude par la part des champs obligatoires renseignés, la validité par la part des champs renseignés qui sont conformes, l’unicité par la part des enregistrements qui ne sont pas des doublons et l’actualité par la part des enregistrements mis à jour depuis moins de trois ans. L’indicateur composite pondère ces quatre taux par 30 %, 25 %, 25 % et 20 %.</p>`;
      const questions = [
        { libelle: `a) Calculez le taux de complétude.`, valeur: arrondi(100 * compl, 3), unite: '%', tolAbs: 0.005 },
        { libelle: `b) Calculez le taux de validité.`, valeur: arrondi(100 * valid, 3), unite: '%', tolAbs: 0.005 },
        { libelle: `c) Calculez le taux d’unicité.`, valeur: arrondi(100 * uniq, 3), unite: '%', tolAbs: 0.005 },
        { libelle: `d) Calculez le taux d’actualité.`, valeur: arrondi(100 * actu, 3), unite: '%', tolAbs: 0.005 },
        { libelle: `e) Calculez l’indicateur composite de qualité.`, valeur: arrondi(100 * score, 3), unite: '%', tolAbs: 0.005 }
      ];
      const corrige =
        R`<p>a) La complétude rapporte les champs obligatoires renseignés à l’ensemble des champs obligatoires : \(1 - ${vides} / (${tx(N, 0)} \times ${ch}) = ${txp(compl, 3)}\).</p>` +
        R`<p>b) La validité ne porte que sur les champs renseignés, au nombre de \(${tx(N * ch - vides, 0)}\). Elle vaut \(1 - ${invalides} / ${tx(N * ch - vides, 0)} = ${txp(valid, 3)}\).</p>` +
        R`<p>c) L’unicité est la part des enregistrements qui ne sont pas des doublons : \(1 - ${doublons} / ${tx(N, 0)} = ${txp(uniq, 3)}\).</p>` +
        R`<p>d) L’actualité est la part des enregistrements mis à jour depuis moins de trois ans : \(1 - ${anciens} / ${tx(N, 0)} = ${txp(actu, 3)}\).</p>` +
        R`<p>e) L’indicateur composite est la moyenne pondérée des quatre taux : \(0{,}30 \times ${tx(compl, 4)} + 0{,}25 \times ${tx(valid, 4)} + 0{,}25 \times ${tx(uniq, 4)} + 0{,}20 \times ${tx(actu, 4)} = ${txp(score, 3)}\).</p>` +
        `<p><b>Discussion.</b> Un indicateur composite élevé peut masquer une faiblesse critique pour un usage donné. Une proportion de doublons de ${pct(dbl, 1)} suffit ainsi à fausser le calcul du risque de concentration et le criblage des sanctions étudié au chapitre 3, même si la complétude est bonne. Les pondérations doivent donc refléter l’usage des données, et chaque taux doit être assorti d’un responsable et d’un seuil d’alerte.</p>`;
      return { enonce, questions, corrige };
    }
  });

  /* ---------- 1.2 Trajectoires de disruption ---------- */
  FA.enregistrerExercice({
    id: '1.2', chapitre: 1, niveau: 'approfondi', duree: '20 minutes',
    titre: 'Quand l’entrant rejoint-il le cœur de marché ? Les trajectoires de Christensen',
    notions: 'croissance exponentielle, logarithmes, date de croisement',
    construire(alea) {
      const D0 = 100, E0 = alea.pas(30, 70, 5), I0 = alea.pas(105, 140, 5), gd = alea.pas(0.01, 0.06, 0.005), ge = alea.pas(0.15, 0.4, 0.01), gi = alea.pas(0.05, 0.12, 0.005);
      const t1 = Math.log(D0 / E0) / Math.log((1 + ge) / (1 + gd)), t2 = Math.log(I0 / E0) / Math.log((1 + ge) / (1 + gi));
      const ecart = I0 * Math.pow(1 + gi, 5) / (D0 * Math.pow(1 + gd, 5)) - 1;
      const enonce = `<p>Sur un marché fictif de services de gestion de trésorerie pour petites entreprises, la performance attendue par le cœur de marché vaut l’indice ${D0} et croît de ${pct(gd, 1)} par an. L’offre des acteurs établis vaut ${I0} et progresse de ${pct(gi, 1)} par an. Un entrant propose une offre plus simple et moins chère, d’indice ${E0}, qui progresse de ${pct(ge, 0)} par an. Les croissances sont exponentielles.</p>`;
      const questions = [
        { libelle: `a) Déterminez le nombre d’années nécessaires à l’entrant pour satisfaire les exigences du cœur de marché.`, valeur: arrondi(t1, 2), unite: 'ans', tolAbs: 0.02 },
        { libelle: `b) Déterminez le nombre d’années nécessaires à l’entrant pour égaler l’offre des acteurs établis.`, valeur: arrondi(t2, 2), unite: 'ans', tolAbs: 0.02 },
        { libelle: `c) Calculez l’excédent de performance de l’offre établie sur les exigences du cœur de marché dans cinq ans.`, valeur: arrondi(100 * ecart, 2), unite: '%', tolAbs: 0.05 }
      ];
      const corrige =
        R`<p>a) L’entrant satisfait le cœur de marché lorsque \(${E0}(1 + g_e)^t = ${D0}(1 + g_d)^t\). En passant aux logarithmes, on obtient \(t = \tfrac{\ln(${D0}/${E0})}{\ln((1 + ${tx(ge, 2)})/(1 + ${tx(gd, 3)}))} = ${tx(t1, 2)}\) ans.</p>` +
        R`<p>b) Le même raisonnement, appliqué à l’offre établie, donne \(t = \tfrac{\ln(${I0}/${E0})}{\ln((1 + ${tx(ge, 2)})/(1 + ${tx(gi, 3)}))} = ${tx(t2, 2)}\) ans.</p>` +
        R`<p>c) Dans cinq ans, l’excédent de performance de l’offre établie sur les exigences du cœur de marché vaut \(\tfrac{${I0}\,(1 + ${tx(gi, 3)})^5}{${D0}\,(1 + ${tx(gd, 3)})^5} - 1 = ${txp(ecart)}\).</p>` +
        `<p><b>Discussion.</b> Dès que l’entrant satisfait le cœur de marché, les clients n’ont plus de raison de payer le surcroît de performance de l’offre établie, qu’ils ne savent pas utiliser : la concurrence se déplace vers la simplicité, le prix et la commodité. La menace se matérialise donc à ce moment, et non lorsque l’entrant égale l’offre établie.</p>`;
      return { enonce, questions, corrige };
    }
  });

  /* ---------- 1.3 Loi d'Amdahl ---------- */
  FA.enregistrerExercice({
    id: '1.3', chapitre: 1, niveau: 'fondamental', duree: '20 minutes',
    titre: 'Accélérer la clôture mensuelle : ce que l’automatisation peut et ne peut pas faire',
    notions: 'loi d’Amdahl, goulet d’étranglement, automatiser ou augmenter',
    construire(alea) {
      const T = alea.pas(6, 15, 1), fa = alea.pas(0.3, 0.6, 0.05), fb = alea.pas(0.1, 0.3, 0.05), sb = alea.pas(1.5, 3, 0.5), sa = alea.choix([10, 20, 50]);
      const fc = 1 - fa - fb;
      const Tn = T * (fc + fa / sa + fb / sb), A = T / Tn, Amax = 1 / fc;
      const kf = alea.pas(1.5, 3, 0.25), cible = T * (fc + fa / sa) + T * fb / (sb * kf);
      const sbNec = fb / (cible / T - fc - fa / sa);
      const enonce = `<p>La clôture mensuelle d’une entreprise fictive dure ${T} jours ouvrés. Une analyse par tâches montre que ${pct(fa, 0)} de ce temps est consacré à des tâches routinières (rapprochements, extractions, mises en forme) qu’un outil peut automatiser en les accélérant d’un facteur ${sa}, ${pct(fb, 0)} à des tâches d’analyse et de commentaire qu’un assistant d’intelligence artificielle générative peut augmenter d’un facteur ${nb(sb, 1)}, et le reste à des tâches de validation et d’arbitrage qui ne sont pas transformées.</p>`;
      const questions = [
        { libelle: `a) Calculez la nouvelle durée de la clôture, en jours.`, valeur: arrondi(Tn, 3), unite: 'jours', tolAbs: 0.005 },
        { libelle: `b) Calculez le facteur d’accélération obtenu.`, valeur: arrondi(A, 3), unite: '', tolAbs: 0.005 },
        { libelle: `c) Calculez le facteur d’accélération maximal, atteint si les tâches automatisables et augmentables devenaient instantanées.`, valeur: arrondi(Amax, 3), unite: '', tolAbs: 0.005 },
        { libelle: `d) Déterminez le facteur d’augmentation des tâches d’analyse nécessaire pour ramener la clôture à ${nb(cible, 2)} jours.`, valeur: sbNec > 0 && isFinite(sbNec) ? arrondi(sbNec, 2) : 999, unite: '', tolAbs: 0.02 }
      ];
      const corrige =
        R`<p>a) Chaque catégorie de tâches voit sa durée divisée par son facteur d’accélération, les tâches de validation restant inchangées : \(${T} \times (${tx(fc, 2)} + ${tx(fa, 2)}/${sa} + ${tx(fb, 2)}/${tx(sb, 1)}) = ${tx(Tn, 3)}\) jours.</p>` +
        R`<p>b) Le facteur d’accélération est le rapport des deux durées : \(${T} / ${tx(Tn, 3)} = ${tx(A, 3)}\).</p>` +
        R`<p>c) Si les deux premières catégories devenaient instantanées, seule subsisterait la part des tâches de validation, et l’accélération atteindrait \(1 / ${tx(fc, 2)} = ${tx(Amax, 3)}\). Même une automatisation parfaite ne peut donc réduire la clôture en dessous de ${nb(T * fc, 2)} jours.</p>` +
        R`<p>d) Il faut résoudre \(${T}(${tx(fc, 2)} + ${tx(fa, 2)}/${sa} + ${tx(fb, 2)}/s) = ${tx(cible, 2)}\), ce qui donne \(s = \tfrac{${tx(fb, 2)}}{${tx(cible, 2)}/${T} - ${tx(fc, 2)} - ${tx(fa / sa, 4)}} = ${tx(sbNec, 2)}\).</p>` +
        `<p><b>Discussion.</b> Les tâches de validation deviennent le goulet d’étranglement. Pour aller plus loin, il faut les transformer elles-mêmes, par des contrôles automatiques en continu plutôt qu’en fin de mois, des seuils de matérialité et des délégations de validation. C’est la reconception du processus, et non l’outil seul, qui produit les gains importants.</p>`;
      return { enonce, questions, corrige };
    }
  });

  /* ---------- 1.4 Modèle de Bass ---------- */
  FA.enregistrerExercice({
    id: '1.4', chapitre: 1, niveau: 'approfondi', duree: '25 minutes',
    titre: 'Prévoir la diffusion d’une application de paiement avec le modèle de Bass',
    notions: 'coefficients d’innovation et d’imitation, date du pic, part cumulée',
    construire(alea) {
      const p = alea.pas(0.005, 0.04, 0.005), q = alea.pas(0.2, 0.6, 0.02), m = alea.pas(1, 20, 0.5), t = alea.entier(2, 6);
      const F = (x) => (1 - Math.exp(-(p + q) * x)) / (1 + (q / p) * Math.exp(-(p + q) * x));
      const ts = Math.log(q / p) / (p + q), Fs = 0.5 - p / (2 * q), ft = (p + q * F(t)) * (1 - F(t)), t50 = Math.log(2 + q / p) / (p + q);
      const enonce = `<p>Une banque fictive lance une application de paiement entre particuliers. Son marché potentiel est estimé à ${nb(m, 1)} millions d’utilisateurs. Une étude de produits comparables suggère un coefficient d’innovation \\(p = ${tx(p, 3)}\\) et un coefficient d’imitation \\(q = ${tx(q, 2)}\\), par an. Le temps est mesuré en années depuis le lancement.</p>`;
      const questions = [
        { libelle: `a) Calculez la date du pic des adoptions, en années.`, valeur: arrondi(ts, 3), unite: 'ans', tolAbs: 0.005 },
        { libelle: `b) Calculez le nombre cumulé d’utilisateurs au pic, en millions.`, valeur: arrondi(m * Fs, 3), unite: 'M', tolAbs: 0.005 },
        { libelle: `c) Calculez le nombre cumulé d’utilisateurs au bout de ${t} ans, en millions.`, valeur: arrondi(m * F(t), 3), unite: 'M', tolAbs: 0.005 },
        { libelle: `d) Calculez le rythme d’adoption à ${t} ans, en millions d’utilisateurs par an.`, valeur: arrondi(m * ft, 3), unite: 'M/an', tolAbs: 0.005 },
        { libelle: `e) Calculez la date à laquelle la moitié du marché a adopté l’application, en années.`, valeur: arrondi(t50, 3), unite: 'ans', tolAbs: 0.005 }
      ];
      const corrige =
        R`<p>a) Dans le modèle de Bass, les adoptions par période culminent à la date \(t^\ast = \tfrac{\ln(q/p)}{p + q} = \tfrac{\ln(${tx(q / p, 3)})}{${tx(p + q, 3)}} = ${tx(ts, 3)}\) ans.</p>` +
        R`<p>b) À cette date, la part cumulée des adopteurs vaut \(F(t^\ast) = \tfrac12 - \tfrac{p}{2q} = ${tx(Fs, 4)}\), soit \(${tx(m * Fs, 3)}\) millions d’utilisateurs.</p>` +
        R`<p>c) La part cumulée au bout de ${t} ans vaut \(F(${t}) = \tfrac{1 - e^{-${tx(p + q, 3)} \times ${t}}}{1 + ${tx(q / p, 3)}\, e^{-${tx(p + q, 3)} \times ${t}}} = ${tx(F(t), 4)}\), soit \(${tx(m * F(t), 3)}\) millions d’utilisateurs.</p>` +
        R`<p>d) Le rythme d’adoption est la dérivée de la part cumulée : \(F'(${t}) = (p + q F(${t}))(1 - F(${t})) = ${tx(ft, 4)}\), soit \(${tx(m * ft, 3)}\) millions d’utilisateurs par an.</p>` +
        R`<p>e) La moitié du marché a adopté lorsque \(F(t) = \tfrac12\), soit \(e^{-(p+q)t} = \tfrac{1}{2 + q/p}\), d’où \(t = \tfrac{\ln(2 + q/p)}{p + q} = ${tx(t50, 3)}\) ans.</p>` +
        `<p><b>Discussion.</b> Le rapport q/p, égal ici à ${nb(q / p, 1)}, mesure le poids de l’imitation. Une application de paiement entre particuliers est un cas typique d’effet de réseau, où l’utilité dépend du nombre d’utilisateurs : la diffusion démarre lentement puis s’accélère brutalement, ce qui explique les investissements initiaux importants en acquisition de clients étudiés au chapitre 2.</p>`;
      return { enonce, questions, corrige };
    }
  });
})();
