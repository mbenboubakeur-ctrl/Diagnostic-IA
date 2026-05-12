# Diagnostic IA responsable PME
### Printemps numérique — Forum RH PME 2026

---

## 🎯 Objectif

Application web kiosque destinée à collecter les besoins, usages, freins et attentes des PME concernant l'utilisation responsable de l'IA, en vue de la co-construction d'une **Charte simplifiée d'utilisation responsable de l'IA pour les PME québécoises**.

---

## ✅ Fonctionnalités implémentées

### Interface participant (`index.html`)
- **Écran 1** — Accueil avec présentation et note de confidentialité
- **Écran 2** — Consentement obligatoire + coordonnées (prénom, nom, organisation, fonction, courriel, téléphone optionnel, taille d'organisation, secteur)
- **Écran 3** — Niveau d'adoption de l'IA (choix unique)
- **Écran 4** — Usages actuels ou envisagés (choix multiples)
- **Écran 5** — Freins principaux (choix multiples)
- **Écran 6** — Risques perçus (choix multiples)
- **Écran 7** — Besoins concrets (texte libre + outils souhaités)
- **Écran 8** — Priorité d'action (choix unique)
- **Écran 9** — Feedback personnalisé + 4 profils + boutons CTA
- **Mode kiosque** : bouton "Nouveau diagnostic" pour réinitialiser
- **Validation** : courriel, consentement, champs obligatoires
- **Persistance** : soumission via API REST vers la table `responses`

### Interface admin (`admin.html`)
- Connexion sécurisée par mot de passe
- **Vue d'ensemble** : KPIs, graphiques adoption/secteur/taille/priorités
- **Profils générés** : distribution et profil par secteur
- **Freins & risques** : listes de fréquences avec barres visuelles
- **Besoins & outils** : fréquences + consultation des réponses ouvertes
- **Toutes les réponses** : tableau paginé avec recherche
- **Export** : CSV complet, résumé statistique, réponses ouvertes, abonnés
- **Filtres** : par taille, secteur et niveau d'adoption
- Mot de passe : `pnum2026!`

### 4 profils de feedback automatique
| Profil | Critère |
|--------|---------|
| 🌱 Découverte | N'utilise pas encore l'IA ou ne sait pas |
| 🔬 Expérimentation | Teste quelques outils |
| 🏗️ Structuration | Certaines équipes utilisent régulièrement |
| 🚀 Passage à l'échelle | IA intégrée à certains processus |

---

## 📁 Structure du projet

```
index.html              Diagnostic participant (9 écrans)
admin.html              Tableau de bord administrateur
css/
  style.css             Styles participant
  admin.css             Styles admin
js/
  app.js                Logique participant (navigation, validation, profils)
  admin.js              Logique admin (charts, filtres, exports CSV)
README.md               Ce fichier
```

---

## 🔗 URIs fonctionnels

| Chemin | Description |
|--------|-------------|
| `/`    | Application participant (diagnostic) |
| `/index.html` | Application participant |
| `/admin.html` | Tableau de bord admin (mot de passe requis) |

### API REST utilisée

| Méthode | Endpoint | Usage |
|---------|----------|-------|
| `POST` | `tables/responses` | Enregistrer une réponse |
| `PATCH` | `tables/responses/{id}` | Mettre à jour un enregistrement (abonnements) |
| `GET` | `tables/responses?page=&limit=` | Lister les réponses (admin) |

---

## 🗄️ Modèle de données — Table `responses`

| Champ | Type | Description |
|-------|------|-------------|
| `id` | text | Identifiant unique (UUID) |
| `created_at` | datetime | Horodatage automatique |
| `first_name` | text | Prénom |
| `last_name` | text | Nom |
| `organization` | text | Nom de l'organisation |
| `role` | text | Fonction |
| `email` | text | Courriel |
| `phone` | text | Téléphone (optionnel) |
| `organization_size` | text | Taille de l'organisation |
| `sector` | text | Secteur d'activité |
| `ai_adoption_level` | text | Niveau d'adoption IA |
| `ai_use_cases` | array | Usages IA |
| `main_barriers` | array | Freins principaux |
| `perceived_risks` | array | Risques perçus |
| `concrete_needs_text` | rich_text | Besoins en texte libre |
| `useful_tools` | array | Outils souhaités |
| `priority_action` | text | Priorité d'action |
| `generated_profile` | text | Profil calculé automatiquement |
| `consent_given` | bool | Consentement donné |
| `wants_guide` | bool | Souhaite le guide IA |
| `wants_charter_news` | bool | Souhaite être informé de la charte |

---

## 🎨 Design

- **Couleurs** : Noir #0B0D0C · Vert #6FBF4A · Blanc #FFFFFF · Gris #8E9490
- **Typographie** : Space Grotesk (titres) + Inter (corps)
- **Responsive** : Tablette, ordinateur, kiosque
- **Accessibilité** : ARIA labels, contraste élevé, grands boutons tactiles

---

## 🔐 Sécurité & confidentialité

- Consentement obligatoire avant soumission
- Note de confidentialité visible dès l'accueil
- Aucune donnée confidentielle demandée
- Données utilisées de façon agrégée
- Interface admin protégée par mot de passe de session

---

## 🚀 Prochaines étapes recommandées

- [ ] Personnaliser le mot de passe admin (actuellement `pnum2026!`)
- [ ] Ajouter un lien vers le guide express IA (PDF à créer)
- [ ] Ajouter un système de notification par courriel (service tiers)
- [ ] Intégrer le logo officiel du Printemps numérique
- [ ] Ajouter une question de NPS (satisfaction du diagnostic)
- [ ] Créer une version imprimable du feedback personnalisé
- [ ] Ajouter des graphiques d'évolution dans le temps (admin)

---

*Printemps numérique — Forum RH PME 2026*
