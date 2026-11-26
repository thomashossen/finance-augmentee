/* ==========================================================================
   Générateur d'examen blanc : une question de cours (10 points) tirée parmi
   douze, et une étude de cas (10 points) tirée parmi six, aux valeurs
   numériques renouvelées par graine. Corrigés et barèmes détaillés.
   ========================================================================== */
(function () {
  'use strict';
  const FA = window.FA;
  const R = String.raw;
  const { nb, pct, eur, tx, txp, arrondi, somme } = FA;
  const af = (r, T) => (1 - Math.pow(1 + r, -T)) / r;
  const van = (I, F, r) => -I + F.reduce((s, f, t) => s + f / Math.pow(1 + r, t + 1), 0);
  const tri = (I, F) => { let a = -0.99, b = 5; for (let k = 0; k < 200; k++) { const m = (a + b) / 2; if (van(I, F, m) > 0) a = m; else b = m; } return (a + b) / 2; };
  const tableau = (legende, entetes, lignes) => '<div class="tableau-conteneur"><table>' + (legende ? '<caption>' + legende + '</caption>' : '') + '<thead><tr>' + entetes.map((e, i) => '<th' + (i ? ' class="n"' : '') + '>' + e + '</th>').join('') + '</tr></thead><tbody>' + lignes.map((l) => '<tr>' + l.map((c, i) => '<td' + (i ? ' class="n"' : '') + '>' + c + '</td>').join('') + '</tr>').join('') + '</tbody></table></div>';
  const bareme = (lignes) => '<div class="bareme"><p class="bareme-titre">Barème</p><ul>' + lignes.map(([t, p]) => '<li><span>' + t + '</span><b>' + nb(p, p % 1 ? 1 : 0) + ' pt' + (p > 1 ? 's' : '') + '</b></li>').join('') + '</ul></div>';
  const levenshtein = (a, b) => { const m = a.length, n = b.length, d = []; for (let i = 0; i <= m; i++) { d[i] = [i]; } for (let j = 1; j <= n; j++) d[0][j] = j; for (let i = 1; i <= m; i++) for (let j = 1; j <= n; j++) d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1)); return d[m][n]; };

  /* ======================================================================
     PARTIE 1 — QUESTIONS DE COURS (10 points chacune)
     ====================================================================== */
  const QUESTIONS = [
    {
      id: 'Q1', titre: 'Économie et qualité de la donnée', chapitres: '1',
      construire() {
        return {
          enonce: '<p>« La donnée est le nouveau pétrole. » Discutez cette affirmation en vous appuyant sur les propriétés économiques de la donnée, puis expliquez à quelles conditions un jeu de données crée de la valeur pour une direction financière. Illustrez par un exemple tiré de la banque ou de la finance d’entreprise.</p>',
          corrige: '<p>La comparaison avec le pétrole est trompeuse sur un point essentiel. Le pétrole est un bien rival, consommé par son usage, alors que la donnée est non rivale : plusieurs acteurs peuvent l’utiliser simultanément sans l’épuiser. Jones et Tonetti (2020) montrent que cette propriété engendre des rendements croissants et des gains sociaux importants lorsque les données sont largement utilisées, mais aussi que les entreprises peuvent être incitées à les thésauriser ; l’attribution aux personnes de droits sur leurs données, dont l’open banking est une application, rapproche alors l’allocation de l’optimum.</p><p>La comparaison est en revanche juste sur un autre point : la donnée brute doit être « raffinée », c’est-à-dire collectée, nettoyée et structurée, ce qui représente des coûts fixes élevés et favorise les acteurs de grande taille.</p><p>Un jeu de données ne crée de valeur pour une direction financière qu’à plusieurs conditions : une qualité suffisante (exactitude, complétude, validité, unicité, cohérence et actualité), une gouvernance qui désigne des propriétaires métier, fixe des règles et assure la traçabilité, une pertinence pour une décision précise, ce qui distingue le Smart Data du Big Data, et la conformité au RGPD lorsque les données sont personnelles. Les principes publiés en 2013 par le Comité de Bâle sur l’agrégation des données de risque, l’exploitation du fichier des écritures comptables en audit ou l’agrégation des flux bancaires pour la prévision de trésorerie en fournissent des illustrations.</p>',
          bareme: [['Non-rivalité et conséquences économiques (rendements croissants, thésaurisation, partage)', 3], ['Limites et justesse partielle de la métaphore (coûts de raffinage)', 2], ['Conditions de valeur : qualité, gouvernance, pertinence, conformité', 3], ['Exemple pertinent et précis', 2]]
        };
      }
    },
    {
      id: 'Q2', titre: 'Automatiser ou augmenter', chapitres: '1, 5',
      construire(alea) {
        const f = alea.pas(0.4, 0.75, 0.05), s = alea.choix([4, 5, 8, 10, 20]);
        const A = 1 / ((1 - f) + f / s), Am = 1 / (1 - f);
        return {
          enonce: `<p>Distinguez automatisation et augmentation d’une tâche, en vous appuyant sur l’analyse des tâches routinières et non routinières. Une direction financière constate que ${pct(f, 0)} du temps de son processus de clôture peut être accéléré d’un facteur ${s} par un nouvel outil. Calculez l’accélération globale du processus et sa valeur maximale, puis tirez-en les conséquences pour la conduite du projet.</p>`,
          corrige: R`<p>Automatiser une tâche consiste à la confier entièrement à la machine, l’humain traitant les exceptions et exerçant le contrôle ; l’augmenter consiste à la faire accomplir par l’humain avec un outil qui le rend plus rapide ou plus précis. Autor, Levy et Murnane (2003) ont montré que l’informatisation se substitue aux tâches routinières, descriptibles par des règles, et complète les tâches non routinières ; l’apprentissage automatique et l’intelligence artificielle générative déplacent cette frontière vers des tâches de prédiction, de rédaction et de synthèse.</p><p>Selon la loi d’Amdahl, l’accélération globale vaut \(A = 1/((1 - ${tx(f, 2)}) + ${tx(f, 2)}/${s}) = ${tx(A, 2)}\). Quelle que soit la performance de l’outil, elle ne peut dépasser \(1/(1 - ${tx(f, 2)}) = ${tx(Am, 2)}\).</p><p>Il en résulte que les tâches non transformées, telles que la validation, l’arbitrage et la communication, deviennent le goulet d’étranglement. Des gains importants exigent donc de reconcevoir le processus, au moyen de contrôles en continu, de seuils de matérialité et de délégations, et non seulement d’outiller les tâches existantes.</p>`,
          bareme: [['Définitions précises et distinction fondée sur les tâches', 3], ['Calcul exact de l’accélération et de son plafond', 3], ['Interprétation : goulet d’étranglement', 2], ['Conséquences pour le projet : reconception du processus', 2]]
        };
      }
    },
    {
      id: 'Q3', titre: 'Innovation disruptive et dilemme de l’innovateur', chapitres: '1, 2',
      construire() {
        return {
          enonce: '<p>Définissez l’innovation disruptive au sens de Christensen et distinguez-la de l’innovation de continuité. Expliquez le dilemme de l’innovateur. Les néobanques sont-elles des innovations disruptives ? Argumentez à partir d’au moins deux exemples.</p>',
          corrige: '<p>L’innovation de continuité améliore, de façon modeste ou spectaculaire, les produits des acteurs établis à l’intention de leurs meilleurs clients. L’innovation disruptive, au sens de Christensen (1997 ; Christensen et al., 2015), propose une offre d’abord inférieure sur les critères habituels mais plus simple, moins chère ou plus accessible ; elle prend pied sur le bas de marché ou auprès de non-consommateurs, puis progresse jusqu’à satisfaire le cœur de marché. Le terme est souvent employé à tort pour désigner toute innovation qui bouleverse un secteur.</p><p>Le dilemme de l’innovateur tient à ce que les acteurs établis, en allouant rationnellement leurs ressources à leurs clients les plus rentables, négligent une offre qui ne concerne d’abord que des clients peu rentables et dégage de faibles marges ; lorsqu’ils réagissent, il est souvent trop tard.</p><p>L’application aux néobanques appelle une réponse nuancée. Nickel, qui propose un compte ouvert chez un buraliste et sans découvert à une clientèle mal servie, correspond au schéma de prise de pied sur le bas de marché. Qonto a pris pied auprès des indépendants et des petites entreprises, puis est monté en gamme jusqu’à l’agrément d’établissement de crédit obtenu en novembre 2026. Revolut relève davantage de la continuité, puisqu’il offre une meilleure expérience à des clients déjà bancarisés, souvent au titre d’un compte secondaire. Le rachat de Nickel par BNP Paribas en 2017 illustre enfin la stratégie d’acquisition des acteurs établis.</p>',
          bareme: [['Définitions rigoureuses et distinction continuité / disruption', 3], ['Explication du dilemme (allocation des ressources)', 2], ['Analyse argumentée et nuancée d’au moins deux néobanques', 4], ['Mention de la réponse des acteurs établis', 1]]
        };
      }
    },
    {
      id: 'Q4', titre: 'Marchés bifaces et commissions d’interchange', chapitres: '2',
      construire(alea) {
        const S = alea.pas(300, 900, 10);
        const inter = S * 12 * 0.002;
        return {
          enonce: `<p>Expliquez en quoi un système de paiement par carte est un marché biface et ce que cela implique pour la structure des prix. Quel est le régime européen des commissions d’interchange ? Un client de néobanque dépense ${eur(S)} par mois avec sa carte de débit, uniquement en paiements de consommateur au sein de l’Espace économique européen : calculez le revenu d’interchange annuel maximal qu’il procure à l’émetteur et commentez.</p>`,
          corrige: R`<p>Un système de paiement par carte est un marché biface : la carte n’a de valeur pour le porteur que si les commerçants l’acceptent, et elle n’intéresse les commerçants que si elle est détenue par de nombreux porteurs. La plateforme choisit donc une structure de prix, et non seulement un niveau de prix, en faisant payer davantage la face la moins élastique ; Rochet et Tirole (2003) établissent que les prix rapportés aux élasticités sont alors égaux, \(p_A/\eta_A = p_V/\eta_V\). Il en résulte la quasi-gratuité de la transaction pour le porteur et la commission acquittée par le commerçant, dont la commission d’interchange reversée à la banque émettrice.</p><p>Le règlement (UE) 2015/751 plafonne cette commission à 0,2 % de la valeur de l’opération pour les cartes de débit des consommateurs et à 0,3 % pour leurs cartes de crédit.</p><p>Le revenu annuel d’interchange procuré par le client s’élève au plus à \(${tx(S, 0)} \times 12 \times 0{,}2\,\% = ${tx(inter, 2)}\) euros. Ce montant ne couvre généralement pas les coûts de la carte et du service : les néobanques doivent diversifier leurs revenus (abonnements, change, placement des dépôts, crédit), ce qui explique leur recherche du statut d’établissement de crédit.</p>`,
          bareme: [['Définition du marché biface et logique de structure des prix', 3], ['Régime européen exact (texte et plafonds)', 2], ['Calcul exact', 2], ['Commentaire sur le modèle économique des néobanques', 3]]
        };
      }
    },
    {
      id: 'Q5', titre: 'Open banking et paiements instantanés', chapitres: '2, 3',
      construire() {
        return {
          enonce: '<p>Présentez l’architecture de l’open banking issue de la deuxième directive sur les services de paiement. Quels usages en tire une direction financière ? Expliquez ensuite ce qu’a changé le règlement (UE) 2024/886 sur les virements instantanés et où en est, à la date du cours, l’extension à l’open finance.</p>',
          corrige: '<p>La deuxième directive sur les services de paiement organise l’open banking autour de trois acteurs. Le prestataire teneur du compte expose les données et les fonctions de paiement par une interface sécurisée. Le prestataire de services d’information sur les comptes agrège, avec le consentement du client, les données de comptes détenus dans plusieurs établissements. Le prestataire de services d’initiation de paiement déclenche un virement depuis le compte du client. Ces deux derniers ne détiennent jamais les fonds, et l’accès se fait sous authentification forte, selon le règlement délégué (UE) 2018/389.</p><p>Une direction financière en tire une position de trésorerie consolidée, un rapprochement bancaire et une catégorisation automatisés, des prévisions de trésorerie, une analyse du risque de crédit fondée sur les flux, ainsi qu’un encaissement sans carte.</p><p>Le règlement (UE) 2024/886 impose, dans la zone euro, la réception des virements instantanés depuis le 9 janvier 2025 et leur émission depuis le 9 octobre 2025, à un prix qui ne peut dépasser celui du virement classique. Il impose depuis cette même date un service gratuit de vérification du bénéficiaire, qui compare le nom saisi et le titulaire du compte destinataire, afin de lutter contre la fraude au faux fournisseur.</p><p>Quant à l’open finance, la proposition de règlement sur l’accès aux données financières, présentée en juin 2023, a vu son retrait annoncé, selon les informations disponibles, dans le programme de travail de la Commission pour 2027, tandis que la réforme des services de paiement (PSR et PSD3) est en cours d’adoption formelle.</p>',
          bareme: [['Architecture et rôles des trois acteurs, authentification forte', 3], ['Usages pertinents pour une direction financière', 2], ['Règlement 2024/886 : dates et vérification du bénéficiaire', 3], ['État de l’open finance et de la réforme des services de paiement', 2]]
        };
      }
    },
    {
      id: 'Q6', titre: 'Stablecoins et euro numérique', chapitres: '2, 3',
      construire() {
        return {
          enonce: '<p>Qu’est-ce qu’un stablecoin ? Comment le règlement MiCA les encadre-t-il, et quel est leur principal risque ? Présentez ensuite le projet d’euro numérique, son calendrier et le débat qu’il suscite pour les banques.</p>',
          corrige: '<p>Un stablecoin est un cryptoactif qui vise une valeur stable par rapport à une monnaie officielle ou à un panier d’actifs. Le règlement MiCA distingue les jetons de monnaie électronique, qui se réfèrent à une seule monnaie officielle et doivent être émis par un établissement de crédit ou de monnaie électronique, et les jetons se référant à des actifs ; ce régime s’applique aux stablecoins depuis le 30 juin 2024. L’EUR CoinVertible de Société Générale-Forge, restructuré en jeton de monnaie électronique au 1<sup>er</sup> juillet 2024, en offre un exemple.</p><p>Le principal risque est celui d’une course aux rachats : lorsque les réserves sont insuffisamment liquides, les ventes forcées à perte réduisent la couverture des jetons restants et alimentent la panique. S’y ajoute le risque de défaillance de la banque dépositaire des réserves.</p><p>L’euro numérique serait une monnaie de banque centrale numérique destinée aux particuliers et aux entreprises, complémentaire des espèces. La Banque centrale européenne a engagé le 30 octobre 2025 la phase qui suit la phase préparatoire : un pilote pourrait débuter à partir de mi-2027 et une émission initiale intervenir en 2029, à condition que le règlement soit adopté en 2026, la décision d’émettre supposant son adoption préalable.</p><p>Le débat porte d’abord sur le risque de désintermédiation : la conversion de dépôts en euros numériques priverait les banques d’une ressource stable, renchérirait leur refinancement et pourrait accélérer les paniques bancaires, d’où les projets de limites de détention et l’absence de rémunération. Il porte aussi sur la protection de la vie privée et sur le coût du dispositif pour les intermédiaires.</p>',
          bareme: [['Définition et régime MiCA (catégories, date)', 3], ['Mécanisme du risque de course aux rachats', 2], ['Euro numérique : nature et calendrier exacts', 3], ['Débat sur la désintermédiation et les garde-fous', 2]]
        };
      }
    },
    {
      id: 'Q7', titre: 'L’économie de la RegTech', chapitres: '3',
      construire(alea) {
        const F0 = alea.pas(50, 300, 10), F1 = F0 + alea.pas(100, 600, 10), c0 = alea.pas(8, 30, 0.5), c1 = arrondi(c0 * alea.unif(0.15, 0.5), 2);
        const q = (F1 - F0) * 1000 / (c0 - c1);
        return {
          enonce: `<p>Qu’est-ce que la RegTech, et qu’est-ce que la SupTech ? Expliquez pourquoi la conformité présente des économies d’échelle qui favorisent les grands établissements. Un établissement traite manuellement ses contrôles pour un coût fixe de ${nb(F0, 0)} milliers d’euros par an et un coût variable de ${eur(c0, 2)} par dossier ; une solution RegTech coûte ${nb(F1, 0)} milliers d’euros par an et ${eur(c1, 2)} par dossier. À partir de quel volume la solution est-elle rentable ? Quels risques nouveaux introduit-elle ?</p>`,
          corrige: R`<p>La RegTech désigne les technologies mises au service de la conformité des assujettis (connaissance du client, criblage, surveillance des transactions, reporting réglementaire), et la SupTech celles qui servent les superviseurs (FSB, 2020).</p><p>La conformité présente des économies d’échelle parce qu’une large part de ses coûts (veille réglementaire, systèmes, procédures) est fixe et indépendante de la taille de l’établissement ; ces coûts sont répartis sur un volume d’activité plus grand chez les grands acteurs. La RegTech peut accentuer cet effet ou l’atténuer, selon qu’elle est accessible aux petits acteurs sous la forme de services partagés.</p><p>La solution devient rentable lorsque l’économie de coût variable compense le surcroît de coût fixe, c’est-à-dire au-delà du volume critique \(q^\ast = \tfrac{F_1 - F_0}{c_0 - c_1} = \tfrac{${tx((F1 - F0) * 1000, 0)}}{${tx(c0, 2)} - ${tx(c1, 2)}} = ${tx(q, 0)}\) dossiers par an.</p><p>La solution introduit cependant des risques nouveaux : des erreurs de modèle susceptibles de produire des faux positifs ou des faux négatifs à grande échelle, l’opacité des modèles et les difficultés d’explication, les biais, et la dépendance au prestataire, que DORA impose de gérer au travers des clauses contractuelles et de la réversibilité. La responsabilité de la conformité demeure en toute hypothèse celle de l’assujetti.</p>`,
          bareme: [['Définitions RegTech et SupTech', 2], ['Économies d’échelle expliquées', 2], ['Calcul exact du volume critique', 3], ['Risques nouveaux, dont DORA et responsabilité', 3]]
        };
      }
    },
    {
      id: 'Q8', titre: 'Le cadre juridique du scoring par IA', chapitres: '3, 4',
      construire() {
        return {
          enonce: '<p>Une banque veut automatiser l’octroi de crédits à la consommation au moyen d’un modèle d’apprentissage automatique. Présentez les règles européennes applicables (règlement sur l’intelligence artificielle, RGPD, directive sur le crédit aux consommateurs), en précisant les dates d’application et l’apport de la jurisprudence de la Cour de justice.</p>',
          corrige: '<p>Le règlement (UE) 2024/1689 range l’évaluation de la solvabilité des personnes physiques parmi les systèmes à haut risque de son annexe III. Le règlement omnibus (UE) 2026/1744 a reporté au 2 décembre 2027 l’application des obligations correspondantes : gestion des risques, qualité et gouvernance des données, documentation, contrôle humain, exactitude et robustesse. Leur méconnaissance expose à une amende pouvant atteindre 15 millions d’euros ou 3 % du chiffre d’affaires annuel mondial.</p><p>Le RGPD encadre, en son article 22, les décisions fondées exclusivement sur un traitement automatisé qui produisent des effets juridiques ou significatifs ; il ouvre, en son article 15, un droit d’accès à des informations utiles sur la logique sous-jacente, et impose, en son article 35, une analyse d’impact. Dans l’arrêt SCHUFA du 7 décembre 2023, la Cour de justice a jugé que l’établissement automatisé d’un score constitue une telle décision lorsque le prêteur s’appuie de manière déterminante sur lui. Dans l’arrêt Dun &amp; Bradstreet Austria du 27 février 2025, elle a reconnu le droit à une explication concise et intelligible de la procédure et des principes appliqués, sans communication de l’algorithme complet, sous réserve d’une mise en balance avec le secret des affaires.</p><p>Enfin, la directive (UE) 2023/2225 sur le crédit aux consommateurs, applicable depuis le 20 novembre 2026, ouvre à l’emprunteur, en cas de traitement automatisé, le droit d’obtenir une intervention humaine et une explication, d’exprimer son point de vue et de demander un réexamen de la décision.</p>',
          bareme: [['Qualification et calendrier au titre du règlement sur l’IA', 3], ['RGPD : articles 22, 15 et 35', 2], ['Jurisprudence SCHUFA et Dun & Bradstreet', 3], ['Directive crédit aux consommateurs : droits et date', 2]]
        };
      }
    },
    {
      id: 'Q9', titre: 'Évaluer un modèle de scoring', chapitres: '4',
      construire(alea) {
        const m = alea.pas(150, 600, 10), lgd = alea.pas(0.3, 0.7, 0.05), ead = alea.pas(3000, 20000, 500);
        const ps = m / (m + lgd * ead);
        return {
          enonce: `<p>Présentez la matrice de confusion d’un modèle de défaut, puis les notions de sensibilité, de spécificité, de courbe ROC et d’aire sous la courbe. Pourquoi l’exactitude globale est-elle un mauvais critère ? Un crédit rapporte une marge actualisée de ${eur(m)} s’il est remboursé ; en cas de défaut, l’exposition est de ${eur(ead)} et la perte en cas de défaut de ${pct(lgd, 0)}. Au-delà de quelle probabilité de défaut la banque doit-elle refuser le crédit ?</p>`,
          corrige: R`<p>La matrice de confusion croise la réalité et la prédiction : les vrais positifs sont les défauts détectés, les faux négatifs les défauts acceptés, les faux positifs les bons dossiers refusés et les vrais négatifs les bons dossiers acceptés. La sensibilité, égale à VP/(VP + FN), mesure la part des défauts détectés ; la spécificité, égale à VN/(VN + FP), la part des bons dossiers correctement acceptés. La courbe ROC représente la sensibilité en fonction du complément de la spécificité pour l’ensemble des seuils possibles, et l’aire sous cette courbe est la probabilité qu’un défaillant tiré au hasard reçoive un score plus risqué qu’un emprunteur sain tiré au hasard, une valeur de 0,5 correspondant au hasard (Fawcett, 2006).</p><p>L’exactitude globale est trompeuse lorsque les défauts sont rares : une règle qui accepte tous les dossiers obtient une exactitude égale à la part des bons dossiers, alors qu’elle ne détecte aucun défaut.</p><p>Le crédit doit être accordé lorsque la marge espérée excède la perte espérée, soit \((1 - p)\,m > p \cdot \text{LGD} \cdot \text{EAD}\). La banque doit donc refuser le crédit dès que la probabilité de défaut dépasse \(p^\ast = \tfrac{m}{m + \text{LGD} \cdot \text{EAD}} = \tfrac{${tx(m, 0)}}{${tx(m, 0)} + ${tx(lgd * ead, 0)}} = ${txp(ps, 2)}\). Le seuil de décision dépend ainsi des coûts asymétriques des erreurs et non de la seule performance statistique du modèle, dont la stabilité doit en outre être surveillée au moyen de l’indice de stabilité de la population.</p>`,
          bareme: [['Matrice de confusion et indicateurs', 3], ['ROC et AUC correctement interprétées', 2], ['Critique de l’exactitude', 1], ['Seuil optimal : raisonnement et calcul exacts', 4]]
        };
      }
    },
    {
      id: 'Q10', titre: 'Explicabilité et équité des algorithmes', chapitres: '3, 4',
      construire() {
        return {
          enonce: '<p>Pourquoi l’explicabilité d’un modèle de scoring est-elle exigée, et par qui ? Présentez une méthode d’explication locale. Peut-on rendre un modèle équitable au sens de tous les critères simultanément ? Que doit faire une banque en pratique ?</p>',
          corrige: '<p>L’explicabilité d’un modèle de scoring est exigée à plusieurs titres : par le RGPD, qui ouvre un droit d’accès à la logique sous-jacente précisé par l’arrêt Dun &amp; Bradstreet de 2025 ; par la directive sur le crédit aux consommateurs, qui consacre un droit à l’explication ; par le règlement sur l’intelligence artificielle, qui impose transparence et contrôle humain aux systèmes à haut risque ; enfin par le superviseur, l’ACPR ayant retenu en 2020 quatre principes de gouvernance des algorithmes (données, performance, stabilité, explicabilité), avec des niveaux d’explication adaptés au destinataire, et l’Autorité bancaire européenne ayant précisé ses attentes dans ses orientations sur l’octroi de prêts.</p><p>Les valeurs de Shapley, mises en œuvre par la méthode SHAP (Lundberg et Lee, 2017), fournissent une explication locale : elles répartissent entre les variables l’écart entre la prédiction individuelle et la prédiction moyenne, selon la valeur de Shapley de la théorie des jeux, seul partage qui satisfait l’efficacité, la symétrie, la nullité et l’additivité. Elles présentent toutefois des limites : sensibilité aux corrélations entre variables, coût de calcul, et explication du fonctionnement du modèle plutôt que de la causalité.</p><p>Plusieurs critères d’équité coexistent, notamment la parité démographique, l’égalité des chances au sens de Hardt et al. (2016) et la calibration par groupe. Le théorème d’impossibilité de Kleinberg et al. (2017) établit que, hors cas particuliers tels que des taux de base égaux ou une prédiction parfaite, la calibration et l’égalité des erreurs ne peuvent être satisfaites ensemble. Une banque doit donc choisir et justifier un critère selon l’usage du modèle, mesurer les écarts entre groupes, documenter ses choix, organiser le contrôle humain et procéder à des revues périodiques.</p>',
          bareme: [['Sources des exigences d’explicabilité', 3], ['Méthode locale présentée avec ses limites', 3], ['Critères d’équité et théorème d’impossibilité', 3], ['Recommandations pratiques', 1]]
        };
      }
    },
    {
      id: 'Q11', titre: 'IA générative et analyse financière', chapitres: '5',
      construire() {
        return {
          enonce: '<p>Quels sont les apports et les limites des grands modèles de langage pour l’analyse d’états financiers et la production de commentaires de gestion ? Appuyez-vous sur les évaluations empiriques étudiées en cours et proposez une méthode de travail qui permette d’en tirer parti en maîtrisant les risques.</p>',
          corrige: '<p>Les grands modèles de langage apportent à l’analyse financière des capacités de rédaction, de structuration, de synthèse et d’extraction dans des documents longs, ainsi que de suggestion d’hypothèses ; les gains de productivité qui en résultent sont réels mais hétérogènes, comme le montre le chapitre 6.</p><p>Leurs limites sont toutefois sérieuses : le calcul est peu fiable, les modèles peuvent inventer des causes ou des chiffres plausibles, et la recherche documentaire échoue fréquemment. Dans l’évaluation FinanceBench (Islam et al., 2023), un modèle de pointe associé à un système de recherche documentaire échouait ou refusait de répondre sur 81 % de cent cinquante questions simples. L’étude qui annonçait la supériorité d’un modèle sur les analystes pour prévoir le sens de la variation des bénéfices a par ailleurs été retirée par ses auteurs en février 2025, ce qui rappelle que la vérification du statut des sources fait partie de la diligence de l’analyste.</p><p>Une méthode en trois temps permet d’en tirer parti : l’extraction est confiée à l’outil, qui doit citer la page de chaque donnée et dont les résultats sont soumis à des contrôles de cohérence ; le calcul est confié à un outil déterministe, tableur ou programme ; l’interprétation est préparée par le modèle et validée par l’analyste. La rédaction d’un commentaire suppose en outre d’ancrer la génération dans le tableau d’écarts calculé et dans les seuls faits validés, de vérifier le texte ligne à ligne, de documenter les requêtes et de protéger la confidentialité des données en recourant à des outils internes sécurisés.</p>',
          bareme: [['Apports identifiés', 2], ['Limites étayées par les évaluations empiriques', 3], ['Méthode en trois temps', 3], ['Ancrage, vérification, documentation et confidentialité', 2]]
        };
      }
    },
    {
      id: 'Q12', titre: 'Évaluer un projet d’IA dans l’incertitude', chapitres: '6',
      construire(alea) {
        const pr = [0.3, 0.5, 0.2], V = [-alea.pas(100, 400, 10), alea.pas(20, 200, 10), alea.pas(300, 800, 10)];
        const E = somme(V.map((v, i) => v * pr[i])), Ep = somme(V.map((v, i) => Math.max(v, 0) * pr[i])), evpi = Ep - Math.max(E, 0);
        return {
          enonce: `<p>Pourquoi les gains d’un projet d’intelligence artificielle sont-ils difficiles à chiffrer et souvent différés ? Comparez la valeur actuelle nette et le taux de rentabilité interne. Un projet a une valeur actuelle nette de ${nb(V[0], 0)}, ${nb(V[1], 0)} ou ${nb(V[2], 0)} milliers d’euros avec des probabilités de 30 %, 50 % et 20 %. Calculez l’espérance de la valeur actuelle nette et la valeur espérée de l’information parfaite, et expliquez l’intérêt d’un pilote.</p>`,
          corrige: R`<p>Les gains d’un projet d’intelligence artificielle sont difficiles à chiffrer parce qu’ils sont hétérogènes selon les tâches et les profils : Brynjolfsson et al. (2025) observent une hausse moyenne de 15 % du nombre de demandes résolues par heure, concentrée sur les agents les moins expérimentés, et Dell’Acqua et al. (2023) constatent des gains dans le champ de compétence de l’outil mais une dégradation des résultats au-delà. Ces gains sont en outre différés, car ils exigent des investissements immatériels complémentaires qui pèsent d’abord sur la productivité mesurée (courbe en J, Brynjolfsson et al., 2021). Il faut enfin distinguer le temps libéré de la trésorerie effectivement économisée.</p><p>La valeur actuelle nette mesure la création de valeur en euros et reste fiable quel que soit le profil des flux ; le taux de rentabilité interne, commode pour la communication, ignore la taille du projet et peut être multiple lorsque les flux changent plusieurs fois de signe.</p><p>L’espérance de la valeur actuelle nette vaut \(\mathbb{E}[\text{VAN}] = ${tx(E, 0)}\) milliers d’euros. Avec une information parfaite, on n’investirait que dans les scénarios favorables, ce qui procurerait en espérance \(\mathbb{E}[\max(\text{VAN}, 0)] = ${tx(Ep, 0)}\) milliers d’euros ; la valeur espérée de l’information parfaite s’établit donc à \(${tx(evpi, 0)}\) milliers d’euros, montant qui plafonne le budget rationnel d’un pilote.</p><p>Le pilote s’analyse comme une option réelle : il donne le droit, et non l’obligation, d’investir après en avoir observé les résultats, et sa valeur est d’autant plus élevée que l’incertitude est forte.</p>`,
          bareme: [['Difficultés de chiffrage étayées par la preuve empirique', 3], ['Comparaison VAN et TRI', 2], ['Calculs exacts', 3], ['Pilote comme option réelle', 2]]
        };
      }
    }
  ];

  /* ======================================================================
     PARTIE 2 — ÉTUDES DE CAS (10 points chacune)
     Chaque cas renvoie { titre, contexte, questions: [{texte, pts, corrige, bareme}] }
     ====================================================================== */
  const CAS = [];

  /* ---------- Cas A : néobanque professionnelle ---------- */
  CAS.push({
    id: 'A', titre: 'Pilotis, néobanque des indépendants', chapitres: '1, 2, 6',
    construire(alea) {
      const N = alea.pas(80, 400, 10) * 1000, Rv = alea.pas(9, 25, 0.5), m = alea.pas(0.45, 0.75, 0.05), d = alea.pas(0.01, 0.03, 0.0025), cac = alea.pas(80, 300, 10);
      const S = alea.pas(800, 3000, 50), D = alea.pas(5000, 25000, 500), rd = alea.pas(0.015, 0.035, 0.0025);
      const marge = Rv * m, ltv = marge / d, ratio = ltv / cac, recup = cac / marge;
      const inter = S * 12 * 0.002, depot = D * rd, partInter = inter / (Rv * 12), partDep = depot / (Rv * 12);
      const contexte = `<p>Pilotis est une néobanque fictive destinée aux indépendants et aux très petites entreprises, agréée comme établissement de paiement. Elle compte ${nb(N, 0)} clients actifs, à qui elle fournit un compte, des cartes de débit, des outils de facturation et de notes de frais. Son conseil d’administration s’interroge sur la soutenabilité de sa croissance et sur l’opportunité de demander un agrément d’établissement de crédit pour proposer des financements.</p>` +
        tableau('Annexe A1. Indicateurs mensuels moyens par client actif', ['Indicateur', 'Valeur'], [
          ['Revenu total par client actif et par mois', eur(Rv, 2)], ['Marge brute', pct(m, 0)], ['Taux d’attrition mensuel', pct(d, 2)], ['Coût d’acquisition d’un client actif', eur(cac)],
          ['Paiements par carte de débit (consommateur, Espace économique européen assimilé)', eur(S) + ' par mois'], ['Solde moyen des comptes', eur(D)], ['Rendement du placement des fonds de la clientèle', pct(rd, 2) + ' par an']]) +
        '<p class="note">Pour les besoins du cas, on applique aux paiements par carte le plafond d’interchange des cartes de débit de consommateurs.</p>';
      const questions = [
        { pts: 2.5, texte: 'Calculez la durée de vie moyenne d’un client, la valeur vie client (sans actualisation), le rapport entre valeur vie client et coût d’acquisition et le délai de récupération du coût d’acquisition. Concluez sur la soutenabilité de la croissance.',
          corrige: R`<p>La marge brute mensuelle d’un client vaut \(${tx(Rv, 2)} \times ${tx(m, 2)} = ${tx(marge, 3)}\) euros, et sa durée de vie moyenne \(1/${tx(d, 4)} = ${tx(1 / d, 1)}\) mois. La valeur vie client s’établit donc à \(\mathit{LTV} = ${tx(marge, 3)} / ${tx(d, 4)} = ${tx(ltv, 0)}\) euros, soit un rapport de \(${tx(ratio, 2)}\) au coût d’acquisition, que la marge mensuelle permet de récupérer en \(${tx(recup, 1)}\) mois, attrition ignorée. ${ratio >= 3 ? 'La croissance est créatrice de valeur, sous réserve que les coûts fixes soient couverts.' : ratio >= 1 ? 'La croissance n’est que faiblement créatrice de valeur : chaque client rapporte à peine plus qu’il ne coûte, ce qui rend la croissance fragile.' : 'La croissance détruit de la valeur, puisque chaque client coûte plus qu’il ne rapporte.'} Ce calcul suppose de raisonner sur les clients actifs et non sur les comptes ouverts.</p>`,
          bareme: [['Calculs exacts (quatre grandeurs)', 1.5], ['Conclusion argumentée, distinction clients actifs et ouverts', 1]] },
        { pts: 2, texte: 'Calculez le revenu annuel d’interchange et le revenu annuel de placement des dépôts procurés par un client moyen, et leur part dans son revenu total. Que vous inspire cette structure de revenus ?',
          corrige: R`<p>Le revenu annuel d’interchange vaut \(${tx(S, 0)} \times 12 \times 0{,}2\,\% = ${tx(inter, 2)}\) euros, soit ${pct(partInter, 1)} du revenu annuel du client, qui s’élève à \(${tx(Rv * 12, 0)}\) euros. Le revenu du placement des dépôts vaut \(${tx(D, 0)} \times ${tx(rd, 4)} = ${tx(depot, 2)}\) euros, soit ${pct(partDep, 1)} de ce revenu. L’interchange, plafonné par le règlement (UE) 2015/751, pèse peu ; le revenu des dépôts dépend du niveau des taux d’intérêt et varie avec le cycle monétaire ; l’essentiel provient des abonnements et des services. L’élargissement de l’offre au financement et à l’épargne apparaît dès lors nécessaire pour stabiliser les revenus.</p>`,
          bareme: [['Calculs exacts', 1], ['Analyse : plafond d’interchange, sensibilité aux taux, diversification', 1]] },
        { pts: 2.5, texte: 'Présentez les avantages et les contraintes d’un agrément d’établissement de crédit pour Pilotis. Appuyez-vous sur des précédents récents.',
          corrige: '<p>L’agrément d’établissement de crédit permettrait à Pilotis de recevoir des dépôts couverts par la garantie des dépôts jusqu’à 100 000 euros par déposant, d’octroyer des crédits sans les limites propres aux établissements de paiement, de proposer des produits d’épargne et d’investissement, et de renforcer la confiance de sa clientèle afin de devenir sa banque principale. Il l’exposerait en contrepartie à des exigences de fonds propres, de liquidité, de gestion des risques et de gouvernance, à la supervision de l’ACPR et de la BCE, à un coût de conformité accru et à la nécessité de porter le risque de crédit à son bilan, ce qui suppose des capacités de scoring et le respect des règles applicables au crédit et à l’intelligence artificielle. Deux précédents récents l’illustrent : Qonto a obtenu un agrément d’établissement de crédit, effectif le 18 novembre 2026, et Revolut une licence bancaire française le 10 août 2026, en complément de sa licence lituanienne.</p>',
          bareme: [['Avantages identifiés', 1], ['Contraintes prudentielles et réglementaires', 1], ['Précédents exacts', 0.5]] },
        { pts: 2, texte: 'Comment Pilotis peut-elle utiliser l’open banking et les virements instantanés pour enrichir son offre et réduire la fraude ?',
          corrige: '<p>Le service d’information sur les comptes permettrait à Pilotis d’offrir à ses clients une vue consolidée de leur trésorerie, y compris pour les comptes détenus dans d’autres établissements, une prévision de trésorerie et des données utiles à l’analyse du risque de crédit. Le service d’initiation de paiement permettrait d’encaisser les factures par virement, solution moins coûteuse que la carte pour les montants élevés. Le règlement (UE) 2024/886 impose par ailleurs l’émission et la réception des virements instantanés dans la zone euro au prix du virement classique, ainsi que la vérification gratuite du bénéficiaire depuis le 9 octobre 2025, mécanisme particulièrement utile contre la fraude au faux fournisseur, fréquente chez les petites entreprises.</p>',
          bareme: [['Usages de l’agrégation et de l’initiation', 1], ['Virements instantanés et vérification du bénéficiaire', 1]] },
        { pts: 1, texte: 'Pilotis est-elle une innovation disruptive au sens de Christensen ? Justifiez brièvement.',
          corrige: '<p>Pilotis a pris pied auprès d’une clientèle mal servie, les indépendants et les très petites entreprises, avec une offre simple et peu coûteuse, avant de monter en gamme vers les outils de gestion puis le financement. Cette trajectoire se rapproche du schéma de la disruption par le bas de marché décrit par Christensen ; la qualification doit cependant être nuancée si l’offre vise surtout des clients déjà bancarisés, au titre d’un compte secondaire.</p>',
          bareme: [['Application rigoureuse de la définition', 1]] }
      ];
      return { contexte, questions };
    }
  });

  /* ---------- Cas B : scoring de crédit ---------- */
  CAS.push({
    id: 'B', titre: 'Banque Rivages : un modèle de scoring pour le crédit à la consommation', chapitres: '3, 4',
    construire(alea) {
      const N = alea.pas(20, 80, 5) * 1000, pi = alea.pas(0.03, 0.08, 0.005), t1 = alea.pas(0.7, 0.85, 0.01), f1 = alea.pas(0.15, 0.3, 0.01), t2 = alea.pas(0.5, 0.65, 0.01), f2 = alea.pas(0.05, 0.12, 0.01);
      const ead = alea.pas(4000, 15000, 500), lgd = alea.pas(0.4, 0.7, 0.05), mg = alea.pas(300, 900, 10);
      const Nd = N * pi, Ng = N - Nd, VP = t1 * Nd, FN = Nd - VP, FP = f1 * Ng, VN = Ng - FP;
      const precision = VP / (VP + FP), acc = (VP + VN) / N, accAll = Ng / N;
      const pd = alea.pas(0.02, 0.12, 0.005), el = pd * lgd * ead, ps = mg / (mg + lgd * ead);
      const cout = (t, f) => (1 - t) * Nd * lgd * ead + f * Ng * mg, c1 = cout(t1, f1), c2 = cout(t2, f2);
      const contexte = `<p>La banque fictive Rivages reçoit chaque année ${nb(N, 0)} demandes de crédit à la consommation. Son taux de défaut historique est de ${pct(pi, 1)}. Elle a développé un modèle d’apprentissage automatique à partir de données internes et de flux bancaires agrégés avec le consentement des clients, et envisage de l’utiliser pour décider automatiquement de l’octroi.</p>` +
        tableau('Annexe B1. Deux seuils de décision envisagés', ['Seuil', 'Part des défaillants refusés (sensibilité)', 'Part des bons dossiers refusés'], [['Seuil 1', pct(t1, 0), pct(f1, 0)], ['Seuil 2', pct(t2, 0), pct(f2, 0)]]) +
        tableau('Annexe B2. Paramètres économiques moyens', ['Paramètre', 'Valeur'], [['Exposition au moment du défaut', eur(ead)], ['Perte en cas de défaut', pct(lgd, 0)], ['Marge actualisée d’un crédit remboursé', eur(mg)]]);
      const questions = [
        { pts: 2.5, texte: 'Établissez la matrice de confusion annuelle au seuil 1. Calculez la précision des refus et l’exactitude globale, et comparez cette dernière à celle d’une règle qui accepterait tous les dossiers. Que concluez-vous ?',
          corrige: R`<p>L’échantillon annuel compte \(${tx(Nd, 0)}\) défaillants et \(${tx(Ng, 0)}\) bons dossiers. Au seuil 1, le modèle refuse \(${tx(VP, 0)}\) défaillants et en accepte \(${tx(FN, 0)}\) ; il refuse \(${tx(FP, 0)}\) bons dossiers et en accepte \(${tx(VN, 0)}\). La précision des refus vaut \(${tx(VP, 0)}/(${tx(VP, 0)} + ${tx(FP, 0)}) = ${txp(precision, 1)}\), et l’exactitude globale \(${txp(acc, 1)}\), contre \(${txp(accAll, 1)}\) pour une règle qui accepterait tous les dossiers. L’exactitude est donc trompeuse lorsque les défauts sont rares : la comparaison des seuils doit reposer sur les coûts respectifs des deux types d’erreurs.</p>`,
          bareme: [['Matrice exacte', 1], ['Précision et exactitude exactes', 0.75], ['Conclusion sur l’exactitude', 0.75]] },
        { pts: 2, texte: `Un demandeur a une probabilité de défaut estimée à ${pct(pd, 1)}. Calculez sa perte attendue. Déterminez la probabilité de défaut au-delà de laquelle la banque a intérêt à refuser un crédit, et dites si ce dossier doit être accepté.`,
          corrige: R`<p>La perte attendue sur ce dossier vaut \(\text{PD} \times \text{LGD} \times \text{EAD} = ${tx(pd, 3)} \times ${tx(lgd, 2)} \times ${tx(ead, 0)} = ${tx(el, 2)}\) euros. La banque a intérêt à refuser un crédit lorsque la perte espérée excède la marge espérée, c’est-à-dire lorsque la probabilité de défaut dépasse \(p^\ast = \tfrac{${tx(mg, 0)}}{${tx(mg, 0)} + ${tx(lgd * ead, 0)}} = ${txp(ps, 2)}\). Le dossier doit donc être ${pd > ps ? 'refusé' : 'accepté'}.</p>`,
          bareme: [['Perte attendue exacte', 0.75], ['Seuil : raisonnement et calcul', 1], ['Décision cohérente', 0.25]] },
        { pts: 2, texte: 'Calculez le coût annuel des erreurs (pertes sur défaillants acceptés et marges perdues sur bons dossiers refusés) pour chacun des deux seuils. Lequel recommandez-vous ?',
          corrige: R`<p>Au seuil 1, le coût annuel des erreurs s’élève à \(${tx(FN, 0)} \times ${tx(lgd * ead, 0)} + ${tx(FP, 0)} \times ${tx(mg, 0)} = ${tx(c1, 0)}\) euros ; au seuil 2, il s’élève à \(${tx((1 - t2) * Nd, 0)} \times ${tx(lgd * ead, 0)} + ${tx(f2 * Ng, 0)} \times ${tx(mg, 0)} = ${tx(c2, 0)}\) euros. Le seuil ${c1 < c2 ? '1' : '2'}, le moins coûteux, est à recommander, sous réserve de la stabilité du modèle et de l’appétit pour le risque de la banque.</p>`,
          bareme: [['Coûts exacts', 1.5], ['Recommandation justifiée', 0.5]] },
        { pts: 2.5, texte: 'Analysez le cadre juridique de l’utilisation de ce modèle pour décider automatiquement de l’octroi, en précisant les dates d’application et les obligations concrètes de Rivages.',
          corrige: '<p>Au regard du règlement sur l’intelligence artificielle, l’évaluation de la solvabilité des personnes physiques constitue un système à haut risque de l’annexe III, dont les obligations s’appliqueront le 2 décembre 2027 depuis le report décidé par le règlement (UE) 2026/1744 : gestion des risques, qualité et gouvernance des données, documentation, journalisation, information, contrôle humain, exactitude et robustesse. Au regard du RGPD, l’article 22, tel qu’interprété par l’arrêt SCHUFA du 7 décembre 2023, n’autorise la décision automatisée que dans les cas prévus et l’assortit de garanties : intervention humaine, expression du point de vue et contestation. La banque doit en outre conduire une analyse d’impact et fournir une explication intelligible, conformément à l’arrêt Dun &amp; Bradstreet du 27 février 2025. La directive (UE) 2023/2225, applicable depuis le 20 novembre 2026, ouvre enfin le droit d’obtenir une intervention humaine, une explication et un réexamen. Les orientations de l’Autorité bancaire européenne sur l’octroi et le suivi des prêts s’appliquent également, et l’utilisation de flux bancaires agrégés exige une base légale, le consentement du client et le respect du principe de minimisation.</p>',
          bareme: [['Règlement sur l’IA et calendrier', 1], ['RGPD et jurisprudence', 1], ['Directive crédit aux consommateurs et obligations concrètes', 0.5]] },
        { pts: 1, texte: 'Comment Rivages peut-elle contrôler l’équité de son modèle ?',
          corrige: '<p>La banque peut mesurer, pour chaque groupe, les taux de refus et les taux d’erreur, afin d’apprécier la parité démographique et l’égalité des chances, et vérifier la calibration du modèle dans chaque groupe. Elle doit aussi rechercher les variables susceptibles de servir d’approximation à des caractéristiques protégées, documenter le critère d’équité retenu en sachant que ces critères ne peuvent être satisfaits simultanément (Kleinberg et al., 2017), et organiser une revue périodique ainsi qu’un contrôle humain.</p>',
          bareme: [['Mesures concrètes et conscience de l’arbitrage entre critères', 1]] }
      ];
      return { contexte, questions };
    }
  });

  /* ---------- Cas C : direction financière d'ETI ---------- */
  CAS.push({
    id: 'C', titre: 'Groupe Ardoise : reporting augmenté et facture électronique', chapitres: '1, 5',
    construire(alea) {
      const noms = ['Gamme essentielle', 'Gamme confort', 'Gamme premium'];
      const pb = [alea.pas(20, 50, 1), alea.pas(70, 120, 1), alea.pas(180, 300, 1)], qb = [alea.pas(1500, 2500, 50), alea.pas(700, 1300, 50), alea.pas(250, 600, 50)];
      const hausse = alea.pas(0.03, 0.08, 0.01), rupt = alea.pas(0.15, 0.3, 0.01);
      const qr = [Math.round(qb[0] * alea.unif(1.0, 1.2) / 10) * 10, Math.round(qb[1] * (1 - rupt) / 10) * 10, Math.round(qb[2] * alea.unif(0.92, 1.05) / 10) * 10];
      const pr = [pb[0], pb[1], arrondi(pb[2] * (1 + hausse), 0)];
      const Qb = somme(qb), Qr = somme(qr), CAb = somme(qb.map((q, i) => q * pb[i])), CAr = somme(qr.map((q, i) => q * pr[i])), s = qb.map((q) => q / Qb), pbar = CAb / Qb;
      const Ep = somme(qr.map((q, i) => (pr[i] - pb[i]) * q)), Ev = (Qr - Qb) * pbar, Em = somme(qr.map((q, i) => (q - s[i] * Qr) * pb[i]));
      const faux = Math.round(Ep * alea.choix([1.5, 2, 0.5]));
      const CA = alea.pas(80, 400, 5), dso = alea.pas(50, 70, 1), dd = alea.pas(4, 10, 1), r = alea.pas(0.035, 0.06, 0.005);
      const dB = CA * 1e6 * 1.2 / 365 * dd, gf = dB * r;
      const T = alea.pas(8, 12, 1), fa = alea.pas(0.35, 0.55, 0.05), sa = 10, fb = alea.pas(0.15, 0.25, 0.05), sb = alea.choix([2, 3]);
      const fc = 1 - fa - fb, Tn = T * (fc + fa / sa + fb / sb), Am = 1 / fc;
      const contexte = `<p>Le groupe fictif Ardoise, entreprise de taille intermédiaire fabriquant du mobilier, réalise un chiffre d’affaires annuel hors taxes de ${nb(CA, 0)} millions d’euros (TVA de 20 % sur toutes ses ventes, entre entreprises). Sa direction financière veut automatiser son reporting mensuel, utiliser un assistant d’IA générative pour rédiger les commentaires de gestion et tirer parti de la réforme de la facturation électronique.</p>` +
        tableau('Annexe C1. Chiffre d’affaires du mois, budget et réalisé', ['Gamme', 'Quantité budgétée', 'Prix budgété (€)', 'Quantité réalisée', 'Prix réalisé (€)'], noms.map((n, i) => [n, nb(qb[i], 0), nb(pb[i], 0), nb(qr[i], 0), nb(pr[i], 0)])) +
        `<p><b>Annexe C2. Faits opérationnels validés par les responsables.</b> (1) Hausse tarifaire de ${pct(hausse, 0)} sur la gamme premium au 1<sup>er</sup> du mois. (2) Rupture d’approvisionnement d’un composant ayant réduit d’environ ${pct(rupt, 0)} les livraisons de la gamme confort.</p>` +
        `<p><b>Annexe C3. Commentaire produit par l’assistant d’IA générative à partir d’une requête sommaire.</b></p><blockquote class="commentaire-ia">« Le chiffre d’affaires du mois s’établit à ${eur(CAr)}, en ${CAr >= CAb ? 'hausse' : 'baisse'} de ${eur(Math.abs(CAr - CAb))} par rapport au budget. L’effet prix est de ${eur(faux)}, porté par la hausse tarifaire de la gamme premium. La progression des volumes de la gamme essentielle s’explique par le succès de la campagne promotionnelle lancée en début de mois. La situation est globalement conforme aux attentes. »</blockquote>` +
        tableau('Annexe C4. Clôture mensuelle', ['Élément', 'Valeur'], [['Durée actuelle', T + ' jours ouvrés'], ['Part du temps automatisable (accélération ×' + sa + ')', pct(fa, 0)], ['Part du temps augmentable par l’IA générative (accélération ×' + sb + ')', pct(fb, 0)]]) +
        `<p class="note">Délai moyen actuel de paiement des clients : ${dso} jours ; réduction attendue grâce à la facture électronique : ${dd} jours ; coût de financement du besoin en fonds de roulement : ${pct(r, 1)}.</p>`;
      const questions = [
        { pts: 3, texte: 'Décomposez l’écart de chiffre d’affaires en écarts sur prix, sur volume et sur mix (prix moyen budgété calculé avec la composition budgétée). Vérifiez que leur somme égale l’écart total.',
          corrige: R`<p>Le chiffre d’affaires budgété s’élève à \(CA^b = ${tx(CAb, 0)}\) euros et le chiffre d’affaires réalisé à \(CA^r = ${tx(CAr, 0)}\) euros, soit un écart de \(${tx(CAr - CAb, 0)}\) euros. Les quantités totales valent \(Q^b = ${tx(Qb, 0)}\) et \(Q^r = ${tx(Qr, 0)}\), et le prix moyen budgété \(\bar p^b = ${tx(pbar, 4)}\) euros. L’écart sur prix, \(\sum (p^r - p^b) q^r\), vaut \(${tx(Ep, 0)}\) euros ; l’écart sur volume, \((Q^r - Q^b)\bar p^b\), vaut \(${tx(Ev, 0)}\) euros ; l’écart sur mix, \(\sum (q^r - s^b Q^r) p^b\), vaut \(${tx(Em, 0)}\) euros. Leur somme, \(${tx(Ep + Ev + Em, 0)}\) euros, est bien égale à l’écart total.</p>`,
          bareme: [['Écart sur prix exact', 0.75], ['Écart sur volume exact', 0.75], ['Écart sur mix exact', 1], ['Vérification', 0.5]] },
        { pts: 2.5, texte: 'Relevez de manière précise les défauts du commentaire de l’annexe C3. Rédigez la requête que vous auriez dû adresser à l’assistant.',
          corrige: `<p>Le commentaire présente quatre défauts. Il comporte d’abord un chiffre erroné, puisque l’effet prix vaut ${eur(Ep)} et non ${eur(faux)}. Il invente ensuite une cause, aucune campagne promotionnelle ne figurant parmi les faits validés. Il omet en outre l’effet de mix, qui s’élève à ${eur(Em)}, ainsi que la rupture d’approvisionnement de la gamme confort. Sa conclusion, enfin, n’est pas étayée. La requête aurait dû préciser le rôle de l’assistant et le destinataire du commentaire, fournir le tableau d’écarts calculé et les seuls faits validés comme causes autorisées, interdire tout recalcul et toute cause non fournie, exiger le signalement des écarts inexpliqués et fixer le format, la longueur et les questions à poser aux responsables opérationnels.</p>`,
          bareme: [['Chiffre erroné identifié', 0.5], ['Cause inventée identifiée', 0.5], ['Omissions identifiées', 0.5], ['Requête ancrée et complète', 1]] },
        { pts: 2, texte: 'Quelles sont les obligations d’Ardoise au titre de la réforme de la facture électronique, et depuis quand ? Chiffrez la trésorerie libérée et l’économie annuelle de frais financiers attendues.',
          corrige: R`<p>En tant qu’entreprise de taille intermédiaire, Ardoise est tenue depuis le 1<sup>er</sup> septembre 2026 de recevoir et d’émettre des factures électroniques et de transmettre les données de transaction (e-reporting) par l’intermédiaire d’une plateforme agréée ; les petites et moyennes entreprises ne seront tenues d’émettre qu’à compter du 1<sup>er</sup> septembre 2027. La réduction du délai de paiement libère une trésorerie de \(${tx(CA * 1e6, 0)} \times 1{,}2 / 365 \times ${dd} = ${tx(dB, 0)}\) euros, gain ponctuel qui procure une économie annuelle de frais financiers de \(${tx(dB, 0)} \times ${tx(r, 3)} = ${tx(gf, 0)}\) euros. Au niveau européen, la directive (UE) 2025/516 étendra la facture électronique aux opérations intracommunautaires à compter du 1<sup>er</sup> juillet 2030.</p>`,
          bareme: [['Obligations et dates exactes', 1], ['Calculs exacts et distinction gain ponctuel et annuel', 1]] },
        { pts: 1.5, texte: 'Calculez la nouvelle durée de la clôture et la durée minimale théorique si les tâches automatisables et augmentables devenaient instantanées. Que recommandez-vous ?',
          corrige: R`<p>La nouvelle durée de la clôture vaut \(${T} \times (${tx(fc, 2)} + ${tx(fa, 2)}/${sa} + ${tx(fb, 2)}/${sb}) = ${tx(Tn, 2)}\) jours. Si les tâches automatisables et augmentables devenaient instantanées, la clôture durerait encore \(${T} \times ${tx(fc, 2)} = ${tx(T * fc, 2)}\) jours, ce qui plafonne l’accélération à \(${tx(Am, 2)}\). Il convient donc de transformer les tâches de validation, au moyen de contrôles en continu, de seuils de matérialité et de délégations, car elles deviennent le goulet d’étranglement.</p>`,
          bareme: [['Calculs exacts', 1], ['Recommandation', 0.5]] },
        { pts: 1, texte: 'Quelles conditions de qualité et de gouvernance des données faut-il réunir pour que le reporting automatisé soit fiable ?',
          corrige: '<p>La fiabilité du reporting automatisé suppose un référentiel unique des données de base, produits et clients ; des règles de contrôle portant sur l’équilibre des balances, la concordance entre comptabilité générale et analytique et les variations anormales ; la traçabilité des transformations des données ; la désignation de propriétaires métier ; et des indicateurs de qualité, tels que la complétude, la validité, l’unicité et l’actualité, assortis de seuils d’alerte.</p>',
          bareme: [['Conditions pertinentes et précises', 1]] }
      ];
      return { contexte, questions };
    }
  });

  /* ---------- Cas D : mission d'audit ---------- */
  CAS.push({
    id: 'D', titre: 'Cabinet Ligne Claire : une mission d’audit augmentée', chapitres: '4, 5',
    construire(alea) {
      const P = alea.pas(150, 400, 10), C = Math.round(P * alea.unif(0.75, 0.95)), E = Math.round(C / alea.unif(0.82, 0.97)), H = E - C;
      const prec = C / E, rap = C / P, err = H / E, se = Math.sqrt(err * (1 - err) / E), bs = err + 1.96 * se;
      const pt = alea.choix([0.02, 0.03, 0.04, 0.05]), conf = alea.choix([0.9, 0.95]), n = Math.ceil(Math.log(1 - conf) / Math.log(1 - pt));
      const Nf = alea.pas(20000, 120000, 1000), p1 = Math.log10(2), obs = Math.round(Nf * (p1 + alea.unif(-0.012, 0.012)));
      const exp1 = Nf * p1, z = (obs - exp1) / Math.sqrt(Nf * p1 * (1 - p1));
      const contexte = `<p>Le cabinet fictif Ligne Claire audite les comptes d’une société de distribution. Il teste un outil d’IA générative d’extraction des clauses des baux commerciaux du client et souhaite exploiter le fichier des écritures comptables pour tester l’ensemble des écritures.</p>` +
        tableau('Annexe D1. Test de l’outil d’extraction sur un échantillon de baux revus intégralement', ['Élément', 'Nombre'], [['Clauses pertinentes réellement présentes', nb(P, 0)], ['Clauses extraites par l’outil', nb(E, 0)], ['dont clauses exactes', nb(C, 0)], ['dont clauses erronées ou inexistantes', nb(H, 0)]]) +
        `<p><b>Annexe D2.</b> Pour tester le contrôle d’approbation des factures fournisseurs, l’équipe retient un taux de défaillance tolérable de ${pct(pt, 0)} et un niveau de confiance de ${pct(conf, 0)}, sans anomalie attendue.</p>` +
        `<p><b>Annexe D3.</b> Le fichier des écritures comptables compte ${nb(Nf, 0)} écritures de montant supérieur à 10 euros ; ${nb(obs, 0)} d’entre elles ont un montant dont le premier chiffre significatif est 1. Selon la loi de Benford, la proportion attendue est \\(\\log_{10} 2\\).</p>`;
      const questions = [
        { pts: 2.5, texte: 'Calculez la précision et le rappel de l’outil, ainsi que la borne supérieure de l’intervalle de confiance à 95 % de son taux d’extraction erronée. L’outil peut-il être utilisé sans revue humaine ?',
          corrige: R`<p>La précision de l’outil vaut \(${C}/${E} = ${txp(prec, 1)}\) et son rappel \(${C}/${P} = ${txp(rap, 1)}\). Le taux d’extraction erronée s’établit à \(${txp(err, 2)}\), avec une erreur type de \(${tx(se, 4)}\), de sorte que la borne supérieure de son intervalle de confiance à 95 % atteint \(${txp(bs, 2)}\). L’outil ne peut être utilisé sans revue humaine : les clauses inventées peuvent conduire à comptabiliser des options inexistantes, et les clauses manquées à omettre des engagements. Chaque clause extraite doit donc être confrontée à l’extrait cité, et un échantillon de baux doit être revu intégralement.</p>`,
          bareme: [['Précision et rappel exacts', 1], ['Intervalle de confiance exact', 0.75], ['Conclusion sur la revue humaine', 0.75]] },
        { pts: 2, texte: 'Déterminez la taille de l’échantillon nécessaire au test du contrôle d’approbation. Quelle alternative le fichier des écritures et les données du circuit de validation permettent-ils ?',
          corrige: R`<p>En l’absence d’anomalie attendue, la taille minimale de l’échantillon vaut \(n^\ast = \lceil \ln ${tx(1 - conf, 2)} / \ln ${tx(1 - pt, 2)} \rceil = ${n}\) factures, valeur proche de l’approximation \(${tx(-Math.log(1 - conf) / pt, 1)}\). Le fichier des écritures et les données du circuit de validation permettent une alternative : tester l’ensemble des factures payées afin d’identifier toutes celles qui l’ont été sans approbation conforme. L’effort se reporte alors sur la spécification de la règle de contrôle et sur l’investigation des exceptions.</p>`,
          bareme: [['Taille exacte', 1.25], ['Alternative exhaustive et ses conditions', 0.75]] },
        { pts: 2.5, texte: 'Comparez le nombre observé d’écritures commençant par 1 au nombre attendu selon la loi de Benford, au moyen d’une statistique de test normale. Interprétez avec prudence.',
          corrige: R`<p>L’effectif attendu d’écritures commençant par 1 vaut \(${tx(Nf, 0)} \times ${tx(p1, 4)} = ${tx(exp1, 1)}\), avec un écart-type \(\sqrt{N p (1 - p)} = ${tx(Math.sqrt(Nf * p1 * (1 - p1)), 2)}\). La statistique de test vaut donc \(z = ${tx(z, 2)}\). ${Math.abs(z) > 1.96 ? 'L’écart est significatif au seuil de 5 %.' : 'L’écart n’est pas significatif au seuil de 5 %.'} Cette conclusion appelle toutefois la prudence : sur de grands effectifs, de faibles écarts deviennent significatifs ; la loi de Benford ne s’applique qu’à des montants couvrant plusieurs ordres de grandeur et non contraints par des seuils d’approbation ou des prix fixes ; un écart oriente l’investigation, par l’analyse des deux premiers chiffres ou des montants situés juste sous les seuils, mais ne prouve pas une fraude.</p>`,
          bareme: [['Calculs exacts', 1.25], ['Interprétation statistique correcte', 0.5], ['Limites de la loi de Benford et suite à donner', 0.75]] },
        { pts: 2, texte: 'Quelles normes d’audit encadrent l’usage d’outils automatisés à la date de la mission, et quelles exigences de documentation et de confidentialité s’imposent ?',
          corrige: '<p>La norme internationale d’audit 240 révisée, relative à la fraude et publiée en juillet 2025, s’applique aux audits des périodes ouvertes à compter du 15 décembre 2026 et traite notamment des outils et techniques automatisés. Les projets de révision des normes 330, 500 et 520, soumis à consultation jusqu’au 15 décembre 2026, ne sont pas applicables. La documentation doit consigner les requêtes, la version de l’outil, les sorties obtenues et les vérifications effectuées, de manière qu’un auditeur expérimenté puisse comprendre et refaire le travail. Le secret professionnel exclut enfin le recours aux outils grand public et impose un environnement sécurisé.</p>',
          bareme: [['Normes et dates exactes, statut des projets', 1], ['Documentation et confidentialité', 1]] },
        { pts: 1, texte: 'En quoi le jugement professionnel de l’auditeur reste-t-il indispensable ?',
          corrige: '<p>Le jugement professionnel reste indispensable pour spécifier les règles et les seuils de contrôle, apprécier la matérialité, investiguer les exceptions et évaluer la fiabilité des outils et des données ; la responsabilité de l’opinion, enfin, ne se délègue pas.</p>',
          bareme: [['Arguments précis', 1]] }
      ];
      return { contexte, questions };
    }
  });

  /* ---------- Cas E : business case d'un agent d'IA ---------- */
  CAS.push({
    id: 'E', titre: 'Mutuelle Horizon : un agent d’IA pour les réclamations', chapitres: '3, 6',
    construire(alea) {
      let I, G, C, rr, a1, F, v, k = 0;
      do { k++; I = alea.pas(400, 1200, 10); G = alea.pas(250, 600, 10); C = alea.pas(40, 150, 5); rr = alea.choix([0.08, 0.1, 0.12]); a1 = alea.choix([0.3, 0.4, 0.5]); F = [a1, 0.7, 0.9, 1, 1].map((a) => a * G - C); v = van(I, F, rr); } while (v < 0.05 * I && k < 300);
      const t = tri(I, F), act = F.map((f, i) => f / Math.pow(1 + rr, i + 1));
      let cum = -I, dra = NaN; for (let i = 0; i < 5; i++) { const av = cum; cum += act[i]; if (isNaN(dra) && cum >= 0) dra = i + (-av) / act[i]; }
      const pr = [0.25, 0.5, 0.25], V = [-alea.pas(150, 450, 10), arrondi(v, 0), arrondi(v + alea.pas(200, 600, 10), 0)];
      const E = somme(V.map((x, i) => x * pr[i])), pl = somme(V.map((x, i) => (x < 0 ? pr[i] : 0))), evpi = somme(V.map((x, i) => Math.max(x, 0) * pr[i])) - Math.max(E, 0);
      const Vb = alea.pas(800, 1500, 10), u = alea.pas(1.3, 1.7, 0.05), d = alea.pas(0.5, 0.75, 0.05), rf = 0.03, K = Math.round(Vb * alea.unif(0.95, 1.1) / 10) * 10, P = alea.pas(30, 100, 5);
      const q = (1 + rf - d) / (u - d), Copt = (q * Math.max(u * Vb - K, 0) + (1 - q) * Math.max(d * Vb - K, 0)) / (1 + rf), flex = Copt - P - Math.max(Vb - K, 0);
      const contexte = `<p>La mutuelle fictive Horizon reçoit chaque année plusieurs dizaines de milliers de réclamations écrites. Elle envisage un agent d’IA générative qui qualifie chaque réclamation, propose une réponse au gestionnaire et lui présente les pièces utiles, à partir d’un grand modèle de langage hébergé par un prestataire d’informatique en nuage. Les montants sont en milliers d’euros.</p>` +
        tableau('Annexe E1. Hypothèses du scénario central', ['Hypothèse', 'Valeur'], [['Investissement initial (intégration, données, formation, conformité)', nb(I, 0)], ['Économie annuelle en régime de croisière', nb(G, 0)], ['Montée en charge', pct(a1, 0) + ', 70 %, 90 %, 100 %, 100 %'], ['Coûts annuels (abonnement, supervision, gouvernance)', nb(C, 0)], ['Horizon, taux d’actualisation', '5 ans, ' + pct(rr, 0)]]) +
        tableau('Annexe E2. Scénarios', ['Scénario', 'Probabilité', 'Valeur actuelle nette'], [['Pessimiste', '25 %', nb(V[0], 0)], ['Central', '50 %', nb(V[1], 0)], ['Optimiste', '25 %', nb(V[2], 0)]]) +
        `<p><b>Annexe E3. Pilote.</b> Un déploiement général coûterait ${nb(K, 0)} pour une valeur actuelle des gains de ${nb(Vb, 0)}. Un pilote d’un an coûtant ${nb(P, 0)} permettrait de savoir si cette valeur sera de ${nb(u * Vb, 0)} (facteur ${nb(u, 2)}) ou de ${nb(d * Vb, 0)} (facteur ${nb(d, 2)}), l’investissement de ${nb(K, 0)} étant alors payé dans un an. Taux sans risque : 3 %.</p>`;
      const questions = [
        { pts: 3, texte: 'Calculez la valeur actuelle nette, le taux de rentabilité interne et le délai de récupération actualisé du scénario central (annexe E1). Commentez l’effet de la montée en charge.',
          corrige: R`<p>Les flux nets des cinq années s’établissent respectivement à ${F.map((f) => nb(f, 1)).join(' ; ')} milliers d’euros. La valeur actuelle nette vaut \(${tx(v, 1)}\) milliers d’euros, le taux de rentabilité interne \(${txp(t, 1)}\) et le délai de récupération actualisé \(${tx(dra, 2)}\) ans. Si le gain de croisière était atteint dès la première année, la valeur actuelle nette s’élèverait à \(${tx(van(I, [1, 1, 1, 1, 1].map((a) => a * G - C), rr), 1)}\) milliers d’euros : la vitesse d’appropriation de l’outil compte autant que le gain de croisière, conformément à la courbe en J et au rôle des investissements complémentaires.</p>`,
          bareme: [['VAN exacte', 1], ['TRI exact', 0.75], ['Délai de récupération exact', 0.75], ['Commentaire sur la montée en charge', 0.5]] },
        { pts: 2, texte: 'À partir de l’annexe E2, calculez l’espérance de la valeur actuelle nette, la probabilité de perte et la valeur espérée de l’information parfaite. Quel budget maximal accorderiez-vous à un pilote ?',
          corrige: R`<p>L’espérance de la valeur actuelle nette vaut \(${tx(E, 1)}\) milliers d’euros et la probabilité de perte \(${txp(pl, 0)}\). La valeur espérée de l’information parfaite s’établit à \(${tx(evpi, 1)}\) milliers d’euros : ce montant plafonne le budget d’un pilote qui révélerait parfaitement le scénario, un pilote imparfait valant moins.</p>`,
          bareme: [['Calculs exacts', 1.5], ['Interprétation du plafond', 0.5]] },
        { pts: 2, texte: 'Évaluez par le modèle binomial la stratégie avec pilote de l’annexe E3 et comparez-la à la meilleure décision immédiate. Recommandez-vous le pilote ?',
          corrige: R`<p>La probabilité neutre au risque vaut \(q = (1{,}03 - ${tx(d, 2)})/(${tx(u, 2)} - ${tx(d, 2)}) = ${tx(q, 4)}\), et la valeur du droit d’investir dans un an \(C = ${tx(Copt, 1)}\) milliers d’euros. La stratégie avec pilote vaut donc \(C - P = ${tx(Copt - P, 1)}\) milliers d’euros, contre \(\max(V - K, 0) = ${tx(Math.max(Vb - K, 0), 1)}\) pour la meilleure décision immédiate, soit une valeur de la flexibilité de \(${tx(flex, 1)}\) milliers d’euros. ${flex > 0 ? 'Le pilote est donc recommandé.' : 'Le pilote ne se justifie donc pas.'} Cette conclusion repose toutefois sur une hypothèse de réplication fragile pour un projet interne, et doit être confrontée à un arbre de décision fondé sur des probabilités subjectives.</p>`,
          bareme: [['Probabilité neutre au risque et valeur de l’option exactes', 1], ['Comparaison et recommandation', 0.5], ['Limite de la méthode', 0.5]] },
        { pts: 2, texte: 'Identifiez les exigences réglementaires et les risques à intégrer au business case.',
          corrige: '<p>Au regard du règlement sur l’intelligence artificielle, un agent de traitement des réclamations ne relève pas en principe de l’annexe III ; les obligations de transparence de l’article 50, applicables depuis le 2 août 2026, s’imposent toutefois s’il dialogue directement avec les adhérents, et une vigilance particulière s’impose si des décisions relatives aux prestations en découlent. Le RGPD s’applique également : les réclamations peuvent contenir des données de santé, qui relèvent des catégories particulières de données, ce qui exige une base légale appropriée, une analyse d’impact et le respect du principe de minimisation, ainsi que l’application de l’article 22 en cas de décision automatisée. DORA, applicable depuis le 17 janvier 2025, impose de gérer le risque lié au prestataire d’informatique en nuage au moyen de clauses contractuelles, d’un plan de sortie et de mesures de réversibilité. Les risques opérationnels, tels que les erreurs et inventions de l’outil, la dégradation des résultats hors de son champ de compétence, une adoption insuffisante et le coût de la supervision, doivent enfin figurer dans les coûts et dans les scénarios.</p>',
          bareme: [['Règlement sur l’IA correctement qualifié', 0.75], ['RGPD et données sensibles', 0.5], ['DORA et risque fournisseur', 0.5], ['Risques opérationnels chiffrés', 0.25]] },
        { pts: 1, texte: 'Proposez trois indicateurs de suivi des gains et une méthode pour les attribuer au projet.',
          corrige: '<p>Trois indicateurs peuvent être retenus : le taux d’adoption réel, le délai de traitement et le coût unitaire par réclamation, ainsi qu’un indicateur de qualité tel que la part des réponses corrigées, des réclamations réitérées ou la satisfaction des adhérents. L’attribution des gains au projet suppose une mesure avant et après le déploiement, la comparaison avec un périmètre témoin non équipé et une revue après mise en œuvre.</p>',
          bareme: [['Indicateurs et méthode d’attribution', 1]] }
      ];
      return { contexte, questions };
    }
  });

  /* ---------- Cas F : fraude aux virements instantanés ---------- */
  CAS.push({
    id: 'F', titre: 'Banque Sémaphore : la fraude aux virements instantanés', chapitres: '0, 2, 3, 4',
    construire(alea) {
      const N = alea.pas(200, 1500, 50) * 1000, pi = alea.choix([0.0005, 0.001, 0.0015, 0.002]), s = alea.pas(0.8, 0.95, 0.01), c = alea.pas(0.985, 0.998, 0.001);
      const cap = alea.pas(40, 90, 5), jours = 21, cAl = alea.pas(8, 25, 1), mont = alea.pas(2000, 15000, 500), recup = alea.pas(0.1, 0.4, 0.05);
      const al = N * (s * pi + (1 - c) * (1 - pi)), vp = N * s * pi, vpp = vp / al, etp = al / (cap * jours), coutAl = al * cAl, evite = vp * mont * (1 - recup), net = evite - coutAl;
      const paires = [['SARL DUPONT BATIMENT', 'SARL DUPOND BATIMENTS'], ['MARTIN CONSEIL SAS', 'MARTIN CONSEILS SA'], ['TRANSPORTS LEROY', 'TRANSPORT LEROI'], ['ATELIER MOREAU', 'ATELIERS MOREAUX'], ['BOULANGERIE PETIT', 'BOULANGERIE PETITE']];
      const [a, b] = alea.choix(paires), dl = levenshtein(a, b), sim = 1 - dl / Math.max(a.length, b.length);
      const contexte = `<p>La banque fictive Sémaphore exécute ${nb(N, 0)} virements instantanés par mois pour ses clients entreprises. La fraude au faux fournisseur et au faux conseiller y représente une proportion de ${pct(pi, 2)}. Son modèle de détection a une sensibilité de ${pct(s, 0)} et une spécificité de ${pct(c, 1)}.</p>` +
        tableau('Annexe F1. Données opérationnelles', ['Élément', 'Valeur'], [['Alertes traitées par analyste et par jour', nb(cap, 0)], ['Jours ouvrés par mois', String(jours)], ['Coût complet de traitement d’une alerte', eur(cAl)], ['Montant moyen d’un virement frauduleux', eur(mont)], ['Part des fonds frauduleux récupérés sans détection préalable', pct(recup, 0)]]) +
        `<p><b>Annexe F2.</b> Lors de la vérification du bénéficiaire, le nom saisi par le payeur est « ${a} » et le titulaire du compte destinataire est « ${b} ». La banque utilise une similarité égale à 1 moins la distance de Levenshtein divisée par la longueur de la plus longue des deux chaînes.</p>`;
      const questions = [
        { pts: 2.5, texte: 'Calculez le nombre mensuel d’alertes, la part d’entre elles qui correspond à une fraude et le nombre d’analystes en équivalent temps plein nécessaire. Expliquez le résultat.',
          corrige: R`<p>Le nombre mensuel d’alertes vaut \(${tx(N, 0)} \times (${tx(s, 2)} \times ${tx(pi, 4)} + ${tx(1 - c, 3)} \times ${tx(1 - pi, 4)}) = ${tx(al, 0)}\), dont \(${tx(vp, 0)}\) correspondent à des fraudes. La valeur prédictive positive s’établit donc à \(${txp(vpp, 2)}\), et le traitement des alertes requiert \(${tx(al, 0)} / (${cap} \times ${jours}) = ${tx(etp, 1)}\) analystes en équivalent temps plein. La fraude étant rare, les fausses alertes, proportionnelles à la masse des opérations légitimes, sont largement majoritaires : le dimensionnement des équipes doit tenir compte de ce phénomène, faute de quoi il commet l’erreur du taux de base.</p>`,
          bareme: [['Calculs exacts', 1.75], ['Explication par le taux de base', 0.75]] },
        { pts: 2, texte: 'Comparez le coût mensuel de traitement des alertes aux pertes évitées. Comment le choix du seuil d’alerte devrait-il être raisonné ?',
          corrige: R`<p>Le traitement des alertes coûte \(${tx(al, 0)} \times ${tx(cAl, 0)} = ${tx(coutAl, 0)}\) euros par mois, tandis que les pertes évitées s’élèvent à \(${tx(vp, 0)} \times ${tx(mont, 0)} \times (1 - ${tx(recup, 2)}) = ${tx(evite, 0)}\) euros, soit un solde de \(${tx(net, 0)}\) euros. Le seuil d’alerte doit être fixé de sorte que le coût d’une alerte supplémentaire égale la perte évitée qu’elle permet en espérance, selon un raisonnement à la marge sur la courbe ROC sous coûts asymétriques, qui intègre aussi la gêne causée aux clients par les blocages et la capacité des équipes.</p>`,
          bareme: [['Calculs exacts', 1], ['Raisonnement marginal sur le seuil', 1]] },
        { pts: 2, texte: 'Présentez le cadre réglementaire applicable aux virements instantanés et à la lutte contre ce type de fraude.',
          corrige: '<p>Le règlement (UE) 2024/886 impose, dans la zone euro, la réception des virements instantanés depuis le 9 janvier 2025 et leur émission depuis le 9 octobre 2025 au prix du virement classique, ainsi que la vérification gratuite du bénéficiaire avant l’autorisation du virement depuis cette même date. L’authentification forte du payeur relève de la deuxième directive sur les services de paiement et du règlement délégué (UE) 2018/389. La réforme des services de paiement, qui a fait l’objet d’un accord provisoire le 27 novembre 2025 et dont l’adoption formelle est en cours, devrait renforcer le partage d’informations sur la fraude et la responsabilité des prestataires dans certains cas d’usurpation. Les obligations de lutte contre le blanchiment issues du paquet de 2024 complètent ce cadre, le règlement (UE) 2024/1624 s’appliquant à compter du 10 juillet 2027.</p>',
          bareme: [['Règlement 2024/886 et dates', 1], ['Authentification forte', 0.5], ['Réforme en cours et lutte anti-blanchiment', 0.5]] },
        { pts: 2, texte: 'Calculez la distance de Levenshtein et la similarité entre les deux noms de l’annexe F2. Quel résultat la banque devrait-elle communiquer au payeur ?',
          corrige: R`<p>La distance de Levenshtein, nombre minimal d’insertions, de suppressions ou de substitutions nécessaires pour passer d’un nom à l’autre, vaut \(d = ${dl}\). Les deux chaînes comptant respectivement ${a.length} et ${b.length} caractères, la similarité s’établit à \(1 - ${dl}/${Math.max(a.length, b.length)} = ${tx(sim, 3)}\). Une similarité élevée mais imparfaite appelle une réponse de concordance partielle : la banque indique au payeur le nom du titulaire du compte et le laisse décider en connaissance de cause. Le seuil de similarité doit être calibré de manière à limiter à la fois les faux rejets, dus aux variantes d’écriture, et les usurpations par des noms voisins.</p>`,
          bareme: [['Distance exacte', 1], ['Similarité et décision', 1]] },
        { pts: 1.5, texte: 'Quels risques éthiques et d’explicabilité le modèle de détection présente-t-il, et comment les maîtriser ?',
          corrige: '<p>Le modèle peut provoquer des blocages injustifiés concentrés sur certaines catégories de clients, demeurer opaque pour le client comme pour le conseiller et se dégrader à mesure que les fraudeurs adaptent leurs méthodes. La banque peut maîtriser ces risques en mesurant les taux d’alerte et d’erreur par segment de clientèle, en fournissant aux analystes des explications locales, en soumettant tout blocage prolongé à un contrôle humain, en surveillant la stabilité du modèle et en tenant une documentation conforme aux attentes du superviseur.</p>',
          bareme: [['Risques identifiés', 0.75], ['Mesures de maîtrise', 0.75]] }
      ];
      return { contexte, questions };
    }
  });

  /* ======================================================================
     MOTEUR DE LA PAGE
     ====================================================================== */
  FA.EXAMEN = { QUESTIONS, CAS };
  const total = (l) => l.reduce((s, x) => s + x.pts, 0);

  function composer(graine, qChoisie, casChoisi) {
    const sel = FA.creerAlea(graine);
    const qi = qChoisie !== '' ? QUESTIONS.findIndex((q) => q.id === qChoisie) : Math.floor(sel.u() * QUESTIONS.length);
    const ci = casChoisi !== '' ? CAS.findIndex((c) => c.id === casChoisi) : Math.floor(sel.u() * CAS.length);
    const Q = QUESTIONS[qi], C = CAS[ci];
    return { Q, C, q: Q.construire(FA.creerAlea(graine * 7 + 1)), c: C.construire(FA.creerAlea(graine * 13 + 5)) };
  }

  function rendre(zone, graine, qChoisie, casChoisi) {
    const { Q, C, q, c } = composer(graine, qChoisie, casChoisi);
    const pts = total(c.questions);
    let h = '<div class="examen-sujet">';
    h += '<div class="examen-entete"><p class="examen-ref">Sujet n° ' + graine + ' · question ' + Q.id + ' · cas ' + C.id + '</p>' +
      '<p>Examen d’entraînement, livre fermé, d’une durée de deux heures. La question de cours et l’étude de cas sont notées chacune sur dix points. Les entreprises et les montants de l’étude de cas sont fictifs.</p></div>';
    h += '<h2 class="examen-partie">Partie 1. Question de cours <span>10 points</span></h2><p class="examen-q-titre">' + Q.titre + '</p>' + q.enonce;
    h += '<h2 class="examen-partie">Partie 2. Étude de cas <span>' + nb(pts, 0) + ' points</span></h2><p class="examen-q-titre">' + C.titre + '</p>' + c.contexte;
    h += '<ol class="examen-questions">' + c.questions.map((x) => '<li><p>' + x.texte + ' <span class="examen-pts">(' + nb(x.pts, x.pts % 1 ? 1 : 0) + ' pt' + (x.pts > 1 ? 's' : '') + ')</span></p></li>').join('') + '</ol></div>';
    h += '<section class="examen-corrige" hidden><h2 class="examen-partie">Corrigé et barème</h2>';
    h += '<h3>Partie 1. ' + Q.titre + '</h3>' + q.corrige + bareme(q.bareme);
    h += '<h3>Partie 2. ' + C.titre + '</h3>' + c.questions.map((x, i) => '<div class="examen-corr-q"><p class="examen-q-titre">Question ' + (i + 1) + ' (' + nb(x.pts, x.pts % 1 ? 1 : 0) + ' pt' + (x.pts > 1 ? 's' : '') + ')</p>' + x.corrige + bareme(x.bareme) + '</div>').join('');
    h += '<p class="note">Toute réponse différente mais juste et argumentée est valorisée.</p></section>';
    zone.innerHTML = h;
    FA.rendreMaths(zone);
    if (FA.typographie) FA.typographie(zone);
  }

  function initialiser() {
    const zone = document.getElementById('examen'); if (!zone) return;
    const eg = document.getElementById('ex-graine'), eq = document.getElementById('ex-question'), ec = document.getElementById('ex-cas'), bc = document.getElementById('ex-corrige');
    QUESTIONS.forEach((q) => { const o = document.createElement('option'); o.value = q.id; o.textContent = q.id + '. ' + q.titre; eq.appendChild(o); });
    CAS.forEach((c) => { const o = document.createElement('option'); o.value = c.id; o.textContent = c.id + '. ' + c.titre; ec.appendChild(o); });
    const p = new URLSearchParams(location.search);
    eg.value = p.get('graine') || String(1 + Math.floor(Math.random() * 99999));
    if (p.get('q')) eq.value = p.get('q'); if (p.get('cas')) ec.value = p.get('cas');
    const afficher = () => {
      const g = Math.max(1, parseInt(eg.value, 10) || 1); eg.value = g;
      rendre(zone, g, eq.value, ec.value);
      bc.textContent = 'Afficher le corrigé'; bc.setAttribute('aria-expanded', 'false');
      const u = new URLSearchParams({ graine: g }); if (eq.value) u.set('q', eq.value); if (ec.value) u.set('cas', ec.value);
      try { history.replaceState(null, '', '?' + u.toString()); } catch (e) { /* contexte local */ }
    };
    document.getElementById('ex-generer').addEventListener('click', afficher);
    document.getElementById('ex-nouveau').addEventListener('click', () => { eg.value = String(1 + Math.floor(Math.random() * 99999)); afficher(); });
    [eq, ec].forEach((x) => x.addEventListener('change', afficher));
    eg.addEventListener('keydown', (e) => { if (e.key === 'Enter') afficher(); });
    bc.addEventListener('click', () => {
      const s = zone.querySelector('.examen-corrige'), ouvert = !s.hidden;
      s.hidden = ouvert; bc.textContent = ouvert ? 'Afficher le corrigé' : 'Masquer le corrigé'; bc.setAttribute('aria-expanded', String(!ouvert));
      if (!ouvert) s.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
    document.getElementById('ex-imprimer').addEventListener('click', () => { document.body.classList.remove('impression-corriges'); window.print(); });
    document.getElementById('ex-imprimer-corrige').addEventListener('click', () => { document.body.classList.add('impression-corriges'); window.print(); setTimeout(() => document.body.classList.remove('impression-corriges'), 500); });
    const liste = document.getElementById('ex-catalogue');
    if (liste) liste.innerHTML = tableau('Questions de cours', ['Question', 'Chapitres'], QUESTIONS.map((q) => [q.id + '. ' + q.titre, q.chapitres])) + tableau('Études de cas', ['Cas', 'Chapitres'], CAS.map((c) => [c.id + '. ' + c.titre, c.chapitres]));
    afficher();
  }
  document.addEventListener('fa:pret', initialiser);
})();
