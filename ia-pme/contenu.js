'use strict';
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
  "dims": [
    [
      "Gouvernance",
      [
        "Nous avons défini pourquoi l’entreprise utilise l’IA.",
        "Une personne est responsable des usages d’IA.",
        "Les rôles des collègues et des fournisseurs sont documentés.",
        "Nous faisons le point sur les projets en cours."
      ],
      "Nommer la personne qui approuve les nouveaux usages et inscrire deux usages permis.",
      "politique"
    ],
    [
      "Données et confidentialité",
      [
        "L’équipe connaît les règles de confidentialité.",
        "Nous protégeons les renseignements personnels.",
        "Nous contrôlons les données confiées aux outils.",
        "L’équipe connaît la marche à suivre en cas d’incident de confidentialité."
      ],
      "Lister les données autorisées pour l’essai avec la personne responsable des renseignements personnels.",
      "incident"
    ],
    [
      "Utilisation responsable",
      [
        "Nous avons décrit les usages permis.",
        "L’équipe connaît les usages interdits.",
        "Une personne vérifie les contenus avant diffusion.",
        "Une personne compétente peut revoir et bloquer une décision importante."
      ],
      "Choisir qui relit un résultat et ce qui doit revenir à une personne avant tout envoi.",
      "politique"
    ],
    [
      "Éthique et biais",
      [
        "Nous repérons les situations qui pourraient créer une discrimination.",
        "Nous vérifions régulièrement la qualité des résultats.",
        "Nous avons une façon de corriger un résultat problématique.",
        "Nous testons les effets sur différentes clientèles."
      ],
      "Ajouter au jeu d’essai deux cas atypiques et consigner les écarts de traitement.",
      "equipe"
    ],
    [
      "Compétences",
      [
        "Les collègues ont été formés sur leurs tâches.",
        "Les gestionnaires savent reconnaître les risques du projet.",
        "L’équipe peut consulter un guide de travail.",
        "Nous partageons les erreurs et les pratiques apprises."
      ],
      "Faire une courte séance où deux collègues comparent et corrigent le même brouillon.",
      "equipe"
    ],
    [
      "Cybersécurité",
      [
        "Nous approuvons les outils avant leur utilisation.",
        "Nous limitons les accès aux données et aux applications.",
        "Nous évaluons les risques propres aux accès accordés à l’IA.",
        "Nous avons un plan pour interrompre l’usage et traiter un incident."
      ],
      "Vérifier les accès de l’outil et tester leur retrait avant d’utiliser des données de l’entreprise.",
      "mandat"
    ],
    [
      "Impacts sur le travail",
      [
        "Nous observons les effets sur le travail quotidien.",
        "Les personnes concernées participent au choix des usages.",
        "Nous mesurons le temps réel, vérification comprise.",
        "Nous examinons où réinvestir le temps libéré."
      ],
      "Mesurer cinq tâches comparables avec et sans IA, en comptant les corrections.",
      "bilan"
    ],
    [
      "Transparence et confiance",
      [
        "Nous expliquons aux clients le rôle de l’IA lorsque c’est pertinent.",
        "Nous identifions les contenus générés lorsque c’est requis.",
        "Nous indiquons comment joindre une personne et signaler une erreur.",
        "Nous recueillons les commentaires sur les usages de l’IA."
      ],
      "Prévoir un contact humain et un court message expliquant le rôle de l’IA pour cet usage.",
      "politique"
    ]
  ],
  "stages": [
    "Non commencé",
    "En réflexion",
    "En développement",
    "Implanté en partie",
    "Implanté et appliqué",
    "Optimisé et revu régulièrement"
  ],
  "grid": [
    "Le besoin et le bénéfice attendu sont définis.",
    "Le budget couvre les outils, la formation et les contrôles.",
    "L’entreprise autorise cet outil et cet usage.",
    "Les données nécessaires sont identifiées et leur usage est autorisé.",
    "La personne responsable a vérifié les obligations de vie privée.",
    "Les conditions de réutilisation des données pour entraîner l’IA sont acceptées.",
    "Le stockage, les accès, la conservation et l’effacement ont été vérifiés.",
    "Les comptes sont sécurisés et les accès sont limités.",
    "Une personne compétente peut vérifier et bloquer le résultat ou l’action.",
    "Les erreurs graves possibles et les risques de biais sont évalués.",
    "Les droits d’utilisation des contenus transmis et diffusés sont vérifiés.",
    "Les personnes connaissent le rôle de l’IA dans les décisions importantes.",
    "L’équipe est formée et sait à qui signaler un problème.",
    "Les critères et la date de bilan ainsi que le retour en arrière sont prévus."
  ],
  "reflexes": [
    [
      "Le besoin",
      "Quelle tâche revient souvent et mérite du temps de votre équipe ?"
    ],
    [
      "Les données",
      "Quelles informations pouvez-vous utiliser avec cet outil ?"
    ],
    [
      "La décision",
      "Qui peut vérifier, corriger ou refuser le résultat ?"
    ],
    [
      "L’équipe",
      "Qui connaît cette tâche et participera à l’essai ?"
    ],
    [
      "Le bénéfice",
      "Que devrez-vous observer pour que l’essai en vaille la peine ?"
    ]
  ],
  "steps": [
    [
      "Identifier",
      "Décrire la tâche et chronométrer la façon de faire actuelle."
    ],
    [
      "Vérifier",
      "Comparer les options et fixer le niveau de qualité attendu."
    ],
    [
      "Encadrer",
      "Écrire les règles, les accès permis et le nom de la personne responsable."
    ],
    [
      "Préparer l’équipe",
      "Faire un essai guidé avec les collègues qui connaissent le travail."
    ],
    [
      "Tester",
      "Essayer pendant deux à quatre semaines sur des cas courants et difficiles."
    ],
    [
      "Mesurer et décider",
      "Inclure la relecture dans le bilan. Poursuivre, ajuster ou arrêter."
    ]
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
  "templates": {
    "politique": [
      "Règles d’usage pour l’équipe",
      "À adapter avec les collègues avant un premier essai.",
      "RÈGLES D’USAGE DE L’IA\nÉquipe et date de révision : [à remplir]\nTâches permises et outil approuvé : [préciser]\nDonnées autorisées : [liste précise]. Pour l’essai, utiliser des cas fictifs ou des documents publics non personnels.\nActions exclues : [p. ex. envois automatiques, décisions individuelles ou paiements].\nVérification : [rôle] relit les réponses, vérifie les sources, les droits d’usage et les biais possibles.\nInformation des personnes et demande de révision : [canal et responsable].\nIncident : suspendre l’usage et prévenir [rôle / canal].\nFormation et prochaine révision : [date, responsable]."
    ],
    "mandat": [
      "Mandat d’un agent IA",
      "Un court document à valider avant d’ouvrir un accès.",
      "MANDAT D’AGENT IA\nObjectif et version : [tâche unique, date]\nPersonne responsable et remplaçante : [rôles]\nSources et droits permis : [documents précis, lecture seule au départ]\nActions permises : [p. ex. préparer un brouillon et citer sa source]\nActions réservées à une personne : [p. ex. envoyer, rembourser, modifier un dossier]\nLimites : [volume, durée, budget, destinataires]\nApprobation : [qui voit la pièce source et l’action exacte avant exécution]\nExceptions : [règle manquante, instruction inattendue, données sensibles]\nJournal : [quoi, où, accès et durée de conservation]\nArrêt : [qui coupe les accès, qui reprend le travail et comment annuler une action lorsque possible]\nEssai sur cas fictifs : [cas normal, cas ambigu, cas bloqué]\nCritères de réussite, date de revue et décision : [à remplir]"
    ],
    "equipe": [
      "Atelier d’équipe de 20 minutes",
      "Une activité de formation à faire avec deux collègues.",
      "ATELIER D’ÉQUIPE · 20 MINUTES\n0 à 5 min — Choisir une demande fictive courante et une demande atypique. Nommer la personne qui connaît la tâche.\n5 à 10 min — Produire deux brouillons. Comparer avec la source et relever une erreur, un oubli ou une supposition.\n10 à 15 min — Vérifier si la langue, l’accessibilité ou un contexte minoritaire change la réponse. Noter une correction.\n15 à 20 min — Convenir d’une règle, d’une situation qui exige de l’aide et d’une date de retour. Inscrire qui peut arrêter l’essai.\nNotre règle : [compléter]\nÀ vérifier au bilan : [compléter]"
    ],
    "incident": [
      "Fiche de signalement",
      "Pour organiser la reprise humaine et documenter un incident.",
      "FICHE DE SIGNALEMENT\nDate, usage, outil et personne contactée : [à remplir]\nQue s’est-il passé ? [décrire sans recopier d’information sensible dans cette fiche]\nActions déjà engagées : [suspendre, retirer les accès, reprendre manuellement]\nOù conserver les éléments nécessaires de façon sécurisée ? [emplacement autorisé]\nRenseignements personnels touchés ? [l’évaluer avec la personne responsable]\nSuivi : [registre, évaluation du risque de préjudice et avis requis, le cas échéant]\nConditions de reprise et personne qui approuve : [à remplir]"
    ],
    "bilan": [
      "Journal de comparaison",
      "Une ligne par tâche, avec ou sans IA.",
      "JOURNAL DE COMPARAISON\nTâche / difficulté / méthode avec ou sans IA / minutes de préparation / minutes de vérification et de correction / résultat acceptable selon le critère choisi / erreur grave / commentaire.\nChoisir des cas de difficulté comparable. Utiliser le même critère pour les deux méthodes.\nTotaliser les coûts d’outil, d’intégration et de formation sur la même période.\nDécision et motif : [poursuivre, ajuster ou arrêter]\nPersonne responsable et date : [à remplir]"
    ],
    "fournisseur": [
      "Questions à poser au fournisseur",
      "Une grille courte pour comparer deux solutions et le processus actuel.",
      "COMPARER DEUX OUTILS\nUsage précis et solution actuelle : [à remplir]\nPour chaque solution A et B, noter :\n1. Peut-elle réaliser le cas d’essai avec la qualité requise ?\n2. Où sont les données ? Qui peut y accéder, les réutiliser ou les effacer ?\n3. Quels droits sont prévus sur les contenus produits ou transmis ?\n4. Peut-on limiter les accès, bloquer un envoi, exporter les journaux et révoquer un agent ?\n5. Quel est le coût total, formation, vérification et sortie comprises ?\n6. Quel est le plan de repli si l’outil devient indisponible ?\nPersonne qui a vérifié les réponses et preuves consultées : [à remplir]\nChoix à tester et raisons : [à remplir]"
    ]
  }
};

