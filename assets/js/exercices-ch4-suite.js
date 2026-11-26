/* ==========================================================================
   Chapitre 4 — exercices 4.6 à 4.11 (perte attendue et capital, Benford,
   alertes de fraude, prévision de trésorerie, valeurs de Shapley, équité).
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

  /* ======================================================================
     4.6 Perte attendue, seuil d’acceptation et exigence de fonds propres
     ====================================================================== */
  FA.enregistrerExercice({
    id: '4.6', chapitre: 4, niveau: 'expert', duree: '40 minutes',
    titre: 'Perte attendue, seuil d’acceptation et exigence de fonds propres',
    notions: 'perte attendue, décision sous coûts asymétriques, modèle de Vasicek, approche notations internes',
    construire(alea) {
      const EAD = alea.pas(5000, 40000, 500), LGD = alea.pas(0.3, 0.7, 0.05), PD = alea.pas(0.005, 0.08, 0.0025), m = alea.pas(0.03, 0.1, 0.005);
      const EL = PD * LGD * EAD, ps = m / (m + LGD), profit = EAD * ((1 - PD) * m - PD * LGD);
      const f = (1 - Math.exp(-35 * PD)) / (1 - Math.exp(-35));
      const Rc = 0.03 * f + 0.16 * (1 - f);
      const G = FA.PhiInv(PD), G999 = FA.PhiInv(0.999);
      const condPD = FA.Phi((G + Math.sqrt(Rc) * G999) / Math.sqrt(1 - Rc));
      const K = LGD * (condPD - PD), RWA = 12.5 * K * EAD;
      const enonce =
        `<p>Un prêteur examine une demande de prêt personnel. L’exposition en cas de défaut est de ${eur(EAD)}, la perte en cas de défaut est estimée à ${pct(LGD, 0)} de l’exposition, et le modèle de notation attribue au demandeur une probabilité de défaut à un an de ${pct(PD, 2)}. Si le client rembourse, le prêteur dégage sur l’année une marge nette de ${pct(m, 1)} de l’exposition (après coût de refinancement et frais de gestion).</p>` +
        R`<p>On raisonne sur un an et on néglige l’actualisation. Pour l’exigence de fonds propres, on applique la fonction de pondération des « autres expositions sur la clientèle de détail » de l’approche fondée sur les notations internes, dans laquelle la corrélation \(R\) dépend de la probabilité de défaut :</p>` +
        R`\[ \begin{gathered} R = 0{,}03 \cdot \frac{1 - e^{-35\,PD}}{1 - e^{-35}} + 0{,}16 \cdot \left(1 - \frac{1 - e^{-35\,PD}}{1 - e^{-35}}\right) \\ K = LGD \cdot \left[ \Phi\!\left( \frac{\Phi^{-1}(PD) + \sqrt{R}\,\Phi^{-1}(0{,}999)}{\sqrt{1-R}} \right) - PD \right] \end{gathered} \]` +
        R`<p>Les actifs pondérés valent \(RWA = 12{,}5 \times K \times EAD\). On donne \(\Phi^{-1}(0{,}999) \approx 3{,}0902\) et \(\Phi^{-1}(${tx(PD, 4)}) \approx ${tx(G, 4)}\).</p>`;
      const questions = [
        { libelle: `a) Calculez la perte attendue sur le prêt.`, valeur: arrondi(EL, 2), unite: '€', tolRel: 0.005, tolAbs: 0.5 },
        { libelle: `b) Déterminez la probabilité de défaut maximale acceptable pour ce prix.`, valeur: arrondi(100 * ps, 2), unite: '%', tolAbs: 0.02 },
        { libelle: `c) Calculez le résultat espéré du prêt sur un an.`, valeur: arrondi(profit, 2), unite: '€', tolAbs: 1 },
        { libelle: `d) Calculez la corrélation réglementaire \\(R\\).`, valeur: arrondi(100 * Rc, 2), unite: '%', tolAbs: 0.02 },
        { libelle: `e) Calculez l’exigence de fonds propres \\(K\\), en pourcentage de l’exposition.`, valeur: arrondi(100 * K, 2), unite: '%', tolAbs: 0.03 },
        { libelle: `f) Calculez le montant des actifs pondérés.`, valeur: arrondi(RWA, 0), unite: '€', tolRel: 0.01 }
      ];
      const decision = PD < ps;
      const corrige =
        R`<p>a) La perte attendue est le produit de la probabilité de défaut, de la perte en cas de défaut et de l’exposition : \(EL = ${tx(PD, 4)} \times ${tx(LGD, 2)} \times ${tx(EAD, 0)} = ${tx(EL, 2)}\) euros. Elle constitue un coût du crédit, couvert par la tarification et les dépréciations, et non par les fonds propres.</p>` +
        R`<p>b) Le prêt est rentable en espérance si \((1 - p)\,m - p\,LGD > 0\), c’est-à-dire si \(p < p^\ast = \tfrac{m}{m + LGD} = \tfrac{${tx(m, 3)}}{${tx(m, 3)} + ${tx(LGD, 2)}} = ${txp(ps)}\). Il s’agit d’un cas particulier de la règle de décision sous coûts asymétriques, qui classe un dossier en défaut lorsque \(p > C_{FP}/(C_{FP} + C_{FN})\), avec ici \(C_{FP} = m\), la marge perdue en refusant un bon payeur, et \(C_{FN} = LGD\), la perte subie en acceptant un défaillant.</p>` +
        R`<p>c) Le résultat espéré vaut \(\mathbb{E}[\pi] = EAD [ (1 - PD)\,m - PD \cdot LGD ] = ${tx(EAD, 0)} \times [ ${tx(1 - PD, 4)} \times ${tx(m, 3)} - ${tx(PD, 4)} \times ${tx(LGD, 2)} ] = ${tx(profit, 2)}\) euros. ${decision ? 'Ce résultat est positif, car la probabilité de défaut est inférieure au seuil : le dossier est acceptable à ce prix.' : 'Ce résultat est négatif, car la probabilité de défaut dépasse le seuil : le dossier doit être refusé ou proposé à un prix plus élevé.'}</p>` +
        R`<p>d) La formule réglementaire pondère deux bornes de corrélation par le facteur \(\tfrac{1 - e^{-35 \times ${tx(PD, 4)}}}{1 - e^{-35}} = ${tx(f, 4)}\), ce qui donne \(R = 0{,}03 \times ${tx(f, 4)} + 0{,}16 \times ${tx(1 - f, 4)} = ${txp(Rc, 3)}\). La corrélation décroît avec la probabilité de défaut, car les emprunteurs les plus risqués le sont surtout pour des raisons propres à leur situation.</p>` +
        R`<p>e) La probabilité de défaut conditionnelle à un scénario défavorable d’occurrence millénaire vaut \(\Phi( \tfrac{${tx(G, 4)} + \sqrt{${tx(Rc, 4)}} \times 3{,}0902}{\sqrt{${tx(1 - Rc, 4)}}} ) = ${txp(condPD, 3)}\). L’exigence applique la perte en cas de défaut à l’écart entre cette probabilité conditionnelle et la probabilité moyenne : \(K = ${tx(LGD, 2)} \times (${tx(condPD, 5)} - ${tx(PD, 4)}) = ${txp(K, 3)}\) de l’exposition. Les fonds propres couvrent ainsi la perte inattendue, et non la perte attendue.</p>` +
        R`<p>f) Les actifs pondérés valent \(RWA = 12{,}5 \times ${tx(K, 5)} \times ${tx(EAD, 0)} = ${tx(RWA, 0)}\) euros. Le coefficient de 12,5 étant l’inverse du ratio minimal de 8 %, l’exigence minimale de fonds propres s’élève à \(8\,\% \times RWA = K \times EAD = ${tx(K * EAD, 2)}\) euros. Rapporté à la marge espérée, ce montant permet de calculer une rentabilité ajustée du risque, qui complète le critère de la question c.</p>`;
      return { enonce, questions, corrige };
    }
  });

  /* ======================================================================
     4.7 Loi de Benford appliquée à un journal des achats
     ====================================================================== */
  const BENFORD = [1, 2, 3, 4, 5, 6, 7, 8, 9].map((d) => Math.log10(1 + 1 / d));
  FA.BENFORD = BENFORD;
  FA.enregistrerExercice({
    id: '4.7', chapitre: 4, niveau: 'approfondi', duree: '35 minutes',
    titre: 'Tester la conformité d’un journal des achats à la loi de Benford',
    notions: 'premier chiffre significatif, test du khi-deux, écart absolu moyen de Nigrini',
    construire(alea) {
      const N = alea.pas(600, 2500, 50);
      const manipule = alea.u() < 0.55;
      let probas = BENFORD.slice();
      const delta = alea.pas(0.025, 0.06, 0.005);
      if (manipule) {
        const masse = somme(probas.slice(4));
        probas = probas.map((p, i) => (i === 3 ? p + delta : i >= 4 ? p - delta * p / masse : p));
      }
      const O = alea.multinomiale(N, probas);
      const E = BENFORD.map((p) => N * p);
      const chi = somme(O.map((o, i) => (o - E[i]) ** 2 / E[i]));
      const ecarts = O.map((o, i) => Math.abs(o / N - BENFORD[i]));
      const mad = somme(ecarts) / 9;
      const z = O.map((o, i) => { const p = BENFORD[i], pc = o / N; const num = Math.abs(pc - p) - 1 / (2 * N); return Math.max(0, num) / Math.sqrt(p * (1 - p) / N); });
      const iMax = z.indexOf(Math.max(...z));
      const classe = mad < 0.006 ? 'une conformité étroite' : mad < 0.012 ? 'une conformité acceptable' : mad < 0.015 ? 'une conformité marginalement acceptable' : 'une non-conformité';
      const enonce =
        `<p>Dans le cadre d’une mission d’audit, vous extrayez du fichier des écritures comptables les ${nb(N, 0)} montants de factures fournisseurs de l’exercice supérieurs à 10 euros. Les procédures internes imposent une double signature au-delà de 5 000 euros. La distribution du premier chiffre significatif est la suivante.</p>` +
        tableau('Effectifs observés par premier chiffre', ['Premier chiffre', 'Effectif observé'], O.map((o, i) => [String(i + 1), nb(o, 0)]), ['Total', nb(N, 0)]) +
        R`<p>Selon la loi de Benford, \(P(D_1 = d) = \log_{10}(1 + 1/d)\). Le quantile à 95 % de la loi du khi-deux à 8 degrés de liberté vaut 15,507.</p>`;
      const questions = [
        { libelle: `a) Calculez l’effectif attendu pour le chiffre 1, arrondi à une décimale.`, valeur: arrondi(E[0], 1), unite: '', tolAbs: 0.15 },
        { libelle: `b) Calculez la statistique du khi-deux, arrondie à deux décimales.`, valeur: arrondi(chi, 2), unite: '', tolRel: 0.01, tolAbs: 0.05 },
        { libelle: `c) Calculez l’écart absolu moyen, arrondi à quatre décimales.`, valeur: arrondi(mad, 4), unite: '', tolAbs: 0.0003 },
        { libelle: `d) Calculez la proportion observée de montants dont le premier chiffre est 4.`, valeur: arrondi(100 * O[3] / N, 2), unite: '%', tolAbs: 0.02 }
      ];
      const lignes = O.map((o, i) => [String(i + 1), nb(o, 0), nb(E[i], 1), nb(100 * o / N, 2) + ' %', nb(100 * BENFORD[i], 2) + ' %', nb(ecarts[i], 4), nb((o - E[i]) ** 2 / E[i], 3), nb(z[i], 2)]);
      const corrige =
        tableau('Calcul détaillé', ['Chiffre', 'Observé', 'Attendu', 'Part observée', 'Part de Benford', 'Écart absolu', 'Terme du khi-deux', 'Statistique z'], lignes, ['Total', nb(N, 0), nb(N, 1), '100,00 %', '100,00 %', nb(somme(ecarts), 4), nb(chi, 3), '']) +
        R`<p>a) Selon la loi de Benford, la proportion attendue du chiffre 1 est \(\log_{10} 2\). L’effectif attendu vaut donc \(E_1 = ${tx(N, 0)} \times ${tx(BENFORD[0], 5)} = ${tx(E[0], 2)}\).</p>` +
        R`<p>b) La statistique du khi-deux somme les écarts quadratiques relatifs entre effectifs observés et attendus : \(\chi^2 = \sum_{d=1}^{9} \tfrac{(O_d - E_d)^2}{E_d} = ${tx(chi, 2)}\). ${chi > 15.507 ? 'Elle dépasse la valeur critique de 15,507 à huit degrés de liberté, si bien que la conformité est rejetée au seuil de 5 %.' : 'Elle reste inférieure à la valeur critique de 15,507 à huit degrés de liberté, si bien que la conformité n’est pas rejetée au seuil de 5 %.'} Ce test devient toutefois excessivement puissant lorsque l’effectif est grand, car un écart sans portée pratique suffit alors à rejeter l’hypothèse ; on lui adjoint donc une mesure indépendante de la taille de l’échantillon.</p>` +
        R`<p>c) L’écart absolu moyen vaut \(\text{MAD} = \tfrac{1}{9} \sum_{d=1}^{9} | \tfrac{O_d}{N} - P_d | = ${tx(mad, 5)}\). Les seuils proposés par Nigrini pour le premier chiffre, soit 0,006, 0,012 et 0,015, conduisent à conclure à ${classe}.</p>` +
        R`<p>d) La part observée du chiffre 4 est \(${tx(O[3], 0)}/${tx(N, 0)} = ${txp(O[3] / N)}\), contre \(${txp(BENFORD[3])}\) attendus. Le chiffre le plus atypique au sens de la statistique \(z = (|\hat p_d - p_d| - 1/(2N)) / \sqrt{p_d(1-p_d)/N}\) est le ${iMax + 1}, avec \(z = ${tx(z[iMax], 2)}\) ; l’écart est significatif au seuil de 5 % lorsque cette statistique dépasse 1,96.</p>` +
        `<p><b>Diligences.</b> ${manipule ? 'Un excès de montants commençant par 4, dans une population soumise à une double signature au-delà de 5 000 euros, est la signature classique d’un fractionnement de factures destiné à rester sous le seuil d’autorisation.' : 'La distribution ne présente pas d’anomalie marquée.'} Le test de Benford ne prouve jamais une fraude : il oriente l’échantillonnage. L’auditeur extrait ensuite les écritures concernées, par exemple les montants compris entre 4 000 et 4 999 euros regroupés par fournisseur, par date et par signataire, et les rapproche des pièces justificatives.</p>`;
      const graphiqueCorrige = (pal) => {
        const o = FA.optionsBase(pal, { titreX: 'Premier chiffre significatif', titreY: 'Proportion (%)' });
        return { type: 'bar', data: { labels: ['1', '2', '3', '4', '5', '6', '7', '8', '9'], datasets: [
          { label: 'Proportion observée', data: O.map((x) => 100 * x / N), backgroundColor: pal.vert },
          { label: 'Loi de Benford', type: 'line', data: BENFORD.map((p) => 100 * p), borderColor: pal.rouge, backgroundColor: pal.rouge, pointRadius: 3, borderWidth: 2 }
        ] }, options: o };
      };
      return { enonce, questions, corrige, graphiqueCorrige };
    }
  });

  /* ======================================================================
     4.8 Alertes de fraude et taux de base
     ====================================================================== */
  FA.enregistrerExercice({
    id: '4.8', chapitre: 4, niveau: 'fondamental', duree: '25 minutes',
    titre: 'Dimensionner une cellule d’investigation : alertes de fraude et taux de base',
    notions: 'théorème de Bayes, valeur prédictive positive, capacité d’investigation',
    construire(alea) {
      const T = alea.pas(200000, 2000000, 50000), pi = alea.pas(0.0005, 0.005, 0.0005), se = alea.pas(0.8, 0.97, 0.01), fpr = alea.pas(0.005, 0.05, 0.0025), A = alea.pas(800, 2000, 100);
      const F = T * pi, VP = se * F, FP = fpr * T * (1 - pi), alertes = VP + FP, vpp = VP / alertes, manq = F - VP;
      const analystes = Math.ceil(alertes / A), fprCible = 4 * VP / (T * (1 - pi));
      const enonce =
        `<p>Un établissement de paiement traite ${nb(T, 0)} transactions par mois. La proportion de transactions frauduleuses est estimée à ${pct(pi, 2)}. Un modèle de détection signale ${pct(se, 0)} des fraudes (sensibilité) et ${pct(fpr, 2)} des transactions légitimes (taux de faux positifs). Un analyste traite au plus ${nb(A, 0)} alertes par mois.</p>`;
      const questions = [
        { libelle: `a) Calculez le nombre mensuel d’alertes.`, valeur: arrondi(alertes, 0), unite: '', tolRel: 0.005 },
        { libelle: `b) Calculez la valeur prédictive positive, c’est-à-dire la part des alertes fondées.`, valeur: arrondi(100 * vpp, 2), unite: '%', tolAbs: 0.03 },
        { libelle: `c) Calculez le nombre mensuel de fraudes non détectées.`, valeur: arrondi(manq, 0), unite: '', tolRel: 0.01, tolAbs: 1 },
        { libelle: `d) Déterminez le nombre d’analystes nécessaires.`, valeur: analystes, unite: '', tolAbs: 0 },
        { libelle: `e) Déterminez le taux de faux positifs à atteindre pour qu’une alerte sur cinq soit fondée, à sensibilité inchangée.`, valeur: arrondi(100 * fprCible, 3), unite: '%', tolAbs: 0.003 }
      ];
      const corrige =
        R`<p>a) Le nombre mensuel de fraudes est \(${tx(T, 0)} \times ${tx(pi, 4)} = ${tx(F, 0)}\). Le modèle en signale \(${tx(se, 2)} \times ${tx(F, 0)} = ${tx(VP, 1)}\), auxquelles s’ajoutent \(${tx(fpr, 4)} \times ${tx(T * (1 - pi), 0)} = ${tx(FP, 1)}\) fausses alertes sur les opérations légitimes. Le total s’établit à \(${tx(alertes, 0)}\) alertes par mois.</p>` +
        R`<p>b) La valeur prédictive positive est la part des vraies alertes dans l’ensemble des alertes : \(VPP = ${tx(VP, 1)} / ${tx(alertes, 1)} = ${txp(vpp)}\). Elle s’obtient de manière équivalente par la formule de Bayes, \(VPP = \tfrac{\pi\,s}{\pi\,s + (1 - \pi)\,f}\). ${vpp < 0.2 ? 'Moins d’une alerte sur cinq est fondée : le coût d’investigation est dominé par les faux positifs, conséquence mécanique d’un taux de base très faible.' : 'La part des alertes fondées reste élevée, grâce à un taux de faux positifs faible au regard du taux de base.'}</p>` +
        R`<p>c) Le modèle laisse échapper \((1 - s) \times ${tx(F, 0)} = ${tx(manq, 1)}\) fraudes par mois. Ce nombre n’est connu qu’à condition de maintenir un échantillon de contrôle humain sur les opérations non alertées, sans quoi les faux négatifs restent invisibles.</p>` +
        R`<p>d) Chaque analyste traitant ${nb(A, 0)} alertes par mois, il en faut \(\lceil ${tx(alertes, 0)} / ${tx(A, 0)} \rceil = ${analystes}\).</p>` +
        R`<p>e) Une valeur prédictive positive de 20 % suppose au plus quatre fausses alertes par vraie alerte, soit \(FP_{\max} = 4 \times ${tx(VP, 1)} = ${tx(4 * VP, 1)}\). Le taux de faux positifs doit donc être ramené à \(f^\ast = ${tx(4 * VP, 1)} / ${tx(T * (1 - pi), 0)} = ${txp(fprCible, 3)}\). ${fprCible < fpr ? 'Le modèle actuel est éloigné de cette cible : il faut soit relever le seuil d’alerte, en acceptant une sensibilité plus faible, soit enrichir le modèle.' : 'Le modèle actuel atteint déjà cette cible.'}</p>`;
      return { enonce, questions, corrige };
    }
  });

  /* ======================================================================
     4.9 Prévision des encaissements par lissage exponentiel simple
     ====================================================================== */
  FA.enregistrerExercice({
    id: '4.9', chapitre: 4, niveau: 'fondamental', duree: '35 minutes',
    titre: 'Prévoir les encaissements clients par lissage exponentiel simple',
    notions: 'lissage exponentiel, prévision à un pas, erreur absolue moyenne, erreur quadratique, erreur relative',
    construire(alea) {
      const alpha = alea.choix([0.2, 0.3, 0.4, 0.5]), L0 = alea.pas(400, 900, 10), sig = 0.08 * L0;
      const y = []; let niveau = L0;
      for (let t = 0; t < 10; t++) { niveau += 0.35 * sig * alea.normale(); y.push(Math.max(50, Math.round(niveau + sig * alea.normale()))); }
      const l = [y[0]]; const prev = [null];
      for (let t = 1; t < 10; t++) { prev.push(l[t - 1]); l.push(alpha * y[t] + (1 - alpha) * l[t - 1]); }
      const e = prev.map((p, t) => (t === 0 ? null : y[t] - p));
      const errs = e.slice(1);
      const mae = somme(errs.map(Math.abs)) / 9, rmse = Math.sqrt(somme(errs.map((x) => x * x)) / 9), mape = somme(errs.map((x, i) => Math.abs(x) / y[i + 1])) / 9;
      const mois = ['janvier', 'février', 'mars', 'avril', 'mai', 'juin', 'juillet', 'août', 'septembre', 'octobre', 'novembre'];
      const enonce =
        `<p>Le contrôleur de gestion d’une entreprise de services souhaite automatiser la prévision à un mois des encaissements clients. Les encaissements observés, en milliers d’euros, sont les suivants.</p>` +
        tableau('Encaissements mensuels (milliers d’euros)', ['Mois', 'Encaissements'], y.map((v, i) => [mois[i], nb(v, 0)])) +
        R`<p>On applique le lissage exponentiel simple \(\ell_t = \alpha\, y_t + (1 - \alpha)\, \ell_{t-1}\), avec \(\alpha = ${tx(alpha, 1)}\) et l’initialisation \(\ell_1 = y_1\). La prévision à un pas est \(\hat y_{t+1 \mid t} = \ell_t\). Les mesures d’erreur portent sur les neuf prévisions de février à octobre.</p>`;
      const questions = [
        { libelle: `a) Calculez le niveau lissé de février \\(\\ell_2\\).`, valeur: arrondi(l[1], 2), unite: 'k€', tolAbs: 0.02 },
        { libelle: `b) Calculez la prévision des encaissements de novembre.`, valeur: arrondi(l[9], 2), unite: 'k€', tolAbs: 0.05 },
        { libelle: `c) Calculez l’erreur absolue moyenne des prévisions à un pas.`, valeur: arrondi(mae, 2), unite: 'k€', tolAbs: 0.05 },
        { libelle: `d) Calculez la racine de l’erreur quadratique moyenne.`, valeur: arrondi(rmse, 2), unite: 'k€', tolAbs: 0.05 },
        { libelle: `e) Calculez l’erreur relative absolue moyenne.`, valeur: arrondi(100 * mape, 2), unite: '%', tolAbs: 0.02 }
      ];
      const lignes = y.map((v, t) => [mois[t], nb(v, 0), t === 0 ? '' : nb(prev[t], 2), nb(l[t], 2), t === 0 ? '' : nb(e[t], 2), t === 0 ? '' : nb(100 * Math.abs(e[t]) / v, 2) + ' %']);
      const corrige =
        tableau('Calcul pas à pas', ['Mois', 'Observé', 'Prévision à un pas', 'Niveau lissé', 'Erreur', 'Erreur relative absolue'], lignes) +
        R`<p>a) Le niveau lissé de février pondère l’observation de février par \(\alpha\) et le niveau de janvier par \(1 - \alpha\) : \(\ell_2 = ${tx(alpha, 1)} \times ${y[1]} + ${tx(1 - alpha, 1)} \times ${y[0]} = ${tx(l[1], 2)}\).</p>` +
        R`<p>b) La prévision de novembre est le dernier niveau lissé : \(\hat y_{11 \mid 10} = \ell_{10} = ${tx(l[9], 2)}\) milliers d’euros. En développant la récurrence, on obtient \(\ell_{10} = \sum_{j=0}^{8} \alpha (1-\alpha)^j y_{10-j} + (1-\alpha)^{9} \ell_1\) : les poids des observations décroissent géométriquement avec leur ancienneté, d’où le nom de la méthode.</p>` +
        R`<p>c) L’erreur absolue moyenne des neuf prévisions à un pas vaut \(\text{MAE} = \tfrac{1}{9}\sum |e_t| = ${tx(mae, 2)}\) milliers d’euros.</p>` +
        R`<p>d) La racine de l’erreur quadratique moyenne vaut \(\text{RMSE} = \sqrt{\textstyle\sum e_t^2 / 9} = ${tx(rmse, 2)}\) milliers d’euros. Elle pénalise davantage les fortes erreurs, ce qui importe en trésorerie, où un écart important peut provoquer un découvert.</p>` +
        R`<p>e) L’erreur relative absolue moyenne vaut \(\text{MAPE} = \tfrac{1}{9}\sum \tfrac{|e_t|}{y_t} = ${txp(mape)}\). Commode parce que sans unité, cette mesure devient instable lorsque la série approche de zéro ; elle est inutilisable pour des flux nets de trésorerie qui changent de signe, pour lesquels on lui préfère une erreur absolue rapportée à celle d’une méthode naïve.</p>` +
        R`<p><b>Pour aller plus loin.</b> Le paramètre \(\alpha\) se choisit en minimisant la somme des carrés des erreurs à un pas sur l’historique. Une valeur élevée rend la prévision réactive mais bruitée, tandis qu’une valeur faible la lisse mais la retarde. Si la série présentait une tendance ou une saisonnalité, il faudrait recourir aux méthodes de Holt ou de Holt-Winters.</p>`;
      const graphiqueCorrige = (pal) => {
        const o = FA.optionsBase(pal, { titreY: 'Milliers d’euros' });
        return { type: 'line', data: { labels: mois, datasets: [
          { label: 'Encaissements observés', data: y.concat([null]), borderColor: pal.encre, backgroundColor: pal.encre, pointRadius: 3, borderWidth: 2 },
          { label: 'Prévision à un pas', data: prev.concat([l[9]]), borderColor: pal.vert, backgroundColor: pal.vert, borderDash: [6, 4], pointRadius: 3, borderWidth: 2, spanGaps: false }
        ] }, options: o };
      };
      return { enonce, questions, corrige, graphiqueCorrige };
    }
  });

  /* ======================================================================
     4.10 Valeurs de Shapley d’un score à trois variables
     ====================================================================== */
  FA.enregistrerExercice({
    id: '4.10', chapitre: 4, niveau: 'expert', duree: '40 minutes',
    titre: 'Expliquer un score par les valeurs de Shapley',
    notions: 'jeu coopératif, contribution marginale, axiomes de Shapley, explication locale',
    construire(alea) {
      const b = alea.pas(3, 6, 0.1), a1 = alea.pas(1, 4, 0.1), a2 = -alea.pas(0.5, 2.5, 0.1), a3 = alea.pas(1, 5, 0.1), c12 = alea.pas(-1.5, 1.5, 0.1), c13 = alea.pas(-1, 2, 0.1);
      const v = (S) => arrondi(b + (S.includes(1) ? a1 : 0) + (S.includes(2) ? a2 : 0) + (S.includes(3) ? a3 : 0) + (S.includes(1) && S.includes(2) ? c12 : 0) + (S.includes(1) && S.includes(3) ? c13 : 0), 1);
      const coal = [[], [1], [2], [3], [1, 2], [1, 3], [2, 3], [1, 2, 3]];
      const nom = (S) => (S.length ? '{' + S.map((i) => 'x' + i).join(', ') + '}' : 'aucune variable connue');
      const noms = { 1: 'taux d’endettement', 2: 'ancienneté bancaire', 3: 'incident de paiement' };
      function shapley(i) {
        const autres = [1, 2, 3].filter((j) => j !== i);
        const sous = [[], [autres[0]], [autres[1]], autres];
        const poids = [1 / 3, 1 / 6, 1 / 6, 1 / 3];
        const contr = sous.map((S) => v(S.concat([i]).sort()) - v(S));
        return { phi: somme(contr.map((c, k) => c * poids[k])), sous, contr, poids };
      }
      const sh = [1, 2, 3].map(shapley);
      const vN = v([1, 2, 3]), v0 = v([]);
      const enonce =
        R`<p>Un modèle de probabilité de défaut est expliqué pour un client donné. On note \(v(S)\) la probabilité de défaut prédite, en pourcentage, lorsque seules les variables de la coalition \(S\) prennent la valeur observée chez le client, les autres étant remplacées par leur distribution dans la population (convention dite interventionnelle). Les trois variables sont \(x_1\) (${noms[1]}), \(x_2\) (${noms[2]}) et \(x_3\) (${noms[3]}).</p>` +
        tableau('Fonction caractéristique du jeu (probabilité de défaut en %)', ['Coalition S', 'v(S)'], coal.map((S) => [nom(S), nb(v(S), 1)])) +
        R`<p>On rappelle la valeur de Shapley \(\varphi_i = \sum_{S \subseteq N \setminus \{i\}} \tfrac{|S|!\,(n - |S| - 1)!}{n!} [ v(S \cup \{i\}) - v(S) ]\), avec ici \(n = 3\).</p>`;
      const questions = [
        { libelle: `a) Calculez la valeur de Shapley de \\(x_1\\), en points de pourcentage.`, valeur: arrondi(sh[0].phi, 3), unite: 'pt', tolAbs: 0.01 },
        { libelle: `b) Calculez la valeur de Shapley de \\(x_2\\), en points de pourcentage.`, valeur: arrondi(sh[1].phi, 3), unite: 'pt', tolAbs: 0.01 },
        { libelle: `c) Calculez la valeur de Shapley de \\(x_3\\), en points de pourcentage.`, valeur: arrondi(sh[2].phi, 3), unite: 'pt', tolAbs: 0.01 },
        { libelle: `d) Calculez la somme des trois valeurs de Shapley.`, valeur: arrondi(vN - v0, 3), unite: 'pt', tolAbs: 0.01 }
      ];
      const det = sh.map((s, k) => {
        const i = k + 1;
        const lignes = s.sous.map((S, j) => [nom(S), (j === 0 || j === 3 ? '1/3' : '1/6'), nb(v(S.concat([i]).sort()), 1) + ' − ' + nb(v(S), 1) + ' = ' + nb(s.contr[j], 1), nb(s.contr[j] * s.poids[j], 4)]);
        return tableau('Contributions marginales de x' + i + ' (' + noms[i] + ')', ['Coalition de départ', 'Poids', 'Contribution marginale', 'Contribution pondérée'], lignes, ['Valeur de Shapley', '', '', nb(s.phi, 4)]);
      }).join('');
      const principal = [0, 1, 2].reduce((m, k) => (Math.abs(sh[k].phi) > Math.abs(sh[m].phi) ? k : m), 0);
      const corrige =
        R`<p>Pour trois variables, les poids des coalitions valent \(\tfrac{0!\,2!}{3!} = \tfrac{1}{3}\) pour la coalition vide, \(\tfrac{1!\,1!}{3!} = \tfrac{1}{6}\) pour chaque coalition d’une variable et \(\tfrac{2!\,0!}{3!} = \tfrac{1}{3}\) pour la coalition des deux autres variables. Chaque poids est la probabilité qu’une permutation aléatoire des variables place exactement la coalition \(S\) avant la variable \(i\).</p>` +
        R`<p>a), b) et c) La valeur de Shapley d’une variable est la moyenne pondérée de ses contributions marginales aux différentes coalitions. Les trois tableaux suivants détaillent ce calcul, qui donne \(\varphi_1 = ${tx(sh[0].phi, 3)}\), \(\varphi_2 = ${tx(sh[1].phi, 3)}\) et \(\varphi_3 = ${tx(sh[2].phi, 3)}\) points de probabilité.</p>` + det +
        R`<p>d) La propriété d’efficacité garantit que la somme des valeurs de Shapley égale l’écart entre la probabilité du client et la probabilité moyenne : \(${[sh[0].phi, sh[1].phi, sh[2].phi].map((x, i) => (i === 0 ? tx(x, 3) : (x < 0 ? ' - ' + tx(-x, 3) : ' + ' + tx(x, 3)))).join('')} = ${tx(vN - v0, 3)} = v(N) - v(\varnothing) = ${tx(vN, 1)} - ${tx(v0, 1)}\). Cet écart est ainsi intégralement réparti entre les variables.</p>` +
        R`<p><b>Lecture.</b> La variable qui contribue le plus, en valeur absolue, à l’écart du client par rapport à la moyenne est \(x_${principal + 1}\) (${noms[principal + 1]}). Les interactions présentes dans le jeu, la contribution de \(x_1\) variant selon que \(x_2\) ou \(x_3\) sont connues, sont partagées à parts égales entre les variables qui interagissent, en conséquence de l’axiome de symétrie. Ce partage est une convention : il ne renseigne pas sur la causalité, et deux conventions de référence, conditionnelle ou interventionnelle, peuvent conduire à des attributions différentes lorsque les variables sont corrélées.</p>`;
      const graphiqueCorrige = (pal) => {
        const o = FA.optionsBase(pal, { titreX: 'Contribution à la probabilité de défaut (points)' });
        o.indexAxis = 'y'; o.plugins.legend.display = false;
        return { type: 'bar', data: { labels: ['x1 : ' + noms[1], 'x2 : ' + noms[2], 'x3 : ' + noms[3]], datasets: [
          { label: 'Valeur de Shapley', data: sh.map((s) => s.phi), backgroundColor: sh.map((s) => (s.phi >= 0 ? pal.rouge : pal.vert)) }
        ] }, options: o };
      };
      return { enonce, questions, corrige, graphiqueCorrige };
    }
  });

  /* ======================================================================
     4.11 Mesurer l’équité d’une politique d’octroi
     ====================================================================== */
  FA.enregistrerExercice({
    id: '4.11', chapitre: 4, niveau: 'approfondi', duree: '30 minutes',
    titre: 'Mesurer l’équité d’une politique d’octroi entre deux groupes',
    notions: 'parité démographique, égalité des chances, égalité des taux d’erreur, théorème d’impossibilité',
    construire(alea) {
      const nA = alea.pas(1500, 3000, 50), nB = alea.pas(600, 1500, 50);
      const qA = alea.pas(0.9, 0.95, 0.005), qB = alea.pas(0.84, 0.92, 0.005);
      const tA = alea.pas(0.8, 0.92, 0.01), tB = alea.pas(0.65, 0.85, 0.01), fA = alea.pas(0.2, 0.4, 0.01), fB = alea.pas(0.15, 0.35, 0.01);
      const gA = Math.round(nA * qA), bA = nA - gA, gB = Math.round(nB * qB), bB = nB - gB;
      const agA = Math.round(tA * gA), abA = Math.round(fA * bA), agB = Math.round(tB * gB), abB = Math.round(fB * bB);
      const accA = (agA + abA) / nA, accB = (agB + abB) / nB, ratio = accB / accA;
      const tprA = agA / gA, tprB = agB / gB, fprA = abA / bA, fprB = abB / bB;
      const enonce =
        `<p>Un prêteur audite sa politique d’octroi sur deux groupes de demandeurs, A et B, définis par un critère protégé. On connaît, pour chaque demandeur accepté ou refusé, son comportement de remboursement (observé pour les acceptés, reconstitué pour les refusés par une procédure d’inférence des refusés). La décision favorable est l’octroi.</p>` +
        tableau('Décisions par groupe et par comportement de remboursement', ['', 'Groupe A', 'Groupe B'], [
          ['Bons payeurs acceptés', nb(agA, 0), nb(agB, 0)], ['Bons payeurs refusés', nb(gA - agA, 0), nb(gB - agB, 0)],
          ['Mauvais payeurs acceptés', nb(abA, 0), nb(abB, 0)], ['Mauvais payeurs refusés', nb(bA - abA, 0), nb(bB - abB, 0)]
        ], ['Effectif', nb(nA, 0), nb(nB, 0)]);
      const questions = [
        { libelle: `a) Calculez le taux d’octroi du groupe A.`, valeur: arrondi(100 * accA, 2), unite: '%', tolAbs: 0.03 },
        { libelle: `b) Calculez le taux d’octroi du groupe B.`, valeur: arrondi(100 * accB, 2), unite: '%', tolAbs: 0.03 },
        { libelle: `c) Calculez le ratio d’impact, égal au taux d’octroi de B rapporté à celui de A, arrondi à trois décimales.`, valeur: arrondi(ratio, 3), unite: '', tolAbs: 0.003 },
        { libelle: `d) Calculez l’écart d’égalité des chances, égal au taux d’octroi des bons payeurs de A diminué de celui des bons payeurs de B.`, valeur: arrondi(100 * (tprA - tprB), 2), unite: 'pt', tolAbs: 0.05 },
        { libelle: `e) Calculez l’écart entre les taux d’octroi des mauvais payeurs de A et de B.`, valeur: arrondi(100 * (fprA - fprB), 2), unite: 'pt', tolAbs: 0.05 }
      ];
      const corrige =
        R`<p>a) Le taux d’octroi du groupe A est la part des dossiers acceptés dans ce groupe : \(P(\hat Y = 1 \mid A) = \tfrac{${agA} + ${abA}}{${nA}} = ${txp(accA)}\).</p>` +
        R`<p>b) De même, le taux d’octroi du groupe B vaut \(P(\hat Y = 1 \mid B) = \tfrac{${agB} + ${abB}}{${nB}} = ${txp(accB)}\).</p>` +
        R`<p>c) Le ratio d’impact vaut \(${tx(accB, 4)} / ${tx(accA, 4)} = ${tx(ratio, 3)}\). La parité démographique exigerait un ratio égal à 1. La règle dite des quatre cinquièmes, issue de la pratique américaine en matière d’emploi, sert parfois de repère : un ratio inférieur à 0,8 y est traité comme un indice d’effet défavorable. ${ratio < 0.8 ? 'Ce repère est ici franchi.' : 'Ce repère n’est pas franchi ici.'} Ce critère ignore toutefois la différence de taux de bons payeurs entre les groupes, qui s’élèvent respectivement à ${pct(gA / nA)} et ${pct(gB / nB)}.</p>` +
        R`<p>d) L’égalité des chances au sens de Hardt, Price et Srebro (2016) exige que les bons payeurs aient la même probabilité d’obtenir le crédit quel que soit leur groupe. Cette probabilité vaut \(${txp(tprA)}\) dans le groupe A et \(${txp(tprB)}\) dans le groupe B, soit un écart de ${nb(100 * (tprA - tprB), 2)} points.</p>` +
        R`<p>e) L’égalité des taux d’erreur exige en outre que les mauvais payeurs des deux groupes obtiennent le crédit avec la même probabilité. Celle-ci vaut \(${txp(fprA)}\) dans le groupe A et \(${txp(fprB)}\) dans le groupe B, soit un écart de ${nb(100 * (fprA - fprB), 2)} points.</p>` +
        `<p><b>Discussion.</b> Les taux de bons payeurs différant entre les groupes, le théorème de Kleinberg, Mullainathan et Raghavan (2017) établit qu’un score ne peut, sauf prédiction parfaite, être à la fois calibré dans chaque groupe et équilibré pour les deux classes. Le choix du critère d’équité relève donc d’un arbitrage normatif, qui doit être documenté et justifié dans la gouvernance du modèle, et non d’un paramètre technique. La suppression de la variable protégée ne suffit pas, car d’autres variables peuvent en être des approximations.</p>`;
      return { enonce, questions, corrige };
    }
  });
})();
