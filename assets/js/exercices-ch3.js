/* ==========================================================================
   Chapitre 3 — exercices à valeurs aléatoires et corrigés automatiques :
   rentabilité d'un outil RegTech, distance de Levenshtein, concentration
   des prestataires, plafonds de sanction, authentification forte,
   empreinte énergétique d'un usage d'IA générative.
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

  /* Distance de Levenshtein et matrice complète (réutilisée par la figure 3.1) */
  FA.levenshtein = function (a, b) {
    const D = [];
    for (let i = 0; i <= a.length; i++) { D.push([i]); }
    for (let j = 1; j <= b.length; j++) D[0][j] = j;
    for (let i = 1; i <= a.length; i++) {
      for (let j = 1; j <= b.length; j++) {
        D[i][j] = Math.min(D[i - 1][j] + 1, D[i][j - 1] + 1, D[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
      }
    }
    return { d: D[a.length][b.length], D };
  };
  FA.matriceLevenshtein = function (a, b, D) {
    const esc = (c) => (c === ' ' ? '␣' : c);
    let h = '<table class="brut" style="font-family:var(--mono);font-size:.78rem;width:auto"><thead><tr><th></th><th class="n">ε</th>';
    for (const c of b) h += '<th class="n">' + esc(c) + '</th>';
    h += '</tr></thead><tbody>';
    for (let i = 0; i <= a.length; i++) {
      h += '<tr><th>' + (i === 0 ? 'ε' : esc(a[i - 1])) + '</th>';
      for (let j = 0; j <= b.length; j++) {
        const fin = i === a.length && j === b.length;
        h += '<td class="n"' + (fin ? ' style="font-weight:700;color:var(--vert)"' : '') + '>' + D[i][j] + '</td>';
      }
      h += '</tr>';
    }
    return h + '</tbody></table>';
  };

  /* ======================================================================
     3.1 Rentabilité d'un outil RegTech de criblage
     ====================================================================== */
  FA.enregistrerExercice({
    id: '3.1', chapitre: 3, niveau: 'fondamental', duree: '25 minutes',
    titre: 'Faut-il remplacer le dispositif de criblage ? Rentabilité d’un outil RegTech',
    notions: 'coût fixe et coût variable, économies d’échelle, délai de récupération, volume critique',
    construire(alea) {
      let p, k = 0;
      do {
        k++;
        p = {
          A: alea.pas(20000, 120000, 1000), t: alea.pas(6, 20, 1), w: alea.pas(45, 85, 5),
          r: alea.pas(0.3, 0.6, 0.05), L: alea.pas(80000, 300000, 10000), G: alea.pas(200, 800, 50), wg: alea.pas(70, 120, 5), S: alea.pas(100000, 400000, 10000)
        };
        p.C0 = p.A * p.t / 60 * p.w;
        p.A1 = p.A * (1 - p.r);
        p.C1 = p.A1 * p.t / 60 * p.w + p.L + p.G * p.wg;
        p.gain = p.C0 - p.C1;
      } while (p.gain < 0.08 * p.C0 && k < 200);
      const { A, t, w, r, L, G, wg, S, C0, A1, C1, gain } = p;
      const delai = S / gain, Aet = (L + G * wg) / (r * t / 60 * w);
      const enonce =
        `<p>Le service conformité d’un établissement de paiement traite chaque année ${nb(A, 0)} alertes de criblage, dont la quasi-totalité sont de fausses alertes. Chaque alerte mobilise en moyenne ${t} minutes d’un analyste dont le coût complet est de ${eur(w)} par heure. Un éditeur propose un outil d’orientation des alertes fondé sur l’apprentissage automatique, qui supprimerait ${pct(r, 0)} des alertes sans en écarter aucune fondée.</p>` +
        `<p>L’outil coûte ${eur(L)} de licence par an, exige ${nb(G, 0)} heures annuelles de gouvernance du modèle (validation, suivi des dérives, documentation) valorisées à ${eur(wg)} l’heure, et un projet d’intégration de ${eur(S)} payé une fois.</p>`;
      const questions = [
        { libelle: `a) Calculez le coût annuel actuel du traitement des alertes.`, valeur: arrondi(C0, 0), unite: '€', tolRel: 0.005 },
        { libelle: `b) Calculez le coût annuel du dispositif équipé de l’outil, hors coût d’intégration.`, valeur: arrondi(C1, 0), unite: '€', tolRel: 0.005 },
        { libelle: `c) Déduisez-en l’économie annuelle nette procurée par l’outil.`, valeur: arrondi(gain, 0), unite: '€', tolRel: 0.01, tolAbs: 50 },
        { libelle: `d) Calculez le délai de récupération du coût d’intégration, en années.`, valeur: arrondi(delai, 2), unite: 'ans', tolAbs: 0.02 },
        { libelle: `e) Déterminez le volume annuel d’alertes en deçà duquel l’outil cesserait d’être rentable.`, valeur: arrondi(Aet, 0), unite: '', tolRel: 0.01 }
      ];
      const corrige =
        R`<p>a) Le coût actuel est le produit du nombre d’alertes, du temps de traitement exprimé en heures et du coût horaire de l’analyste : \(C_0 = ${tx(A, 0)} \times \tfrac{${t}}{60} \times ${tx(w, 0)} = ${tx(C0, 0)}\) euros par an.</p>` +
        R`<p>b) L’outil supprime ${pct(r, 0)} des alertes ; il en reste donc \(${tx(A, 0)} \times (1 - ${tx(r, 2)}) = ${tx(A1, 0)}\). Au coût de traitement de ces alertes s’ajoutent la licence et la gouvernance du modèle, de sorte que \(C_1 = ${tx(A1, 0)} \times \tfrac{${t}}{60} \times ${tx(w, 0)} + ${tx(L, 0)} + ${tx(G, 0)} \times ${tx(wg, 0)} = ${tx(C1, 0)}\) euros par an.</p>` +
        R`<p>c) L’économie annuelle nette est la différence entre les deux coûts : \(\Delta = C_0 - C_1 = ${tx(gain, 0)}\) euros par an.</p>` +
        R`<p>d) Le coût d’intégration est récupéré en \(${tx(S, 0)} / ${tx(gain, 0)} = ${tx(delai, 2)}\) années, sans actualisation. Le chapitre 6 précise ce critère au moyen de la valeur actuelle nette.</p>` +
        R`<p>e) L’outil substitue à une partie du coût variable un coût fixe annuel \(F_1 = L + G\,w_g = ${tx(L + G * wg, 0)}\) euros. Il n’est rentable que si l’économie variable, égale à \(A \cdot r \cdot \tfrac{t}{60} \cdot w\), excède ce coût fixe, c’est-à-dire si le volume d’alertes dépasse \(A^\ast = \tfrac{${tx(L + G * wg, 0)}}{${tx(r, 2)} \times \tfrac{${t}}{60} \times ${tx(w, 0)}} = ${tx(Aet, 0)}\) alertes par an.</p>` +
        `<p><b>Discussion.</b> Le calcul ignore deux effets de sens contraire : la réduction du risque de sanction et de réputation si l’outil améliore aussi la détection, et le risque de dépendance au prestataire, que DORA impose d’évaluer au travers de la stratégie de sortie et de la réversibilité. L’hypothèse selon laquelle aucune alerte fondée n’est écartée doit en outre être contrôlée par un échantillon de revue humaine des alertes supprimées, sans quoi les faux négatifs restent invisibles.</p>`;
      return { enonce, questions, corrige };
    }
  });

  /* ======================================================================
     3.2 Distance de Levenshtein et décision de criblage
     ====================================================================== */
  const NOMS = ['NADIA BENSALEM', 'VIKTOR ORLANSKI', 'AMIR KHALEDI', 'SERGEI VOLKANOV', 'LAILA HADDAD', 'OMAR FAROUKI', 'IVAN PETRENKO', 'YUSUF KARAMAN', 'ELENA MOROZOVA', 'KARIM SALEHI'];
  FA.enregistrerExercice({
    id: '3.2', chapitre: 3, niveau: 'fondamental', duree: '25 minutes',
    titre: 'Criblage d’un virement : distance de Levenshtein et seuil d’alerte',
    notions: 'distance d’édition, programmation dynamique, similarité normalisée, obligation de résultat',
    construire(alea) {
      const a = alea.choix(NOMS);
      let b = a, ops = [];
      const nOps = alea.entier(1, 3);
      for (let k = 0; k < nOps; k++) {
        const type = alea.choix(['substitution', 'suppression', 'insertion', 'espace']);
        const lettres = b.split('');
        const pos = alea.entier(1, lettres.length - 2);
        if (type === 'substitution') { const c = alea.choix(['A', 'E', 'I', 'O', 'U', 'Y']); if (lettres[pos] !== ' ' && lettres[pos] !== c) { lettres[pos] = c; ops.push('le remplacement d’une lettre'); } }
        if (type === 'suppression' && lettres[pos] !== ' ') { lettres.splice(pos, 1); ops.push('l’omission d’une lettre'); }
        if (type === 'insertion' && lettres[pos] !== ' ') { lettres.splice(pos, 0, lettres[pos]); ops.push('le doublement d’une lettre'); }
        if (type === 'espace') { const i = lettres.indexOf(' '); if (i > 0) { lettres.splice(i, 1); ops.push('la suppression d’une espace'); } }
        b = lettres.join('');
      }
      if (b === a) { b = a.slice(0, -1); ops = ['l’omission d’une lettre']; }
      const { d, D } = FA.levenshtein(a, b);
      const s = 1 - d / Math.max(a.length, b.length);
      const seuil = alea.choix([0.8, 0.85, 0.9]);
      const alerte = s >= seuil ? 1 : 0;
      const enonce =
        `<p>La liste des personnes visées par une mesure de gel des avoirs contient le nom \\(a\\) = « <span class="brut" style="font-family:var(--mono)">${a}</span> ». Un virement sortant mentionne le bénéficiaire \\(b\\) = « <span class="brut" style="font-family:var(--mono)">${b}</span> ». L’outil de criblage compare les deux chaînes, espaces compris, et calcule la similarité normalisée \\(s = 1 - d/\\max(|a|, |b|)\\), où \\(d\\) est la distance de Levenshtein. Lorsque \\(s\\) est supérieure ou égale à ${nb(seuil, 2)}, il déclenche une alerte et suspend le virement jusqu’à son examen par un analyste ; dans le cas contraire, le virement est exécuté.</p>` +
        `<p>L’enquête menée ultérieurement établit que le bénéficiaire du virement est bien la personne inscrite sur la liste : son nom a seulement été mal orthographié lors de la saisie.</p>`;
      const questions = [
        { libelle: `a) Calculez la distance de Levenshtein \\(d\\) entre les deux noms.`, valeur: d, unite: '', tolAbs: 0 },
        { libelle: `b) Calculez la similarité normalisée \\(s\\), arrondie à trois décimales.`, valeur: arrondi(s, 3), unite: '', tolAbs: 0.0015 },
        { libelle: `c) Indiquez si l’outil déclenche une alerte, en saisissant 1 pour oui et 0 pour non.`, valeur: alerte, unite: '', tolAbs: 0 }
      ];
      const corrige =
        `<p>a) La distance de Levenshtein est le nombre minimal d’insertions, de suppressions et de substitutions de caractères nécessaires pour passer du nom de la liste au nom du virement. Elle se calcule par programmation dynamique : la matrice ci-dessous croise les caractères du nom de la liste, en lignes, et ceux du nom du virement, en colonnes ; chaque case contient la distance entre les débuts des deux chaînes, et la case située en bas à droite donne la distance totale, soit \\(d = ${d}\\). Le nom du virement résulte ici ${((l) => (l.length > 1 ? l.slice(0, -1).join(', ') + ' et ' + l[l.length - 1] : l[0]))((ops.length ? ops : ['l’omission d’une lettre']).map((x) => (x.startsWith('le ') ? 'du ' + x.slice(3) : 'de ' + x)))}, et la distance ne peut excéder le nombre de ces altérations.</p>` +
        '<div class="tableau-conteneur">' + FA.matriceLevenshtein(a, b, D) + '</div>' +
        R`<p>b) Le nom de la liste compte \(${a.length}\) caractères et le nom du virement \(${b.length}\), espaces compris. La similarité normalisée vaut donc \(s = 1 - \tfrac{${d}}{${Math.max(a.length, b.length)}} = ${tx(s, 4)}\).</p>` +
        R`<p>c) ${alerte ? `La similarité est supérieure ou égale au seuil de \\(${tx(seuil, 2)}\\) : l’outil déclenche une alerte, et le virement est suspendu jusqu’à son examen par un analyste.` : `La similarité est inférieure au seuil de \\(${tx(seuil, 2)}\\) : l’outil ne déclenche aucune alerte, et le virement est exécuté.`}</p>` +
        `<p><b>Discussion.</b> ${alerte ? 'Le bénéficiaire étant bien la personne inscrite sur la liste, l’alerte est fondée : il s’agit d’un vrai positif. L’analyste confirme la correspondance, et le virement est bloqué au titre du gel des avoirs.' : 'Le bénéficiaire étant bien la personne inscrite sur la liste, l’absence d’alerte constitue un faux négatif : le virement est exécuté au profit d’une personne visée par une mesure de gel, ce qui constitue un manquement de l’établissement à ses obligations. Le seuil retenu est trop élevé pour absorber ce type d’erreur de saisie.'} La distance de Levenshtein traite toutes les altérations à égalité, si bien qu’une simple faute de frappe peut suffire à faire passer un nom sous le seuil. Les outils professionnels normalisent donc les chaînes (suppression des espaces et des accents, ordre des mots), recourent à des encodages phonétiques et à des similarités qui valorisent les préfixes communs, puis calibrent le seuil sur des cas étiquetés afin de maîtriser le taux de faux négatifs, au prix d’un nombre accru de fausses alertes sur des homonymes.</p>`;
      return { enonce, questions, corrige };
    }
  });

  /* ======================================================================
     3.3 Concentration des prestataires informatiques (DORA)
     ====================================================================== */
  FA.enregistrerExercice({
    id: '3.3', chapitre: 3, niveau: 'fondamental', duree: '20 minutes',
    titre: 'Mesurer la concentration des prestataires informatiques',
    notions: 'risque de concentration, indice de Herfindahl-Hirschman, nombre équivalent de prestataires',
    construire(alea) {
      const poids = [alea.unif(3, 7), alea.unif(1, 3), alea.unif(0.6, 2), alea.unif(0.3, 1.2), alea.unif(0.2, 0.8)];
      const tot = somme(poids);
      let parts = poids.map((x) => Math.round(1000 * x / tot) / 10);
      parts[0] = arrondi(100 - somme(parts.slice(1)), 1);
      const noms = ['Infonuagique A', 'Infonuagique B', 'Éditeur de cœur de système', 'Hébergeur de secours', 'Prestataire de cybersécurité'];
      const hhi = somme(parts.map((s) => s * s)), neq = 10000 / hhi;
      const m = alea.pas(5, Math.min(25, Math.floor(parts[0] - parts[1])), 1);
      const p2 = parts.slice(); p2[0] = arrondi(p2[0] - m, 1); p2[4] = arrondi(p2[4] + m, 1);
      const hhi2 = somme(p2.map((s) => s * s));
      const enonce =
        '<p>Dans le cadre de son registre d’informations DORA, un établissement analyse la répartition de ses dépenses de services informatiques soutenant des fonctions critiques ou importantes.</p>' +
        tableau('Part des dépenses par prestataire', ['Prestataire', 'Part (%)'], noms.map((n, i) => [n, nb(parts[i], 1)]), ['Total', '100,0']) +
        R`<p>L’indice de Herfindahl-Hirschman est \(HHI = \sum_i s_i^2\), avec les parts \(s_i\) exprimées en pourcentage, de sorte qu’il varie de 0 à 10 000. On envisage de transférer ${m} points de part du premier prestataire vers le prestataire de cybersécurité.</p>`;
      const questions = [
        { libelle: `a) Calculez l’indice de Herfindahl-Hirschman actuel.`, valeur: arrondi(hhi, 1), unite: '', tolAbs: 1 },
        { libelle: `b) Calculez le nombre équivalent de prestataires, égal à 10 000 divisé par l’indice.`, valeur: arrondi(neq, 2), unite: '', tolAbs: 0.01 },
        { libelle: `c) Calculez l’indice après le transfert envisagé.`, valeur: arrondi(hhi2, 1), unite: '', tolAbs: 1 },
        { libelle: `d) Calculez le nombre équivalent de prestataires après le transfert.`, valeur: arrondi(10000 / hhi2, 2), unite: '', tolAbs: 0.01 }
      ];
      const corrige =
        R`<p>a) L’indice est la somme des carrés des parts exprimées en pourcentage : \(HHI = ${parts.map((s) => tx(s, 1) + '^2').join(' + ')} = ${tx(hhi, 1)}\).</p>` +
        R`<p>b) Le nombre équivalent de prestataires vaut \(N_{eq} = 10\,000 / ${tx(hhi, 1)} = ${tx(neq, 2)}\). Le portefeuille est donc aussi concentré que s’il était réparti à parts égales entre ${nb(neq, 2)} prestataires, alors qu’il en compte cinq.</p>` +
        R`<p>c) Après le transfert, les parts deviennent ${p2.map((s) => nb(s, 1) + ' %').join(', ')}, et l’indice s’établit à \(HHI = ${tx(hhi2, 1)}\).</p>` +
        R`<p>d) Le nombre équivalent de prestataires passe à \(N_{eq} = 10\,000 / ${tx(hhi2, 1)} = ${tx(10000 / hhi2, 2)}\) : la diversification réduit la concentration mesurée.</p>` +
        `<p><b>Discussion.</b> L’indice ne mesure que la répartition des dépenses. DORA invite également à apprécier la substituabilité des prestataires, la difficulté de réintégrer ou de transférer une fonction et la concentration au niveau des sous-traitants. Deux prestataires d’informatique en nuage distincts peuvent en effet reposer sur des infrastructures ou des sous-traitants communs, ce qu’un indice calculé sur les seuls contrats directs ne révèle pas.</p>`;
      return { enonce, questions, corrige };
    }
  });

  /* ======================================================================
     3.4 Plafonds de sanction : règlement sur l'IA et RGPD
     ====================================================================== */
  FA.enregistrerExercice({
    id: '3.4', chapitre: 3, niveau: 'fondamental', duree: '15 minutes',
    titre: 'Calculer les plafonds d’amende applicables à un projet d’intelligence artificielle',
    notions: 'article 99 du règlement sur l’intelligence artificielle, article 83 du règlement général sur la protection des données, régime des petites et moyennes entreprises',
    construire(alea) {
      const pme = alea.u() < 0.35;
      const ca = pme ? alea.pas(5, 50, 0.5) : Math.round(Math.pow(10, alea.unif(Math.log10(80), Math.log10(60000))));
      const choix = (fixe, taux) => (pme ? Math.min(fixe, taux * ca) : Math.max(fixe, taux * ca));
      const p5 = choix(35, 0.07), p4 = choix(15, 0.03), rg = Math.max(20, 0.04 * ca);
      const enonce =
        `<p>${pme ? 'Une jeune entreprise de technologie financière, qui répond à la définition européenne des petites et moyennes entreprises,' : 'Un groupe bancaire'} réalise un chiffre d’affaires annuel mondial de ${nb(ca, ca < 100 ? 1 : 0)} millions d’euros au titre de l’exercice précédent. Son autorité de contrôle envisage des poursuites dans trois hypothèses distinctes : l’usage d’une pratique d’intelligence artificielle interdite par l’article 5 du règlement sur l’intelligence artificielle ; un manquement d’un fournisseur de système à haut risque à ses obligations ; une violation des principes de traitement du règlement général sur la protection des données relevant du palier supérieur de son article 83.</p><p>Exprimez chaque plafond en millions d’euros.</p>`;
      const questions = [
        { libelle: `a) Déterminez le plafond d’amende applicable à la pratique interdite.`, valeur: arrondi(p5, 2), unite: 'M€', tolAbs: 0.01 },
        { libelle: `b) Déterminez le plafond d’amende applicable au manquement aux obligations du fournisseur.`, valeur: arrondi(p4, 2), unite: 'M€', tolAbs: 0.01 },
        { libelle: `c) Déterminez le plafond d’amende applicable à la violation du règlement général sur la protection des données.`, valeur: arrondi(rg, 2), unite: 'M€', tolAbs: 0.01 }
      ];
      const op = pme ? '\\min' : '\\max';
      const corrige =
        R`<p>a) L’article 99 du règlement sur l’intelligence artificielle fixe pour les pratiques interdites un plafond de 35 millions d’euros ou de 7 % du chiffre d’affaires annuel mondial, ${pme ? 'le plus faible des deux montants étant retenu pour une petite ou moyenne entreprise' : 'le plus élevé des deux montants étant retenu'}. Le plafond s’établit donc à \(${op}(35\ ;\ 7\,\% \times ${tx(ca, 1)}) = ${op}(35\ ;\ ${tx(0.07 * ca, 2)}) = ${tx(p5, 2)}\) millions d’euros.</p>` +
        R`<p>b) Pour les manquements des opérateurs à leurs autres obligations, le plafond est de 15 millions d’euros ou de 3 % du chiffre d’affaires, selon la même règle de choix : \(${op}(15\ ;\ 3\,\% \times ${tx(ca, 1)}) = ${op}(15\ ;\ ${tx(0.03 * ca, 2)}) = ${tx(p4, 2)}\) millions d’euros.</p>` +
        R`<p>c) Le palier supérieur de l’article 83 du règlement général sur la protection des données retient le plus élevé de 20 millions d’euros et de 4 % du chiffre d’affaires, sans régime réduit pour les petites et moyennes entreprises : \(\max(20\ ;\ 4\,\% \times ${tx(ca, 1)}) = \max(20\ ;\ ${tx(0.04 * ca, 2)}) = ${tx(rg, 2)}\) millions d’euros.</p>` +
        `<p><b>Discussion.</b> ${pme ? 'Pour une petite ou moyenne entreprise, le règlement sur l’intelligence artificielle retient le plus faible des deux montants, si bien que le plafond applicable en matière de protection des données peut dépasser celui d’une pratique interdite.' : 'Pour une grande entreprise, le pourcentage du chiffre d’affaires l’emporte dès que celui-ci dépasse 500 millions d’euros, seuil commun aux trois plafonds étudiés.'} Ces montants sont des maxima : l’autorité module l’amende selon la gravité, la durée et le caractère intentionnel ou négligent du manquement ainsi que selon les mesures correctrices prises, et les deux régimes peuvent se cumuler pour un même projet.</p>`;
      return { enonce, questions, corrige };
    }
  });

  /* ======================================================================
     3.5 Authentification forte et indépendance des facteurs
     ====================================================================== */
  FA.enregistrerExercice({
    id: '3.5', chapitre: 3, niveau: 'approfondi', duree: '25 minutes',
    titre: 'Authentification forte : pourquoi l’indépendance des facteurs est décisive',
    notions: 'probabilité conjointe, indépendance, hameçonnage en temps réel, perte espérée',
    construire(alea) {
      const M = alea.pas(2000, 20000, 500), p1 = alea.pas(0.05, 0.2, 0.01), p2 = alea.pas(0.005, 0.03, 0.001), q = alea.pas(0.3, 0.7, 0.05), L = alea.pas(800, 4000, 100);
      const L1 = M * p1 * L, L2 = M * p1 * p2 * L, L3 = M * p1 * q * L;
      const enonce =
        `<p>Une banque en ligne subit chaque année ${nb(M, 0)} tentatives de prise de contrôle de comptes. Chaque compte compromis entraîne une perte moyenne de ${eur(L)}. On retient les hypothèses suivantes : le fraudeur obtient le mot de passe dans ${pct(p1, 0)} des tentatives ; il obtient indépendamment le code à usage unique envoyé par message, par détournement de la ligne téléphonique, dans ${pct(p2, 1)} des tentatives.</p>` +
        `<p>Une nouvelle campagne utilise un kit d’hameçonnage qui relaie en temps réel vers le site de la banque le mot de passe et le code saisis par la victime sur une fausse page : lorsque le mot de passe est capturé par ce kit, le code l’est aussi dans ${pct(q, 0)} des cas.</p>`;
      const questions = [
        { libelle: `a) Calculez la perte annuelle espérée lorsque le seul facteur d’authentification est le mot de passe.`, valeur: arrondi(L1, 0), unite: '€', tolRel: 0.005 },
        { libelle: `b) Calculez la perte annuelle espérée avec une authentification forte dont les deux facteurs sont indépendants.`, valeur: arrondi(L2, 0), unite: '€', tolRel: 0.01, tolAbs: 1 },
        { libelle: `c) Calculez la perte annuelle espérée avec une authentification forte confrontée au kit d’hameçonnage.`, valeur: arrondi(L3, 0), unite: '€', tolRel: 0.005 },
        { libelle: `d) Calculez le facteur par lequel la dépendance entre facteurs multiplie la perte, c’est-à-dire le rapport du résultat c au résultat b.`, valeur: arrondi(L3 / L2, 1), unite: '', tolRel: 0.01 }
      ];
      const corrige =
        R`<p>a) Un compte est compromis dès que le mot de passe est obtenu. La perte espérée est donc \(M \cdot p_1 \cdot L = ${tx(M, 0)} \times ${tx(p1, 2)} \times ${tx(L, 0)} = ${tx(L1, 0)}\) euros par an.</p>` +
        R`<p>b) Avec deux facteurs indépendants, le fraudeur doit obtenir à la fois le mot de passe et le code, ce qui se produit avec la probabilité \(p_1\,p_2\). La perte espérée devient \(${tx(M, 0)} \times ${tx(p1, 2)} \times ${tx(p2, 3)} \times ${tx(L, 0)} = ${tx(L2, 0)}\) euros par an : l’authentification forte divise la perte par \(1/p_2 = ${tx(1 / p2, 1)}\).</p>` +
        R`<p>c) Face au kit, la capture du code n’est plus indépendante de celle du mot de passe : la probabilité conjointe devient \(p_1\, q\). La perte espérée s’élève alors à \(${tx(M, 0)} \times ${tx(p1, 2)} \times ${tx(q, 2)} \times ${tx(L, 0)} = ${tx(L3, 0)}\) euros par an.</p>` +
        R`<p>d) Le rapport des deux pertes vaut \(q / p_2 = ${tx(L3 / L2, 1)}\) : la dépendance entre facteurs multiplie la perte d’autant. C’est la raison d’être de l’exigence d’indépendance des éléments d’authentification posée par la réglementation des services de paiement, et de la préférence pour des facteurs liés à l’appareil et à la transaction, comme une confirmation dans l’application affichant le montant et le bénéficiaire, plutôt que pour des codes que l’utilisateur peut transmettre à une page frauduleuse.</p>`;
      return { enonce, questions, corrige };
    }
  });

  /* ======================================================================
     3.6 Empreinte énergétique et carbone d'un usage d'IA générative
     ====================================================================== */
  FA.enregistrerExercice({
    id: '3.6', chapitre: 3, niveau: 'approfondi', duree: '25 minutes',
    titre: 'Estimer l’empreinte d’un assistant d’IA générative et l’effet de la sobriété',
    notions: 'raisonnement par scénarios, énergie par requête, intensité carbone, routage vers un modèle plus petit',
    construire(alea) {
      const U = alea.pas(20, 300, 10), n = alea.pas(10, 80, 5), J = 220, e = alea.choix([0.3, 0.5, 1, 2, 3]), I = alea.pas(20, 400, 10), kf = alea.choix([3, 5, 10]), s = alea.pas(0.5, 0.9, 0.05);
      const req = U * n * J, E = req * e / 1000, C = E * I / 1000;
      const E2 = req * ((1 - s) * e + s * e / kf) / 1000, C2 = E2 * I / 1000, red = 1 - E2 / E;
      const enonce =
        `<p>Une direction financière déploie un assistant d’intelligence artificielle générative pour ${U} collaborateurs, qui l’interrogent en moyenne ${n} fois par jour sur ${J} jours ouvrés. Faute de mesure fournie par le prestataire, on retient les hypothèses de scénario suivantes, qui ne sont pas des mesures : ${nb(e, 1)} wattheure par requête, refroidissement compris, et une intensité carbone de ${I} grammes d’équivalent CO₂ par kilowattheure.</p>` +
        `<p>On envisage d’orienter ${pct(s, 0)} des requêtes, les plus simples, vers un modèle plus petit consommant ${kf} fois moins d’énergie par requête.</p>`;
      const questions = [
        { libelle: `a) Calculez la consommation annuelle d’électricité de l’assistant.`, valeur: arrondi(E, 1), unite: 'kWh', tolRel: 0.005 },
        { libelle: `b) Calculez les émissions annuelles correspondantes, en kilogrammes d’équivalent CO₂.`, valeur: arrondi(C, 1), unite: 'kg', tolRel: 0.005, tolAbs: 0.1 },
        { libelle: `c) Calculez les émissions annuelles après orientation des requêtes simples vers le modèle plus petit.`, valeur: arrondi(C2, 1), unite: 'kg', tolRel: 0.005, tolAbs: 0.1 },
        { libelle: `d) Calculez la réduction relative des émissions ainsi obtenue.`, valeur: arrondi(100 * red, 2), unite: '%', tolAbs: 0.05 }
      ];
      const corrige =
        R`<p>a) Le nombre annuel de requêtes est \(${U} \times ${n} \times ${J} = ${tx(req, 0)}\). À ${nb(e, 1)} wattheure par requête, la consommation annuelle atteint \(${tx(req, 0)} \times ${tx(e, 1)} / 1\,000 = ${tx(E, 1)}\) kilowattheures.</p>` +
        R`<p>b) Les émissions sont le produit de la consommation et de l’intensité carbone : \(${tx(E, 1)} \times ${I} / 1\,000 = ${tx(C, 1)}\) kilogrammes d’équivalent CO₂ par an.</p>` +
        R`<p>c) Après orientation, l’énergie moyenne par requête devient \((1 - ${tx(s, 2)}) \times ${tx(e, 1)} + ${tx(s, 2)} \times ${tx(e, 1)} / ${kf} = ${tx(E2 / req * 1000, 3)}\) wattheure. La consommation annuelle tombe à \(${tx(E2, 1)}\) kilowattheures, et les émissions à \(${tx(C2, 1)}\) kilogrammes d’équivalent CO₂.</p>` +
        R`<p>d) La réduction relative vaut \(1 - ${tx(E2, 1)} / ${tx(E, 1)} = ${txp(red)}\). Elle est égale à \(s\,(1 - 1/k)\) et ne dépend ni du nombre d’utilisateurs ni de l’intensité carbone.</p>` +
        `<p><b>Discussion.</b> Le résultat absolu est très sensible aux hypothèses d’énergie par requête et d’intensité carbone, qui peuvent varier de plusieurs ordres de grandeur ; il relève donc du scénario et non de la mesure. La réduction relative est en revanche robuste, puisqu’elle ne dépend que de la part des requêtes orientées et du rapport de consommation des deux modèles. Le calcul ignore enfin l’empreinte de la fabrication des équipements et de l’entraînement des modèles, qu’une analyse complète devrait intégrer.</p>`;
      return { enonce, questions, corrige };
    }
  });
})();
