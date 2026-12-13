# SADIM PWA
Déployer tout le contenu du dossier à la racine d’un dépôt GitHub Pages (HTTPS), ou tester avec `python -m http.server 8000` dans ce dossier puis http://localhost:8000. Ne pas ouvrir index.html directement pour tester la PWA.

Avant migration : exporter les profils dans l’ancienne application, puis importer dans la nouvelle via le menu profils. Garder la même origine et le même navigateur. Les données restent dans localStorage, avec copie IndexedDB et export JSON global. La copie IndexedDB n’est pas restaurée automatiquement. Pas de synchronisation entre appareils. Pour chaque publication modifier CACHE dans service-worker.js ; fermer tous les onglets SADIM pour activer la nouvelle version. Les polices externes et la recherche de villes nécessitent éventuellement Internet.

Corpus : six entrées héritées non revérifiées, quatre nouvelles entrées sourcées ; sélection sans répétition jusqu’à épuisement du corpus. Les correspondances sont éditoriales.

Les profils personnels et les exports JSON ne doivent jamais être ajoutés au dépôt.
