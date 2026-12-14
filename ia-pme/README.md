# IA & PME

Plateforme du Printemps numérique dans la continuité de la Charte pratique IA & PME. Prototype de démonstration, version de travail de décembre 2026.

Site statique en HTML, CSS et JavaScript, sans dépendance ni serveur. La plateforme est publiée dans le dossier `ia-pme/` du dépôt `Diagnostic-IA`. Le flux de vérification mensuelle se trouve à la racine du dépôt, dans `.github/workflows/`.

## Ce que le site offre

**Trois portes d’entrée selon le temps disponible**

| Entrée | Adresse | Durée | Résultat |
| --- | --- | --- | --- |
| Trouver un premier essai | `#demarrer` | 5 min | Une tâche à essayer selon le secteur, la tâche et les données, une fiche préremplie et trois premiers gestes |
| Diagnostic éclair | `#diagnostic/eclair` | 2 min | Huit questions, un portrait indicatif et un plan d’action |
| Diagnostic complet | `#diagnostic/complet` | 10 min | Trente-deux énoncés, un score sur 160 et un plan d’action détaillé |

**Le parcours en six étapes** : Comprendre (`#comprendre`), S’évaluer (`#diagnostic`), Identifier (`#cas`), Se préparer (`#charte`), Passer à l’action (`#essai`), Être orienté (`#ressources/aide`). La page **Agents IA** (`#agents`) complète le parcours.

**Contenus**

- 14 cas d’usage sectoriels, filtrables par secteur et par tâche, et 5 usages documentés (4 entreprises québécoises, 1 étude de terrain).
- 10 modèles téléchargeables et 8 consignes d’usage général, en plus des consignes de chaque cas.
- Un répertoire de 27 ressources vérifiées, classées en cinq catégories : s’orienter, financer, former, encadrer, données.

## Comment fonctionnent les recommandations

Le moteur est dans `app.js` (fonction `analyze`). Les règles sont explicites et modifiables :

1. **Actions par énoncé.** Chacun des 32 énoncés porte sa propre action, son effort estimé (15 min, 1 h, ½ journée), un lien vers l’outil utile et, au besoin, une variante pour les personnes qui travaillent seules. Ces données sont dans `contenu.js`, sous `dims[].q`.
2. **Priorité.** Les énoncés cotés 3 ou moins sont classés selon leur écart (moins la pratique est avancée, plus l’action passe en premier) et le poids de leur dimension (`dims[].weight`). Au plus deux actions par dimension.
3. **Alertes croisées.** Six règles combinent les dimensions, par exemple « usages répandus et sécurité faible ». Elles font remonter les actions concernées. Les textes sont dans `contenu.js`, sous `alerts`. Trois alertes au plus s’affichent.
4. **Calendrier.** Les six actions retenues sont classées par effort et réparties en trois horizons : cette semaine, ce mois-ci, d’ici trois mois.
5. **Suggestions.** Deux cas d’usage selon le profil (secteur, tâche) et jusqu’à trois ressources selon les dimensions prioritaires.

Le diagnostic éclair utilise l’énoncé clé de chaque dimension (`dims[].key`). Son portrait est indicatif et ne donne pas de total.

## Fichiers

| Fichier | Rôle |
| --- | --- |
| `index.html` | Gabarit de la page, en-tête et pied de page |
| `style.css` | Design, couleurs, adaptation aux petits écrans et impression |
| `contenu.js` | **Tous les textes** : cas, énoncés et actions du diagnostic, alertes, modèles, consignes, répertoire, sources, dates de vérification, journal des mises à jour |
| `app.js` | Navigation, formulaires, moteur de recommandations, calculs et sauvegarde locale |
| `outils/verifier-contenus.mjs` | Vérificateur des liens et des dates de revue |
| `../.github/workflows/verifier-contenus.yml` | Exécution mensuelle du vérificateur sur GitHub |
| `fonts/archivo-variable.woff2` | Police Archivo hébergée sur le site (licence SIL OFL, voir `fonts/OFL.txt`) |
| `charte-ia-pme.pdf`, `charte-couverture.webp` | Charte originale et sa couverture |
| `logo-pn-blanc.png`, `logo-pn-encre.png` | Logos du Printemps numérique |

## Tenir les contenus à jour

Chaque source (`refs`), chaque cas (`cases[].reviewed`) et la boîte à outils (`templatesReviewed`) portent une date de vérification au format AAAA-MM-JJ. Le cycle de revue est fixé dans `meta.reviewMonths` (6 mois).

**Chaque mois, automatiquement.** Le flux GitHub `Vérifier les contenus` teste tous les liens et repère les éléments dont la revue est due dans les 30 jours. S’il trouve un lien brisé ou une revue due, il ouvre un signalement (issue) avec le rapport. Pour le lancer à la main : onglet **Actions**, puis **Vérifier les contenus**, puis **Run workflow**. Certains sites refusent les robots : ils apparaissent dans « à vérifier à la main ».

**Tous les six mois, par une personne.** La page `#suivi` du site liste tous les éléments, leur dernière vérification et leur état. Elle permet de télécharger la liste en CSV pour répartir le travail.

**Pour mettre à jour un élément :**

1. Ouvrez la source et vérifiez que l’information est toujours exacte : programme ouvert, conditions, chiffres, lien.
2. Dans `contenu.js`, corrigez le texte au besoin et remplacez la date par celle du jour.
3. Si une source n’est plus valide, retirez-la du répertoire (`directory`) ou remplacez-la par une source officielle équivalente.
4. Ajoutez une ligne au journal (`changelog`) et publiez sur GitHub.

**Pour ajouter un cas d’usage**, copiez un objet de `cases` et remplissez tous les champs, dont `sectors` (identifiants de la liste `sectors`, ou liste vide pour tous les secteurs), `tasks` (identifiants de la liste `tasks`), `source` (identifiant d’une entrée de `refs`) et `reviewed`.

**Pour ajouter une ressource**, ajoutez la source dans `refs` (organisme, titre, lien, description, date), puis une entrée dans `directory` avec sa catégorie et son public.

**Signalements du public.** Pour afficher un lien « Signaler une erreur » dans le pied de page, inscrivez une adresse courriel dans `meta.contact`.

Vous pouvez aussi lancer le vérificateur sur votre ordinateur (Node 18 ou plus récent) : `node outils/verifier-contenus.mjs`.

## Essayer le site sur votre ordinateur

Ouvrez un terminal dans le dossier `ia-pme`, puis lancez `python3 -m http.server 8000` (sur Windows : `py -m http.server 8000`). Ouvrez ensuite http://localhost:8000.

## Publier avec GitHub Pages

1. Placez les fichiers de la plateforme dans `ia-pme/` et le flux de vérification dans `.github/workflows/` à la racine du dépôt.
2. Dans **Settings**, puis **Pages**, choisissez **Deploy from a branch**, la branche `main` et le dossier `/(root)`.
3. Après le déploiement, ouvrez [IA & PME](https://mbenboubakeur-ctrl.github.io/Diagnostic-IA/ia-pme/).

## Données

Les réponses sont conservées dans le stockage local du navigateur, sous la clé `pn.ia-pme.v2`. Rien n’est transmis à un serveur ni à un modèle d’IA. La simulation d’agent suit des scénarios fictifs écrits dans le code.

## Contenus et crédits

La Charte PDF conserve ses crédits et ses sources. Elle a été réalisée avec la participation financière du gouvernement du Québec. Les références de la plateforme sont dans la page **Méthode et sources** et dans `contenu.js`.
