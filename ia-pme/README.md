# IA & PME

Prototype du Printemps numérique dans la continuité de la Charte pratique IA & PME. La plateforme accompagne une PME du choix d’une tâche à l’évaluation de son premier essai.

[Ouvrir la version publique pour tester](https://mbenboubakeur-ctrl.github.io/Diagnostic-IA/ia-pme/)

## Parcours disponibles

- Choisir un cas parmi huit secteurs et préparer une fiche d’essai.
- Compléter un autodiagnostic ou consulter un exemple de résultat.
- Simuler le traitement de trois demandes par un agent IA et décider des actions à approuver.
- Calculer le temps consacré à la préparation, à la relecture et aux corrections.
- Consulter la Charte en PDF et télécharger les outils proposés.

## Lancer une copie locale

Depuis le dossier de la plateforme, lancer `python3 -m http.server 8000`, puis ouvrir [localhost:8000](http://localhost:8000/). Le site utilise HTML, CSS et JavaScript et fonctionne sans clé API.

La navigation utilise des liens relatifs, ce qui permet de publier le projet dans un sous-dossier de GitHub Pages. Les cas et les références se trouvent dans `contenu.js`. Les formulaires et les calculs se trouvent dans `app.js`.

Les réponses et le plan sont conservés dans le navigateur de la personne qui teste. La page **Mes données** permet de les effacer. La simulation d’agent utilise des demandes fictives.

La Charte PDF conserve les crédits du Printemps numérique et de MOKAFAD.
