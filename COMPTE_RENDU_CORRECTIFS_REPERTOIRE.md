# Répertoire — sept corrections après revue

31 décembre 2026 · [Mission](MISSION_CODEX_CORRECTIFS_REPERTOIRE.md) · `patrimoine-design-v2`

Jérôme a approuvé la direction générale après consultation sur ordinateur et smartphone. Ces retouches sont soumises à sa revue ciblée. La relecture éditoriale complète reste prévue à la fin du chantier.

## Périmètre des corrections

1. **Vive Henri IV** (`defile-18`). Le crédit en italique indique désormais « Arrangement pour trois parties de fifre, tambour et tambour basse : Jérôme Orlandini. »
2. **Le Bransle de Montirande** (`chambre-04`). Le nouveau paragraphe « Notre version se veut la plus fidèle possible à l’écriture originale de Caroubel. » précède immédiatement le crédit inchangé.
3. **Le Second Air pour la Musique** (`defile-17`). Le [dérivé de l’estampe de Basset](images/repertoire/notices/Rousseau_lyre_Basset_Louvre_recadre.png) mesure 301 × 440 pixels. Retrait de 20 pixels à gauche, 22 en haut, 22 à droite et 18 en bas. Le filet, les marges de la gravure et les inscriptions restent visibles. Le portrait introductif d’Alix est inchangé.
4. **La Marche des Targaïres** (`projets-07`). La [lithographie de Faust](images/repertoire/notices/Joutes_Vieux_Port_Marseille_Faust_1905_recadre.webp) mesure 1 464 × 1 090 pixels après retrait de 30 pixels à gauche, 36 en haut, 42 à droite et 50 en bas. Le cadre imprimé, les cartouches, la signature, les repères de couleur et une marge de papier sont conservés. Le WebP sans perte pèse 1 750 260 octets. Il est plus lourd que le JPEG source, mais évite une nouvelle perte de qualité. Son chargement reste différé.
5. **Défilé**. La [photographie d’Entrevaux en 2022](images/repertoire/entrevaux_2022_02.webp) remplace celle de Tarascon uniquement dans cette rubrique. La composition de 2 048 × 1 509 pixels est affichée entière, avec le drapeau, les têtes, le paysage et les tambours. Le texte alternatif a été actualisé. Le fichier de Tarascon est intact.
6. **Le Rondeau de Mouret** (`chambre-11`). La [reproduction complète](images/repertoire/notices/Mouret_portrait_Soldano_reference.png) accompagne la notice sans ajout de piste. La vignette mesure au plus 156 pixels de large. La visionneuse conserve la fermeture habituelle et limite l’affichage à 195 × 280 pixels. Le zoom supplémentaire est désactivé pour cette seule image. Légende exacte « Portrait présenté comme Jean-Joseph Mouret — identification non confirmée. Source : éditions Soldano. » La Parisienne demeure sans illustration.
7. **Alignement des « + »**. Les lignes de chaque liste partagent les mêmes colonnes CSS pour la durée et la lecture. Les neuf titres sans audio ne comportent aucune commande factice ni étape de tabulation supplémentaire. Le filtre et les commandes du lecteur restent inchangés. Les anciens navigateurs sans prise en charge de CSS `subgrid` conservent la grille précédente.

Seuls `repertoire.html`, `css/repertoire.css`, `js/repertoire.js` et les quatre médias liés ci-dessus changent côté site. Le JavaScript conditionne uniquement le zoom supplémentaire. Les originaux des deux recadrages sont conservés. La vignette et la visionneuse emploient le même dérivé pour chaque œuvre. Les crédits et les liens de source restent inchangés.

## Contrôle des fichiers

L’archive et ses trois entrées ont passé le contrôle d’intégrité ZIP. Les tailles, dimensions et empreintes SHA-256 correspondent à la mission et au manifeste.

| Fichier | Octets | SHA-256 |
|---|---:|---|
| Archive | 384 105 | `c064aaed6e021dd5ea988778e63b1eb503e4e709ae0e0d20dc67aa5ebafdbfae` |
| Entrevaux | 277 796 | `b8df5df869709830496df49181cf8b725ee28317fd52fc5b8513f2eec293916c` |
| Portrait Soldano | 113 482 | `c30fffb256ef2d2138d740e536d98616e523eff70d1ce93bb83fb545b9e3d100` |

Les deux dérivés ont été comparés visuellement côte à côte avec leurs originaux. La comparaison numérique avec chaque rectangle source donne zéro pixel différent. Aucun redessin, redimensionnement ou ajustement chromatique.

## Contrôles locaux

