# SADIM · reprise du projet

Le dépôt ciesadim-crypto/SADIM contient la PWA publique [SADIM](https://ciesadim-crypto.github.io/SADIM/). Vérifier les deux branches avant chaque intervention. GitHub Pages publie gh-pages. Partir de main à jour et conserver les changements concurrents. Publier le même commit sur les deux branches par avance rapide. Contrôler la réussite de Pages et tester ensuite l’adresse publique sans paramètre.

## Charte visuelle

Le fichier atmosphere.css contient les règles communes dans la couche atmosphere. Les styles historiques restent dans index.html. Privilégier les variables communes pour toute évolution. Fraunces 365 pour les titres et citations, DM Sans pour le texte et les commandes, Noto Sans Arabic pour l’arabe. Les fichiers locaux et leurs licences sont dans fonts/. Fond bleu nuit #06122a, lumière #f1f6ff, légendes #c2d7f3, surfaces bleues translucides et liserés #badcff38. Rayons de 13 à 14 px pour commandes et menus, 19 à 22 px pour cartes et fenêtres. Lecture sur 65 caractères environ, interligne 1,75. Garder la navigation clavier, la réduction des animations et le sens de lecture arabe.

## Lecture et mouvement

Dans SOMA → NATAL, garder le nom de l’aspect sur les glyphes nacrés qui respirent en 12 secondes, les signes et l’orbe, puis la citation centrée avec auteur et source avant le texte. Les maîtrises, dignités et aspects liés se déplient. SOMA clôt la carte. Le chronomètre flottant appartient à STUDIO hors NATAL. COMPOSE et SOMA gardent leurs minuteries propres.

Les lectures françaises sont dans modules/25-delineation.js. Chaque duo a une entrée littéraire commune. Les paragraphes plus précis combinent aspect, signes et maisons. Enrichir les cas restants par des scènes concrètes, sans diagnostic ni prédiction certaine. Ne jamais publier de profil personnel. Conserver le calcul tropical, maisons en signes entiers, maîtrises traditionnelles et orbe de 5°. Vérifier les citations avant d’en ajouter.

## Livraison

Pour chaque version, modifier le nom du cache dans service-worker.js, le pied de page dans index.html et synchroniser les URL des ressources versionnées dans ces deux fichiers. Inclure les nouveaux fichiers utiles dans ASSETS. Conserver l’origine, le manifeste, les clés sadim-profiles-v1 et sadim-active-profile, IndexedDB, l’export et l’import. Ne jamais demander de supprimer les données du site. Tester à 390 et 1280 px avec un profil fictif, la navigation entre espaces, la lecture natale et le rechargement hors ligne. Si la conversation ne donne pas accès en écriture à GitHub, fournir un correctif applicable et signaler clairement ce qui reste à publier.
