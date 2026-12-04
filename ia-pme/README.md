# IA & PME

Plateforme du Printemps numérique dans la continuité de la Charte pratique IA & PME. Prototype de démonstration, version de travail de décembre 2026.

Site statique en HTML, CSS et JavaScript, sans dépendance ni serveur. Les fichiers sont prêts à être placés à la racine d’un dépôt GitHub.

## Le parcours

Le site suit les six étapes de la proposition IA & PME. Chaque page indique où l’on se trouve dans le parcours.

| Étape | Page | Ce qu’on y trouve |
| --- | --- | --- |
| 1. Comprendre | `#comprendre` | Cinq familles d’outils, quelles données confier à l’IA, idées reçues, lexique |
| 2. S’évaluer | `#diagnostic` | Autodiagnostic de 32 énoncés sur les 8 dimensions de la proposition, radar, priorités |
| 3. Identifier | `#cas` | Huit fiches sectorielles, filtre, deux usages documentés |
| 4. Se préparer | `#charte` | Cinq réflexes, six étapes, équipe et changement, vigilance RH, dix engagements |
| 5. Passer à l’action | `#essai` | Fiche d’essai, grille de 14 vérifications, calcul du gain réel, plan sur 12 mois |
| 6. Être orienté | `#ressources/aide` | Organismes d’accompagnement et de financement |

La page **Agents IA** (`#agents`) présente quatre degrés d’autonomie, une simulation sur trois demandes fictives, six risques propres aux agents et un modèle de mandat.

## Fichiers

| Fichier | Rôle |
| --- | --- |
| `index.html` | Gabarit de la page, en-tête et pied de page |
| `style.css` | Design, couleurs, adaptation aux petits écrans et impression |
| `contenu.js` | **Tous les textes** : cas, dimensions du diagnostic, grille, modèles, sources |
| `app.js` | Navigation, formulaires, calculs et sauvegarde locale |
| `fonts/archivo-variable.woff2` | Police Archivo hébergée sur le site (licence SIL OFL, voir `fonts/OFL.txt`) |
| `charte-ia-pme.pdf`, `charte-couverture.webp` | Charte originale et sa couverture |
| `logo-pn-blanc.png`, `logo-pn-encre.png` | Logos du Printemps numérique |
| `.nojekyll` | Publication des fichiers tels quels sur GitHub Pages |

Pour modifier un texte, ouvrez `contenu.js`. Pour changer une couleur, modifiez les variables au début de `style.css`.

## Essayer le site sur votre ordinateur

Ouvrez un terminal dans le dossier `ia-pme`, puis lancez :

```sh
python3 -m http.server 8000
```

Ouvrez ensuite http://localhost:8000. Sur Windows : `py -m http.server 8000`.

## Publier avec GitHub Pages

1. Déposez le contenu du dossier à la racine du dépôt (`index.html` doit être à la racine).
2. Dans **Settings**, puis **Pages**, choisissez **Deploy from a branch**, la branche `main` et le dossier `/(root)`.
3. GitHub affiche l’adresse du site après quelques minutes.

## Données

Les réponses sont conservées dans le stockage local du navigateur, sous la clé `pn.ia-pme.v2`. Rien n’est transmis à un serveur ni à un modèle d’IA. À la première visite, la fiche d’essai, la grille, le calcul et le plan de l’ancienne version (`pn.ia-pme.v1`) sont repris. Les anciennes réponses au diagnostic ne le sont pas, puisque les dimensions ont changé.

La simulation d’agent suit des scénarios fictifs écrits dans le code. Un branchement à un vrai modèle d’IA serait un développement distinct.

## Contenus et crédits

La Charte PDF conserve ses crédits et ses sources. Elle a été réalisée avec la participation financière du gouvernement du Québec. Les références de la plateforme sont dans la page **Méthode et sources** et dans `contenu.js`.
