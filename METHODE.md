# SADIM — De la longitude à la lecture

## Que calcule l’application ?

SADIM exploite sa table quotidienne embarquée pour dix astres en longitude écliptique géocentrique tropicale. La v25 calcule des pentes sur cinq jours puis interpole entre deux journées par une courbe cubique d’Hermite. Les vitesses sont les dérivées de cette même courbe. Au bord de la table, une différence centrée sur trois jours remplace les cinq points lorsque les données manquent. Les longitudes sont déroulées autour de 0° avant l’interpolation.

Le calcul couvre les années 1900 à 2099 en UTC. Le calcul existant de l’Ascendant est limité aux latitudes strictement comprises entre −66° et +66°. Les maisons sont en signes entiers. Une erreur d’heure ou de lieu peut déplacer l’Ascendant et les maisons. Les décimales affichées ne garantissent pas une heure de naissance exacte.

Les angles retenus sont 0°, 60°, 90°, 120°, 150° et 180°, avec un orbe absolu de 5°. Le quinconce est distingué des aspects classiques. L’écart par signe peut différer de l’aspect mesuré en degrés près d’une frontière de signe. Le moteur indique les deux lectures.

## Comment lire les cycles ?

L’ordre de référence reste Lune, Mercure, Vénus, Soleil, Mars, Jupiter, Saturne, Uranus, Neptune, Pluton. Le premier astre de la paire dans cet ordre fournit la longitude dont on soustrait la seconde, modulo 360°. L’ordre reste fixe en rétrogradation. La position dans le cycle, le signe de la vitesse relative et le rapprochement du degré exact sont trois informations distinctes. Par exemple, un carré voisin de 270° peut être appliquant.

Pour les paires entre le Soleil, Mercure et Vénus, l’écart est borné. Le moteur ne leur impose pas un tour complet. Un transit vers une position natale fixe est traité séparément d’une rencontre entre deux astres en mouvement. Les intervalles sont découpés aux stations relatives avant la recherche des passages exacts. Une fenêtre d’orbe peut contenir zéro, un ou plusieurs passages. Les rencontres qui se répètent en rétrogradation ne valent pas autant de nouveaux cycles. Les dates de conjonction sont des rencontres en longitude, sans conclusion sur une occultation ou une visibilité réelle. Aucune date n’est extrapolée en dehors de la table.

## Comment la lecture est-elle construite ?

Chaque aspect natal consulte les autres contacts de ses deux planètes. La présentation privilégie la précision, les liens de maîtrise, une figure fermée par une troisième planète et le maître de l’Ascendant. Les relations secondaires restent consultables. Une figure géométrique est identifiée d’après ses trois angles, indépendamment de son éventuelle discordance par signe. Les règles de priorité sont des choix éditoriaux de SADIM.

Les sept astres traditionnels portent les maîtrises de domicile, exaltations, triplicités, termes et faces. Les trois transsaturniennes conservent leur fonction symbolique sans recevoir de domicile traditionnel. Les triplicités utilisent les régents diurnes, nocturnes et participants de Dorothée. Le Soleil est situé par rapport à l’horizon géométrique. À moins de 0,25° en longitude de l’Ascendant ou du Descendant, le choix du régent est laissé ouvert. Les termes suivent la table attribuée à Ptolémée, avec Mars en fin de Balance. Les faces suivent l’ordre chaldéen à partir de Mars en Bélier. La profection annuelle avance d’un signe à chaque anniversaire local.

La lecture est une construction symbolique et éditoriale. Les contrôles numériques ne valident pas une prédiction. Deux thèmes qui partagent des configurations peuvent partager des passages. L’outil ne déduit ni identité ni biographie du nom du profil.

## Références

- [Ptolémée, Tétrabible, livre I](https://penelope.uchicago.edu/Thayer/E/Roman/Texts/Ptolemy/Tetrabiblos/1B%2A.html) et [édition Robbins, table des termes](https://qhpastrology.co.uk/wp-content/uploads/2017/10/Ptolemy-Claudius-1940-Tetrabiblos-Robbins-Edition.pdf#page=34).
- [Dorothée de Sidon, Carmen Astrologicum I, 1](https://zodiac.stream/library/carmen/2-1-knowledge-of-the-seven-by-longitude-and-latitude-and-the/).
- [Skyscript, Faces](https://www.skyscript.co.uk/glossary/faces/).
- [Dane Rudhyar, The Practice of Astrology, étape VIII](https://www.khaldea.com/rudhyar/pofa/pofa_8.shtml), distinction moderne des phases.
- [Ohio State University, The Wanderers](https://www.astronomy.ohio-state.edu/pogge.1/Ast161/Unit2/wanderers.html), mouvement apparent des planètes.
- [Documentation de Swiss Ephemeris](https://www.astro.com/swisseph/swisseph.htm), comparaison externe en mode Moshier.

## Contrôle reproductible

Depuis la racine du dépôt, dans un environnement Python équipé de Playwright, de Chromium et de pyswisseph 2.10.3.2, lancer un serveur local puis ouvrir un autre terminal.

```sh
python -m http.server 8126
```

```sh
python tests/validate.py http://localhost:8126/
python tests/validate.py https://ciesadim-crypto.github.io/SADIM/
```

La variable CHROMIUM permet d’indiquer un exécutable local. Les données simulées restent dans un navigateur isolé. La graine 2412 produit 72 profils et le test leur associe 72 dates de consultation. Le contrôle vérifie les positions, les maisons, les angles et le mouvement. Pour les passages exacts, il mesure le résidu angulaire dans Swiss Ephemeris à l’heure calculée par SADIM. Ce test ne prouve ni l’exhaustivité de tous les passages possibles ni une borne d’erreur sur chaque horaire.

Le contrôle linguistique compare, pour chaque profil, les phrases des paragraphes de NATAL, Aujourd’hui, SKY et TRANSITS. Il exclut les données techniques et les libellés. Il cherche les doublons, les interpolations invalides et quelques fautes de liaison. Le contrôle des citations est séparé. Ces tests complètent la relecture humaine de cas contrastés.

Pour tester le démarrage, lancer `python tests/startup.py` avec le même serveur. Le navigateur retarde séparément le chargement de la navigation et du moteur d’interprétation. Il vérifie l’ouverture d’Aujourd’hui, le changement de date et la réouverture du volet. Ce contrôle se fait sans cache du service worker afin de reproduire une arrivée tardive des fichiers.

## Lecture courte d’Aujourd’hui

La v28 présente une lecture française en deux temps. Le premier texte part d’un contact de la journée, de préférence exact ou lunaire. Son choix tient aussi compte du lien avec une planète natale touchée par un transit lent et du maître de l’année. Les douze maisons natales et les six types d’aspects correspondent à 72 situations écrites en langage courant. Sans coordonnées de naissance, le choix dépend des astres du ciel collectif, sans attribuer de maisons à la personne.

Lorsqu’un autre contact lent est disponible, « Sur la durée » l’interprète selon la planète en mouvement et la maison natale concernée. Les trigones et sextiles donnent la priorité aux soutiens disponibles. Ces deux ensembles de 60 textes sont des choix de rédaction. Un même contact peut durer plusieurs jours et des profils différents peuvent partager une partie de la lecture.

« Voir les détails astrologiques » permet d’identifier le contact retenu et de retrouver les calculs, les aspects personnels, les aspects collectifs et le commentaire complet. Les deux lectures utilisent la même date, le même fuseau et le même profil.
