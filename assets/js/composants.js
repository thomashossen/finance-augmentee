/* ==========================================================================
   Composants interactifs du cours :
   - outils de décision pas à pas (data-outil="…") ;
   - tri interactif de tâches ou d'éléments (data-tri="…").
   Les données des outils sont définies ici ; chaque outil est pédagogique et
   simplifié, et ne remplace pas une analyse juridique.
   ========================================================================== */
(function () {
  'use strict';
  const FA = window.FA = window.FA || {};

  /* ======================================================================
     Données des outils de décision
     ====================================================================== */
  const OUTILS = {
    statut: {
      titre: 'Quel statut réglementaire pour quelle activité ?',
      chapeau: 'Répondez aux questions pour identifier le statut minimal requis par une activité financière en France.',
      depart: 'n1',
      noeuds: {
        n1: { q: 'L’entreprise reçoit-elle des fonds remboursables du public, c’est-à-dire des dépôts ?', choix: [['Oui', 'r:ec'], ['Non', 'n1b']] },
        n1b: { q: 'Octroie-t-elle des crédits à titre habituel, sans recevoir de dépôts ?', choix: [['Oui', 'r:sf'], ['Non', 'n2']] },
        n2: { q: 'Émet-elle de la monnaie électronique, c’est-à-dire une valeur monétaire stockée émise contre remise de fonds ?', choix: [['Oui', 'r:eme'], ['Non', 'n3']] },
        n3: { q: 'Fournit-elle des services de paiement : tenue de comptes de paiement, exécution d’opérations, émission de cartes, initiation de paiement ?', choix: [['Oui', 'r:ep'], ['Non', 'n4']] },
        n4: { q: 'Fournit-elle uniquement un service d’information sur les comptes (agrégation de comptes détenus ailleurs, avec le consentement du client) ?', choix: [['Oui', 'r:psic'], ['Non', 'n5']] },
        n5: { q: 'Fournit-elle des services sur cryptoactifs : conservation, échange, exploitation d’une plateforme de négociation ?', choix: [['Oui', 'r:psca'], ['Non', 'r:aucun']] }
      },
      resultats: {
        ec: { titre: 'Établissement de crédit', html: '<p>Seul statut permettant de recevoir des dépôts du public. Agrément délivré, dans la zone euro, par la Banque centrale européenne sur proposition de l’ACPR. Exigences prudentielles complètes (fonds propres, liquidité, gouvernance, gestion des risques) ; dépôts éligibles couverts par le Fonds de garantie des dépôts et de résolution jusqu’à 100 000 euros par déposant. Exemples du cours : Qonto (agrément effectif le 18 novembre 2026), Revolut Bank S.A. (licence française du 10 août 2026). Voir la section 2.1.2.</p>' },
        sf: { titre: 'Société de financement (ou établissement de crédit)', html: '<p>En France, les opérations de crédit à titre habituel sont réservées aux établissements de crédit et aux sociétés de financement. La société de financement, agréée par l’ACPR, peut octroyer des crédits sans recevoir de fonds remboursables du public ; elle est soumise à des exigences prudentielles proches de celles des établissements de crédit. La mise en relation de prêteurs et d’emprunteurs par une plateforme relève, elle, du statut européen de prestataire de services de financement participatif (règlement (UE) 2020/1503). Voir la section 2.1.2.</p>' },
        eme: { titre: 'Établissement de monnaie électronique', html: '<p>Agrément de l’ACPR. Il peut également fournir des services de paiement, mais ne reçoit pas de dépôts. L’émission d’un jeton de monnaie électronique au sens de MiCA (stablecoin adossé à une seule monnaie officielle) suppose ce statut ou celui d’établissement de crédit ; exemple du cours : Société Générale-Forge. Voir les sections 2.4.2 et 3.4.5.</p>' },
        ep: { titre: 'Établissement de paiement', html: '<p>Agrément de l’ACPR au titre de la deuxième directive sur les services de paiement, y compris pour l’initiation de paiement seule, sous un régime allégé. Pas de réception de dépôts ; crédit seulement accessoire et encadré. Exemple du cours : Qonto avant son agrément d’établissement de crédit, Nickel. Voir les sections 2.1.2 et 2.3.1.</p>' },
        psic: { titre: 'Prestataire de services d’information sur les comptes', html: '<p>Régime allégé de la deuxième directive sur les services de paiement : enregistrement auprès de l’ACPR et assurance de responsabilité civile professionnelle, sans détention de fonds. Voir la section 2.3.1.</p>' },
        psca: { titre: 'Prestataire de services sur cryptoactifs', html: '<p>Agrément au titre du règlement MiCA, délivré en France par l’AMF. La période transitoire des anciens prestataires de services sur actifs numériques a pris fin le 1<sup>er</sup> juillet 2026. Voir la section 3.4.5.</p>' },
        aucun: { titre: 'Pas de statut financier spécifique', alerte: true, html: '<p>Une activité purement technique (éditeur de logiciel, prestataire informatique) ne requiert pas de statut financier, mais peut relever de DORA si elle sert des entités financières, du RGPD si elle traite des données personnelles et du règlement sur l’IA. Dès que l’activité conduit à manier des fonds pour le compte de tiers, un statut redevient nécessaire : en cas de doute, le pôle Fintech-Innovation de l’ACPR et de l’AMF est l’interlocuteur.</p>' }
      }
    },

    'ia-act': {
      titre: 'Classer un système d’IA au regard du règlement européen',
      chapeau: 'Identifiez la catégorie de risque d’un système d’intelligence artificielle et la date d’application des obligations correspondantes, compte tenu du règlement omnibus (UE) 2026/1744.',
      depart: 'n1',
      noeuds: {
        n1: { q: 'Le système relève-t-il d’une pratique interdite par l’article 5 (notation sociale, manipulation exploitant les vulnérabilités des personnes, etc.) ?', choix: [['Oui', 'r:interdit'], ['Non', 'n2']] },
        n2: { q: 'S’agit-il d’un produit couvert par la législation d’harmonisation de l’annexe I, ou d’un composant de sécurité d’un tel produit, soumis à une évaluation de la conformité par un tiers ?', choix: [['Oui', 'r:hr1'], ['Non', 'n3']] },
        n3: { q: 'Est-il utilisé dans un domaine de l’annexe III, par exemple pour évaluer la solvabilité ou la note de crédit de personnes physiques (hors détection de la fraude financière), ou pour l’évaluation des risques et la tarification en assurance vie et maladie ?', choix: [['Oui', 'r:hr3'], ['Non', 'n4']] },
        n4: { q: 'Interagit-il directement avec des personnes, ou génère-t-il des contenus (texte, image, son, vidéo) ?', choix: [['Oui', 'r:transp'], ['Non', 'r:minimal']] }
      },
      resultats: {
        interdit: { titre: 'Pratique interdite', alerte: true, html: '<p>Interdictions applicables depuis le 2 février 2025 ; deux nouvelles interdictions, relatives à la génération de contenus intimes non consentis et de contenus pédopornographiques, s’appliquent à compter du 2 décembre 2026. Amende pouvant atteindre 35 millions d’euros ou 7 % du chiffre d’affaires annuel mondial, le montant le plus élevé étant retenu. Voir la section 3.4.1.</p>' },
        hr1: { titre: 'Haut risque (annexe I)', html: '<p>Obligations des systèmes à haut risque applicables le 2 août 2028 depuis le report décidé par le règlement (UE) 2026/1744 : gestion des risques, gouvernance des données, documentation, journalisation, transparence, contrôle humain, exactitude et robustesse, évaluation de la conformité.</p>' },
        hr3: { titre: 'Haut risque (annexe III)', html: '<p>Obligations applicables le 2 décembre 2027 depuis le report décidé par le règlement (UE) 2026/1744. Le scoring de crédit des particuliers en fait partie ; s’y ajoutent l’article 22 du RGPD (jurisprudence SCHUFA) et, depuis le 20 novembre 2026, les droits ouverts par la directive sur le crédit aux consommateurs. Amende jusqu’à 15 millions d’euros ou 3 % du chiffre d’affaires. Un système de l’annexe III peut échapper à la qualification lorsqu’il ne présente pas de risque important (tâche procédurale étroite, tâche préparatoire, par exemple), mais jamais lorsqu’il effectue un profilage de personnes physiques, ce qui est le cas du scoring de crédit (article 6, paragraphe 3). Voir les sections 3.4.1 et 4.7.</p>' },
        transp: { titre: 'Obligations de transparence (article 50)', html: '<p>Applicables depuis le 2 août 2026 : informer les personnes qu’elles interagissent avec un système d’IA, marquer les contenus générés dans un format lisible par machine, avec un délai jusqu’au 2 décembre 2026 pour les systèmes génératifs mis sur le marché avant le 2 août 2026. Exemple : un assistant conversationnel de service client bancaire. Le RGPD et DORA s’appliquent par ailleurs.</p>' },
        minimal: { titre: 'Risque minimal', html: '<p>Pas d’obligation spécifique au titre du règlement sur l’IA, hors codes de conduite volontaires et obligation, assouplie par le règlement (UE) 2026/1744, de prendre des mesures pour favoriser la maîtrise de l’IA par le personnel (article 4). Les autres textes (RGPD, DORA, règles sectorielles) restent applicables. Si vous fournissez un modèle d’IA à usage général, des obligations propres s’appliquent depuis le 2 août 2025.</p>' }
      }
    },

    facture: {
      titre: 'Quelles obligations de facturation électronique pour mon entreprise ?',
      chapeau: 'Déterminez les obligations et les échéances de la réforme française de la facturation électronique entre entreprises.',
      depart: 'n1',
      noeuds: {
        n1: { q: 'L’entreprise est-elle assujettie à la TVA et établie en France ?', choix: [['Oui', 'n2'], ['Non', 'r:hors']] },
        n2: { q: 'Quelle est sa catégorie ?', choix: [['Grande entreprise ou entreprise de taille intermédiaire', 'r:ge'], ['PME, TPE ou microentreprise', 'r:pme']] }
      },
      resultats: {
        ge: { titre: 'Réception et émission depuis le 1<sup>er</sup> septembre 2026', html: '<p>Depuis le 1<sup>er</sup> septembre 2026 : réception des factures électroniques, émission des factures électroniques et transmission des données de transaction et de paiement (e-reporting), par l’intermédiaire d’une plateforme agréée. À compter du 1<sup>er</sup> juillet 2030, la directive (UE) 2025/516 imposera en outre la facture électronique et la déclaration numérique pour les opérations intracommunautaires. Voir la section 5.4.2 et l’exercice 5.6.</p>' },
        pme: { titre: 'Réception depuis 2026, émission au 1<sup>er</sup> septembre 2027', html: '<p>Depuis le 1<sup>er</sup> septembre 2026 : obligation de pouvoir recevoir des factures électroniques, donc d’avoir choisi une plateforme agréée. À compter du 1<sup>er</sup> septembre 2027 : émission des factures électroniques et e-reporting. Préparer dès maintenant le référentiel clients et les nouvelles mentions obligatoires. Voir la section 5.4.2.</p>' },
        hors: { titre: 'Hors du champ direct de la réforme française', alerte: true, html: '<p>La réforme vise les assujettis établis en France. Une entreprise étrangère peut toutefois être concernée par les règles de son propre pays, de nombreux États membres ayant introduit ou préparant une obligation nationale, et, à compter du 1<sup>er</sup> juillet 2030, par la facture électronique intracommunautaire prévue par la directive (UE) 2025/516.</p>' }
      }
    },

    pilote: {
      titre: 'Faut-il commencer par un pilote ?',
      chapeau: 'Un questionnaire pour structurer la décision entre déploiement immédiat, pilote et abandon, selon la logique des options réelles du chapitre 6.',
      depart: 'n1',
      noeuds: {
        n1: { q: 'La valeur actuelle nette du scénario central est-elle positive, sous des hypothèses documentées ?', choix: [['Oui', 'n2'], ['Non', 'n4']] },
        n2: { q: 'L’incertitude sur les hypothèses critiques (gain par utilisateur, adoption, coûts) est-elle forte, au point qu’un scénario plausible donne une valeur nettement négative ?', choix: [['Oui', 'n3'], ['Non', 'r:deployer']] },
        n3: { q: 'Un pilote de taille raisonnable permettrait-il de mesurer ces hypothèses critiques, pour un coût inférieur à la valeur espérée de l’information ?', choix: [['Oui', 'r:pilote'], ['Non', 'r:etapes']] },
        n4: { q: 'Un scénario optimiste plausible rend-il le projet nettement créateur de valeur, et un pilote peu coûteux permettrait-il de le vérifier ?', choix: [['Oui', 'r:pilote'], ['Non', 'r:abandon']] }
      },
      resultats: {
        deployer: { titre: 'Déployer, avec un suivi des gains', html: '<p>L’incertitude est faible : attendre détruirait de la valeur. Déployez par phases avec des critères de passage, et prévoyez une revue après mise en œuvre comparant les gains obtenus aux gains annoncés.</p>' },
        pilote: { titre: 'Commencer par un pilote', html: '<p>Le pilote a la valeur d’une option : il permet de n’investir que dans les états favorables. Fixez avant le pilote les indicateurs mesurés et les seuils de décision (poursuivre, ajuster, arrêter), et un périmètre témoin. Voir les sections 6.4.2 et 6.5 et les exercices 6.4 et 6.5.</p>' },
        etapes: { titre: 'Déploiement par étapes réversibles', alerte: true, html: '<p>Un pilote ne lèverait pas l’incertitude à un coût raisonnable. Privilégiez des engagements fractionnés, des contrats réversibles (clauses de sortie, au sens de DORA pour les prestataires informatiques) et des points de décision fréquents.</p>' },
        abandon: { titre: 'Ne pas engager le projet en l’état', alerte: true, html: '<p>Sans scénario plausible de création de valeur, le projet doit être reformulé : autre périmètre, autre processus, amélioration sans technologie nouvelle. Revoir le problème mesuré et les alternatives (section 6.1).</p>' }
      }
    }
  };

  /* ======================================================================
     Données des tris interactifs
     ====================================================================== */
  const TRIS = {
    taches: {
      titre: 'Automatiser, augmenter ou garder sous jugement humain ?',
      chapeau: 'Classez chaque tâche d’une direction financière. Chaque classement est assorti de sa justification.',
      categories: ['Automatiser', 'Augmenter', 'Jugement humain'],
      items: [
        ['Rapprocher les relevés bancaires et les écritures comptables', 0, 'Tâche routinière, décrite par des règles explicites : candidate naturelle à l’automatisation, l’humain traitant les écarts non résolus.'],
        ['Saisir les données des factures fournisseurs reçues en format électronique structuré', 0, 'Avec la facture électronique, les données arrivent structurées : la saisie disparaît, seuls les rejets et anomalies demandent une intervention.'],
        ['Rédiger un premier jet de commentaire de gestion à partir d’un tableau d’écarts validé', 1, 'L’IA générative rédige vite et bien, mais peut inventer des causes : le contrôleur fournit les faits, puis vérifie chaque affirmation (section 5.1.3).'],
        ['Synthétiser un rapport annuel de deux cents pages avant un rendez-vous bancaire', 1, 'Gain de temps important, mais les évaluations montrent des erreurs fréquentes de recherche documentaire : exiger les références de page et vérifier les chiffres clés (section 5.3).'],
        ['Filtrer les virements contre les listes de sanctions', 0, 'Criblage automatisé par comparaison de noms ; les alertes, nombreuses, sont revues par des analystes (chapitre 3).'],
        ['Décider d’un crédit important à une entreprise en difficulté', 2, 'Décision à fort enjeu, informations qualitatives, responsabilité engagée : le score éclaire, l’analyste décide. Pour les particuliers, le RGPD et la directive sur le crédit aux consommateurs encadrent la décision automatisée.'],
        ['Écrire une première version des formules d’un modèle de trésorerie au tableur', 1, 'L’assistant produit des formules plausibles, mais l’erreur silencieuse (mauvaise plage, ligne oubliée) impose une relecture et un test sur un cas connu.'],
        ['Signer l’opinion d’audit sur les comptes annuels', 2, 'La responsabilité de l’opinion ne se délègue pas ; les outils automatisés étayent les éléments probants, le jugement professionnel conclut.']
      ]
    }
  };

  /* ======================================================================
     Moteurs
     ====================================================================== */
  function monterOutil(el) {
    const def = OUTILS[el.getAttribute('data-outil')]; if (!def) return;
    el.innerHTML = '<header><p class="outil-titre">Outil interactif. ' + def.titre + '</p><p class="note">' + def.chapeau + '</p></header><div class="outil-corps"></div>';
    const corps = el.querySelector('.outil-corps');
    const chemin = [];
    function afficher(cible) {
      let h = chemin.length ? '<ol class="outil-chemin">' + chemin.map((c) => '<li>' + c + '</li>').join('') + '</ol>' : '';
      if (cible.startsWith('r:')) {
        const r = def.resultats[cible.slice(2)];
        h += '<div class="outil-resultat' + (r.alerte ? ' alerte' : '') + '"><h4>' + r.titre + '</h4>' + r.html + '</div>';
        h += '<p><button type="button" class="bouton" data-recommencer>Recommencer</button></p>';
        corps.innerHTML = h;
        corps.querySelector('[data-recommencer]').addEventListener('click', () => { chemin.length = 0; afficher(def.depart); });
      } else {
        const n = def.noeuds[cible];
        h += '<p class="outil-q">' + n.q + '</p><div class="outil-choix">' + n.choix.map((c, i) => '<button type="button" class="bouton" data-i="' + i + '">' + c[0] + '</button>').join('') + '</div>';
        if (chemin.length) h += '<p><button type="button" class="bouton discret" data-recommencer>Recommencer</button></p>';
        corps.innerHTML = h;
        corps.querySelectorAll('[data-i]').forEach((b) => b.addEventListener('click', () => {
          const c = n.choix[parseInt(b.getAttribute('data-i'), 10)];
          chemin.push(n.q.replace(/\s*\?$/, '') + ' : ' + c[0].toLowerCase());
          afficher(c[1]);
        }));
        const rec = corps.querySelector('[data-recommencer]');
        if (rec) rec.addEventListener('click', () => { chemin.length = 0; afficher(def.depart); });
      }
      if (FA.typographie) FA.typographie(corps);
    }
    afficher(def.depart);
  }

  function monterTri(el) {
    const def = TRIS[el.getAttribute('data-tri')]; if (!def) return;
    let h = '<header><p class="outil-titre">Activité interactive. ' + def.titre + '</p><p class="note">' + def.chapeau + '</p></header><div class="outil-corps"><ul class="tri-liste">';
    def.items.forEach((it, i) => {
      h += '<li class="tri-item"><span>' + it[0] + '</span><span class="tri-options">' + def.categories.map((c, j) => '<button type="button" class="bouton discret" data-i="' + i + '" data-j="' + j + '">' + c + '</button>').join('') + '</span><p class="tri-retour" hidden></p></li>';
    });
    h += '</ul><p class="tri-score note"></p></div>';
    el.innerHTML = h;
    const rep = new Array(def.items.length).fill(null);
    el.querySelectorAll('[data-j]').forEach((b) => b.addEventListener('click', () => {
      const i = +b.getAttribute('data-i'), j = +b.getAttribute('data-j'), it = def.items[i];
      rep[i] = j;
      const li = b.closest('.tri-item');
      li.querySelectorAll('[data-j]').forEach((x) => x.classList.toggle('choisi', x === b));
      const r = li.querySelector('.tri-retour'); r.hidden = false;
      const ok = j === it[1];
      r.className = 'tri-retour ' + (ok ? 'juste' : 'faux');
      r.textContent = (ok ? 'Cohérent avec le cours. ' : 'Classement attendu : ' + def.categories[it[1]].toLowerCase() + '. ') + it[2];
      const faites = rep.filter((x) => x !== null).length, justes = rep.filter((x, k) => x === def.items[k][1]).length;
      el.querySelector('.tri-score').textContent = faites + ' tâche' + (faites > 1 ? 's' : '') + ' classée' + (faites > 1 ? 's' : '') + ' sur ' + def.items.length + ', dont ' + justes + ' conforme' + (justes > 1 ? 's' : '') + ' au classement du cours.';
    }));
    if (FA.typographie) FA.typographie(el);
  }

  document.addEventListener('fa:pret', () => {
    document.querySelectorAll('[data-outil]').forEach(monterOutil);
    document.querySelectorAll('[data-tri]').forEach(monterTri);
  });
})();
