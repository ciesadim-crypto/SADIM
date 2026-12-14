# SADIM · reprise du projet

Le dépôt ciesadim-crypto/SADIM contient la PWA publique [SADIM](https://ciesadim-crypto.github.io/SADIM/). Vérifier les deux branches avant chaque intervention. GitHub Pages publie gh-pages. Partir de main à jour et conserver les changements concurrents. Publier le même commit sur les deux branches par avance rapide. Contrôler la réussite de Pages et tester ensuite l’adresse publique sans paramètre.

## Charte visuelle

Le fichier atmosphere.css contient les règles communes dans la couche atmosphere. Les styles historiques restent dans index.html. Privilégier les variables communes pour toute évolution. Depuis la v22, conserver le bleu nuit grisé irisé, les panneaux transparents, Instrument Sans pour la lecture et Archivo pour les titres et la navigation. Alexandria pour l’arabe. Conserver les capsules de la v20. Chaque bouton sélectionné active sa nébuleuse et son texte lumineux. Mercure derrière SOMA, Vénus derrière STUDIO, Mars derrière COMPOSE. Dans toutes les vues, placer les trois glyphes néon derrière le titre de leur aspect, centrés sur le même axe. Réutiliser light.js et atmosphere.css. Le texte reste aéré, justifié, dernière ligne centrée. Titres et citations centrés. Éviter les cadres imbriqués et les superpositions de traits. Garder la navigation clavier, la réduction des animations et le sens de lecture arabe.

## Lecture et mouvement

Partir des aspects, signes, maisons et maîtrises pour lire aussi les rapports sociaux et le corps. Les correspondances corporelles sont symboliques. Garder le corpus de l’application indépendant des autres projets artistiques et des biographies.

Dans SOMA → NATAL, garder le nom de l’aspect sur les glyphes nacrés qui respirent en 9 secondes, les signes et l’orbe, puis la citation centrée avec auteur et source avant le texte. Les maîtrises, dignités et aspects liés se déplient. SOMA clôt la carte. Le chronomètre flottant appartient à STUDIO hors NATAL. COMPOSE et SOMA gardent leurs minuteries propres.

Les lectures françaises sont dans modules/25-delineation.js. Chaque duo a une entrée littéraire commune. Les paragraphes plus précis combinent aspect, signes et maisons. Enrichir les cas restants par des scènes concrètes, sans diagnostic ni prédiction certaine. Ne jamais publier de profil personnel. Conserver le calcul tropical, maisons en signes entiers, maîtrises traditionnelles et orbe de 5°. Vérifier les citations avant d’en ajouter.

## Livraison

Pour chaque version, modifier le nom du cache dans service-worker.js, le pied de page dans index.html et synchroniser les URL des ressources versionnées dans ces deux fichiers. Inclure les nouveaux fichiers utiles dans ASSETS. Conserver l’origine, le manifeste, les clés sadim-profiles-v1 et sadim-active-profile, IndexedDB, l’export et l’import. Ne jamais demander de supprimer les données du site. Tester à 390 et 1280 px avec un profil fictif, la navigation entre espaces, la lecture natale et le rechargement hors ligne. Si la conversation ne donne pas accès en écriture à GitHub, fournir un correctif applicable et signaler clairement ce qui reste à publier.

En v23, vérifier les lectures sur plusieurs profils indépendants. Les exemples propres à une configuration dépendent des positions calculées et jamais de l’identité du profil. Tester aussi les autres combinaisons de signes, maisons et maîtrises.

## V25 — Calculs et rédaction

La v25 poursuit le travail de la v24 sur les phases orientées, les dispositaires communs et les aspects liés. Ne pas charger deux générateurs concurrents. Le lecteur français se trouve dans `modules/25-delineation.js`. Il utilise `modules/26-cycles.js` pour le mouvement et les dignités, `modules/27-lexique.js` pour les 120 lectures planète–signe et `library/philosophy.js` pour les citations. Conserver les textes en français distincts entre Aujourd’hui, SKY, TRANSITS et NATAL. Les consignes de mouvement restent dans SOMA. Ne jamais assembler deux noms de parties du corps pour en tirer une interprétation.

Chaque titre reste lisible sans symboles. Seul le calque décoratif SVG derrière les titres d’aspects reçoit les glyphes. Le disque de la Lune a son propre espace avec un liseré lumineux. Conserver les tests de mise à jour hors connexion et les clés de stockage de la v24.

Consulter [METHODE.md](METHODE.md) pour les conventions, les limites et la procédure de contrôle. Relancer les tests sur le site public après chaque publication.

## V26 — Ciel collectif et transits personnels

Les 45 scènes du ciel collectif illustrent des situations possibles. Leur lecture varie selon l’angle et la phase. Dans la vue des transits personnels, les dates d’exactitude sont attachées à chaque fiche et vérifiées par le test du navigateur. Les calculs, les clés des profils et les réglages de la v25 sont conservés.

## V27 — Ouverture d’Aujourd’hui

Les modules SOMA et Aujourd’hui attendent DOMContentLoaded pour rendre la première lecture. Ne pas réintroduire de délai fixe. Le profil actif peut être restauré pendant que les scripts sont encore en cours de chargement. Vérifier le changement de jour, la réouverture du volet et le chargement ralenti avec `python tests/startup.py`.

## V28 — Aujourd’hui en français courant

Dans le volet français, montrer d’abord une scène concrète et une piste pour la journée. Réserver les maisons, degrés, maîtrises et mouvements des astres à « Voir les détails astrologiques ». Le module `modules/28-jour.js` sélectionne les textes à partir des contacts du moteur existant. Conserver la lecture détaillée et ses citations. Les autres vues de SOMA restent accessibles séparément.

La lumière derrière la salutation utilise deux calques dans `modules/15-daily-integrated.js`. Les dimensions suivent la densité de pixels de l’écran. Les animations de `atmosphere.css` respectent la préférence de réduction des mouvements. Lors des essais sur mobile, contrôler la largeur du dialogue et le contour du bouton de fermeture au clavier.
