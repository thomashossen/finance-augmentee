/* ==========================================================================
   Chapitre 2 — exercices à valeurs aléatoires et corrigés automatiques :
   économie unitaire d'une néobanque, revenus d'interchange, preuve de
   travail, réserves d'un stablecoin, initiation de paiement contre carte.
   ========================================================================== */
(function () {
  'use strict';
  const FA = window.FA;
  const R = String.raw;
  const { nb, pct, eur, tx, txp, arrondi } = FA;

  /* ======================================================================
     2.1 Économie unitaire d'une néobanque
     ====================================================================== */
  FA.enregistrerExercice({
    id: '2.1', chapitre: 2, niveau: 'fondamental', duree: '20 minutes',
    titre: 'Économie unitaire d’une néobanque : valeur vie client et coût d’acquisition',
    notions: 'revenu par client actif, marge brute, attrition, valeur vie client, délai de récupération',
    construire(alea) {
      const Rv = alea.pas(4, 25, 0.5), m = alea.pas(0.35, 0.8, 0.05), d = alea.pas(0.01, 0.06, 0.0025), cac = alea.pas(30, 250, 5), r = alea.choix([0.005, 0.0075, 0.01]);
      const marge = Rv * m, vie = 1 / d, ltv = marge / d, ratio = ltv / cac, recup = cac / marge, ltva = marge * (1 + r) / (r + d), cacMax = ltv / 3;
      const enonce =
        `<p>Une néobanque fictive mesure, sur ses clients actifs, un revenu moyen de ${eur(Rv, 2)} par mois, une marge brute de ${pct(m, 0)} et un taux d’attrition mensuel de ${pct(d, 2)}. Elle dépense en moyenne ${eur(cac)} pour recruter un client actif (marketing, prime de parrainage, carte, coûts d’entrée en relation). Son coût du capital mensuel est de ${pct(r, 2)}.</p>`;
      const questions = [
        { libelle: `a) Calculez la durée de vie moyenne d’un client, en mois.`, valeur: arrondi(vie, 2), unite: 'mois', tolAbs: 0.05 },
        { libelle: `b) Calculez la valeur vie client sans actualisation.`, valeur: arrondi(ltv, 2), unite: '€', tolRel: 0.005 },
        { libelle: `c) Calculez le rapport entre la valeur vie client et le coût d’acquisition, arrondi à deux décimales.`, valeur: arrondi(ratio, 2), unite: '', tolAbs: 0.02 },
        { libelle: `d) Calculez le délai de récupération du coût d’acquisition, en ignorant l’attrition.`, valeur: arrondi(recup, 2), unite: 'mois', tolAbs: 0.05 },
        { libelle: `e) Calculez la valeur vie client actualisée, le premier revenu étant perçu immédiatement.`, valeur: arrondi(ltva, 2), unite: '€', tolRel: 0.005 },
        { libelle: `f) Déterminez le coût d’acquisition maximal compatible avec un rapport de 3.`, valeur: arrondi(cacMax, 2), unite: '€', tolRel: 0.005 }
      ];
      const corrige =
        R`<p>a) Avec une attrition mensuelle constante \(\delta\), la durée de vie d’un client suit une loi géométrique de moyenne \(1/\delta = 1/${tx(d, 4)} = ${tx(vie, 2)}\) mois.</p>` +
        R`<p>b) La marge brute mensuelle d’un client vaut \(${tx(Rv, 2)} \times ${tx(m, 2)} = ${tx(marge, 3)}\) euros. La valeur vie client s’en déduit : \(\mathit{LTV} = ${tx(marge, 3)} / ${tx(d, 4)} = ${tx(ltv, 2)}\) euros.</p>` +
        R`<p>c) Le rapport vaut \(${tx(ltv, 2)} / ${tx(cac, 0)} = ${tx(ratio, 2)}\). ${ratio < 1 ? 'Il est inférieur à 1 : chaque client recruté détruit de la valeur, et la croissance aggrave les pertes.' : ratio < 3 ? 'Il est positif mais modeste : la croissance crée peu de valeur une fois les coûts fixes pris en compte.' : 'Il est confortable : la croissance crée de la valeur, à condition que les coûts fixes soient couverts.'}</p>` +
        R`<p>d) En ignorant l’attrition, le coût d’acquisition est récupéré en \(${tx(cac, 0)} / ${tx(marge, 3)} = ${tx(recup, 2)}\) mois. La prise en compte de l’attrition retarde cette récupération, et la rend impossible lorsque la valeur vie client est inférieure au coût d’acquisition, comme le montre la figure 2.1.</p>` +
        R`<p>e) Avec actualisation, la valeur vie client devient \(\mathit{LTV}_r = \tfrac{R\,m\,(1 + r)}{r + \delta} = \tfrac{${tx(marge, 3)} \times ${tx(1 + r, 4)}}{${tx(r, 4)} + ${tx(d, 4)}} = ${tx(ltva, 2)}\) euros. L’actualisation réduit la valeur d’autant plus que la durée de vie est longue.</p>` +
        R`<p>f) Le coût d’acquisition maximal vaut \(${tx(ltv, 2)} / 3 = ${tx(cacMax, 2)}\) euros. Le seuil de 3 relève d’une convention professionnelle et non d’un résultat théorique.</p>`;
      return { enonce, questions, corrige };
    }
  });

  /* ======================================================================
     2.2 Revenus d'interchange d'un émetteur de cartes
     ====================================================================== */
  FA.enregistrerExercice({
    id: '2.2', chapitre: 2, niveau: 'fondamental', duree: '20 minutes',
    titre: 'Ce que rapporte une carte : revenus d’interchange et abonnements',
    notions: 'commission d’interchange, plafond européen, frais de réseau, monétisation par abonnement',
    construire(alea) {
      const N = alea.pas(200000, 3000000, 50000), S = alea.pas(250, 1200, 10), q = alea.pas(0.7, 0.95, 0.05), f = alea.pas(0.0003, 0.0008, 0.00005), P = alea.choix([4.99, 7.99, 9.99, 13.99]);
      const vol = N * S * 12, inter = vol * 0.002 * q, rCli = inter / N, frais = vol * f, net = inter - frais, abo = Math.ceil(inter / (P * 12));
      const enonce =
        `<p>Une néobanque fictive compte ${nb(N, 0)} clients actifs qui dépensent en moyenne ${eur(S)} par mois avec leur carte de débit. ${pct(q, 0)} de ces dépenses sont des paiements de consommateurs dans l’Espace économique européen, soumis au plafond de commission d’interchange de 0,2 % ; on néglige le revenu des autres paiements. La banque acquitte au réseau de cartes des frais équivalant à ${nb(10000 * f, 1)} points de base de l’ensemble du volume.</p>` +
        `<p>Elle envisage de compenser la faiblesse de ce revenu par un abonnement premium à ${eur(P, 2)} par mois.</p>`;
      const questions = [
        { libelle: `a) Calculez le volume annuel des paiements par carte.`, valeur: arrondi(vol / 1e6, 2), unite: 'M€', tolAbs: 0.01 },
        { libelle: `b) Calculez le revenu annuel d’interchange.`, valeur: arrondi(inter / 1e6, 3), unite: 'M€', tolAbs: 0.001 },
        { libelle: `c) Calculez le revenu annuel d’interchange par client actif.`, valeur: arrondi(rCli, 2), unite: '€', tolAbs: 0.01 },
        { libelle: `d) Calculez le revenu d’interchange net des frais de réseau.`, valeur: arrondi(net / 1e6, 3), unite: 'M€', tolAbs: 0.001 },
        { libelle: `e) Déterminez le nombre d’abonnés premium nécessaires pour égaler le revenu brut d’interchange.`, valeur: abo, unite: '', tolAbs: 1 }
      ];
      const corrige =
        R`<p>a) Le volume annuel est le produit du nombre de clients, de la dépense mensuelle moyenne et du nombre de mois : \(${tx(N, 0)} \times ${tx(S, 0)} \times 12 = ${tx(vol, 0)}\) euros, soit ${nb(vol / 1e6, 2)} millions d’euros.</p>` +
        R`<p>b) Seuls les paiements soumis au plafond de 0,2 % produisent un revenu dans le cadre de l’exercice : \(${tx(vol, 0)} \times ${tx(q, 2)} \times 0{,}2\,\% = ${tx(inter, 0)}\) euros par an.</p>` +
        R`<p>c) Rapporté au nombre de clients actifs, ce revenu vaut \(${tx(inter, 0)} / ${tx(N, 0)} = ${tx(rCli, 2)}\) euros par an, soit ${nb(rCli / 12, 2)} euros par mois, une somme qui ne couvre généralement pas le coût de la carte, du traitement des opérations et du service client.</p>` +
        R`<p>d) Les frais de réseau s’élèvent à \(${tx(vol, 0)} \times ${tx(f, 5)} = ${tx(frais, 0)}\) euros, de sorte que le revenu net d’interchange vaut \(${tx(net, 0)}\) euros.</p>` +
        R`<p>e) Le nombre d’abonnés nécessaires est le revenu brut d’interchange divisé par le revenu annuel d’un abonnement, arrondi à l’entier supérieur : \(\lceil ${tx(inter, 0)} / (${tx(P, 2)} \times 12) \rceil = ${tx(abo, 0)}\), soit ${pct(abo / N, 2)} de la clientèle active.</p>` +
        `<p><b>Discussion.</b> Le plafonnement européen de l’interchange, favorable aux commerçants et aux consommateurs, contraint les émetteurs à diversifier leurs revenus : abonnements, change, épargne et placement des dépôts, puis crédit, qui suppose le statut d’établissement de crédit. Il explique en partie pourquoi les modèles reposant sur la seule carte peinent à être rentables en Europe.</p>`;
      return { enonce, questions, corrige };
    }
  });

  /* ======================================================================
     2.3 Preuve de travail et arbre de Merkle
     ====================================================================== */
  FA.enregistrerExercice({
    id: '2.3', chapitre: 2, niveau: 'approfondi', duree: '25 minutes',
    titre: 'Preuve de travail : probabilités, temps de découverte et preuve d’appartenance',
    notions: 'loi géométrique, loi exponentielle, puissance de calcul, arbre de Merkle',
    construire(alea) {
      const k = alea.entier(20, 32), H = alea.pas(1, 50, 1) * 1e6, T = alea.choix([30, 60, 120, 300, 600]), n = alea.entier(500, 5000);
      const essais = Math.pow(2, k), tMoy = essais / H, pT = 1 - Math.exp(-T * H / essais), t90 = Math.log(10) * essais / H, merkle = Math.ceil(Math.log2(n));
      const enonce =
        R`<p>Une blockchain de démonstration impose que l’empreinte SHA-256 de chaque bloc commence par ${k} bits nuls. Un participant dispose d’une puissance de calcul de ${nb(H / 1e6, 0)} millions d’essais par seconde. On admet que chaque essai réussit indépendamment avec la probabilité \(2^{-${k}}\) et que le temps de découverte suit une loi exponentielle.</p>` +
        `<p>Chaque bloc contient ${nb(n, 0)} transactions, résumées par un arbre de Merkle binaire.</p>`;
      const questions = [
        { libelle: `a) Calculez le nombre moyen d’essais nécessaires pour trouver un bloc.`, valeur: essais, unite: '', tolRel: 0.001 },
        { libelle: `b) Calculez le temps moyen de découverte, en secondes.`, valeur: arrondi(tMoy, 3), unite: 's', tolRel: 0.005 },
        { libelle: `c) Calculez la probabilité de trouver un bloc en moins de ${T} secondes.`, valeur: arrondi(100 * pT, 2), unite: '%', tolAbs: 0.05 },
        { libelle: `d) Déterminez la durée qui garantit la découverte d’un bloc avec une probabilité de 90 %, en secondes.`, valeur: arrondi(t90, 3), unite: 's', tolRel: 0.005 },
        { libelle: `e) Déterminez le nombre d’empreintes fournies dans une preuve d’appartenance de Merkle.`, valeur: merkle, unite: '', tolAbs: 0 }
      ];
      const corrige =
        R`<p>a) Chaque essai réussit avec la probabilité \(p = 2^{-${k}}\) ; le nombre d’essais suit donc une loi géométrique de moyenne \(1/p = 2^{${k}} = ${tx(essais, 0)}\).</p>` +
        R`<p>b) Le temps moyen de découverte est le nombre moyen d’essais divisé par la puissance de calcul : \(\mathbb{E}[T] = 2^{${k}} / H = ${tx(essais, 0)} / ${tx(H, 0)} = ${tx(tMoy, 3)}\) secondes.</p>` +
        R`<p>c) Le taux de succès par seconde vaut \(\lambda = H / 2^{${k}} = ${tx(1 / tMoy, 5)}\). Le temps de découverte suivant une loi exponentielle, la probabilité recherchée est \(P(T \le ${T}) = 1 - e^{-\lambda \times ${T}} = ${txp(pT)}\).</p>` +
        R`<p>d) Il faut résoudre \(1 - e^{-\lambda t} = 0{,}9\), ce qui donne \(t = \ln 10 / \lambda = ${tx(t90, 3)}\) secondes. Cette durée représente environ 2,3 fois le temps moyen, car la loi exponentielle présente une queue épaisse.</p>` +
        R`<p>e) L’arbre de Merkle comporte \(\lceil \log_2 ${n} \rceil = ${merkle}\) niveaux, et la preuve fournit une empreinte par niveau. Elle compte donc ${merkle} empreintes au lieu des ${nb(n, 0)} transactions du bloc, ce qui permet à un client léger de vérifier une transaction sans télécharger le bloc entier.</p>` +
        `<p><b>Discussion.</b> Chaque bit de difficulté supplémentaire double le temps moyen de découverte. Le réseau ajuste la difficulté pour maintenir un intervalle stable entre les blocs malgré la croissance de la puissance de calcul totale. La sécurité repose sur l’hypothèse qu’aucun attaquant ne détient la majorité de cette puissance.</p>`;
      return { enonce, questions, corrige };
    }
  });

  /* ======================================================================
     2.4 Réserves d'un stablecoin et choc de rachats
     ====================================================================== */
  FA.enregistrerExercice({
    id: '2.4', chapitre: 2, niveau: 'approfondi', duree: '25 minutes',
    titre: 'Un stablecoin face à une vague de rachats',
    notions: 'actifs de réserve, liquidité, décote de vente forcée, couverture des jetons restants',
    construire(alea) {
      const Q = alea.pas(200, 3000, 50), dep = alea.pas(0.2, 0.6, 0.05), x = alea.pas(0.1, 0.5, 0.05), h = alea.pas(0.005, 0.04, 0.0025);
      const titres = 1 - dep;
      const besoin = x * Q, dispoDep = dep * Q;
      const vente = Math.max(0, besoin - dispoDep), nominalVendu = vente / (1 - h), perte = nominalVendu - vente;
      const reserveApres = Q - besoin - perte, jetons = Q - besoin, couverture = reserveApres / jetons;
      const liquidable = dispoDep + titres * Q * (1 - h);
      const enonce =
        `<p>Un émetteur fictif de jetons de monnaie électronique libellés en euros a ${nb(Q, 0)} millions de jetons en circulation, intégralement adossés à des réserves de même montant : ${pct(dep, 0)} en dépôts bancaires disponibles à vue et ${pct(titres, 0)} en titres publics à court terme. À la suite d’une rumeur, ${pct(x, 0)} des détenteurs demandent le remboursement au pair dans la journée. L’émetteur règle d’abord les rachats avec ses dépôts, puis vend des titres en subissant une décote de ${pct(h, 2)} sur leur valeur nominale.</p>`;
      const questions = [
        { libelle: `a) Calculez le montant des rachats demandés.`, valeur: arrondi(besoin, 2), unite: 'M€', tolAbs: 0.01 },
        { libelle: `b) Calculez la valeur nominale des titres que l’émetteur doit vendre.`, valeur: arrondi(nominalVendu, 2), unite: 'M€', tolAbs: 0.01 },
        { libelle: `c) Calculez la perte subie sur la vente des titres.`, valeur: arrondi(perte, 3), unite: 'M€', tolAbs: 0.001 },
        { libelle: `d) Calculez le taux de couverture des jetons restants par les réserves.`, valeur: arrondi(100 * couverture, 3), unite: '%', tolAbs: 0.002 },
        { libelle: `e) Calculez le montant maximal mobilisable dans la journée.`, valeur: arrondi(liquidable, 2), unite: 'M€', tolAbs: 0.01 }
      ];
      const corrige =
        R`<p>a) Les rachats représentent ${pct(x, 0)} des jetons en circulation : \(${tx(x, 2)} \times ${tx(Q, 0)} = ${tx(besoin, 2)}\) millions d’euros.</p>` +
        R`<p>b) Les dépôts disponibles couvrent ${nb(dispoDep, 2)} millions d’euros. ${vente > 0 ? R`Il reste \(${tx(vente, 2)}\) millions d’euros à lever ; la vente subissant une décote, l’émetteur doit céder une valeur nominale de \(${tx(vente, 2)} / (1 - ${tx(h, 4)}) = ${tx(nominalVendu, 2)}\) millions d’euros.` : 'Les dépôts suffisent à honorer les rachats, si bien qu’aucune vente de titres n’est nécessaire.'}</p>` +
        R`<p>c) La perte est l’écart entre la valeur nominale cédée et le produit de la vente : \(${tx(nominalVendu, 2)} - ${tx(vente, 2)} = ${tx(perte, 3)}\) millions d’euros.</p>` +
        R`<p>d) Les réserves restantes s’élèvent à \(${tx(Q, 0)} - ${tx(besoin, 2)} - ${tx(perte, 3)} = ${tx(reserveApres, 3)}\) millions d’euros pour \(${tx(jetons, 2)}\) millions de jetons, soit un taux de couverture de \(${txp(couverture, 3)}\).</p>` +
        R`<p>e) Le montant mobilisable dans la journée comprend les dépôts et le produit de la vente de l’ensemble des titres : \(${tx(dispoDep, 2)} + ${tx(titres * Q, 2)} \times (1 - ${tx(h, 4)}) = ${tx(liquidable, 2)}\) millions d’euros.</p>` +
        `<p><b>Discussion.</b> ${couverture < 1 ? 'La couverture devient inférieure à 100 % : les détenteurs restants supportent la perte de vente forcée, ce qui les incite à demander à leur tour le remboursement. C’est la dynamique de la course aux guichets, que seules une réserve plus liquide ou des fonds propres de l’émetteur absorbant la perte permettent d’enrayer.' : 'La couverture reste intégrale.'} Les dépôts bancaires sont eux-mêmes exposés au risque de la banque dépositaire, ce qui justifie la diversification des dépositaires et l’encadrement réglementaire de la composition des réserves.</p>`;
      return { enonce, questions, corrige };
    }
  });

  /* ======================================================================
     2.5 Initiation de paiement contre carte pour un commerçant en ligne
     ====================================================================== */
  FA.enregistrerExercice({
    id: '2.5', chapitre: 2, niveau: 'fondamental', duree: '20 minutes',
    titre: 'Encaisser par carte ou par initiation de paiement ? Le calcul du commerçant',
    notions: 'coût d’acceptation, commission en pourcentage et frais fixes, panier d’équilibre',
    construire(alea) {
      let p, k = 0;
      do {
        k++;
        p = { B: alea.pas(20, 400, 5), s: alea.pas(0.001, 0.004, 0.0005), a: alea.pas(0.002, 0.008, 0.0005), fc: alea.pas(0.05, 0.25, 0.01), phi: alea.pas(0.15, 0.6, 0.05), qp: alea.pas(0, 0.002, 0.0005), Nn: alea.pas(20000, 400000, 10000) };
        p.tauxC = 0.002 + p.s + p.a; p.Be = (p.phi - p.fc) / (p.tauxC - p.qp);
      } while ((p.Be <= 0 || p.Be > 2000) && k < 200);
      const { B, s, a, fc, phi, qp, Nn, tauxC, Be } = p;
      const cC = B * tauxC + fc, cP = B * qp + phi, gain = Nn * (cC - cP);
      const enonce =
        `<p>Un commerçant en ligne fictif encaisse ${nb(Nn, 0)} commandes par an, d’un montant moyen de ${eur(B)}. Payée par carte de débit de consommateur, chaque commande lui coûte la commission d’interchange plafonnée à 0,2 %, des frais de réseau de ${pct(s, 2)}, une marge de son acquéreur de ${pct(a, 2)} et des frais fixes de ${eur(fc, 2)}. Un prestataire d’initiation de paiement lui propose un encaissement par virement instantané pour ${eur(phi, 2)} par opération plus ${pct(qp, 2)} du montant.</p>`;
      const questions = [
        { libelle: `a) Calculez le coût d’une commande moyenne payée par carte.`, valeur: arrondi(cC, 4), unite: '€', tolAbs: 0.002 },
        { libelle: `b) Calculez le coût d’une commande moyenne payée par initiation de paiement.`, valeur: arrondi(cP, 4), unite: '€', tolAbs: 0.002 },
        { libelle: `c) Calculez l’économie annuelle obtenue si toutes les commandes passent à l’initiation de paiement, une perte étant indiquée par un montant négatif.`, valeur: arrondi(gain, 0), unite: '€', tolAbs: 5, tolRel: 0.005 },
        { libelle: `d) Déterminez le montant de panier au-delà duquel l’initiation de paiement est la moins coûteuse.`, valeur: arrondi(Be, 2), unite: '€', tolAbs: 0.05 }
      ];
      const corrige =
        R`<p>a) Le taux total prélevé sur un paiement par carte vaut \(0{,}2\,\% + ${txp(s, 2)} + ${txp(a, 2)} = ${txp(tauxC, 2)}\). Le coût d’une commande moyenne s’établit donc à \(${tx(B, 0)} \times ${tx(tauxC, 4)} + ${tx(fc, 2)} = ${tx(cC, 4)}\) euro.</p>` +
        R`<p>b) Par initiation de paiement, le coût est de \(${tx(B, 0)} \times ${tx(qp, 4)} + ${tx(phi, 2)} = ${tx(cP, 4)}\) euro.</p>` +
        R`<p>c) L’économie annuelle est le produit du nombre de commandes et de l’écart de coût unitaire : \(${tx(Nn, 0)} \times (${tx(cC, 4)} - ${tx(cP, 4)}) = ${tx(gain, 0)}\) euros.</p>` +
        R`<p>d) Les deux coûts sont égaux pour \(B^\ast = \tfrac{\varphi - f_c}{\tau_c - q} = \tfrac{${tx(phi, 2)} - ${tx(fc, 2)}}{${tx(tauxC, 4)} - ${tx(qp, 4)}} = ${tx(Be, 2)}\) euros. L’initiation de paiement, dont le coût est surtout fixe, est avantageuse pour les paniers élevés ; la carte, dont le coût est surtout proportionnel, l’est pour les petits paniers.</p>` +
        `<p><b>Discussion.</b> Le calcul ignore des éléments décisifs : le taux de conversion du parcours de paiement, les garanties offertes au payeur, la carte permettant la contestation d’un paiement alors que le virement instantané est en principe irrévocable, le risque de fraude et les délais d’encaissement. La vérification du bénéficiaire, obligatoire depuis le 9 octobre 2025, réduit une partie du risque de fraude propre au virement.</p>`;
      return { enonce, questions, corrige };
    }
  });
})();
