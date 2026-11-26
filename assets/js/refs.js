/* ==========================================================================
   Bibliographie unique du cours, au format APA 7 (adaptation française).
   Chaque entrée a été vérifiée (auteurs, année, titre, pagination, DOI ou URL)
   le 26 novembre 2026. Champs : apa (texte affiché), type (pour le tri de la
   page Bibliographie), chapitres (où la référence est mobilisée).
   Pour ajouter une référence : créer une clé unique, renseigner les trois champs.
   ========================================================================== */
window.FA_REFS = {
  /* ---------- Articles et actes de conférence ---------- */
  berg2020: {
    type: 'article', chapitres: [4],
    apa: 'Berg, T., Burg, V., Gombović, A. et Puri, M. (2020). On the rise of FinTechs: Credit scoring using digital footprints. <i>The Review of Financial Studies</i>, <i>33</i>(7), 2845–2897. https://doi.org/10.1093/rfs/hhz099'
  },
  benford1938: {
    type: 'article', chapitres: [4],
    apa: 'Benford, F. (1938). The law of anomalous numbers. <i>Proceedings of the American Philosophical Society</i>, <i>78</i>(4), 551–572. https://www.benfordonline.net/fullreference/35'
  },
  breiman2001a: {
    type: 'article', chapitres: [4],
    apa: 'Breiman, L. (2001a). Random forests. <i>Machine Learning</i>, <i>45</i>(1), 5–32. https://doi.org/10.1023/A:1010933404324'
  },
  breiman2001b: {
    type: 'article', chapitres: [4],
    apa: 'Breiman, L. (2001b). Statistical modeling: The two cultures. <i>Statistical Science</i>, <i>16</i>(3), 199–215. https://doi.org/10.1214/ss/1009213725'
  },
  chen2016: {
    type: 'article', chapitres: [4],
    apa: 'Chen, T. et Guestrin, C. (2016). XGBoost: A scalable tree boosting system. Dans <i>Proceedings of the 22nd ACM SIGKDD International Conference on Knowledge Discovery and Data Mining</i> (p. 785–794). Association for Computing Machinery. https://doi.org/10.1145/2939672.2939785'
  },
  fawcett2006: {
    type: 'article', chapitres: [4],
    apa: 'Fawcett, T. (2006). An introduction to ROC analysis. <i>Pattern Recognition Letters</i>, <i>27</i>(8), 861–874. https://doi.org/10.1016/j.patrec.2005.10.010'
  },
  fuster2022: {
    type: 'article', chapitres: [4],
    apa: 'Fuster, A., Goldsmith-Pinkham, P., Ramadorai, T. et Walther, A. (2022). Predictably unequal? The effects of machine learning on credit markets. <i>The Journal of Finance</i>, <i>77</i>(1), 5–47. https://doi.org/10.1111/jofi.13090'
  },
  hardt2016: {
    type: 'article', chapitres: [4],
    apa: 'Hardt, M., Price, E. et Srebro, N. (2016). Equality of opportunity in supervised learning. Dans <i>Advances in Neural Information Processing Systems 29</i> (p. 3315–3323). https://papers.neurips.cc/paper_files/paper/2016/hash/6a9659feb1216f14f7384ba499518b38-Abstract.html'
  },
  kleinberg2017: {
    type: 'article', chapitres: [4],
    apa: 'Kleinberg, J., Mullainathan, S. et Raghavan, M. (2017). Inherent trade-offs in the fair determination of risk scores. Dans C. H. Papadimitriou (dir.), <i>8th Innovations in Theoretical Computer Science Conference (ITCS 2017)</i> (Leibniz International Proceedings in Informatics, vol. 67, p. 43:1–43:23). Schloss Dagstuhl–Leibniz-Zentrum für Informatik. https://doi.org/10.4230/LIPIcs.ITCS.2017.43'
  },
  lessmann2015: {
    type: 'article', chapitres: [4],
    apa: 'Lessmann, S., Baesens, B., Seow, H.-V. et Thomas, L. C. (2015). Benchmarking state-of-the-art classification algorithms for credit scoring: An update of research. <i>European Journal of Operational Research</i>, <i>247</i>(1), 124–136. https://doi.org/10.1016/j.ejor.2015.05.030'
  },
  liu2008: {
    type: 'article', chapitres: [4],
    apa: 'Liu, F. T., Ting, K. M. et Zhou, Z.-H. (2008). Isolation forest. Dans <i>2008 Eighth IEEE International Conference on Data Mining</i> (p. 413–422). IEEE. https://doi.org/10.1109/ICDM.2008.17'
  },
  lundberg2017: {
    type: 'article', chapitres: [4],
    apa: 'Lundberg, S. M. et Lee, S.-I. (2017). A unified approach to interpreting model predictions. Dans <i>Advances in Neural Information Processing Systems 30</i> (p. 4765–4774). https://papers.nips.cc/paper_files/paper/2017/file/8a20a8621978632d76c43dfd28b67767-Paper.pdf'
  },
  shapley1953: {
    type: 'article', chapitres: [4],
    apa: 'Shapley, L. S. (1953). A value for n-person games. Dans H. W. Kuhn et A. W. Tucker (dir.), <i>Contributions to the theory of games</i> (vol. 2, p. 307–317). Princeton University Press. https://doi.org/10.1515/9781400881970-018'
  },

  /* ---------- Ouvrages ---------- */
  hyndman2021: {
    type: 'ouvrage', chapitres: [4],
    apa: 'Hyndman, R. J. et Athanasopoulos, G. (2021). <i>Forecasting: Principles and practice</i> (3<sup>e</sup> éd.). OTexts. https://otexts.com/fpp3/'
  },
  nigrini2012: {
    type: 'ouvrage', chapitres: [4],
    apa: 'Nigrini, M. J. (2012). <i>Benford’s law: Applications for forensic accounting, auditing, and fraud detection</i>. Wiley. https://doi.org/10.1002/9781119203094'
  },
  thomas2017: {
    type: 'ouvrage', chapitres: [4],
    apa: 'Thomas, L., Crook, J. et Edelman, D. (2017). <i>Credit scoring and its applications</i> (2<sup>e</sup> éd.). Society for Industrial and Applied Mathematics. https://doi.org/10.1137/1.9781611974560'
  },

  /* ---------- Textes juridiques et jurisprudence ---------- */
  rgpd2016: {
    type: 'droit', chapitres: [2, 3, 4],
    apa: 'Règlement (UE) 2016/679 du Parlement européen et du Conseil du 27 avril 2016 relatif à la protection des personnes physiques à l’égard du traitement des données à caractère personnel et à la libre circulation de ces données, et abrogeant la directive 95/46/CE (règlement général sur la protection des données). (2016). <i>Journal officiel de l’Union européenne</i>, L 119, 1–88. http://data.europa.eu/eli/reg/2016/679/oj'
  },
  aiact2024: {
    type: 'droit', chapitres: [3, 4],
    apa: 'Règlement (UE) 2024/1689 du Parlement européen et du Conseil du 13 juin 2024 établissant des règles harmonisées concernant l’intelligence artificielle (règlement sur l’intelligence artificielle). (2024). <i>Journal officiel de l’Union européenne</i>, L 2024/1689. http://data.europa.eu/eli/reg/2024/1689/oj'
  },
  omnibus2026: {
    type: 'droit', chapitres: [3, 4],
    apa: 'Règlement (UE) 2026/1744 du Parlement européen et du Conseil du 8 juillet 2026 modifiant les règlements (UE) 2024/1689, (UE) 2018/1139 et (UE) 2023/1230 en ce qui concerne la simplification de la mise en œuvre des règles harmonisées concernant l’intelligence artificielle (omnibus numérique sur l’intelligence artificielle). (2026). <i>Journal officiel de l’Union européenne</i>, L 2026/1744, 24 juillet 2026. http://data.europa.eu/eli/reg/2026/1744/oj'
  },
  ccd2023: {
    type: 'droit', chapitres: [4],
    apa: 'Directive (UE) 2023/2225 du Parlement européen et du Conseil du 18 octobre 2023 relative aux contrats de crédit aux consommateurs et abrogeant la directive 2008/48/CE. (2023). <i>Journal officiel de l’Union européenne</i>, L 2023/2225, 30 octobre 2023. http://data.europa.eu/eli/dir/2023/2225/oj'
  },
  cjue2023schufa: {
    type: 'droit', chapitres: [4],
    apa: 'Cour de justice de l’Union européenne. (2023). <i>Arrêt du 7 décembre 2023, OQ contre Land Hessen, en présence de SCHUFA Holding AG</i> (affaire C-634/21, ECLI:EU:C:2023:957). https://curia.europa.eu/juris/documents.jsf?num=C-634/21'
  },
  cjue2025dnb: {
    type: 'droit', chapitres: [4],
    apa: 'Cour de justice de l’Union européenne. (2025). <i>Arrêt du 27 février 2025, CK contre Magistrat der Stadt Wien, en présence de Dun &amp; Bradstreet Austria GmbH</i> (affaire C-203/22, ECLI:EU:C:2025:117). https://curia.europa.eu/juris/documents.jsf?num=C-203/22'
  },
  bofip2017fec: {
    type: 'droit', chapitres: [4, 5],
    apa: 'Direction générale des finances publiques. (2017). <i>CF – Procédures de rectification et d’imposition d’office – Contrôle des comptabilités informatisées – Format du fichier des écritures comptables</i> (BOI-CF-IOR-60-40-20). Bulletin officiel des finances publiques-impôts. https://bofip.impots.gouv.fr/doctrine/BOI-CF-IOR-60-40-20'
  },

  /* ---------- Superviseurs et normalisateurs ---------- */
  acpr2020: {
    type: 'institution', chapitres: [3, 4],
    apa: 'Dupont, L., Fliche, O. et Yang, S. (2020). <i>Gouvernance des algorithmes d’intelligence artificielle dans le secteur financier</i> [Document de réflexion]. Autorité de contrôle prudentiel et de résolution. https://cclrf.banque-france.fr/sites/default/files/medias/documents/20200612_gouvernance_evaluation_ia.pdf'
  },
  bcbs2020cre31: {
    type: 'institution', chapitres: [4],
    apa: 'Comité de Bâle sur le contrôle bancaire. (2020). CRE31 : IRB approach: risk weight functions (version en vigueur au 1<sup>er</sup> janvier 2023). Dans <i>The Basel Framework</i>. Banque des règlements internationaux. https://www.bis.org/committees/bcbs/basel-framework/standard/cre/31/inforce/2023-01-01/published/2020-03-27'
  },
  eba2020lom: {
    type: 'institution', chapitres: [4],
    apa: 'Autorité bancaire européenne. (2020). <i>Orientations relatives à l’octroi et au suivi des prêts</i> (EBA/GL/2020/06). https://www.eba.europa.eu/regulation-and-policy/credit-risk/guidelines-on-loan-origination-and-monitoring'
  },
  minefi2026ccd2: {
    type: 'institution', chapitres: [4],
    apa: 'Direction des affaires juridiques des ministères économiques et financiers. (2026). <i>[Note sur l’application, au 20 novembre 2026, de la transposition de la directive (UE) 2023/2225 relative aux contrats de crédit aux consommateurs]</i> [Page web]. https://www.economie.gouv.fr/node/3242738'
  },
  /* ---------- Chapitre 3 : textes, superviseurs et organismes internationaux ---------- */
  dora2022: {
    type: 'droit', chapitres: [3],
    apa: 'Règlement (UE) 2022/2554 du Parlement européen et du Conseil du 14 décembre 2022 sur la résilience opérationnelle numérique du secteur financier et modifiant les règlements (CE) n° 1060/2009, (UE) n° 648/2012, (UE) n° 600/2014, (UE) n° 909/2014 et (UE) 2016/1011. (2022). <i>Journal officiel de l’Union européenne</i>, L 333, 1–79. http://data.europa.eu/eli/reg/2022/2554/oj'
  },
  dsp2_2015: {
    type: 'droit', chapitres: [2, 3],
    apa: 'Directive (UE) 2015/2366 du Parlement européen et du Conseil du 25 novembre 2015 concernant les services de paiement dans le marché intérieur, modifiant les directives 2002/65/CE, 2009/110/CE et 2013/36/UE et le règlement (UE) n° 1093/2010, et abrogeant la directive 2007/64/CE. (2015). <i>Journal officiel de l’Union européenne</i>, L 337, 35–127. http://data.europa.eu/eli/dir/2015/2366/oj'
  },
  rts2018: {
    type: 'droit', chapitres: [2, 3],
    apa: 'Règlement délégué (UE) 2018/389 de la Commission du 27 novembre 2017 complétant la directive (UE) 2015/2366 du Parlement européen et du Conseil par des normes techniques de réglementation relatives à l’authentification forte du client et à des normes ouvertes communes et sécurisées de communication. (2018). <i>Journal officiel de l’Union européenne</i>, L 69, 23–43. http://data.europa.eu/eli/reg_del/2018/389/oj'
  },
  mica2023: {
    type: 'droit', chapitres: [2, 3],
    apa: 'Règlement (UE) 2023/1114 du Parlement européen et du Conseil du 31 mai 2023 sur les marchés de crypto-actifs, et modifiant les règlements (UE) n° 1093/2010 et (UE) n° 1095/2010 et les directives 2013/36/UE et (UE) 2019/1937. (2023). <i>Journal officiel de l’Union européenne</i>, L 150, 40–205. http://data.europa.eu/eli/reg/2023/1114/oj'
  },
  amlr2024: {
    type: 'droit', chapitres: [3],
    apa: 'Règlement (UE) 2024/1624 du Parlement européen et du Conseil du 31 mai 2024 relatif à la prévention de l’utilisation du système financier aux fins du blanchiment de capitaux ou du financement du terrorisme. (2024). <i>Journal officiel de l’Union européenne</i>, L 2024/1624, 19 juin 2024. http://data.europa.eu/eli/reg/2024/1624/oj'
  },
  amla2024: {
    type: 'droit', chapitres: [3],
    apa: 'Règlement (UE) 2024/1620 du Parlement européen et du Conseil du 31 mai 2024 instituant l’Autorité de lutte contre le blanchiment de capitaux et le financement du terrorisme et modifiant les règlements (UE) n° 1093/2010, (UE) n° 1094/2010 et (UE) n° 1095/2010. (2024). <i>Journal officiel de l’Union européenne</i>, L 2024/1620, 19 juin 2024. http://data.europa.eu/eli/reg/2024/1620/oj'
  },
  pe2025psr: {
    type: 'institution', chapitres: [2, 3],
    apa: 'Parlement européen. (2025, 27 novembre). <i>Payment services deal: More protection from online fraud and hidden fees</i> [Communiqué de presse]. https://www.europarl.europa.eu/news/en/press-room/20251121IPR31540/payment-services-deal-more-protection-from-online-fraud-and-hidden-fees'
  },
  fsb2020: {
    type: 'institution', chapitres: [3],
    apa: 'Financial Stability Board. (2020). <i>The use of supervisory and regulatory technology by authorities and regulated institutions: Market developments and financial stability implications</i>. https://www.fsb.org/2020/10/the-use-of-supervisory-and-regulatory-technology-by-authorities-and-regulated-institutions-market-developments-and-financial-stability-implications/'
  },
  cssf2024aml: {
    type: 'institution', chapitres: [3],
    apa: 'Commission de surveillance du secteur financier. (2024). <i>Le nouveau règlement LBC/FT, la sixième directive LBC/FT et le futur superviseur LBC/FT de l’UE</i>. https://www.cssf.lu/fr/2024/06/le-nouveau-reglement-lbc-ft-la-sixieme-directive-lbc-ft-et-le-futur-superviseur-lbc-ft-de-lue/'
  },
  ibr2025aml: {
    type: 'institution', chapitres: [3],
    apa: 'Institut des réviseurs d’entreprises. (2025). <i>Le paquet AML de l’Union européenne</i> [Fiche, annexe à la communication 2025/17]. https://www.ibr-ire.be/docs/default-source/fr/documents/reglementation-et-publications/doctrine/communications/2025-17-annexe-factsheet-aml-package.pdf'
  },
  acpr2024dora: {
    type: 'institution', chapitres: [3],
    apa: 'Autorité de contrôle prudentiel et de résolution. (2024). <i>Notice décrivant le cadre de gestion des risques liés aux TIC au sens du règlement européen n° 2022/2554 du 14 décembre 2022 sur la résilience opérationnelle numérique du secteur financier</i>. https://acpr.banque-france.fr/system/files/2024-12/20241218_Notice_DORA_TIC.pdf'
  },
  amf2024dora: {
    type: 'institution', chapitres: [3],
    apa: 'Autorité des marchés financiers. (s. d.). <i>DORA</i> [Dossier thématique]. https://www.amf-france.org/fr/actualites-publications/dossiers-thematiques/dora'
  },
  amf2023mica: {
    type: 'institution', chapitres: [2, 3],
    apa: 'Autorité des marchés financiers. (2023). <i>Marchés de crypto-actifs : publication du règlement européen MiCA</i>. https://www.amf-france.org/fr/actualites-publications/actualites/marches-de-crypto-actifs-publication-du-reglement-europeen-mica'
  },
  amf2026mica: {
    type: 'institution', chapitres: [2, 3],
    apa: 'Autorité des marchés financiers. (2026, 6 juillet). <i>Crypto-actifs : la fin de la période de transition entre la loi Pacte et le règlement européen MiCA consacre un nouveau rôle pour l’AMF</i> [Communiqué de presse]. https://www.amf-france.org/fr/actualites-publications/communiques/communiques-de-lamf/crypto-actifs-la-fin-de-la-periode-de-transition-entre-la-loi-pacte-et-le-reglement-europeen-mica'
  },
  iea2025: {
    type: 'institution', chapitres: [3],
    apa: 'Agence internationale de l’énergie. (2025). <i>Energy and AI</i>. https://www.iea.org/reports/energy-and-ai/executive-summary'
  },
  iea2026: {
    type: 'institution', chapitres: [3],
    apa: 'Agence internationale de l’énergie. (2026). <i>Key questions on energy and AI</i>. https://iea.org/reports/key-questions-on-energy-and-ai/executive-summary'
  },
  /* ---------- Chapitre 2 ---------- */
  diamond1984: { type: 'article', chapitres: [2], apa: 'Diamond, D. W. (1984). Financial intermediation and delegated monitoring. <i>The Review of Economic Studies</i>, <i>51</i>(3), 393–414. https://doi.org/10.2307/2297430' },
  rochet2003: { type: 'article', chapitres: [2], apa: 'Rochet, J.-C. et Tirole, J. (2003). Platform competition in two-sided markets. <i>Journal of the European Economic Association</i>, <i>1</i>(4), 990–1029. https://doi.org/10.1162/154247603322493212' },
  nakamoto2008: { type: 'article', chapitres: [2], apa: 'Nakamoto, S. (2008). <i>Bitcoin: A peer-to-peer electronic cash system</i>. https://bitcoin.org/bitcoin.pdf' },
  ifr2015: { type: 'droit', chapitres: [2], apa: 'Règlement (UE) 2015/751 du Parlement européen et du Conseil du 29 avril 2015 relatif aux commissions d’interchange pour les opérations de paiement liées à une carte. (2015). <i>Journal officiel de l’Union européenne</i>, L 123, 1–15. http://data.europa.eu/eli/reg/2015/751/oj' },
  ipr2024: { type: 'droit', chapitres: [2], apa: 'Règlement (UE) 2024/886 du Parlement européen et du Conseil du 13 mars 2024 modifiant les règlements (UE) n° 260/2012 et (UE) 2021/1230 et les directives 98/26/CE et (UE) 2015/2366 en ce qui concerne les virements instantanés en euros. (2024). <i>Journal officiel de l’Union européenne</i>, L 2024/886. http://data.europa.eu/eli/reg/2024/886/oj' },
  daj2025ipr: { type: 'institution', chapitres: [2], apa: 'Direction des affaires juridiques des ministères économiques et financiers. (s. d.). <i>[Virements instantanés, vérification du bénéficiaire et partage d’informations : le cadre européen et national]</i> [Page web]. https://www.economie.gouv.fr/node/3238304' },
  bdf2025ipr: { type: 'institution', chapitres: [2], apa: 'Banque de France. (s. d.). <i>Le virement SEPA instantané</i>. https://www.banque-france.fr/fr/a-votre-service/particuliers/mieux-connaitre-moyens-paiement/le-virement-sepa-instantane' },
  bce2025euro: { type: 'institution', chapitres: [2], apa: 'Banque centrale européenne. (2025, 30 octobre). <i>L’Eurosystème ouvre la prochaine étape du projet d’euro numérique</i> [Communiqué de presse]. https://ecb.europa.eu/press/pr/date/2025/html/ecb.pr251030~8c5b5beef0.fr.html' },
  bce2026faq: { type: 'institution', chapitres: [2], apa: 'Banque centrale européenne. (s. d.). <i>Questions fréquemment posées sur l’euro numérique</i>. https://www.ecb.europa.eu/euro/digital_euro/faqs/html/ecb.faq_digital_euro.fr.html' },
  obt2026fida: { type: 'institution', chapitres: [2], apa: 'Open Banking Tracker. (2026). <i>The state of FIDA in 2026: The EU’s open finance law is being withdrawn</i>. https://www.openbankingtracker.com/blog/state-of-fida-financial-data-access-regulation' },
  revolut2026: { type: 'entreprise', chapitres: [2], apa: 'Revolut. (2026, 10 août). <i>Revolut receives French banking licence</i> [Communiqué de presse]. https://www.revolut.com/fr-FR/news/revolut_receives_french_banking_licence/' },
  qonto2026: { type: 'entreprise', chapitres: [2], apa: 'Qonto. (2026, 18 novembre). <i>Qonto obtient son agrément bancaire, marquant une étape historique dans son développement européen</i> [Communiqué de presse]. https://www.prnewswire.com/news-releases/qonto-obtient-son-agrement-bancaire-marquant-une-etape-historique-dans-son-developpement-europeen-302942715.html' },
  nickel2023: { type: 'entreprise', chapitres: [2], apa: 'Nickel. (2023, 4 janvier). <i>[Plus de trois millions de comptes Nickel ouverts]</i> [Communiqué de presse]. https://nickel.eu/sites/default/files/2023-01/20230104_Nickel_3M.docx_.pdf' },
  sgforge2024: { type: 'entreprise', chapitres: [2], apa: 'Société Générale-Forge. (2024, 1<sup>er</sup> juillet). <i>Société Générale-Forge fait évoluer son stablecoin EUR CoinVertible pour accélérer sa distribution et son libre usage</i> [Communiqué de presse]. https://sgforge.com/wp-content/uploads/2024/07/CP-SG-Forge-EURCV-MICA-1er-juillet-2024.pdf' },
  sgforge2025: { type: 'entreprise', chapitres: [2], apa: 'Société Générale-Forge. (2025, 10 juin). <i>Société Générale-Forge va lancer un stablecoin en dollar US sur les blockchains Ethereum et Solana en confiant la conservation du collatéral à BNY</i> [Communiqué de presse]. https://www.sgforge.com/wp-content/uploads/2025/06/CP-SG-FORGE-Stablecoin-USDCV-20250610.pdf' },
  bnp2024mistral: { type: 'entreprise', chapitres: [2], apa: 'BNP Paribas. (2024, 10 juillet). <i>BNP Paribas et Mistral AI signent un accord de partenariat couvrant tous les modèles de Mistral AI</i> [Communiqué de presse]. https://group.bnpparibas/communique-de-presse/bnp-paribas-et-mistral-ai-signent-un-accord-de-partenariat-couvrant-tous-les-modeles-de-mistral-ai' },
  bnp2026mistral: { type: 'entreprise', chapitres: [2], apa: 'BNP Paribas. (2026, 26 mai). <i>BNP Paribas et Mistral AI prolongent leur partenariat pour accompagner la prochaine phase de déploiement de l’IA générative au sein du Groupe</i> [Communiqué de presse]. https://group.bnpparibas/communique-de-presse/bnp-paribas-et-mistral-ai-prolongent-leur-partenariat-pour-accompagner-la-prochaine-phase-de-deploiement-de-l-ia-generative-au-sein-du-groupe' },
  axa2023: { type: 'entreprise', chapitres: [2], apa: 'AXA. (2023, 27 juillet). <i>AXA offers secure generative AI to employees</i> [Communiqué de presse]. https://www.axa.com/en/press/press-releases/axa-offers-securegenerative-ai-to-employees' },
  axa2026: { type: 'entreprise', chapitres: [2], apa: 'AXA. (2026). <i>AXA accelerates its AI workplace strategy</i> [Communiqué de presse]. https://www.axa.com/press/press-releases/axa-accelerates-its-ai-workplace-strategy' },
  /* ---------- Chapitre 5 ---------- */
  islam2023: { type: 'article', chapitres: [5], apa: 'Islam, P., Kannappan, A., Kiela, D., Qian, R., Scherrer, N. et Vidgen, B. (2023). <i>FinanceBench: A new benchmark for financial question answering</i> (arXiv:2311.11944). arXiv. https://doi.org/10.48550/arXiv.2311.11944' },
  kim2024: { type: 'article', chapitres: [5], apa: 'Kim, A. G., Muhn, M. et Nikolaev, V. V. (2024). <i>Financial statement analysis with large language models</i> (arXiv:2407.17866v2) [Document de travail retiré par les auteurs en février 2025]. arXiv. https://doi.org/10.48550/arXiv.2407.17866' },
  vida2025: { type: 'droit', chapitres: [5], apa: 'Directive (UE) 2025/516 du Conseil du 11 mars 2025 modifiant la directive 2006/112/CE en ce qui concerne les règles en matière de TVA adaptées à l’ère numérique. (2025). <i>Journal officiel de l’Union européenne</i>, L 2025/516, 25 mars 2025. http://data.europa.eu/eli/dir/2025/516/oj' },
  sp2026fe: { type: 'institution', chapitres: [5], apa: 'Service public. (2026). <i>Facturation électronique : c’est pour bientôt !</i> [Actualité]. https://entreprendre.service-public.gouv.fr/actualites/A15683' },
  iaasb2025isa240: { type: 'institution', chapitres: [5], apa: 'International Auditing and Assurance Standards Board. (s. d.). <i>Professional skepticism</i> [Page de projet]. https://www.iaasb.org/projects/professional-skepticism' },
  iaasb2026ed500: { type: 'institution', chapitres: [5], apa: 'International Auditing and Assurance Standards Board. (2026). <i>Proposed revisions to audit evidence and risk response: ISA 330, ISA 500 and ISA 520</i> [Projets de normes soumis à consultation]. https://www.iaasb.org/publications/proposed-revisions-audit-evidence-risk-response-isa-330-isa-500-isa-520' },
  /* ---------- Chapitre 6 ---------- */
  brynjolfsson2025: { type: 'article', chapitres: [6], apa: 'Brynjolfsson, E., Li, D. et Raymond, L. (2025). Generative AI at work. <i>The Quarterly Journal of Economics</i>, <i>140</i>(2), 889–942. https://doi.org/10.1093/qje/qjae044' },
  dellacqua2023: { type: 'article', chapitres: [6], apa: 'Dell’Acqua, F., McFowland, E., III, Mollick, E., Lifshitz-Assaf, H., Kellogg, K. C., Rajendran, S., Krayer, L., Candelon, F. et Lakhani, K. R. (2023). <i>Navigating the jagged technological frontier: Field experimental evidence of the effects of AI on knowledge worker productivity and quality</i> (Harvard Business School Technology &amp; Operations Management Unit Working Paper n° 24-013). https://doi.org/10.2139/ssrn.4573321' },
  brynjolfsson2021: { type: 'article', chapitres: [6], apa: 'Brynjolfsson, E., Rock, D. et Syverson, C. (2021). The productivity J-curve: How intangibles complement general purpose technologies. <i>American Economic Journal: Macroeconomics</i>, <i>13</i>(1), 333–372. https://doi.org/10.1257/mac.20180386' },
  benaroch1999: { type: 'article', chapitres: [6], apa: 'Benaroch, M. et Kauffman, R. J. (1999). A case for using real options pricing analysis to evaluate information technology project investments. <i>Information Systems Research</i>, <i>10</i>(1), 70–86. https://doi.org/10.1287/isre.10.1.70' },
  cox1979: { type: 'article', chapitres: [6], apa: 'Cox, J. C., Ross, S. A. et Rubinstein, M. (1979). Option pricing: A simplified approach. <i>Journal of Financial Economics</i>, <i>7</i>(3), 229–263. https://doi.org/10.1016/0304-405X(79)90015-1' },
  /* ---------- Chapitre 1 ---------- */
  jones2020: { type: 'article', chapitres: [1], apa: 'Jones, C. I. et Tonetti, C. (2020). Nonrivalry and the economics of data. <i>American Economic Review</i>, <i>110</i>(9), 2819–2858. https://doi.org/10.1257/aer.20191330' },
  autor2003: { type: 'article', chapitres: [1], apa: 'Autor, D. H., Levy, F. et Murnane, R. J. (2003). The skill content of recent technological change: An empirical exploration. <i>The Quarterly Journal of Economics</i>, <i>118</i>(4), 1279–1333. https://doi.org/10.1162/003355303322552801' },
  bass1969: { type: 'article', chapitres: [1], apa: 'Bass, F. M. (1969). A new product growth for model consumer durables. <i>Management Science</i>, <i>15</i>(5), 215–227. https://doi.org/10.1287/mnsc.15.5.215' },
  christensen1997: { type: 'ouvrage', chapitres: [1], apa: 'Christensen, C. M. (1997). <i>The innovator’s dilemma: When new technologies cause great firms to fail</i>. Harvard Business School Press.' },
  christensen2015: { type: 'article', chapitres: [1], apa: 'Christensen, C. M., Raynor, M. E. et McDonald, R. (2015). What is disruptive innovation? <i>Harvard Business Review</i>, <i>93</i>(12), 44–53. https://hbr.org/2015/12/what-is-disruptive-innovation' },
  bcbs239: { type: 'institution', chapitres: [1], apa: 'Comité de Bâle sur le contrôle bancaire. (2013). <i>Principles for effective risk data aggregation and risk reporting</i>. Banque des règlements internationaux. https://www.bis.org/publ/bcbs239.pdf' },
  opendata2019: { type: 'droit', chapitres: [1], apa: 'Directive (UE) 2019/1024 du Parlement européen et du Conseil du 20 juin 2019 concernant les données ouvertes et la réutilisation des informations du secteur public. (2019). <i>Journal officiel de l’Union européenne</i>, L 172, 56–83. http://data.europa.eu/eli/dir/2019/1024/oj' },
  hvd2023: { type: 'droit', chapitres: [1], apa: 'Règlement d’exécution (UE) 2023/138 de la Commission du 21 décembre 2022 établissant une liste d’ensembles de données de forte valeur spécifiques et les modalités de leur publication et de leur réutilisation. (2023). <i>Journal officiel de l’Union européenne</i>, L 19, 43. http://data.europa.eu/eli/reg_impl/2023/138/oj' },
  dataact2023: { type: 'institution', chapitres: [1], apa: 'Commission européenne. (s. d.). <i>Le règlement sur les données expliqué</i>. https://digital-strategy.ec.europa.eu/fr/policies/data-act-explained' },
  omnibus2025: { type: 'droit', chapitres: [1], apa: 'Commission européenne. (2025). <i>Proposition de règlement du Parlement européen et du Conseil modifiant les règlements (UE) 2016/679, (UE) 2018/1724, (UE) 2018/1725 et (UE) 2023/2854 […] (règlement omnibus numérique)</i> (COM(2025) 837 final). https://www.assemblee-nationale.fr/dyn/17/eurodoc/l17e20310_document-europeen-art88-4' },
  /* ---------- Chapitre 0 ---------- */
  openintro2019: { type: 'ouvrage', chapitres: [0], apa: 'Diez, D. M., Çetinkaya-Rundel, M. et Barr, C. D. (2019). <i>OpenIntro statistics</i> (4<sup>e</sup> éd.). OpenIntro. https://www.openintro.org/book/os/' }
};
