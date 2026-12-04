'use strict';
/* Contenus de la plateforme IA & PME.
   Modifiez les textes ici : app.js ne contient que la logique d’affichage. */
window.IA_PME_CONTENU = {
  "refs": {
    "charte": [
      "Printemps numérique et MOKAFAD",
      "Charte pratique IA & PME, octobre 2026",
      "charte-ia-pme.pdf",
      "Cinq réflexes, six étapes et une grille pour décider du sort d’un essai."
    ],
    "cyber": [
      "Centre canadien pour la cybersécurité",
      "Adoption prudente de l’IA agentive",
      "https://www.cyber.gc.ca/fr/orientation/adoption-prudente-lia-agentive",
      "Limiter les droits d’un agent, surveiller ses actions et prévoir une interruption."
    ],
    "sct": [
      "Secrétariat du Conseil du Trésor du Canada",
      "Guide sur l’utilisation de l’intelligence artificielle agentive",
      "https://www.canada.ca/fr/gouvernement/systeme/gouvernement-numerique/innovations-gouvernementales-numeriques/utilisation-responsable-ai/ia-generative/guide-utilisation-intelligence-artificielle-agentive.html",
      "Guide fédéral. Les questions sur le mandat et l’autonomie peuvent aussi aider une PME."
    ],
    "cai": [
      "Commission d’accès à l’information du Québec",
      "Utilisation et communication des renseignements personnels",
      "https://www.cai.gouv.qc.ca/protection-renseignements-personnels/information-entreprises-privees/utilisation-communication-renseignements-personnels",
      "Vérifier les conditions d’utilisation des renseignements et les règles relatives aux décisions entièrement automatisées."
    ],
    "loi": [
      "LégisQuébec",
      "Loi sur la protection des renseignements personnels dans le secteur privé",
      "https://www.legisquebec.gouv.qc.ca/fr/document/lc/P-39.1",
      "Repères québécois pour les projets visés par l’article 3.3 et pour les décisions visées par l’article 12.1."
    ],
    "efvp": [
      "Commission d’accès à l’information du Québec",
      "Guide d’accompagnement pour les évaluations des facteurs relatifs à la vie privée",
      "https://www.cai.gouv.qc.ca/uploads/pdfs/CAI_GU_EFVP.pdf",
      "Préparer une évaluation des facteurs relatifs à la vie privée avec la personne responsable."
    ],
    "incident": [
      "Commission d’accès à l’information du Québec",
      "Incidents de confidentialité et mesures de sécurité",
      "https://www.cai.gouv.qc.ca/protection-renseignements-personnels/information-entreprises-privees/incidents-confidentialite-mesures-securite-entreprises",
      "Limiter les préjudices, inscrire l’incident au registre et évaluer les avis requis."
    ],
    "nist": [
      "National Institute of Standards and Technology",
      "AI Risk Management Framework 1.0 (en anglais)",
      "https://www.nist.gov/publications/artificial-intelligence-risk-management-framework-ai-rmf-10",
      "Cadre volontaire pour situer, mesurer et suivre les risques propres à un usage."
    ],
    "ompi": [
      "Organisation Mondiale de la Propriété Intellectuelle",
      "Intelligence artificielle générative et propriété intellectuelle",
      "https://www.wipo.int/publications/fr/details.jsp?id=4713",
      "Examiner les licences des contenus et les conditions du fournisseur avant de diffuser."
    ],
    "qje": [
      "Brynjolfsson, Li et Raymond",
      "Generative AI at Work, The Quarterly Journal of Economics, 2025 (en anglais)",
      "https://doi.org/10.1093/qje/qjae044",
      "Étude en service à la clientèle. Les gains varient selon l’expérience et le contexte de travail."
    ],
    "dolbec": [
      "Patates Dolbec",
      "L’intelligence artificielle au service des pommes de terre, 2024",
      "https://patatesdolbec.com/2024/11/25/lintelligence-artificielle-au-service-des-pommes-de-terre/",
      "Témoignage de l’entreprise sur le tri optique de ses produits au Québec."
    ],
    "hec": [
      "HEC Montréal",
      "Formation sur l’utilisation responsable de l’IA au travail",
      "https://formationia.hec.ca/",
      "Pour former des collègues en français à partir de situations professionnelles. Inscription auprès de HEC Montréal."
    ],
    "iq": [
      "Investissement Québec",
      "Transformation numérique et plan d’intégration de l’IA",
      "https://www.investquebec.com/fr/accompagnement/transformation-technologique/transformation-numerique",
      "Pour établir les priorités d’un projet et discuter d’accompagnement avec une personne-conseil."
    ],
    "cctt": [
      "Réseau des CCTT",
      "Répertoire des centres de recherche appliquée",
      "https://reseaucctt.ca/centres",
      "Pour trouver, selon votre domaine et votre région, un centre qui peut vous aider à tester un procédé."
    ],
    "pari": [
      "Conseil national de recherches Canada",
      "PARI CNRC • Soutien financier à l’innovation technologique",
      "https://nrc.canada.ca/fr/soutien-linnovation-technologique/soutien-financier-linnovation-technologique",
      "Pour une PME canadienne constituée en société et à but lucratif qui développe une innovation technologique. Le programme évalue l’admissibilité et le projet."
    ]
  },
  "cases": [
    {
      "id": "service",
      "sector": "Commerce de détail",
      "title": "Préparer une réponse à un retour",
      "area": "Service à la clientèle",
      "problem": "Les mêmes questions sur les retours reviennent chaque semaine.",
      "test": "Utilisez dix demandes fictives et une politique approuvée. Demandez un brouillon qui cite la règle et indique les éléments manquants.",
      "review": "Le service à la clientèle vérifie le délai, l’état du produit et la règle applicable. Il décide de l’exception et envoie la réponse.",
      "measure": "Temps total par demande, corrections majeures et promesses de remboursement injustifiées.",
      "stop": "Une promesse de remboursement hors politique impose l’arrêt et la révision de la consigne.",
      "simple": "Un modèle de réponse et un lien vers la politique peuvent suffire.",
      "prompt": "À partir uniquement de la politique jointe, prépare un brouillon pour cette demande fictive. Cite le passage utile. Indique les faits manquants. Laisse le montant et la décision au service à la clientèle.",
      "source": "qje"
    },
    {
      "id": "atelier",
      "sector": "Fabrication",
      "title": "Transformer une consigne en aide-mémoire",
      "area": "Production",
      "problem": "Deux équipes décrivent différemment la même procédure de rangement.",
      "test": "Faites résumer deux consignes de rangement déjà approuvées. Demandez aux équipes de jour et de soir de repérer les étapes oubliées.",
      "review": "La personne responsable de l’atelier compare chaque phrase à la consigne d’origine. Excluez le pilotage de machines et les consignes de sécurité du test.",
      "measure": "Minutes de préparation, étapes omises et clarté pour les deux quarts.",
      "stop": "Une étape inventée ou une consigne de sécurité ajoutée suspend la diffusion.",
      "simple": "Un gabarit commun de procédure peut résoudre le problème.",
      "prompt": "Transforme cette consigne de rangement approuvée en aide-mémoire. Garde l’ordre exact. Cite la phrase source pour chaque étape. Signale les ambiguïtés.",
      "source": "charte"
    },
    {
      "id": "services",
      "sector": "Services professionnels",
      "title": "Préparer un compte rendu de projet",
      "area": "Gestion de projet",
      "problem": "Après chaque rencontre, une personne reprend les notes pour attribuer les suivis.",
      "test": "Comparez cinq comptes rendus préparés à la main à cinq brouillons construits à partir des mêmes notes fictives.",
      "review": "La personne qui animait la rencontre confirme les décisions, les responsables et les dates avant de distribuer le texte.",
      "measure": "Minutes jusqu’au compte rendu approuvé et nombre d’attributions erronées.",
      "stop": "Une obligation attribuée à un client sans trace dans les notes impose une correction avant diffusion.",
      "simple": "Un gabarit de prise de notes peut suffire.",
      "prompt": "Extrais de ces notes fictives les décisions, les responsables et les dates explicitement convenus. Inscris « à confirmer » dès qu’un élément manque.",
      "source": "ompi"
    },
    {
      "id": "tourisme",
      "sector": "Tourisme et hôtellerie",
      "title": "Préparer des réponses aux visiteurs",
      "area": "Accueil",
      "problem": "L’équipe répond souvent aux mêmes questions sur les horaires et l’accessibilité.",
      "test": "Testez six questions en français et en anglais à partir de la fiche d’accueil à jour. Incluez une demande d’accès pour un fauteuil roulant.",
      "review": "La personne à l’accueil vérifie chaque horaire et chaque détail d’accessibilité auprès de la fiche avant de répondre.",
      "measure": "Temps de réponse utilisable et nombre d’affirmations sans source dans chaque langue.",
      "stop": "Un renseignement d’accessibilité inventé exige de suspendre l’usage et de corriger la fiche.",
      "simple": "Une foire aux questions bilingue peut convenir.",
      "prompt": "Rédige une réponse courte dans la langue du visiteur à partir de la fiche ci-dessous. Si un renseignement est absent, propose de vérifier auprès de l’accueil.",
      "source": "charte"
    },
    {
      "id": "transport",
      "sector": "Transport et logistique",
      "title": "Repérer les exceptions de livraison",
      "area": "Répartition",
      "problem": "La répartition parcourt des avis de livraison pour repérer les retards à examiner.",
      "test": "Faites classer vingt avis fictifs selon un petit nombre de motifs définis. Comparez la liste avec celle établie par la répartition.",
      "review": "La personne qui répartit les livraisons confirme l’exception et décide du suivi auprès du client. L’outil ne change aucun itinéraire.",
      "measure": "Retards manqués, fausses alertes et minutes de vérification.",
      "stop": "Un avis urgent ignoré déclenche une révision des règles et du test.",
      "simple": "Un filtre par statut peut déjà repérer les retards explicites.",
      "prompt": "Classe ces avis fictifs selon les motifs fournis. Pour chaque exception, cite les mots qui justifient le classement et signale les cas ambigus.",
      "source": "nist"
    },
    {
      "id": "agro",
      "sector": "Agriculture et agroalimentaire",
      "title": "Évaluer le tri visuel d’un lot",
      "area": "Contrôle de qualité",
      "problem": "Une équipe veut savoir si des photos permettent de repérer un défaut d’apparence récurrent.",
      "test": "Constituez un petit lot de photos d’essai pris sous plusieurs éclairages. Faites-le classer d’abord par la personne qui contrôle la qualité, puis à l’aide de l’outil.",
      "review": "Le responsable qualité compare les classements. Toute décision de salubrité suit le processus professionnel de l’entreprise.",
      "measure": "Bons produits écartés et défauts d’apparence manqués, comptés séparément.",
      "stop": "Un résultat incertain reste au contrôle manuel. Toute confusion avec une décision de salubrité suspend l’essai.",
      "simple": "Un réglage d’éclairage ou un guide photo partagé peut améliorer la concordance.",
      "prompt": "Prépare une fiche de comparaison pour notre essai de tri visuel. Prévois la référence de la photo, l’avis humain, l’avis de l’outil et les écarts. Utilise des images de démonstration.",
      "source": "dolbec"
    },
    {
      "id": "energie",
      "sector": "Économie verte",
      "title": "Expliquer un écart de consommation",
      "area": "Opérations",
      "problem": "Une personne prépare chaque mois un bilan à partir des relevés d’un bâtiment.",
      "test": "Utilisez des totaux fictifs de consommation et une feuille de calcul vérifiée. Faites rédiger une courte explication des écarts déjà calculés.",
      "review": "La personne responsable de l’énergie valide les unités, les périodes et les causes qui restent à confirmer.",
      "measure": "Temps de préparation, chiffres reproduits sans erreur et causes présentées sans preuve.",
      "stop": "Une unité ou une période erronée bloque la diffusion.",
      "simple": "Une formule et un graphique dans le tableur peuvent suffire.",
      "prompt": "Rédige une note à partir de ces variations déjà calculées. Conserve les unités et distingue les observations des causes à vérifier sur place.",
      "source": "nist"
    },
    {
      "id": "social",
      "sector": "Économie sociale et OBNL",
      "title": "Trouver une réponse dans un guide de services",
      "area": "Services de proximité",
      "problem": "L’équipe d’accueil consulte plusieurs pages pour orienter une personne.",
      "test": "Choisissez dix questions fictives et un guide de services public daté. Faites citer le passage qui soutient chaque proposition.",
      "review": "L’accueil vérifie le passage et propose un contact humain pour les situations particulières. L’équipe conserve la décision sur l’accès aux services.",
      "measure": "Orientations exactes, situations ambiguës correctement signalées et temps de recherche.",
      "stop": "Une réponse qui refuse un service à une personne exige une reprise humaine immédiate.",
      "simple": "Un index par besoin et par territoire peut suffire.",
      "prompt": "Repère dans le guide le service qui répond à la demande fictive. Indique la page et les critères publiés. Lorsque le guide est muet, indique où vérifier.",
      "source": "cai"
    }
  ],
  "stages": [
    "Non commencé",
    "En réflexion",
    "En développement",
    "Implanté en partie",
    "Implanté et appliqué",
    "Optimisé et revu régulièrement"
  ],
  "stats": [
    {
      "value": 76,
      "label": "ont cité la confidentialité des données comme risque.",
      "answer": "Commencez avec des données fictives et décidez qui peut les consulter.",
      "route": "comprendre/donnees",
      "cta": "Quelles données confier à l’IA"
    },
    {
      "value": 62,
      "label": "ont cité l’incertitude sur le choix des outils comme frein.",
      "answer": "Comparez deux solutions et votre façon de faire actuelle avec les mêmes questions.",
      "route": "ressources/outils",
      "cta": "Questions à poser au fournisseur"
    },
    {
      "value": 52,
      "label": "ont jugé utile une formation courte.",
      "answer": "Un atelier de 20 minutes avec deux collègues, sur une vraie tâche.",
      "route": "charte/equipe",
      "cta": "L’atelier d’équipe"
    }
  ],
  "parcours": [
    [
      "Comprendre",
      "Que peut faire l’IA pour notre entreprise ?",
      "comprendre"
    ],
    [
      "S’évaluer",
      "Sur quoi pouvons-nous déjà nous appuyer ?",
      "diagnostic"
    ],
    [
      "Identifier",
      "Quelle tâche mérite un premier essai ?",
      "cas"
    ],
    [
      "Se préparer",
      "Qui former et qui vérifiera le résultat ?",
      "charte"
    ],
    [
      "Passer à l’action",
      "Comment organiser et mesurer l’essai ?",
      "essai"
    ],
    [
      "Être orienté",
      "Qui peut accompagner notre équipe ?",
      "ressources/aide"
    ]
  ],
  "reflexes": [
    [
      "Quel problème résoudre",
      "Partez d’une tâche précise : réduire un délai, améliorer la qualité ou le service. Notez la situation de départ et vérifiez si une solution plus simple suffit.",
      "Automatiser un processus que vous ne maîtrisez pas."
    ],
    [
      "Quelles données partager",
      "Utilisez un outil approuvé et seulement les données nécessaires. Vérifiez les conditions du fournisseur. Les renseignements personnels et confidentiels exigent une autorisation et des protections adaptées.",
      "Déposer une liste de clients dans un outil non approuvé."
    ],
    [
      "Qui vérifie et décide",
      "Une réponse convaincante peut être fausse. Désignez une personne compétente, avec du temps pour vérifier les faits, les sources et les biais, et le pouvoir de refuser. Informez les personnes du rôle de l’IA dans les décisions importantes.",
      "Copier une réponse sans vérification dans une soumission."
    ],
    [
      "Comment préparer l’équipe",
      "Associez les personnes au choix des usages et formez-les sur leurs tâches. Prévoyez du temps pour apprendre et discuter des difficultés. Entretenez les compétences nécessaires pour travailler sans l’outil.",
      "Laisser chacun apprendre seul, sans règles communes."
    ],
    [
      "Quel bénéfice obtenir",
      "Comparez temps total, qualité et coûts sur des tâches comparables, avec et sans IA. Comptez les corrections. Réinvestissez les gains dans le service, l’innovation ou le bien-être de l’équipe. Réévaluez après un changement.",
      "Généraliser un outil sur la seule impression de gagner du temps."
    ]
  ],
  "steps": [
    [
      "Identifier",
      "Choisissez une tâche récurrente. Notez le temps qu’elle prend, les difficultés rencontrées et le résultat à améliorer."
    ],
    [
      "Vérifier",
      "Comparez les solutions et les coûts. Fixez un gain attendu, un niveau de qualité et les erreurs inacceptables. Remplissez la grille."
    ],
    [
      "Encadrer",
      "Notez dans une fiche les usages permis, les données autorisées, la personne responsable et les contrôles. En solo, vous assumez ces rôles."
    ],
    [
      "Préparer l’équipe",
      "Montrez comment donner des consignes claires à l’IA, vérifier ses réponses et protéger les données. Discutez des tâches qui évolueront."
    ],
    [
      "Tester",
      "Essayez sur des cas courants et difficiles, par exemple durant deux à quatre semaines. Au départ, validez avant tout envoi, paiement ou modification par l’IA."
    ],
    [
      "Mesurer et décider",
      "Au bilan, poursuivez si les bénéfices justifient les coûts et les risques. Sinon, ajustez ou arrêtez. Suspendez immédiatement en cas d’incident grave."
    ]
  ],
  "grid": [
    "Le besoin et le bénéfice attendu sont définis.",
    "Le budget couvre les outils, la formation et les contrôles.",
    "L’entreprise autorise cet outil et cet usage.",
    "Les données transmises sont nécessaires et leur usage est autorisé.",
    "Les obligations de vie privée ont été vérifiées avec la personne responsable.",
    "L’utilisation des données pour entraîner l’IA est connue et acceptable.",
    "Le stockage, les accès, la conservation et la suppression sont vérifiés.",
    "Les comptes sont sécurisés et les accès limités aux bonnes personnes.",
    "Une personne compétente peut vérifier et bloquer un résultat ou une action.",
    "Les erreurs graves et les risques de biais sont évalués.",
    "Les droits d’utilisation des contenus transmis et diffusés sont vérifiés.",
    "Les personnes connaissent le rôle de l’IA dans les échanges et décisions importantes.",
    "L’équipe est formée et sait à qui signaler un problème.",
    "Les critères du bilan, sa date et le retour en arrière sont prévus."
  ],
  "commitments": [
    "Confier les décisions importantes à une personne compétente.",
    "Protéger les renseignements personnels.",
    "Sécuriser les données et les accès.",
    "Vérifier les résultats avant de les utiliser.",
    "Expliquer le rôle de l’IA aux personnes concernées.",
    "Chercher les biais et corriger les écarts de traitement.",
    "Respecter les droits d’auteur et les licences.",
    "Former les collègues sur leurs tâches réelles.",
    "Tester les nouvelles idées à une échelle maîtrisée.",
    "Revoir les pratiques après chaque essai ou changement important."
  ],
  "dims": [
    {
      "name": "Stratégie et gouvernance",
      "short": "Stratégie",
      "q": [
        "Nous savons quels problèmes d’affaires l’IA doit nous aider à régler.",
        "Une personne est responsable des usages d’IA et approuve les nouveaux usages.",
        "Les rôles des collègues et des fournisseurs sont documentés.",
        "Nous faisons régulièrement le point sur les usages en cours."
      ],
      "start": "Nommer la personne qui approuve les nouveaux usages et inscrire deux usages permis.",
      "next": "Tester la chaîne d’approbation sur un nouvel usage et noter le délai de décision.",
      "tool": "politique"
    },
    {
      "name": "Maturité numérique et données",
      "short": "Données",
      "q": [
        "Nos informations utiles sont numérisées, à jour et faciles à retrouver.",
        "Nous savons quelles données peuvent être confiées à un outil d’IA.",
        "Nos logiciels principaux permettent d’exporter et de partager l’information.",
        "Une personne veille à la qualité de nos données clés."
      ],
      "start": "Choisir un document de référence à jour, par exemple une politique ou une fiche produit, qui servira de source au premier essai.",
      "next": "Vérifier qu’un fournisseur peut exporter et effacer vos données, et tester l’effacement sur un dossier fictif.",
      "tool": "fournisseur"
    },
    {
      "name": "Usages et occasions",
      "short": "Usages",
      "q": [
        "Nous connaissons les usages d’IA de l’équipe, y compris ceux intégrés à nos logiciels.",
        "Nous avons repéré des tâches fréquentes qui méritent un essai.",
        "Nous comparons une option simple, comme un gabarit ou une formule, avant de choisir l’IA.",
        "Nous avons mené au moins un essai encadré et documenté."
      ],
      "start": "Faire l’inventaire des usages actuels avec l’équipe et choisir une tâche fréquente pour un premier essai.",
      "next": "Comparer deux nouvelles tâches à partir des fiches sectorielles et retenir celle qui offre le meilleur gain vérifié.",
      "tool": "inventaire"
    },
    {
      "name": "Éthique, conformité et transparence",
      "short": "Éthique",
      "q": [
        "L’équipe connaît les usages permis et les usages interdits.",
        "Nous vérifions les droits d’utilisation des contenus transmis et diffusés.",
        "Nous informons les personnes du rôle de l’IA lorsque c’est pertinent.",
        "Nous cherchons les biais et corrigeons les écarts de traitement."
      ],
      "start": "Écrire les règles d’usage avec l’équipe, dont trois usages interdits et la façon de joindre une personne.",
      "next": "Reprendre les tests sur deux profils ou contextes encore peu représentés et consigner les écarts.",
      "tool": "politique"
    },
    {
      "name": "Compétences et main-d’œuvre",
      "short": "Compétences",
      "q": [
        "Les collègues ont été formés sur leurs tâches réelles.",
        "Les gestionnaires savent reconnaître les risques d’un usage.",
        "L’équipe peut consulter un guide de travail.",
        "Nous partageons les erreurs et les pratiques apprises."
      ],
      "start": "Faire un atelier de 20 minutes où deux collègues comparent et corrigent le même brouillon.",
      "next": "Demander à une nouvelle personne de reproduire la vérification sans aide.",
      "tool": "equipe"
    },
    {
      "name": "Sécurité et confidentialité",
      "short": "Sécurité",
      "q": [
        "Nous approuvons les outils avant leur utilisation.",
        "Les renseignements personnels sont protégés et les accès limités.",
        "Nous évaluons les risques des accès donnés à l’IA, y compris aux agents.",
        "Nous savons comment réagir à un incident de confidentialité."
      ],
      "start": "Lister les données autorisées avec la personne responsable des renseignements personnels et préparer la fiche de signalement.",
      "next": "Révoquer un accès d’essai et vérifier que les droits disparaissent effectivement.",
      "tool": "incident"
    },
    {
      "name": "Organisation du travail et changement",
      "short": "Changement",
      "q": [
        "Les personnes concernées participent au choix des usages.",
        "Nous discutons avec l’équipe de l’évolution des tâches.",
        "Nous gardons les compétences pour faire le travail sans l’outil.",
        "Une personne compétente peut revoir et bloquer une décision importante."
      ],
      "start": "Inviter la personne qui fait la tâche à choisir le cas d’essai et à fixer le seuil de qualité.",
      "next": "Faire le point avec l’équipe sur les tâches qui ont changé et sur celles à protéger.",
      "tool": "equipe"
    },
    {
      "name": "Productivité et mesure",
      "short": "Mesure",
      "q": [
        "Nous mesurons le temps réel, vérification comprise.",
        "Nous comparons la qualité et les coûts avec et sans IA.",
        "Nous décidons de poursuivre, d’ajuster ou d’arrêter à partir d’un bilan.",
        "Nous savons à quoi servira le temps libéré."
      ],
      "start": "Mesurer cinq tâches comparables avec et sans IA, en comptant les corrections.",
      "next": "Comparer de nouveau les gains sur un mois et noter à quoi le temps libéré a servi.",
      "tool": "bilan"
    }
  ],
  "families": [
    [
      "Assistant d’IA générative",
      "Produit un texte, une image ou un résumé à partir d’une consigne.",
      "Un brouillon de réponse à partir d’une fiche de garanties approuvée.",
      "Vérifiez chaque affirmation : une réponse convaincante peut être fausse."
    ],
    [
      "IA prédictive",
      "Repère des régularités dans vos données pour estimer la suite.",
      "Une prévision de la demande comparée à votre estimation habituelle.",
      "Comparez sur plusieurs semaines différentes, pas sur une seule."
    ],
    [
      "Vision par ordinateur",
      "Examine des images ou des vidéos pour classer ou repérer.",
      "Le repérage de défauts d’apparence avant l’emballage.",
      "Comptez séparément les bons produits écartés et les défauts manqués."
    ],
    [
      "Automatisation par règles",
      "Suit des étapes fixées d’avance, sans apprendre.",
      "Le classement des demandes qui portent le même code.",
      "Un filtre ou une formule suffit souvent pour une tâche stable."
    ],
    [
      "Agent d’IA",
      "Choisit lui-même des étapes et utilise les outils qu’on lui ouvre pour atteindre un objectif.",
      "La préparation d’un dossier qui consulte une politique, puis un historique client.",
      "Commencez en lecture seule et faites approuver toute action."
    ]
  ],
  "myths": [
    [
      "L’IA, c’est un gros projet technologique.",
      "On commence par une tâche précise, un petit lot de cas fictifs et deux à quatre semaines d’essai."
    ],
    [
      "Si la réponse est bien écrite, elle est exacte.",
      "Une réponse convaincante peut être fausse. Une personne qui connaît le sujet vérifie avant tout envoi."
    ],
    [
      "Le gain se voit tout de suite.",
      "Le gain réel se mesure après la vérification et les corrections, sur des tâches comparables."
    ],
    [
      "Un outil gratuit, c’est sans conséquence.",
      "Les conditions d’utilisation disent où vont vos données et si elles servent à entraîner le modèle."
    ],
    [
      "L’IA remplace l’expertise de l’équipe.",
      "Elle déplace le travail vers la préparation et la vérification. L’expertise de l’équipe devient le contrôle de qualité."
    ]
  ],
  "lexicon": [
    [
      "Consigne",
      "La demande écrite à l’outil. On dit aussi requête ou prompt. Plus elle précise la source, le format et les limites, plus la réponse est utile."
    ],
    [
      "Modèle de langage",
      "Le moteur des assistants conversationnels. Il prédit une suite de mots plausible. Il ne vérifie pas les faits de lui-même."
    ],
    [
      "Réponse inventée",
      "Une affirmation fausse présentée avec assurance. On parle aussi d’hallucination. Demander à l’outil de citer sa source aide à la repérer."
    ],
    [
      "Données d’entraînement",
      "Les contenus qui servent à construire ou améliorer un modèle. Vérifiez si vos données peuvent servir à cette fin chez le fournisseur."
    ],
    [
      "Agent",
      "Un système qui enchaîne des étapes et utilise des outils, comme un courriel ou un logiciel de gestion, pour atteindre un objectif."
    ],
    [
      "Renseignement personnel",
      "Toute information qui permet d’identifier une personne. Retirer un nom ne suffit pas toujours."
    ],
    [
      "Décision automatisée",
      "Une décision fondée exclusivement sur un traitement automatisé de renseignements personnels. La loi québécoise prévoit alors un avis à la personne."
    ],
    [
      "EFVP",
      "Évaluation des facteurs relatifs à la vie privée, exigée pour certains projets qui touchent des renseignements personnels."
    ]
  ],
  "dataLevels": [
    [
      "Sans réserve",
      "Contenus fictifs, documents publics, textes que vous avez rédigés pour diffusion.",
      "ok"
    ],
    [
      "Avec un outil approuvé",
      "Procédures internes, fiches produits, données d’affaires non personnelles. Vérifiez les conditions du fournisseur.",
      "mid"
    ],
    [
      "Avec autorisation et protections",
      "Renseignements personnels de clients ou d’employés, contrats, données financières. Associez la personne responsable.",
      "high"
    ],
    [
      "Jamais",
      "Mots de passe, clés d’accès, numéros de carte ou de compte.",
      "no"
    ]
  ],
  "autonomy": [
    [
      "Suggère",
      "L’outil propose un texte ou une analyse. La personne copie, modifie ou ignore.",
      "Assistant conversationnel",
      "Faible",
      "rien ne part sans vous."
    ],
    [
      "Prépare, une personne approuve",
      "L’agent consulte des sources autorisées et prépare une action. Une personne voit la source et l’action exacte avant de l’autoriser.",
      "Point de départ recommandé pour une PME",
      "Modéré",
      "le contrôle se fait avant l’action."
    ],
    [
      "Agit dans des limites",
      "L’agent exécute certaines actions seul, dans un périmètre étroit, avec un journal et un contrôle après coup.",
      "Après un essai réussi et documenté",
      "Élevé",
      "une erreur peut se répéter avant d’être vue."
    ],
    [
      "Agit seul",
      "L’agent choisit et exécute ses actions sans approbation.",
      "À éviter pour les paiements, les dossiers clients et les décisions qui touchent une personne",
      "Très élevé",
      "perte de contrôle possible."
    ]
  ],
  "agentRisks": [
    [
      "Des accès trop larges",
      "Un agent peut faire tout ce que permettent les comptes qu’on lui ouvre. Un accès en écriture à la boîte courriel ou au logiciel comptable change la nature du risque.",
      "Compte dédié, lecture seule au départ, droits configurés dans le logiciel et non dans la consigne."
    ],
    [
      "Des consignes cachées",
      "Un courriel, une page Web ou un document lu par l’agent peut contenir des instructions qui détournent sa tâche.",
      "Traiter tout contenu externe comme de l’information, jamais comme un ordre. Bloquer les actions sensibles sans approbation."
    ],
    [
      "Des actions en chaîne",
      "Une erreur au début se propage d’une étape à l’autre, parfois à grande vitesse.",
      "Limiter le volume, la durée et les destinataires. Prévoir un bouton d’arrêt testé."
    ],
    [
      "Des coûts qui grimpent",
      "Chaque étape peut être facturée à l’usage. Une boucle mal arrêtée coûte cher.",
      "Plafond de dépenses chez le fournisseur et suivi hebdomadaire."
    ],
    [
      "Des décisions qui touchent une personne",
      "Si l’agent décide seul à partir de renseignements personnels, la loi québécoise prévoit un avis et une possibilité de révision.",
      "Laisser à une personne compétente toute décision sur un client, un employé ou une candidature."
    ],
    [
      "Une trace introuvable",
      "Sans journal, impossible de savoir ce qui a été tenté, avec quelle version de la règle.",
      "Journal des actions proposées, approuvées et exécutées, à accès limité."
    ]
  ],
  "agentRules": [
    [
      "Une tâche précise",
      "Nommez le résultat attendu, les cas hors mandat et la personne à joindre."
    ],
    [
      "Des droits limités dans les logiciels",
      "Commencez en lecture seule, avec un compte dédié et des documents autorisés. Configurez les limites dans les outils eux-mêmes."
    ],
    [
      "Une approbation visible",
      "Montrez la source, le destinataire et l’action exacte avant un envoi, un paiement ou une modification."
    ],
    [
      "Un point d’arrêt",
      "Si une règle manque, si deux sources se contredisent ou si une demande veut élargir les accès, l’agent s’arrête et transmet le dossier."
    ],
    [
      "Un plafond",
      "Fixez un volume, une durée et un budget maximal pour l’essai."
    ],
    [
      "Un journal et une reprise",
      "Consignez la version de la règle, l’action proposée, l’approbation et le résultat. Testez le retrait des droits et la reprise manuelle."
    ]
  ],
  "team": [
    [
      "Associer avant de choisir",
      "La personne qui fait la tâche au quotidien choisit le cas d’essai et fixe le seuil de qualité. Elle sait où sont les pièges."
    ],
    [
      "Former sur les vraies tâches",
      "Une formation courte, sur un document que l’équipe utilise vraiment, vaut mieux qu’une présentation générale."
    ],
    [
      "Parler des tâches qui changent",
      "Dites clairement ce qui évolue, ce qui reste humain et à quoi servira le temps libéré."
    ],
    [
      "Garder la main",
      "Entretenez les compétences pour faire le travail sans l’outil. Une panne ou un changement de fournisseur ne doit pas arrêter l’entreprise."
    ]
  ],
  "rh": {
    "prep": "Rédiger une offre d’emploi, des questions d’entrevue, un document d’accueil ou du matériel de formation. Utilisez des exemples fictifs lorsque des données individuelles ne sont pas nécessaires.",
    "decide": "Présélection, embauche, rendement, promotion, rémunération, discipline ou fin d’emploi. Une personne compétente examine le contexte, repère les biais, prend la décision finale et peut l’expliquer et la revoir."
  },
  "templates": {
    "politique": [
      "Règles d’usage pour l’équipe",
      "À adapter avec les collègues avant un premier essai.",
      "RÈGLES D’USAGE DE L’IA\nÉquipe et date de révision : [à remplir]\nTâches permises et outil approuvé : [préciser]\nDonnées autorisées : [liste précise]. Pour l’essai, utiliser des cas fictifs ou des documents publics non personnels.\nActions exclues : [p. ex. envois automatiques, décisions individuelles ou paiements].\nVérification : [rôle] relit les réponses, vérifie les sources, les droits d’usage et les biais possibles.\nInformation des personnes et demande de révision : [canal et responsable].\nIncident : suspendre l’usage et prévenir [rôle / canal].\nFormation et prochaine révision : [date, responsable]."
    ],
    "inventaire": [
      "Inventaire des usages actuels",
      "Pour savoir ce que l’équipe utilise déjà, sans jugement.",
      "INVENTAIRE DES USAGES D’IA\nDate et personnes consultées : [à remplir]\nPour chaque usage, noter :\n1. La tâche (p. ex. rédiger un courriel, résumer une réunion)\n2. L’outil, y compris les fonctions d’IA intégrées à un logiciel déjà utilisé\n3. Le type de compte : personnel, gratuit ou approuvé par l’entreprise\n4. Les données utilisées : fictives, publiques, internes ou personnelles\n5. Qui vérifie le résultat avant usage\n6. Le temps gagné ou perdu, selon la personne\nUsages à encadrer en priorité : [ceux qui touchent des données personnelles ou des clients]\nTâche retenue pour un premier essai encadré : [à remplir]"
    ],
    "mandat": [
      "Mandat d’un agent IA",
      "Un court document à valider avant d’ouvrir un accès.",
      "MANDAT D’AGENT IA\nObjectif et version : [tâche unique, date]\nPersonne responsable et remplaçante : [rôles]\nSources et droits permis : [documents précis, lecture seule au départ]\nActions permises : [p. ex. préparer un brouillon et citer sa source]\nActions réservées à une personne : [p. ex. envoyer, rembourser, modifier un dossier]\nLimites : [volume, durée, budget, destinataires]\nApprobation : [qui voit la pièce source et l’action exacte avant exécution]\nExceptions : [règle manquante, instruction inattendue, données sensibles]\nJournal : [quoi, où, accès et durée de conservation]\nArrêt : [qui coupe les accès, qui reprend le travail et comment annuler une action lorsque possible]\nEssai sur cas fictifs : [cas normal, cas ambigu, cas bloqué]\nCritères de réussite, date de revue et décision : [à remplir]"
    ],
    "fournisseur": [
      "Questions à poser au fournisseur",
      "Une grille courte pour comparer deux solutions et le processus actuel.",
      "COMPARER DEUX OUTILS\nUsage précis et solution actuelle : [à remplir]\nPour chaque solution A et B, noter :\n1. Peut-elle réaliser le cas d’essai avec la qualité requise ?\n2. Où sont les données ? Qui peut y accéder, les réutiliser ou les effacer ?\n3. Quels droits sont prévus sur les contenus produits ou transmis ?\n4. Peut-on limiter les accès, bloquer un envoi, exporter les journaux et révoquer un agent ?\n5. Quel est le coût total, formation, vérification et sortie comprises ?\n6. Quel est le plan de repli si l’outil devient indisponible ?\nPersonne qui a vérifié les réponses et preuves consultées : [à remplir]\nChoix à tester et raisons : [à remplir]"
    ],
    "equipe": [
      "Atelier d’équipe de 20 minutes",
      "Une activité de formation à faire avec deux collègues.",
      "ATELIER D’ÉQUIPE · 20 MINUTES\n0 à 5 min — Choisir une demande fictive courante et une demande atypique. Nommer la personne qui connaît la tâche.\n5 à 10 min — Produire deux brouillons. Comparer avec la source et relever une erreur, un oubli ou une supposition.\n10 à 15 min — Vérifier si la langue, l’accessibilité ou un contexte minoritaire change la réponse. Noter une correction.\n15 à 20 min — Convenir d’une règle, d’une situation qui exige de l’aide et d’une date de retour. Inscrire qui peut arrêter l’essai.\nNotre règle : [compléter]\nÀ vérifier au bilan : [compléter]"
    ],
    "bilan": [
      "Journal de comparaison",
      "Une ligne par tâche, avec ou sans IA.",
      "JOURNAL DE COMPARAISON\nTâche / difficulté / méthode avec ou sans IA / minutes de préparation / minutes de vérification et de correction / résultat acceptable selon le critère choisi / erreur grave / commentaire.\nChoisir des cas de difficulté comparable. Utiliser le même critère pour les deux méthodes.\nTotaliser les coûts d’outil, d’intégration et de formation sur la même période.\nDécision et motif : [poursuivre, ajuster ou arrêter]\nPersonne responsable et date : [à remplir]"
    ],
    "incident": [
      "Fiche de signalement",
      "Pour organiser la reprise humaine et documenter un incident.",
      "FICHE DE SIGNALEMENT\nDate, usage, outil et personne contactée : [à remplir]\nQue s’est-il passé ? [décrire sans recopier d’information sensible dans cette fiche]\nActions déjà engagées : [suspendre, retirer les accès, reprendre manuellement]\nOù conserver les éléments nécessaires de façon sécurisée ? [emplacement autorisé]\nRenseignements personnels touchés ? [l’évaluer avec la personne responsable]\nSuivi : [registre, évaluation du risque de préjudice et avis requis, le cas échéant]\nConditions de reprise et personne qui approuve : [à remplir]"
    ]
  }
};