Chromium 156 sous Linux avec Playwright, sur serveur local. La navigation tactile a été émulée. Les ressources externes n’ont pas été chargées. Le tableau indique le nombre de lignes dont le titre occupe plusieurs lignes avant filtrage et l’écart horizontal maximal entre les centres des « + » dans une même rubrique, filtre désactivé puis activé.

| Fenêtre | Titres sur plusieurs lignes | Écart maximal | Notices et filtre | Sans script |
|---|---:|---:|---|---|
| 1 920 × 1 080 | 0 | 0 px | 43 → 34 → 43 | 43 notices |
| 1 440 × 900 | 0 | 0 px | 43 → 34 → 43 | 43 notices |
| 390 × 844 | 9 | 0 px | 43 → 34 → 43 | 43 notices |
| 320 × 568 | 25 | 0 px | 43 → 34 → 43 | 43 notices |
| 844 × 390 | 4 | 0 px | 43 → 34 → 43 | 43 notices |
| 568 × 320 | 0 | 0 px | 43 → 34 → 43 | 43 notices |

- Contrôle des quatre rubriques, des 43 ouvertures et fermetures à chaque format, des libellés, du focus et de l’absence de débordement horizontal. Contrôle du décodage, des dimensions et des liens des illustrations. Comparaison ciblée des cinq notices concernées avec les textes approuvés. Vérification des crédits et des liens de source dans le HTML.
- Comparaison avec la base Git des titres, des 34 fichiers et balises MP3, du modèle de lecteur, de l’introduction, de la frise, du conducteur et de La Parisienne. Sans script, vérification des 43 volets natifs, des 16 liens d’images et des 34 commandes audio natives.
- Aux quatre formats habituels, lecture de Vive Henri IV pendant l’ouverture des notices et l’agrandissement des documents. Contrôle du portrait Alix, du portrait Soldano, des recadrages et du conducteur. Vérification de la progression sans interruption, de la position du lecteur, du filtre, de la pause et reprise, de la recherche dans la piste et du passage à la piste suivante puis précédente. Contrôle du clavier, du toucher émulé, des fermetures, de la restitution du focus et du défilement. Les scénarios incluent le mode de réduction des animations.
- Aucun échec HTTP local ni exception JavaScript observés pendant les parcours. Contrôles `node --check` et `git diff --check` réussis. Aucun essai sur téléphone physique, Safari ou Firefox. Les essais ne constituent pas une nouvelle relecture éditoriale intégrale.

## Réserves

Le portrait correspond à la copie PNG remise, de faible définition. [Éditions Soldano](https://les-editions-soldano.fr/mouret-jean-joseph-2) · [JPEG référencé](https://les-editions-soldano.fr/wp-content/uploads/2018/09/Mouret-sur-site-1.jpg) · [Reprise par le CEDPI](https://centrepatrimoineimmateriel.fr/jean-joseph-mouret-compositeur/). L’auteur, la date, l’identité du modèle et les droits de diffusion restent à établir. Le choix du responsable ne vaut pas autorisation des titulaires des droits. Les [réserves précédentes](COMPTE_RENDU_INTEGRATION_NOTICES_REPERTOIRE.md) demeurent applicables, notamment aux reproductions du Louvre et de Poster Museum.

## Livraison sur la branche de revue

Le [commit des sept corrections `b68eee96c54a8fdb19d5a187471a0c9ce66f28fb`](https://github.com/orlandini1/fifres-tambours-provence/commit/b68eee96c54a8fdb19d5a187471a0c9ce66f28fb) succède à `3ac5a0268ccf197766e939e743770f16fbee602f`. Après l’envoi, les neuf fichiers de la livraison et les 34 MP3 ont été comparés aux objets Git de la branche distante. Ils correspondent aux fichiers locaux.

Le [contrôle Cloudflare Pages dans GitHub](https://github.com/orlandini1/fifres-tambours-provence/runs/163881641792) a renvoyé `completed / success` pour ce SHA. [Prévisualisation précise des corrections](https://b5bcec92.fifres-tambours-provence-review.pages.dev/repertoire.html) · [Adresse habituelle de revue](https://fifres-tambours-provence-review.pages.dev/repertoire.html).

Le proxy a refusé la connexion directe au domaine de prévisualisation (HTTP 403). La consultation web externe n’a pas abouti non plus. Le déploiement est confirmé par le statut de Cloudflare dans GitHub. Les essais visuels et interactifs ont porté sur la copie locale. Cette mise à jour du rapport ne modifie aucun fichier du site. Aucune fusion ni publication de production.
