# Compte rendu technique — Vidéo d’accueil sur smartphone

## Périmètre et état de validation

La version ordinateur du commit `2ffdd26` est validée. L’essai mobile concerne exclusivement la page d’accueil française de la branche `patrimoine-design-v2`. La validation esthétique sur téléphone réel reste à effectuer sur la [prévisualisation Netlify du projet](https://fifres-tambours-provence-preview.netlify.app/).

## Intégration

La page conserve le lecteur existant et choisit une seule vidéo au démarrage. Aucun fichier vidéo n’est indiqué dans un attribut HTML `src` avant la vérification des préférences du navigateur.

- Sur téléphone, le script sélectionne `videos/accueil_mobile_essai_01.mp4` lorsque le pointeur principal est tactile ou peu précis et que la largeur ne dépasse pas 760 px. Le cas des téléphones tournés en paysage couvre aussi les écrans de 500 px de haut au maximum et jusqu’à 1 024 px de large.
- Sur ordinateur, les critères restent une largeur minimale de 761 px, un pointeur principal précis et la possibilité de survol. Le fichier `videos/FT1RP_accueil_paysage_essai_02.mp4` et les règles de présentation de la version ordinateur sont inchangés.
- Les autres configurations affichent la photographie d’Entrevaux. La détection repose sur les caractéristiques de l’écran et du pointeur. Une petite tablette peut donc répondre aux mêmes critères qu’un téléphone.
- La lecture est automatique, muette, intégrée à la page avec `playsinline` et en boucle. La rotation entre les formats mobiles testés conserve la source et l’état de pause. Une seule commande permet de suspendre et de reprendre la vidéo. Son libellé accessible suit l’état de lecture.
- La photographie apparaît pendant le chargement. Elle redevient la présentation de l’accueil si la lecture est refusée ou si le fichier est indisponible. Sans JavaScript, avec réduction des animations ou lorsque le navigateur signale l’économie de données, la page ne demande aucun MP4. Activer la réduction des animations en cours de lecture arrête la vidéo et retire sa source.

## Présentation et lisibilité

En portrait, le film occupe toute la largeur dans un cadre 9/16. Le dégradé bordeaux se renforce vers le bas pour faire ressortir les textes ivoire et or tout en dégageant le haut de l’image. En paysage, le texte est à gauche et le film vertical à droite. La règle `object-fit: contain` préserve les proportions et l’intégralité du cadre.

La commande mobile mesure 44 × 44 px. Elle se trouve en bas à droite sur le format 390 × 844 et remonte en haut à droite sur les écrans peu hauts, dont le format 320 × 568 et les deux rotations testées. Elle est ainsi accessible dès le démarrage. Sur le plus petit écran, un court défilement permet de lire la totalité du slogan et d’accéder au bouton « Découvrir notre ensemble ». L’en-tête, les deux logos et le menu conservent leur position et leur fonctionnement.

## Fichier et performances

La seule source mobile est le fichier `accueil_mobile_essai_01.mp4` fourni par le responsable. Le dépôt contient la copie optimisée. L’original a été conservé intact hors du dépôt.

| Mesure | Original | Copie Web |
| --- | ---: | ---: |
| Poids en octets | 7 824 678 | 4 719 984 |
| Dimensions en pixels | 720 × 1 280 | 720 × 1 280 |
| Nombre d’images | 603 | 603 |
| Pistes audio | 0 | 0 |

La réduction mesurée est de 39,7 %. L’encodage H.264 utilise le format de pixels yuv420p et place les métadonnées de lecture au début du MP4. Les 603 instants de présentation des images sont identiques, de 0 à 20,067 s. La copie dure 20,10 s en comptant la durée d’affichage de la dernière image. L’indice de similarité structurelle moyen mesuré sur les 603 images est de 0,977. La qualité perçue reste à apprécier sur appareil réel.

## Vérifications locales sous Chromium 156

| Fenêtre en pixels | Vidéo demandée | Résultat |
| --- | --- | --- |
| 1 920 × 1 080 | Paysage | Capture à image fixe identique à la référence ordinateur |
| 1 440 × 900 | Paysage | Capture à image fixe identique à la référence ordinateur |
| 390 × 844 | Verticale | Lecture en ligne, boucle complète, pause et reprise, rotation en 844 × 390 |
| 320 × 568 | Verticale | Lecture en ligne, boucle complète, pause et reprise, rotation en 568 × 320 |

- Aux quatre formats, vérification du démarrage, du mode muet, de la lecture intégrée, de la sélection d’une seule variante vidéo, de l’absence de débordement horizontal et du chargement des images. Les commandes ont été exercées à la souris ou au toucher simulé, ainsi qu’avec les touches Espace et Entrée.
- Ouverture du menu, fermeture par Échap, retour du focus au bouton et ouverture puis fermeture de la visionneuse photographique de l’accueil. Les contrôles fonctionnels n’ont signalé aucune erreur JavaScript.
- Aux quatre formats, les captures sans JavaScript et avec réduction des animations sont identiques aux captures de référence de l’accueil photographique. Le menu reste accessible dans les deux cas. Des essais distincts ont simulé un refus de lecture automatique, un MP4 indisponible et l’économie de données.
- Sur les deux téléphones émulés, la lecture a repris au début après une boucle complète sans action de l’utilisateur. La rotation n’a pas provoqué de nouvelle requête vidéo. Les écrans tactiles de 768 × 1 024 et 1 024 × 768 et une fenêtre étroite de 390 × 844 avec souris ont conservé la photographie.
- Sur serveur local avec un débit descendant limité à 5 Mbit/s et 80 ms de latence simulée, le premier événement de lecture a été mesuré à 4,36 s en 320 × 568 et 4,32 s en 390 × 844 depuis le début de la navigation. Il s’agit d’un relevé par format. Le débit réel, le cache et le terminal peuvent modifier ces délais.
- La comparaison avec le commit de référence confirme que les seules modifications HTML concernent la source mobile et le renouvellement du cache des deux ressources propres à l’accueil. Aucun texte, lien de navigation, logo, cliché ou contenu d’une autre page n’a été modifié.

## Fichiers et validation restante

L’intégration concerne `index.html`, `css/accueil.css`, `js/accueil.js` et `videos/accueil_mobile_essai_01.mp4`. La documentation comprend ce compte rendu et `ETAT_AVANCEMENT.md`.

Les essais locaux ont utilisé les polices de secours et une émulation tactile. Ils ne couvrent ni Safari sur iPhone ni un appareil Android physique. Le proxy de l’environnement de développement a refusé la consultation directe de l’adresse Netlify lors des vérifications locales. Les mesures de chargement ci-dessus ont été effectuées hors Netlify.

Pour la validation finale, contrôler sur smartphone réel la lisibilité du titre et du slogan au fil des plans, la qualité de compression, la fluidité de la boucle, la rotation et le démarrage sur réseau mobile. Si le navigateur interdit la lecture automatique, notamment en mode économie d’énergie, la photographie doit rester visible.
