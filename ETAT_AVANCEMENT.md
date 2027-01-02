# État d'avancement

## Situation actuelle

Le responsable a validé les sept chapitres de la page Patrimoine. Le commit `5705f73` sur `patrimoine-design-v2` constitue le point de sauvegarde avant la séparation des deux rubriques.

Le titre du chapitre 05, « Les fifres et tambours à Fréjus sous l'Ancien Régime », figure dans la page, la navigation et les deux documents de référence des textes validés. Depuis le commit `a728dbe`, les quatre illustrations introductives du chapitre 06 s’agrandissent indépendamment.

La version des rubriques « Patrimoine » et « Les instruments » issue de la séparation est validée, sous réserve d’éventuelles retouches lors de la relecture finale du site. Le responsable a définitivement validé leur séparation au commit `2a77a82` sur `patrimoine-design-v2`. Les numéros de chapitres des comptes rendus antérieurs désignent la version à sept chapitres.

Les étapes 1 et 2 de la feuille de route du 24 décembre 2026 ont été validées par le responsable après essais sur ordinateur et smartphone. L’étape 3 a été acceptée techniquement et enregistrée sur `patrimoine-design-v2` au commit `01d1446`. Le complément consacré à Fréjus a été envoyé sur cette branche au commit `dab6f37`. Les reportages et la mosaïque du chapitre 06 ont été envoyés au commit `0a46dd7`. Le responsable a validé le chapitre 06 « Des instruments et des savoir-faire » sur les plans technique, visuel et éditorial dans sa version `04a4a9b`. L’étape 4 n’est pas engagée.

Le responsable a définitivement validé la rubrique « Les instruments » dans sa version `ad1d836`, y compris les deux carrousels, les sept fiches détaillées et la présentation allégée des quatre onglets. Le responsable a validé l’esthétique de l’en-tête, la disposition des deux logos et la présentation du menu ouvert sur ordinateur et smartphone au commit `cb0a06e`. La validation de la navigation permanente reste distincte de celle des corrections mobiles.

Le responsable a définitivement validé les corrections des carrousels et de la frise chronologique du commit `e0448ff`. La vidéo d’accueil sur ordinateur est validée au commit `2ffdd26`. Le responsable a confirmé le fonctionnement de la vidéo du commit `21283f6` sur smartphone réel.

### Point de reprise — 29 décembre 2026

Le responsable a confirmé la validation définitive des pages « Patrimoine » et « Les instruments ». Le carrousel des trois tenues du chapitre 03 de Patrimoine est définitivement validé dans sa version `eb43a06` (compte rendu : [COMPTE_RENDU_CARROUSEL_TENUES.md](COMPTE_RENDU_CARROUSEL_TENUES.md)). Les vidéos de l’accueil sur ordinateur et smartphone sont également validées. Le responsable a définitivement validé la correction du démarrage de la vidéo sur ordinateur au commit `dd3cd47` le 29 décembre 2026. Ces acquis sont à préserver ; toute retouche éditoriale d’un contenu validé requiert l’accord explicite du responsable.

La première prévisualisation de Répertoire est réalisée sur la branche de travail. Les textes introductifs sont validés. La présentation, les notices et les choix d’écoute restent à examiner par Jérôme et sa fille. Voir le [compte rendu technique](COMPTE_RENDU_REPERTOIRE_PREVISUALISATION.md).

### Prévisualisation des modifications

Cloudflare Pages remplace Netlify pour toutes les validations intermédiaires. Après envoi sur `patrimoine-design-v2`, vérifier le déploiement associé au commit dans GitHub et consulter [la prévisualisation Cloudflare Pages](https://fifres-tambours-provence-review.pages.dev/). Les mentions de Netlify ci-dessous concernent les essais antérieurs.

## Transmission initiale du 24 décembre 2026
## Dépôt et branches
Dépôt : https://github.com/orlandini1/fifres-tambours-provence
- main : version publique à préserver.
- patrimoine-design-v2 : branche expérimentale confirmée sur GitHub le 24 décembre.
- Version classique de Patrimoine à conserver ; vérifier sa référence exacte avant toute intervention.
Dernier commit de travail mémorisé au 23 décembre : bf1a4723ac2e072168eb1f236530220901689977 (à vérifier contre la tête actuelle).
## État constaté
Lecture de index.html et du début de patrimoine.html sur la branche expérimentale : site statique, feuille css/style.css, script js/main.js sur l'accueil ; styles spécifiques intégrés à patrimoine.html, classe design-v2 et grande ouverture photographique. Menu : Accueil, La formation, Patrimoine, Répertoire, Agenda, Archives, Galerie, Contact ; lien EN présent. L'exhaustivité de la version anglaise n'a pas été vérifiée.
Selon la séance du 23 décembre : menu de raccourcis sticky, 11 sections dépliables, deux galeries à flèches intégrées. Plusieurs animations signalées comme non fonctionnelles par le responsable ; nature exacte et cause non établies. Rendu navigateur non vérifié par l'assistant. Iconographie des chapitres 05 et 06 encore à compléter avec le responsable.
## Première mission Codex
1. Lire les trois fichiers de transmission et inspecter l'arborescence, les branches, le code et les différences avec main. Ne rien modifier pendant cet audit.
2. Identifier les interactions existantes et reproduire les anomalies dans un navigateur si disponible. Examiner console, événements, styles, ancres, sticky, sections dépliables et galeries. Vérifier ordinateur, mobile et clavier.
3. Présenter un diagnostic étayé et des propositions d'expérience immersive ; distinguer corrections, améliorations et choix artistiques à valider.
4. Après accord, corriger les interactions sur la branche expérimentale ou une branche dérivée ; tester les régressions et mesurer les performances lorsque possible.
5. Soumettre les résultats au responsable avant fusion ou publication. Ne pas compléter les textes ou illustrations manquantes de sa propre initiative.
## Limites de cette transmission
Synthèse issue des décisions connues et d'une lecture partielle du dépôt, non d'un audit complet. Les fichiers existants et les validations explicites du responsable priment sur les résumés. Aucun changement de code ni test navigateur effectué lors de la rédaction de cette documentation.

## Suite de l’audit du 24 décembre 2026 — étape 1 validée

L’audit intégral figure dans `AUDIT_CODEX_2026-12-24.md` (commit `065ce34`). Le responsable a validé les corrections de l’étape 1 et leur envoi sur GitHub exclusivement sur `patrimoine-design-v2`. Il souhaite tester le résultat avant de donner son accord pour l’étape 2.

- Dans `patrimoine.html`, les deux galeries affichent une seule illustration à la fois et conservent le focus au clavier. Les commandes des manuscrits passent sous la légende sur petit écran. Sans JavaScript, les grilles restent disponibles.
- Les dimensions des 13 illustrations à chargement différé réservent leur place avant affichage. Le sommaire maintient le lien actif visible et sélectionne Sources en fin de page.
- Contrôle du contenu par comparaison avec `065ce34`. Textes, légendes, fichiers images, liens et règles de recadrage validées sont inchangés.
- Chromium 156, ordinateur 1440 × 900 et 1920 × 1080, émulation tactile 390 × 844 et 320 × 568. Les 28 accès directs aux chapitres au premier clic ont réussi. L’ancre Musique est restée à 85 px du haut même en retardant la photo de Tenue. Vérification des deux galeries, du clavier, du défilement dans les deux sens, de la préférence de réduction des animations et des onze volets sans JavaScript.
- Le réseau de test bloque Google Fonts et le portrait Wikimedia. Leur rendu réel reste à vérifier. Aucun essai sur appareil physique. Les étapes 2 à 4 restent en attente.

## Étape 2 — fluidité et interactivité, validée

Travail réalisé sur `patrimoine-design-v2` à partir de `b42e4be`. Les corrections de l’étape 1 ont été conservées. Le commit `9b2b12f` de l’étape 2 est présent sur GitHub.

### Modifications de patrimoine.html

- Les onze volets natifs s’ouvrent et se referment progressivement, avec un indicateur +/− animé. Le premier volet de chaque chapitre concerné est ouvert directement en HTML. Les navigateurs qui ne prennent pas en charge la transition CSS conservent le comportement natif.
- Les deux galeries proposent un fondu de 280 ms et le balayage horizontal. Aucun défilement automatique. La préférence de réduction des animations désactive les mouvements et les fondus.
- La visionneuse occupe la fenêtre et propose le plein écran du navigateur lorsque celui-ci le permet. Elle conserve les légendes et les cadrages. Chaque galerie dispose de sa propre série. Les illustrations hors galerie se parcourent séparément.
- Navigation par boutons, flèches du clavier ou balayage. Fermeture par Échap, bouton Fermer ou appui sur le fond. Le focus revient à l’illustration consultée dans la galerie, ou au lien d’origine pour les images hors galerie.

### Vérifications

- Chromium 156 sur ordinateur en 1440 × 900 et 1920 × 1080, puis en émulation tactile 390 × 844 et 320 × 568. Ouverture et fermeture des onze volets, commandes rapides, fondus dans les deux galeries et la visionneuse, plein écran, tabulation, fermeture, retour du focus et conservation de la position de lecture vérifiés. Balayages dans les deux sens et défilement vertical vérifiés aux deux formats mobiles.
- Les 28 accès aux chapitres au premier clic ont réussi. Contrôle du chargement retardé, de la réduction des animations et du fonctionnement sans JavaScript. Les volets, les liens et les cinq illustrations des deux grilles restent disponibles sans script.
- Comparaison avec `b42e4be` effectuée pour les textes, liens, illustrations, légendes et règles de recadrage. Le réseau de test bloque toujours Google Fonts et le portrait Wikimedia. Le portrait reste sur la page et ne rejoint la visionneuse qu’après chargement. Rendu de ces ressources, appareils physiques et Safari iOS non vérifiés.

## Étape 3 — immersion et identité graphique, validation technique acquise

L’étape 3 est passée de `9b2b12f` à `01d1446` sur `patrimoine-design-v2` après validation technique. Seuls `patrimoine.html`, `CONTEXTE_PROJET.md` et le présent fichier sont concernés.

### Parcours de la page Patrimoine

- L’ouverture conserve la photographie, sa composition et les positions du texte. Un dégradé renforce le contraste au bas du bandeau. Le titre et la phrase d’introduction entrent progressivement.
- Des filets dorés et des titres aux lignes équilibrées relient les chapitres. Histoire s’ouvre sur une lettrine. Le titre centré du Drapeau répond à celui de la Tenue aligné à droite sur grand écran. La conclusion musicale associe un titre en italique au texte sur deux colonnes lorsque la largeur le permet.
- Fréjus présente les trois volets le long d’un axe chronologique. Les gestes de fabrication forment un inventaire numéroté à partir des libellés existants, en attendant les photographies du responsable. Les sources sont présentées en regard du titre sur grand écran. La lecture revient à une colonne sur téléphone.
- À la première apparition de chaque titre de chapitre et de deux intertitres, un déplacement de 10 px accompagne un fondu court. Le contenu reste visible sans détection du défilement. La réduction des animations supprime ces effets.
- Le menu est conservé. Le lien flottant en bas à droite reprend le numéro et le titre complet du chapitre suivant, accompagnés d’une flèche. Il suit le même repère de lecture que le menu, dans les deux sens. Il apparaît à l’entrée dans Histoire et disparaît dans Sources, y compris si le bas de page est atteint avant le seuil de détection.
- Le lien laisse la place aux galeries, aux légendes, aux commandes des volets et au focus clavier lorsqu’ils occupent sa zone. Il est masqué dans la visionneuse. Au clavier, il suit le menu dans l’ordre de tabulation et son activation transfère le focus à la section cible. Sans JavaScript, la navigation s’appuie sur les liens d’origine.

### Contrôles de l’étape 3

- Chromium 156 en 1440 × 900 et 1920 × 1080, puis en émulation tactile 390 × 844 et 320 × 568. Les 28 accès directs par le menu ont réussi dès la première activation, ainsi que les 24 passages par le raccourci. Vérification du numéro, du titre, de la destination, du chapitre actif, de la remontée et du masquage final.
- Les deux galeries ont été testées avec leurs boutons, les flèches du clavier, les fondus et, aux deux tailles mobiles, le balayage dans les deux sens. Ouverture de la visionneuse, changement d’image, fermeture par Échap, retour du focus et absence de conflit avec les commandes de galerie vérifiés.
- Tabulation vers le raccourci et activation par Entrée vérifiées. Avec réduction des animations, aucun mouvement d’entrée ni défilement animé observé. Sans JavaScript, les ancres, les onze volets natifs et les cinq images et liens des galeries restent accessibles. Aucun débordement horizontal de la page aux quatre tailles.
- Comparaison avec `9b2b12f` effectuée sur le balisage du contenu, les dimensions du bandeau et les règles de cadrage calculées aux quatre tailles. Textes, photographies, légendes, liens et recadrages conservés.

### À vérifier en conditions réelles

Le réseau de test bloque Google Fonts et le portrait de Grignan sur Wikimedia. Les contrôles ont donc utilisé les polices de repli. Vérifier la typographie, le chargement du portrait et la place du bouton en bas de l’écran avec les barres mobiles rétractables, notamment dans Safari sur iPhone. Aucun appareil physique utilisé pour cette étape.

Les orientations générales figurent dans `CONTEXTE_PROJET.md`. Le trombinoscope, les fonctions audio et la démonstration multipiste restent à l’état de projet. Aucun carrousel de chapitres. L’étape 4 reste en attente.

## Complément au chapitre 05 — Les fifres et tambours à Fréjus sous l'Ancien Régime

### Perspective d’enrichissement historique — de la Révolution française à 1952

Rechercher et documenter toutes les traces de la présence et de la pratique des fifres et tambours à Fréjus entre la Révolution française et 1952, sans se limiter aux bravades. Ce chantier ultérieur sera mené indépendamment de la construction du site actuel et ne doit pas en retarder l’avancement.

### Intégration initiale du chapitre

Travail local sur `patrimoine-design-v2`, à partir de `01d1446`. Le balisage des autres chapitres et celui des trois volets historiques de Fréjus ont été comparés à cette version et conservés intégralement. Aucune autre page modifiée. Aucun commit ni envoi de ce complément avant validation.

### Panorama de Fréjus vers 1650

Le réseau de développement refusait les requêtes vers le Rijksmuseum et la Société d’histoire de Fréjus. Les deux originaux transmis dans `Gravures_Frejus_Silvestre_HD.zip` ont été copiés dans `images/patrimoine/` et comparés octet par octet aux fichiers de l’archive.

- À gauche, `frejus-silvestre-aqueduc.jpg`, 5 308 × 2 860 pixels, [Rijksmuseum 200255468](https://id.rijksmuseum.nl/200255468).
- À droite, `frejus-silvestre-ville.jpg`, 5 418 × 2 868 pixels, [Rijksmuseum 200255467](https://id.rijksmuseum.nl/200255467).

Le fichier `frejus-silvestre.svg` assemble les deux JPEG par liens relatifs. Ces trois fichiers doivent rester ensemble. Le montage aligne les filets supérieur et inférieur des cadres par translation et mise à l’échelle uniforme de la partie gauche (+0,76 %). Les marges de montage sont masquées dans la composition. Les inscriptions gravées sont conservées et le trait de jonction reste perceptible à fort grossissement. Aucun dessin reconstitué et aucune retouche des originaux.

Dans `patrimoine.html`, le panorama occupe la largeur du chapitre. La légende crédite Israël Silvestre et renvoie aux deux notices du Rijksmuseum. La commande Agrandir ouvre une visionneuse propre à Fréjus, avec zoom, vue entière, glissement tactile, déplacement à la souris ou avec les flèches et fermeture par Échap ou par bouton. Sur téléphone, l’agrandissement s’ouvre sur la ville. Sans JavaScript, le lien ouvre directement le SVG agrandi.

### Frise et références

Dans la version `dab6f37`, la frise dorée comportait neuf dates de 1541 à 1783. Les références du chapitre initial sont reprises et les deux événements de 1687–1688 partagent une date. La sélection initiale met en valeur CC 179. Le tableau distingue sept fifres et six tambours venant de Callas, Grasse, Roquebrune et Callian des tambours comptés séparément. Le paragraphe fourni sur les « petites bravades » suit le tableau.

Les six nouveaux témoignages ont été contrôlés dans les 232 pages du PDF fourni, `Inventaire_Anthoine_Frejus_serie_CC.pdf`. Chaque cote renvoie au début du passage dans le [PDF de la série CC](https://www.shfr.fr/_files/ugd/f620b8_18c3b985d61e4059855618c80b5810ab.pdf). La page imprimée est indiquée dans la frise. Le PDF sert de référence et n’a pas été ajouté au dépôt.

| Comptes | Cote | Pages imprimées | Pages du PDF | Témoignages |
| --- | --- | --- | --- | --- |
| 1676–1677 | CC 141 | 99 | 112 | Dix musiciens pour l’arrivée de l’évêque |
| 1687–1688 | CC 151 | 104 | 117 | Convalescence de Louis XIV et passage de la comtesse de Melgar |
| 1715–1716 | CC 179 | 124 | 137 | Accueil de Pierre-Joseph de Castellane et effectifs par commune |
| 1753–1754 | CC 217 | 149–150 | 162–163 | Passage de l’Infante et du duc de Villars, bravade |
| 1754–1755 | CC 218 | 150–151 | 163–164 | Passage du duc de Penthièvre et rassemblement de la garde bourgeoise |

### Vérifications et limites

- Chromium 156 sur ordinateur en 1 440 × 900 et 1 920 × 1 080, puis en émulation tactile en 390 × 844 et 320 × 568. Vérification du raccord, des inscriptions, de l’agrandissement, du déplacement, de la vue entière, de la fermeture par Échap et du retour du focus sans perte de la position de lecture.
- Neuf sélections directes par format, parcours avant et arrière, tabulation, flèches, Début et Fin, ouverture des trois volets d’origine, transitions et réduction des animations. Balayages dans les deux sens et défilement vertical vérifiés sur les deux formats mobiles.
- Sans JavaScript, les neuf dates fonctionnent comme ancres vers les neuf notices lisibles à la suite. Tableau, liens et agrandissement du SVG accessibles aux quatre tailles. Aucun débordement horizontal de la page observé.
- À vérifier en conditions réelles sur Netlify, notamment dans Safari mobile, le chargement des deux JPEG (6,81 Mo au total), les gestes tactiles, les polices distantes et l’ouverture des liens externes. Le positionnement dans l’inventaire par numéro de page dépend de la visionneuse PDF utilisée.

## Chapitre 06 — Des instruments et des savoir-faire

Travail sur `patrimoine-design-v2` à partir de `dab6f37`, selon le fichier `LISEZ-MOI-CODEX.md` de l’archive `Patrimoine_06_photos_tambours.zip`. Les deux premiers dossiers photographiques ont été réunis dans le commit `0a46dd7`.

### Premier dossier photographique

- Dans `patrimoine.html`, les trois illustrations principales montrent les quatre Cappelle rénovés, les trois nouveaux tambours terminés et Grégory Lerda à côté de sa presse. Les légendes existantes sont conservées. Les images gardent leurs proportions et leur cadrage intégral.
- Sous « La rénovation », deux volets proposent les quatre tambours Cappelle (9 vues) et les deux bachas (8 vues). Sous « La fabrication », deux autres présentent les trois tambours Lerda (9 vues) et les deux tambours basses Lerda (8 vues).
- Les volets sont initialement fermés. Les galeries reprennent les flèches, le compteur, le balayage, la transition et la visionneuse du site, sans lecture automatique. Chaque reportage se parcourt séparément. Les quatre illustrations hors reportage du chapitre forment un groupe distinct dans la visionneuse. Le raccourci de chapitre se masque au contact de ces nouveaux liens.
- Le geste 04 reprend la sixième vue du reportage sur les bachas, où Paul Lyan monte une peau naturelle. Les 38 emplacements illustrés utilisent 37 fichiers WebP distincts (6,87 Mo) dans `images/patrimoine/instruments/`. Les fichiers sont identiques aux originaux fournis. Le ZIP, les index et les deux variantes de réserve restent hors du dépôt.

### Vérifications locales

- Comparaison avec `dab6f37` du contenu des chapitres 01 à 05 et 07, des textes, titres et libellés existants du chapitre 06. Aucun changement de ces contenus ni des fichiers de `textes-valides/`. Vérification des liens locaux, des empreintes et dimensions des images et de la correspondance des 34 vues et légendes avec `INDEX-PHOTOS.csv`.
- Chromium 156 en 1 440 × 900 et 1 920 × 1 080, puis en émulation tactile en 390 × 844 et 320 × 568. Ouverture, fermeture et réouverture des quatre volets à la même vue, parcours des 34 photos au clavier, boutons, compteurs, balayages sur mobile, agrandissement, plein écran, fermeture et retour du focus vérifiés. Les commandes restent en place lors des changements de format d’image.
- Vérification avec réduction des animations et sans JavaScript. Dans ce dernier cas, chaque volet ouvert présente toutes ses vues avec leurs légendes et des liens directs vers les fichiers. Aucun débordement horizontal constaté aux quatre formats.
- Vérification des sept ancres et du chapitre actif, du raccourci vers les sources, des galeries du drapeau et des documents historiques, de l’agrandissement du panorama de Fréjus et de la sélection de 1687–1688 dans la frise.

### Complément iconographique — Les gestes et les savoir-faire

Le dossier `Patrimoine_06_complement_gestes.zip` complète les cinq emplacements restés vides et ajoute la mise en place des boyaux du timbre. Les six photographies et le photogramme fourni sont copiés à l’identique dans `images/patrimoine/instruments/gestes/`. Avec les 37 fichiers précédents, le chapitre utilise désormais 44 WebP distincts (8,04 Mo) pour 51 emplacements illustrés. Les galeries et la mosaïque partagent les mêmes fichiers.

- Les reportages des quatre Cappelle (9 vues) et des deux tambours basses Lerda (8 vues) restent inchangés.
- Rénovation des deux bachas (11 vues). La peinture des cercles par Jérôme Orlandini suit les cercles de bois en quatrième position. La photo du montage du bachas par Paul Lyan et le photogramme de la même opération précèdent la vue du bachas remonté. Le montage de la peau naturelle sur son cercle reste une étape distincte.
- Fabrication des trois tambours Lerda (13 vues). Les clichés du perçage et de la pose de la contrepartie précèdent chacun la vue du résultat déjà présente. L’œil cousu est placé avant la mise en tension et la pose des boyaux du timbre après celle-ci. Le perçage concerne les trous de fixation du déclencheur. L’ancienne mention de l’évent a été corrigée dans la mosaïque.
- Sur grand écran, la mosaïque réunit quatre gestes de Grégory Lerda, puis deux de Paul Lyan et la peinture des cercles par Jérôme Orlandini. Les sept gestes sont numérotés et accessibles en une colonne sur téléphone. La visionneuse réunit les trois illustrations principales et les sept gestes, indépendamment des quatre reportages. Le script existant est inchangé.

### Vérifications du complément

- Comparaison avec la maquette locale précédente. Les 37 premiers fichiers, les vues des reportages, les trois illustrations principales, les textes du chapitre et les autres chapitres sont conservés. Dimensions, empreintes et légendes des nouveaux fichiers contrôlées avec `INDEX-COMPLEMENT.csv`.
- Chromium 156 en 1 440 × 900, 1 920 × 1 080, 390 × 844 et 320 × 568. Vérification des 41 vues en galerie, des dix autres illustrations en visionneuse, du clavier, du retour du focus, des volets, de la réduction des animations et des liens sans JavaScript. Balayage testé en émulation tactile. La photographie de Jérôme Orlandini montre les mains, le pinceau et le cercle dans le reportage comme dans la mosaïque.
- Le chargement différé de deux images de la mosaïque décalait l’ancre Sources. Les dimensions HTML réservent désormais l’espace nécessaire. Position et chapitre actif inchangés avant et après chargement retardé aux quatre formats et en 768 × 1 024.

### Quatre volets introductifs illustrés — travail local après `0a46dd7`

Le responsable a validé sur le plan visuel l’équilibre entre textes et photos de « La rénovation », « La fabrication », « Un savoir-faire artisanal au service de la formation » et « Les gestes et les savoir-faire ». Leur mise en page, les photographies principales et la mosaïque restent inchangées.

- Les deux volets sur le tambour sont réunis sous « Le tambour français d’inspiration historique ». Seul le titre redondant est supprimé. Les cinq paragraphes sont repris dans leur ordre initial. Des quatre volets, seul le premier est ouvert au chargement.
- Les fichiers `fifres-six-trous.webp` et `fifre-dix-trous.webp` de `Patrimoine_06_illustrations_instruments.zip` sont copiés à l’identique dans `images/patrimoine/instruments/fifres/`. Les volets suivants réutilisent les images de la prestation et de la comparaison des gabarits sans les dupliquer.
- Chaque figure s’affiche à droite des paragraphes sur ordinateur et en dessous jusqu’à 760 px de large. Les quatre images conservent leurs proportions et se parcourent ensemble dans la visionneuse, indépendamment des reportages et des dix autres illustrations. Sans JavaScript, le lien ouvre directement le WebP.

### Corrections définitives des galeries du chapitre 06

Les numéros du tableau correspondent aux positions avant retrait dans `0a46dd7`. Les compteurs des volets, des galeries et de la visionneuse reprennent les effectifs définitifs.

| Reportage | Légendes corrigées | Vue retirée | Vues restantes |
| --- | --- | --- | ---: |
| Rénovation des quatre tambours Cappelle | 3, 4, 5, 6, 8, 9 | — | 9 |
| Rénovation des deux bachas | 1, 2, 3, 11 | 10 | 10 |
| Fabrication des trois tambours Lerda | 1, 2, 4, 8, 10 | 7 | 12 |
| Fabrication des deux tambours basses Lerda | 6 | — | 8 |

Les 39 vues conservent leur ordre relatif. Seize légendes ont été corrigées et les 23 autres sont inchangées. Le photogramme `gestes/01-bachas-montage-paul-lyan-vue-video.webp` et la vue `03-lerda/05-declencheur.webp` restent dans le dépôt sans figurer dans les reportages. Aucune vidéo ajoutée.

### Contrôles locaux et validation du chapitre 06

- Comparaison avec `0a46dd7` des 13 paragraphes introductifs, des titres conservés, de l’ordre des images et des légendes par position initiale. Vérification des deux fichiers retirés des galeries, des liens locaux et de l’identité du balisage des zones préservées.
- Chromium 156 en 1 440 × 900 et 1 920 × 1 080 sur ordinateur, puis en émulation tactile en 390 × 844 et 320 × 568. Vérification des quatre volets, du cadrage et de la disposition des images, du clavier, du balayage sur mobile, de la fermeture et du retour du focus. Parcours des 39 vues en galerie et dans la visionneuse avec vérification des légendes, des compteurs et du passage de la dernière à la première vue.
- Contrôles avec réduction des animations et sans JavaScript. Les quatre figures et les 39 vues restent accessibles par les volets natifs, sans débordement horizontal constaté. Vérification des sept ancres et du chapitre actif, des dix autres illustrations du chapitre 06, des galeries Drapeau et Musique, du panorama et de la frise de Fréjus.

La validation technique, visuelle et éditoriale porte sur l’ensemble du chapitre, y compris les quatre volets introductifs illustrés et les corrections définitives des légendes envoyés au commit `04a4a9b`. Des retouches mineures pourront intervenir lors de la relecture finale du site.

## Chapitre 07 — Sources et références

La liste provisoire et la mention de maquette ont été remplacées dans `patrimoine.html`. Le contenu éditorial est conservé dans `textes-valides/patrimoine-07-validation.md`. Les quatre rubriques sont directement lisibles, sans volet ni nouvelle image. Elles se lisent de haut en bas dans chaque colonne sur ordinateur et à la suite sur une colonne jusqu’à 850 px de large. Les titres des ouvrages sont en italique.

### Références et crédits

- Les trois premières rubriques reprennent les quatorze références communiquées par le responsable, dont le registre BB 22. Cinq liens locaux donnent accès à la planche de Marbot et aux extraits déjà reproduits au chapitre 04 pour Arbeau, Philidor, l’Instruction pour les tambours et Caro.
- Les crédits reprennent les mentions établies pour le portrait du comte de Grignan (atelier de Nicolas de Largillierre, Paris Musées, musée Carnavalet, P2209, CC0), les deux gravures de Fréjus par Israël Silvestre (Rijksmuseum), le château de Grignan en 1671 (page Facebook officielle du château) et le portrait de Jean-François de Lirou (Wikipédia). Aucune attribution photographique supplémentaire.
- Les six liens externes renvoient aux séries BB et CC de l’inventaire d’Anthoine, aux instruments de recherche de la Société d’histoire de Fréjus, à la notice du musée Carnavalet et aux deux notices du Rijksmuseum.

### Contrôles et limites avant le complément de 1675

- Concordance des rubriques, des 17 entrées, des italiques et des destinations entre le Markdown et la page. Contrôle du balisage des chapitres 01 à 06 et du pied de page, identiques à `db9346d`. Comparaison de la géométrie et des styles de 191 éléments des six chapitres aux quatre formats habituels, sans différence relevée.
- Chromium 156 en 1 440 × 900 et 1 920 × 1 080, puis en émulation tactile en 390 × 844 et 320 × 568. Vérification des sept ancres, du raccourci vers Sources, de son masquage au dernier chapitre, du parcours des dix liens au clavier dans les deux sens et de la réduction des animations. Les quatre rubriques et les dix liens restent disponibles sans JavaScript. Aucun débordement horizontal constaté, y compris en 768, 850, 851 et 1 024 px de large.
- Les cinq liens locaux répondent correctement. La politique réseau de l’environnement Cloud ne permet pas de vérifier en ligne les destinations institutionnelles. Les références sans notice certaine restent sans lien externe. À contrôler lors de la validation sur Netlify, notamment sur téléphone réel, les liens distants et le rendu avec les polices du site.

## Complément aux chapitres 05 et 07 — Un régiment de Provence à Fréjus en 1675

La frise compte désormais dix dates. La notice `#frejus-1675` vient en troisième position, entre le 8 avril 1543 et 1676–1677. Elle conserve la réserve sur l’identification du régiment de Provence avec celui de Grignan. La sélection initiale reste 1715–1716 (CC 179). L’ajout reprend la présentation et les commandes existantes, sans changement de CSS ni de JavaScript.

La notice et la rubrique « Histoire locale et traditions fréjusiennes » renvoient au même [inventaire d’Anthoine](https://www.shfr.fr/_files/ugd/f620b8_982b4581e1e94fafb707f441f341be2f.pdf#page=170), série BB, registre BB 22, folios 64, 76 et 77 verso, page imprimée 168 (page 170 du PDF). Le complément est consigné dans `textes-valides/patrimoine-05-validation.md` et la référence dans `textes-valides/patrimoine-07-validation.md`.

### Contrôles après ajout

- Comparaison avec la version locale précédente. Seuls la date, la notice et la référence BB 22 ont été ajoutées à la page. Les 18 entrées et les 11 liens du chapitre 07 concordent avec le document de référence.
- Chromium 156 en 1 440 × 900 et 1 920 × 1 080, puis en émulation tactile en 390 × 844 et 320 × 568. Vérification des dix dates, des commandes de la frise, du clavier, du balayage sur mobile, de l’accès direct à 1675, de la réduction des animations et des ancres sans JavaScript.
- Vérification des sept chapitres dans le menu, du raccourci flottant, du panorama, des galeries Drapeau et Musique, des illustrations du chapitre 06 et du parcours au clavier des onze liens du chapitre 07. Aucune régression observée.
- Les deux renvois vers BB 22 reprennent exactement l’adresse fournie. Le réseau de l’environnement a refusé l’accès au PDF (HTTP 403). La correspondance avec la page imprimée reste à vérifier en ligne.

## Retour des essais sur Netlify après le commit `7ac8f1b`

### Liens documentaires

Le responsable confirme que tous les liens documentaires fonctionnent à l’exception de la [notice du portrait du comte de Grignan, musée Carnavalet, P2209](https://www.parismuseescollections.paris.fr/fr/musee-carnavalet/oeuvres/portrait-de-francois-adhemar-de-monteil-comte-de-grignan-1629-1714). L’onglet affiche le titre de la notice, mais la page reste blanche. Les deux renvois vers Paris Musées des chapitres 01 et 07 sont conservés à l’identique. Vérifier ultérieurement l’affichage de la notice.

### Visionneuse photographique

Hors du chapitre Instruments, le script réunissait dans une même série les illustrations sans groupe déclaré, quel que soit leur chapitre. Dans Instruments, il associait les trois photographies principales à la mosaïque.

- Les onze illustrations isolées s’agrandissent individuellement, sans flèches ni compteur. Les touches directionnelles et le balayage ne déclenchent aucun changement d’image. La tabulation suit uniquement les commandes visibles.
- Les trois vues des artisans du drapeau et les deux documents historiques conservent leurs galeries respectives. Les quatre illustrations introductives des instruments restent groupées dans leur chapitre.
- Les sept photographies des gestes et des savoir-faire se parcourent exclusivement dans la mosaïque. Les quatre reportages conservent chacun leur propre série de 9, 10, 12 et 8 vues.
- Comparaison avec `7ac8f1b` effectuée. Dans `patrimoine.html`, seul le JavaScript de la visionneuse a changé. Balisage, textes, légendes, liens, photographies, règles de cadrage et styles conservés.

### Vérifications locales

Chromium 156 sur ordinateur en 1 440 × 900 et 1 920 × 1 080, puis en émulation tactile en 390 × 844 et 320 × 568.

- Parcours des huit séries, vérification des images, légendes et compteurs, bouclage dans les deux sens, boutons, clavier et balayage sur mobile. Fermeture par bouton et par Échap, retour du focus et synchronisation des galeries avec la dernière vue consultée.
- Contrôle des dix images isolées locales. Pour le portrait distant de Grignan, le chargement de l’image Wikimedia a été simulé dans le navigateur de test afin de vérifier les commandes. Le rendu du portrait distant et la notice Paris Musées n’ont pas été contrôlés localement.
- Essais avec animations normales et réduites, avec et sans commande de plein écran, retour de la mosaïque à une image isolée, ouverture du panorama et sélection de 1675. Aucun échec JavaScript observé.
- Sans JavaScript, ouverture au clavier des volets natifs, accès aux illustrations et aux liens, sans débordement horizontal constaté. Le contrôle sur téléphone physique reste à faire après autorisation d’envoi.

## Chapitre 06 — Agrandissement indépendant des quatre illustrations introductives

Les quatre volets partageaient l’attribut `data-viewer-group="instruments-intro"`. Sa suppression sur les quatre figures suffit à activer le mode individuel de la visionneuse. Chaque image s’agrandit seule, sans flèches ni compteur. Les touches directionnelles et les balayages ne changent plus la photo.

La comparaison octet par octet avec `1e99a92` confirme que seules ces quatre suppressions distinguent les deux versions de `patrimoine.html`. Le script, les styles, les recadrages, les textes et les légendes sont conservés.

### Vérifications locales

Chromium 156 en 1 440 × 900 et 1 920 × 1 080 sur ordinateur, puis en émulation tactile en 390 × 844 et 320 × 568.

- Essais des quatre volets avec animations normales et réduites. Vérification de l’agrandissement, de la légende, de l’absence de flèches et de compteur, des touches gauche et droite, du balayage dans les deux sens sur mobile, de la tabulation, de la fermeture et du retour du focus.
- Parcours des sept séries conservées. Les quatre reportages de 9, 10, 12 et 8 vues, la mosaïque de sept photos, les trois vues des artisans du drapeau et les deux documents historiques conservent leurs commandes et leurs limites respectives.
- Sans JavaScript, accès aux quatre illustrations par les volets natifs et vérification des liens directs vers les fichiers. Aucun débordement horizontal constaté.

## Séparation des rubriques Patrimoine et Les instruments

### Modifications réalisées à partir de `5705f73`

- Les dix pages françaises, nouvelle page comprise, proposent « Les instruments » immédiatement après « Patrimoine » dans le menu principal. Les deux rubriques se renvoient également l’une à l’autre par un lien en fin de contenu. La version anglaise et les documents de `textes-valides/` restent inchangés.
- `patrimoine.html` conserve le bandeau, les chapitres 01 à 05 et les sources. « Sources et références » devient le chapitre 06 dans la page, le sommaire et le raccourci flottant. Celui-ci passe directement de Fréjus aux sources, puis disparaît. Les références restent dans `textes-valides/patrimoine-07-validation.md` sous leur numéro d’origine.
- L’ancienne adresse `patrimoine.html#instruments` ouvre `instruments.html` par remplacement de l’entrée de l’historique. Sans JavaScript, l’ancre positionne la page sur le lien « Les instruments » après les sources.
- `instruments.html` reprend l’ancien chapitre 06. Le titre principal « Des instruments et des savoir-faire » est centré sous le nom de la rubrique, entre deux filets dorés. La numérotation de chapitre est retirée et les niveaux des titres sont adaptés. Le premier des quatre volets introductifs reste ouvert au chargement.
- Les quatre illustrations des volets et les trois photos principales s’agrandissent individuellement. Les quatre reportages conservent leurs 9, 10, 12 et 8 vues. La mosaïque reste une série séparée de sept images. Les 53 emplacements utilisent les 44 fichiers existants, sans déplacement des originaux ni ajout de média.
- `css/edition.css` et `js/edition.js` regroupent les styles et les comportements communs aux deux pages, notamment les galeries, la visionneuse et les animations. `css/instruments.css` reprend la mise en page propre aux instruments. Le panorama, la frise et la navigation entre chapitres restent propres à Patrimoine.

### Vérifications techniques locales

Chromium 156 en 1 920 × 1 080 et 1 440 × 900 sur ordinateur, puis en émulation tactile en 390 × 844 et 320 × 568.

- Comparaison du contenu avec `5705f73`. Le bandeau, les cinq premiers chapitres, les références et le contenu extrait sont conservés après prise en compte de la numérotation, des niveaux de titres et des sauts de ligne. Aucune autre modification des huit pages françaises déjà présentes hors Patrimoine.
- Comparaison des dimensions, positions relatives et styles de 288 éléments visibles par format, volets ouverts. Aucun écart relevé dans les zones comparées, notamment pour les proportions et les règles de recadrage des images.
- Vérification des dix menus, des six ancres du sommaire, du chapitre actif, des cinq passages par le raccourci et de son masquage aux sources. Contrôle des liens réciproques et de l’ancienne ancre au chargement et lors d’un changement de fragment.
- Parcours des sept séries des deux pages. Vérification des légendes, compteurs, flèches, bouclage, balayages, touches directionnelles, tabulation, fermeture, retour du focus et conservation de la vue après fermeture. Vérification des sept agrandissements individuels des instruments, des transitions, de la réduction des animations et du plein écran sur ordinateur.
- Vérification des dix dates de la frise et de la visionneuse du panorama. Sans JavaScript, ouverture au clavier des volets natifs, accès aux images et aux liens directs, aux notices et aux sources. Aucun débordement horizontal constaté sur les deux rubriques aux quatre formats.

### Validation définitive après vérification sur Netlify

Après vérification sur Netlify, sur ordinateur et smartphone, le responsable a validé la séparation des deux rubriques sur les plans technique, visuel, éditorial et ergonomique. La notice externe de Paris Musées reste à vérifier lors de la relecture finale.

En émulation tactile à 320 × 568, après deux balayages injectés sans délai entre les mouvements, Chromium a parfois reçu l’appui suivant sans générer de clic. Ce comportement a aussi été reproduit sur `5705f73`. Les essais avec des gestes temporisés ont réussi aux deux formats mobiles.

## Les instruments — Carrousels des reportages et des gestes

### Modifications réalisées

- Les deux présentations « La rénovation » et « La fabrication » précèdent désormais un espace commun. Quatre onglets reprennent les intitulés validés des reportages. Chaque série garde sa position pendant la consultation des autres onglets. Les onglets se répartissent sur deux rangées sur petit écran.
- Les reportages présentent la photographie entière, un aperçu de la suivante à droite, la légende, le compteur et deux flèches. L’agrandissement reste limité au reportage choisi. Les quatre séries conservent leurs 9, 10, 12 et 8 vues.
- Le carrousel « Les gestes et les savoir-faire » remplace la mosaïque. Les vues précédente et suivante encadrent la photographie centrale. Le bouton « + » ou la photographie ouvre une fiche avec la légende et les attributions existantes. Les sept fiches se parcourent dans la même fenêtre. Le texte accompagne la photographie à droite sur ordinateur et en dessous sur smartphone.
- Seuls les aperçus latéraux montrent une partie des photographies. Les vues principales et les agrandissements conservent les proportions d’origine. Aucun média ni commentaire technique ajouté.
- Le défilement horizontal est manuel, par les flèches, les aperçus, le clavier, le glissement à la souris ou le balayage tactile. Les images voisines sont préparées à l’approche du carrousel. Les transitions respectent la préférence de réduction des animations.
- `instruments.html` conserve les figures et leurs liens directs. `css/instruments.css` et le nouveau `js/instruments.js` portent la présentation et les interactions. Dans `js/edition.js`, la visionneuse commune reconnaît les séries déjà initialisées afin de partager leur sélection sans ajouter de commandes en double. Aucun changement de menu, de page d’accueil ni de contenu des autres rubriques.

### Contrôles locaux

- Comparaison avec `ee5f733` des quatre blocs de reportage, des 53 figures de la page, des paragraphes et de l’en-tête. Les photographies, textes alternatifs, légendes, attributions et ordres internes sont conservés. Les chemins locaux référencés dans la page existent.
- Chromium 156 sur ordinateur en 1 920 × 1 080 et 1 440 × 900 et en émulation tactile en 390 × 844 et 320 × 568. Parcours des 39 vues des reportages et des sept gestes dans la page et la visionneuse, contrôle des compteurs et légendes, du bouclage, de la sélection par onglet, des proportions et de la disposition des fiches. Navigation au clavier, fermeture par Échap, retour du focus et réduction des animations vérifiés.
- Essais avec transitions actives dans les cinq séries. Clic ou appui sur les aperçus, glissement à la souris sur ordinateur, balayage en émulation tactile sur les carrousels et dans la visionneuse. Les deux vues très larges des tirants laissent de l’espace ivoire au-dessus et au-dessous pour conserver l’intégralité de l’image.
- Les sept agrandissements isolés des instruments restent sans flèches ni compteur. Contrôle du plein écran sur ordinateur, de la tabulation dans les fiches et des deux galeries de Patrimoine avec leur visionneuse. Aucune erreur JavaScript ni ressource locale en échec relevée pendant ces parcours.
- Sans JavaScript, les quatre reportages restent accessibles dans des volets natifs et les sept gestes dans une grille. Aux quatre formats, les 53 emplacements de la page affichent leur photographie et leur légende une fois les volets ouverts, avec lien direct pour agrandir. Aucun débordement horizontal constaté.

### Retour du responsable sur la version `d04e51b`

Le carrousel « Les gestes et les savoir-faire » et ses fiches détaillées sont définitivement validés. Le fonctionnement technique du premier carrousel est également validé. La seule retouche demandée concerne le menu des quatre reportages.

## Les instruments — Allègement des onglets des reportages

- Les onglets affichent « Tambours Cappelle », « Bachas », « Tambours Lerda » et « Tambours basses Lerda ». Les titres complets restent disponibles au survol des onglets et dans les volets natifs sans JavaScript. Le nombre de vues disparaît des onglets. Le compteur sous la photographie reste en place.
- Les fonds et les séparateurs sont supprimés. Un texte bordeaux et un trait bordeaux de 1 px signalent le reportage actif. Le focus au clavier est matérialisé par un contour distinct. Les quatre intitulés sont centrés sur une ligne sur ordinateur et répartis sur deux rangées sur smartphone.
- Dans `instruments.html`, seuls quatre attributs ont été ajoutés aux volets des reportages. Les changements de `js/instruments.js` et de `css/instruments.css` concernent uniquement ces onglets. Les 53 figures de la page, les légendes, les textes et le second carrousel sont inchangés par rapport à `d04e51b`.

### Vérifications techniques des onglets

- Chromium 156 sur ordinateur en 1 920 × 1 080 et 1 440 × 900, puis en émulation tactile en 390 × 844 et 320 × 568. Vérification des quatre libellés, du soulignement, des zones tactiles d’au moins 44 × 44 px, du focus et de l’absence de débordement horizontal. À 320 px, « Tambours basses Lerda » tient sur deux lignes.
- Parcours des 39 vues des reportages et des sept gestes dans la page et la visionneuse. Contrôle des compteurs, légendes, flèches, changements d’onglet, mémorisation de la vue, navigation au clavier, retour du focus, balayage, glissement à la souris et réduction des animations. Sans JavaScript, les 53 photographies de la page restent accessibles avec leurs légendes et liens directs après ouverture des volets.
- L’accès à Google Fonts a été refusé dans l’environnement de test. Les captures locales utilisent la police de secours du site. Vérifier sur Netlify le rendu de Cormorant Garamond et les retours à la ligne sur smartphone.
- Le responsable a validé définitivement la rubrique « Les instruments » après l’allègement des onglets au commit `ad1d836`. Cette validation inclut les deux carrousels et les fiches détaillées. Le changement de navigation générale décrit ci-dessous est une étape distincte.

## Menu hamburger général

### Réalisation locale

- Les dix pages françaises et la page d’attente anglaise utilisent le même en-tête. Le bouton à trois barres est placé en haut à gauche, sans libellé visible. L’en-tête conserve le nom de la formation, les deux logos et le sélecteur FR / EN. Sur smartphone, le nom apparaît sous les logos.
- Les neuf liens conservent leurs intitulés et leur ordre. Le panneau ivoire glisse depuis la gauche. Le texte bordeaux et un trait doré indiquent la rubrique active. Ni les mentions légales ni la page anglaise ne correspondent à une entrée du menu. Sur cette dernière, EN indique la langue courante et les liens français utilisent les chemins relatifs adaptés. Aucun contenu traduit ajouté.
- Le panneau utilise la fonction native Popover. La croix, Échap et un appui extérieur le ferment. Le focus passe à la croix à l’ouverture. Le complément dans `js/main.js` organise la tabulation dans le panneau et le retour au bouton à la fermeture. Le panneau défile indépendamment si la hauteur est insuffisante. Les transitions sont désactivées en cas de préférence pour la réduction des animations.
- Sans JavaScript, Popover reste utilisable dans les navigateurs compatibles. La feuille `css/style.css` prévoit une liste de liens dans le flux pour les navigateurs dépourvus de cette fonction.

### Contrôles techniques

- Chromium 156 en 1 920 × 1 080 et 1 440 × 900 sur ordinateur, puis en émulation tactile en 390 × 844 et 320 × 568. Contrôle du menu sur les onze pages avec et sans JavaScript, des liens, de leur ordre, des états actifs, des trois modes de fermeture et de la navigation effective entre pages. Aucun débordement horizontal constaté.
- Contrôle du clavier, du focus, des transitions normales et réduites et des changements FR / EN dans les deux sens. Essai complémentaire à 568 × 320 avec et sans JavaScript pour vérifier l’accès à « Contact » par défilement dans le panneau et le retour à la croix à la réouverture.
- Contrôle des six ancres et du raccourci de Patrimoine, des dix dates de la frise, du panorama, des deux galeries de Patrimoine, des quatre reportages et des fiches des gestes, ainsi que des visionneuses de l’accueil et de Galerie et du filtre par lieu.
- Comparaison avec `ad1d836` des liens d’en-tête français et du HTML hors en-tête. Le contenu éditorial des onze pages est intact. Aucune intervention sur les photographies, la vidéo d’accueil, le sommaire de Patrimoine, les scripts des carrousels ou les visionneuses.

### Validation acquise

Le responsable a validé l’esthétique du nouvel en-tête, la disposition des deux logos et la présentation du menu hamburger ouvert sur ordinateur et smartphone dans la version `cb0a06e` de `patrimoine-design-v2`.

## Navigation permanente et enrichissement des carrousels

### Validations éditoriales et graphiques acquises

Le responsable confirme la validation des deux carrousels de la rubrique « Les instruments » et valide les sept textes explicatifs de « Les gestes et les savoir-faire ». Leur document de référence est [instruments-gestes-savoir-faire.md](textes-valides/instruments-gestes-savoir-faire.md).

### Réalisation locale à partir de `cb0a06e`

- Les dix pages françaises et la page anglaise conservent l’en-tête initial et le panneau validé. Au défilement, l’en-tête reste en haut et se réduit à 57 px sur ordinateur et 53 px sur smartphone. Sur smartphone, le nom sous les logos s’efface pour laisser les deux logos, le bouton et le sélecteur de langue accessibles. Une marge compense la réduction de hauteur. Un repli JavaScript prend en charge les navigateurs avec Popover sans animation CSS liée au défilement.
- Sur Patrimoine, les ancres et le suivi du chapitre actif tiennent compte de l’en-tête. Le sommaire se fixe sous celui-ci. Le raccourci de chapitre s’efface au contact du carrousel du drapeau.
- Dans « Le drapeau et sa garde », seules les trois vues artisanales passent en carrousel centré avec aperçus latéraux. Les commandes et les styles sont partagés avec Instruments. L’agrandissement reste limité à cette série, sans fiche supplémentaire ni défilement automatique. La photographie principale de la garde reste indépendante.
- Dans les sept fiches des gestes, chaque paragraphe validé remplace la légende répétée. Les légendes du carrousel restent en place. La disposition des fiches reste horizontale sur ordinateur et verticale sur smartphone. Sans JavaScript, les textes sont lisibles avec les photographies et les légendes.
- Aucun changement des autres contenus éditoriaux, des fichiers photographiques, de la vidéo d’accueil ou de la rubrique Répertoire.

### Contrôles locaux

- Chromium 156 à 1 920 × 1 080 et 1 440 × 900, puis en émulation tactile à 390 × 844 et 320 × 568. Sur les onze pages avec et sans JavaScript, vérification de la position de l’en-tête, des ouvertures et fermetures du menu et de la stabilité de la page. Contrôle du clavier, du retour du focus et du changement de langue avec JavaScript.
- Sur Patrimoine, vérification des six ancres, du sommaire, du chapitre actif, du raccourci, des dix dates de la frise, du panorama, de la galerie musicale et de l’ancienne ancre des instruments.
- Vérification des trois vues artisanales, des sept associations photographie–légende–texte, des 39 vues des reportages et des quatre illustrations introductives isolées. Essais au clavier, par glissement à la souris et balayage tactile, avec animations normales et réduites. Vérification des visionneuses d’accueil et de Galerie.
- Le HTML éditorial a été comparé au commit de départ. Seuls les sept paragraphes validés sont ajoutés. Les contrôles locaux ont utilisé les polices de secours, sans chargement des ressources externes.

### Enregistrement et validation sur Netlify

L’intégration a été enregistrée et envoyée sur `patrimoine-design-v2` au commit `98073b9`. Lors de la vérification sur smartphone, le responsable a signalé un carrousel du drapeau trop étroit avec ses commandes à droite, ainsi que des flèches d’aspect inégal.

## Corrections mobiles des carrousels

### Réalisation locale à partir de `98073b9`

- Jusqu’à 760 px de largeur, le carrousel du drapeau dispose d’une seule colonne. La bande photographique s’étend jusqu’aux deux bords du chapitre. Le compteur et les deux boutons occupent la ligne suivante, au-dessus de la légende. La photographie centrale conserve ses proportions et les deux aperçus latéraux restent visibles.
- Les commandes mobiles du drapeau, des quatre reportages et des gestes utilisent un même tracé vectoriel de 2 px, inversé horizontalement pour le sens précédent. Il est centré dans chaque bouton de 44 × 44 px. Les libellés accessibles, le fonctionnement des commandes et les visionneuses sont conservés.
- Seuls les styles de `patrimoine.html` et de `css/edition.css` ont changé sur le site. Aucun changement de script, de contenu, de photographie ou de légende.

### Vérifications

- Dans Chromium, la version initiale gardait 10 px de marge de chaque côté aux deux formats mobiles. Le placement à droite a pu être reproduit en réactivant la grille à deux colonnes. La cause exacte sur le téléphone utilisé pour la validation reste à confirmer.
- Après correction, la bande mesure 320 px en 320 × 568 et 390 px en 390 × 844. Les commandes se trouvent 12 px sous les vues. Les captures des deux formats de bureau, 1 440 × 900 et 1 920 × 1 080, sont identiques avant et après correction pour le drapeau, les gestes et le premier reportage.
- Les deux flèches ont la même empreinte centrée de 20 × 16 px sur les six séries aux deux formats mobiles. La comparaison des formes après inversion horizontale n’a montré aucun écart. La pleine largeur du drapeau et la position des commandes ont aussi été contrôlées à 360, 412, 430, 568, 650 et 760 px de largeur.
- Contrôles sous Chromium 156 des trois vues du drapeau, des sept gestes et des 39 vues des reportages. Vérification des aperçus, des compteurs, des légendes, du clavier, du retour du focus, des agrandissements, du glissement à la souris, du balayage tactile et de l’accès sans JavaScript.

### Retour du responsable

La largeur des photographies et la disposition des commandes du carrousel du drapeau sont validées. Le responsable a signalé que la flèche gauche restait plus petite et moins bien centrée sur smartphone réel. La disposition validée est conservée.

## Harmonisation des flèches de navigation

### Diagnostic

La branche locale et la branche distante pointaient sur `98073b9` au début de cette intervention. La correction mobile précédente était encore locale. Le commit distant utilisait deux caractères typographiques distincts. La version locale masquait ces caractères dans les carrousels et superposait des pseudo-éléments avec un masque CSS et une inversion horizontale. La frise conservait les flèches typographiques. L’asymétrie signalée n’a pas été reproduite avec le masque local sous Chromium. La version exacte affichée sur l’appareil n’est pas connue.

### Corrections locales

- Dans les quatre reportages, les gestes, le drapeau et la frise, chaque bouton mobile contient un SVG intégré, sans caractère de flèche résiduel. Un seul tracé reprend la flèche droite, avec une réflexion autour de l’axe vertical central pour la gauche. Le dessin de 20 × 16 px a un trait de 2 px et utilise la couleur du bouton.
- Le centrage utilise la grille du bouton, sans masque, pseudo-élément, marge interne native ou transformation CSS de la flèche. Les boutons conservent leurs libellés accessibles, leur focus et leur état actif ou indisponible. Le rendu typographique de bureau est conservé. Les références à la feuille de style et au script communs portent la même version dans les deux pages pour renouveler les fichiers en cache.
- Aucun changement supplémentaire de largeur, de disposition des commandes, de photographie, de légende ou de texte éditorial.

### Contrôles et suite

- Chromium 156 à 320 × 568 et 390 × 844 en émulation tactile. Les sept paires présentent une empreinte centrée identique après inversion. Essais complémentaires de changement de police sur le drapeau et la frise, de couleurs forcées, de rotation et de retour au format initial.
- À 1 440 × 900 et 1 920 × 1 080, les captures du drapeau, des gestes, du premier reportage et de la frise sont identiques avant et après intervention.
- Aux quatre formats, vérification des 49 photographies des carrousels, des agrandissements et fiches, des dix dates et des bornes de la frise, du clavier, du retour du focus et de l’accès sans JavaScript.
- Le réseau Cloud a refusé le téléchargement des moteurs supplémentaires de Playwright. Les contrôles locaux n’ont donc pas couvert Firefox, WebKit ni les appareils physiques.

### Validation définitive des corrections mobiles

Le responsable a définitivement validé les deux séries de corrections mobiles enregistrées sur `patrimoine-design-v2` au commit `e0448ff`. Cette validation couvre la largeur des photographies et la disposition des commandes du carrousel du drapeau, ainsi que l’harmonisation des flèches des carrousels d’Instruments, du carrousel du drapeau et de la frise chronologique de Patrimoine.

## Accueil — premier essai sur ordinateur, désormais validé

### Intégration à partir de `e0448ff`

- Seule la page d’accueil française fait l’objet de cet essai. Les styles et le script sont propres à cette page (`css/accueil.css` et `js/accueil.js`). L’en-tête, les deux logos, le menu, les textes et le slogan sont conservés.
- Sur ordinateur, la vidéo occupe toute la largeur du bandeau, sous un dégradé bordeaux qui maintient la lisibilité du titre et du slogan. La lecture démarre automatiquement, en boucle, sans son. Une commande de 48 × 48 px en bas à droite permet la pause et la reprise à la souris ou au clavier.
- La photographie d’Entrevaux reste visible jusqu’au démarrage de la vidéo. Elle conserve sa présentation initiale sur smartphone, sans JavaScript, en cas de réduction des animations, d’économie de données signalée par le navigateur, d’erreur de chargement ou de refus de lecture automatique. Le MP4 n’est demandé qu’à partir de 761 px avec un pointeur principal précis et le survol disponible, hors réduction des animations et économie de données.
- Seule source utilisée, `FT1RP_accueil_paysage_essai_02.mp4`, fournie par le responsable. La copie du site dans `videos/` est encodée en H.264, 1 600 × 900, sans piste audio, avec les métadonnées de lecture en tête du fichier. Durée de 20,2 secondes, 606 images à 30 images/s. Le poids passe de 13 134 354 à 7 914 081 octets, soit une réduction de 39,7 %.

### Vérifications de la version ordinateur

- Chromium 156 en 1 920 × 1 080 et 1 440 × 900. Contrôle du démarrage, d’un passage complet en boucle, de la pause et de la reprise, du clavier, du menu et du retour à la photographie après changement de taille ou de préférence d’animation.
- En émulation tactile à 390 × 844 et 320 × 568, les captures correspondent à celles de l’accueil initial et aucune requête vidéo n’est émise. Vérification complémentaire en paysage à 844 × 390 et 932 × 430, ainsi qu’à 1 024 × 768 avec pointeur tactile.
- Aux quatre formats habituels, comparaison de l’accueil initial avec le rendu sans JavaScript et avec réduction des animations. Contrôle du repli photographique en simulant un refus de lecture, un fichier indisponible et l’économie de données.
- Le responsable a validé cette version ordinateur, enregistrée sur `patrimoine-design-v2` au commit `2ffdd26`.

## Accueil — essai de vidéo sur smartphone

- L’accueil français sélectionne la copie Web de `accueil_mobile_essai_01.mp4` sur petit écran tactile. Le film conserve ses 603 images en 720 × 1 280 et passe de 7,82 à 4,72 Mo. Il se lit automatiquement, sans son, en boucle et dans la page. La photographie d’Entrevaux reste la solution de secours.
- En portrait, le texte se lit sur un dégradé bordeaux au bas du film. En paysage, le film vertical prend place à droite du texte. La commande de pause et de reprise est accessible dès l’ouverture sur les deux petits formats testés.
- Sous Chromium, les contrôles couvrent 1 920 × 1 080, 1 440 × 900, 390 × 844 et 320 × 568, les rotations mobiles, la sélection du fichier, la lecture, les commandes, le menu, la galerie et les solutions de secours. Le film ordinateur est inchangé. Les comparaisons de captures à image fixe sur ordinateur et du repli photographique aux quatre formats ne révèlent aucune différence.
- Le responsable a confirmé le bon fonctionnement de la vidéo d’accueil sur smartphone réel après l’enregistrement du commit `21283f6` sur `patrimoine-design-v2`.

[Compte rendu technique de l’essai mobile](COMPTE_RENDU_VIDEO_ACCUEIL_MOBILE.md)

## Patrimoine — complément du chapitre 03

Le titre « La tenue de l'orchestre de chambre » et le texte validé sont intégrés à la suite de la présentation de l’uniforme. Le [document éditorial](textes-valides/patrimoine-03-validation.md) conserve également la légende validée. Les essais du texte et du raccourci flottant couvrent les quatre résolutions habituelles sous Chromium, y compris sans JavaScript et avec réduction des animations.

La photographie de Colmars-les-Alpes du 7 juin 2025, fournie dans `DSC02113.zip`, est intégrée avec sa légende. La copie WebP conserve le cadre complet de `DSC02113.JPG` en 2 048 × 1 365 pixels, chaussures comprises. L’agrandissement individuel est indépendant de la photographie de la tenue complète. Sans JavaScript, le lien mène directement à l’image.

À ce stade, la validation graphique du complément restait à obtenir après consultation du [chapitre 03 sur Cloudflare Pages](https://fifres-tambours-provence-review.pages.dev/patrimoine.html#tenue). Cette présentation a depuis été remplacée par le carrousel des trois tenues, validé définitivement le 29 décembre 2026 (voir ci-dessous).

[Compte rendu technique du complément](COMPTE_RENDU_TENUE_ORCHESTRE_CHAMBRE.md)

## Patrimoine — chapitre 03, carrousel des trois tenues

La présentation du complément précédent est remplacée par un carrousel manuel. Après le premier paragraphe historique inchangé, les trois vues présentent la tenue complète, la tenue d’été et la tenue de l’orchestre de chambre. Chaque fiche associe la photographie intégrale, sa légende et son texte validé. La première reprend les trois autres paragraphes historiques. La deuxième utilise le fichier fourni `photo_42.webp`. La troisième conserve la photographie et le texte de Colmars-les-Alpes du 7 juin 2025.

Les contrôles locaux sous Chromium ont réussi à 1 920 × 1 080, 1 440 × 900, 390 × 844 et 320 × 568, avec et sans JavaScript. Ils couvrent notamment les fiches, le clavier, le retour du focus, la réduction des animations, le balayage sur mobile émulé et les vérifications ciblées du sommaire, du menu et des séries du drapeau et des gestes.

Le responsable a définitivement validé le carrousel des trois tenues le 29 décembre 2026, après consultation de la version `eb43a06` sur [Cloudflare Pages](https://fifres-tambours-provence-review.pages.dev/patrimoine.html#tenue). Cette validation clôt ce chantier ; les pages Patrimoine et Instruments sont considérées comme validées, sous réserve d’une éventuelle relecture finale du site.

[Textes et légendes de référence](textes-valides/patrimoine-03-validation.md) · [Compte rendu technique du carrousel des tenues](COMPTE_RENDU_CARROUSEL_TENUES.md)

## Répertoire — reprise du 29 décembre 2026

### Base documentaire constituée

La liste des airs transmise par le responsable, la chaîne YouTube « Fifres et Tambours de Fréjus » et les précisions apportées lors de la reprise ont permis de constituer un premier relevé documentaire de **45 entrées** : 19 airs de défilé, 11 entrées d’orchestre de chambre, 4 anciens morceaux et 11 projets futurs. La liste indique 34 entrées disposant d’un audio. Le relevé recense les titres, les origines et compositeurs identifiés, les crédits, les liens vers les vidéos et les sources ainsi que les points à vérifier ; il ne constitue pas un texte validé pour publication.

Précisions confirmées par le responsable :

- « La Jeunesse » est une contredanse d’Esprit-Philippe Chédeville, extraite du *Premier recueil de vaudevilles, menuets, contredanses et autres airs choisis pour la musette*.
- « Le Plaisir des Dames » est de Michel Corrette et figure dans le *Concerto comique n° 6*.
- « La Marche des Matelots », dans sa version pour orchestre de chambre, comporte cinq parties : quatre de fifre en si bémol et une de fifre basse en mi bémol.

La nature exacte du travail musical du responsable (arrangement, adaptation, transcription) et les sources effectivement utilisées seront précisées par lui progressivement. Ne pas présumer les attributions, ni retarder la constitution de la base de travail en attendant l’ensemble de ces précisions.

### Conservation des ressources et procédure

La Bibliothèque ChatGPT du projet constitue la réserve documentaire ; GitHub conserve les ressources effectivement utilisées par le site et l’historique des versions. Le dossier « Fifres et Tambours du 1er Régiment de Provence » comprend Photographies, Vidéos originales, Montages vidéo, Audios du répertoire, Partitions, Documentation historique et Documents de travail du site. Les relevés `FT1RP_Repertoire_2027_releve_documentaire.md` et `FT1RP_Repertoire_2027_releve_documentaire.pdf` sont classés dans Documents de travail du site ; la liste et les deux archives MP3 sont dans Audios du répertoire. Les fichiers identifiés du projet restés à la racine de la Bibliothèque ont été reclassés le 29 décembre (506 déplacements vérifiés, sans suppression ni changement de nom). Les captures de vérification et les copies de transmission sont séparées des ressources de référence.

Avant de demander un fichier au responsable, rechercher dans la Bibliothèque et dans le dépôt GitHub. Classer au fur et à mesure les fichiers transmis et les documents produits, conserver leur nom et leur numérotation d’origine. Les partitions des arrangements, les fichiers WAV originaux et les pistes individuelles restent privés.

### Ordre de travail à la reprise

1. Compléter l’inventaire et confirmer l’organisation éditoriale du répertoire.
2. Préparer les textes et les faire valider par le responsable ; conserver chaque texte validé dans `textes-valides/`.
3. Concevoir la présentation et les fonctionnalités audio, puis soumettre les choix graphiques au responsable. Les orientations audio figurent dans `CONTEXTE_PROJET.md` ; ne pas engager d’intégration non validée.
4. ChatGPT prépare la mission technique ; le responsable la transmet à Codex. Codex développe et teste exclusivement sur `patrimoine-design-v2`, rédige un compte rendu et enregistre les modifications conformément à la mission.
5. Vérifier le commit et son déploiement Cloudflare Pages, consulter le compte rendu sur GitHub, contrôler le rendu sur ordinateur et smartphone, puis consigner la validation du responsable. Ne jamais modifier, fusionner ou publier `main` sans accord explicite.

La reprise du 29 décembre correspond à un travail documentaire et de suivi uniquement : aucun HTML, CSS, JavaScript, média du site ni texte validé n’a été modifié lors de cette actualisation.

## Accueil — démarrage de la vidéo sur ordinateur

La photographie d’Entrevaux restait visible jusqu’au démarrage effectif du film. Sur ordinateur compatible, le bandeau adopte désormais sa disposition vidéo dès le premier affichage et utilise la première image du film en fond pendant le chargement (`images/bandeaux/accueil-premiere-image.webp`, 1 600 × 900, 152 826 octets). Les fichiers vidéo et la présentation mobile sont inchangés.

Sous Chromium, le chargement retardé du script puis du film ne fait plus apparaître la photographie à 1 440 × 900 et 1 920 × 1 080. Les captures mobiles avant et après correction sont identiques à 390 × 844 et 320 × 568 en émulation tactile, pendant le chargement et à la première image du film. Lecture, pause, reprise et repli sans JavaScript vérifiés aux quatre formats. À 1 440 et 390 px, le repli photographique est également confirmé en cas de refus de lecture, de vidéo ou de script indisponibles, de réduction des animations et d’économie de données.

Les vérifications locales de la correction sont terminées. Le [compte rendu technique du démarrage vidéo](COMPTE_RENDU_DEMARRAGE_VIDEO_ACCUEIL.md) précise la cause, les fichiers concernés et les essais de repli. Le déploiement Cloudflare Pages du commit `dd3cd47` a réussi. Le responsable a confirmé le 29 décembre 2026, après vérification sur [l’accueil de prévisualisation Cloudflare Pages](https://fifres-tambours-provence-review.pages.dev/), que le résultat lui convient. La correction est définitivement validée et ce chantier est clos ; le travail reprend sur la finalisation du site, avec la page Répertoire comme chantier actif.

## Répertoire — périmètre éditorial précisé le 29 décembre 2026

- Le responsable souhaite présenter les projets futurs du répertoire de défilé. Dix disposent déjà d’un enregistrement ; « Le Plaisir des Dames » n’en dispose pas encore, mais le responsable prévoit de le réaliser prochainement.
- Parmi les anciens morceaux, ne pas présenter sur le site les deux entrées sans audio du relevé documentaire, intitulées provisoirement « farandole de Fréjus » et « La messe de Saint-François ». Le responsable précise que le premier intitulé n’est pas le titre exact. Ces entrées restent dans l’inventaire documentaire de travail ; ne pas inventer le véritable titre. Les deux anciens morceaux disposant d’un audio restent candidats à la présentation publique.
- La présentation au public des titres sans enregistrement (notamment ceux de l’orchestre de chambre et des projets futurs) reste à décider. Le périmètre envisagé à ce stade comprend au maximum 43 entrées, dont 34 audios indiqués disponibles selon l’inventaire, sans vérification physique supplémentaire des fichiers. Aucun texte de présentation ni choix graphique n’est encore validé.

Aucun changement du code ou des médias du site dans cette étape de suivi.

### Validation du périmètre et du principe de présentation

Le responsable a validé le 29 décembre 2026 la présentation publique des 43 entrées retenues : 19 morceaux du répertoire de défilé, 11 d’orchestre de chambre, 11 projets futurs et 2 anciens morceaux (« Le Défilé » et « La Marche de Saint-Henri »). Les 9 entrées sans enregistrement restent visibles avec leur notice et leurs crédits établis, sans bouton de lecture inactif ; leur audio pourra être ajouté ultérieurement. Prévoir un filtre permettant de n’afficher que les morceaux disponibles à l’écoute (34 selon l’inventaire actuel, sous réserve d’une vérification des fichiers). La distinction entre répertoire effectif, projets et anciens morceaux doit être explicite. L’intitulé « Au fil de notre répertoire » est une proposition de rubrique pour les deux anciens morceaux.

La prochaine étape concerne la rédaction des textes, à soumettre au responsable avant toute intégration. La disposition graphique et les fonctionnalités audio détaillées restent à valider. Aucun code ni média du site n’a été modifié.

### Ouverture de la page : Rousseau

Le responsable préfère la première proposition de citation composée d’extraits de « Sur la musique militaire », conservée dans [le document de référence](textes-valides/repertoire-citation-rousseau.md), avec signalement des coupures et maintien de l’orthographe ancienne. L’introduction constituée de cette seule citation, sans paragraphe explicatif, est l’orientation éditoriale privilégiée : les développements sur le défilé et l’orchestre de chambre seront déplacés dans leurs rubriques respectives. Le responsable a confirmé que la formation possède le seul orchestre de chambre exclusivement composé de fifres en France ; développer le défi musical dans sa rubrique.

Le responsable a choisi définitivement le portrait de Rousseau de Pierre-Michel Alix (1791), aquatinte en couleurs, Metropolitan Museum of Art, inv. 1975.616.11, domaine public (Open Access). La notice et les crédits sont conservés avec la citation. Présenter l’illustration sans coupure involontaire, notamment sur smartphone. Le choix de l’image est validé, sa mise en page et son cadrage restent à soumettre au responsable. Le code et les médias du site sont inchangés.

### Répertoire de défilé — texte introductif validé

Le responsable a définitivement validé les trois paragraphes de présentation du répertoire de défilé, conservés sans modification dans [textes-valides/repertoire-defile-validation.md](textes-valides/repertoire-defile-validation.md). Le texte présente le défilé comme l’activité principale, la diversité des origines musicales, l’écriture des parties de fifre et de tambour et la liberté créative des arrangements dans le cadre d’une évocation historique. Aucun HTML, CSS, JavaScript ni média du site n’a été modifié. Prochaine rubrique : l’orchestre de chambre.

### Orchestre de chambre — texte introductif validé

Le responsable a définitivement validé le 29 décembre 2026 la présentation de l’orchestre de chambre, conservée sans modification dans [textes-valides/repertoire-orchestre-de-chambre-validation.md](textes-valides/repertoire-orchestre-de-chambre-validation.md). Elle s’ouvre sur une citation de Jules Laforgue (*Berlin, la cour et la ville*, 1886), suivie de l’ambition de redonner ses lettres de noblesse au fifre. Le texte souligne le caractère unique de cet orchestre en France et le défi des œuvres concertantes arrangées à plusieurs voix, principalement empruntées à la Renaissance et à l’époque baroque. La citation évoque les airs militaires entendus par Laforgue ; elle n’est pas présentée comme une appréciation générale de tous les fifres. Aucun HTML, CSS, JavaScript ni média du site n’a été modifié. Prochaines rubriques : projets futurs et anciens morceaux.

### Les projets à venir — texte introductif validé

Le responsable a définitivement validé le 29 décembre 2026 le texte introductif de cette rubrique, conservé sans modification dans [textes-valides/repertoire-projets-a-venir-validation.md](textes-valides/repertoire-projets-a-venir-validation.md). Le texte invite à découvrir en avant-première les arrangements des airs destinés à rejoindre le répertoire de défilé, sans indication chiffrée ni calendrier afin de rester durable. Aucun HTML, CSS, JavaScript ni média du site n’a été modifié. Prochaine rubrique : les anciens morceaux.

### Au fil de notre répertoire — texte introductif et titre validés

Le responsable a définitivement validé le 29 décembre 2026 le titre « Au fil de notre répertoire » et le texte introductif, conservés sans modification dans [textes-valides/repertoire-au-fil-de-notre-repertoire-validation.md](textes-valides/repertoire-au-fil-de-notre-repertoire-validation.md). Cette rubrique présente les deux anciens morceaux retenus. Le responsable limite volontairement la taille du répertoire actif afin de consacrer à chaque morceau le temps de travail nécessaire ; de nouveaux airs peuvent prendre la place de pièces anciennes, parfois provisoirement. Ne pas inscrire de nombre fixe dans le texte public.

La rédaction et la validation des textes introductifs des quatre rubriques sont terminées. Les notices et crédits des morceaux restent à compléter et à vérifier ; la conception graphique et les fonctionnalités audio restent à soumettre au responsable. Aucun HTML, CSS, JavaScript ni média du site n’a été modifié.

### Répertoire — autorisation d’un premier essai graphique et interactif

Le responsable autorise le 29 décembre 2026 la mise en œuvre d’une première prévisualisation de la direction proposée (livret de concert et médiathèque musicale) pour une évaluation conjointe avec sa fille. Il ne s’agit pas d’une validation graphique définitive ni d’une autorisation de publier sur main. Le portrait exact de Rousseau sera présenté intégralement avec la citation ; sommaire de quatre rubriques, listes de morceaux compactes, détails dépliables, filtre d’écoute et lecteur permanent sont les principes de l’essai. Préserver les textes validés. Les ressources d’illustration de chaque rubrique restent à valider après visualisation.

Le responsable souhaite également rendre accessible une seule partition de travail, à titre d’exemple pour les musiciens. Le choix du morceau, du fichier PDF, de ses crédits et du mode de diffusion reste à valider ; ne diffuser aucune partition à présent. Les autres partitions, fichiers WAV et pistes individuelles restent privés. Si possible, associer la partition à un enregistrement déjà proposé.

L’inventaire audio conservé dans la Bibliothèque recense les 34 MP3 originaux précédemment contrôlés (deux archives distinctes), avec noms, durées et correspondances. La provenance des audios est confirmée, mais sa formulation publique reste à valider. Les notices et crédits individuels restent à vérifier et à soumettre au responsable. La [mission technique de prévisualisation](MISSION_REPERTOIRE_PREVISUALISATION.md) contient les exigences et le catalogue des 43 entrées avec les correspondances aux MP3. Elle est prête à être transmise à Codex. Aucun HTML, CSS, JavaScript ni média du site n’a été modifié lors de cette étape éditoriale.

### Répertoire — partition de travail transmise

Le responsable a transmis le 29 décembre 2026 Marche_mousquetaires_noirs_conducteur.pdf, classé sans modification dans la Bibliothèque du projet, dossier Partitions. Vérification du PDF : deux pages A4, 597 261 octets ; conducteur pour deux voix de fifre, tambour et tambour basse ; titre imprimé « La Marche des Mousquetaires Noirs », arrangement J. Orlandini, attribution à J.-B. Lully, date imprimée 20/10/2019. Le fichier correspond au morceau de défilé dont le MP3 est mousquetaires.mp3. Le titre interne des métadonnées PDF est « Choeur Des Chasseurs » ; signaler ce détail au responsable sans modifier le fichier. Le morceau et le conducteur constituent l'exemple proposé, à intégrer lorsque le mode de diffusion est validé. La mission technique a été complétée ; aucune partition n'a été mise en ligne.

### Répertoire — correction de la métadonnée du conducteur

Le responsable a explicitement autorisé la correction du titre interne du PDF. Seule la métadonnée Title a été modifiée dans le fichier de référence : « La Marche des Mousquetaires Noirs ». Les deux contenus de page et leurs rendus à 150 dpi sont identiques, les autres métadonnées préservées. Le remplacement direct du PDF dans la Bibliothèque a abouti, mais le contrôle de relecture a montré que la Bibliothèque retirait ses métadonnées ; les deux pages du PDF enregistré restent visuellement identiques. Pour préserver la version corrigée exacte, l’archive Marche_mousquetaires_noirs_conducteur_corrige.zip a été enregistrée dans le dossier Partitions puis relue et vérifiée octet pour octet. Le PDF contenu dans cette archive est la référence pour Codex (597 627 octets ; SHA-256 2b3ed2575e345ae17edab6dea3f5cfd8d5a5c681eeb92619b9fc07cd3567e4ec). La version d’origine est conservée dans l'historique de la Bibliothèque. La mission technique a été actualisée, sans mise en ligne du PDF.

## Répertoire — première prévisualisation réalisée

La [page de prévisualisation](https://fifres-tambours-provence-review.pages.dev/repertoire.html) reprend les cinq documents validés, le portrait intégral de Rousseau de Pierre-Michel Alix fourni en archive et les 43 entrées dans l’ordre demandé. Le programme réunit 19 airs de défilé, 11 d’orchestre de chambre, 11 projets et 2 anciens morceaux. Les trois photographies du site retenues pour cet essai restent à apprécier. Les deux anciens titres écartés ne sont pas affichés.

Les 34 enregistrements personnels ont été récupérés dans les archives fournies, comparés aux originaux et décodés intégralement. Ils représentent 44 034 492 octets et environ 33 min 40 s. Le filtre permet de passer de 43 à 34 titres et de retrouver la liste complète. Les neuf entrées sans MP3 n’ont pas de commande de lecture. Le lecteur fixe démarre sur demande, sans enchaînement automatique. Il conserve l’écoute dans la page. Changer de page dans le même onglet interrompt la lecture. Les essais de continuité et la décision d’architecture à prendre sont documentés dans le [compte rendu avec captures](COMPTE_RENDU_REPERTOIRE_PREVISUALISATION.md).

Les contrôles locaux sous Chromium ont abouti aux quatre résolutions usuelles et en paysage à 844 × 390 et 568 × 320, avec et sans JavaScript. Les tests incluent navigation, retour, clavier, filtres, commandes, accès aux notices, gestion d’erreur et contrôles ciblés des pages validées. La recherche temporelle nécessite un serveur prenant en charge les requêtes par plages d’octets. La lecture native reste disponible sans script.

**Validation à obtenir** — La revue par Jérôme et sa fille sur Cloudflare Pages, notamment sur smartphone réel, reste à faire. Les quatre notices de travail, les crédits, la formulation de provenance et la continuité d’écoute entre les pages restent à valider. L’emplacement du conducteur corrigé est réservé auprès de La Marche des Mousquetaires Noirs. Aucune partition, archive, piste séparée ou source WAV n’est intégrée. La version anglaise et les autres pages sont inchangées.

## Répertoire — observations du responsable après la revue du 29 décembre 2026

Reprise le 30 décembre 2026. Le responsable a examiné la prévisualisation sur ordinateur et smartphone. Il signale les points suivants, sans validation graphique définitive à ce stade :

1. Portrait de Rousseau : le lien ouvre le JPEG seul sans commande de fermeture ; il faut pouvoir revenir à la page depuis l’agrandissement sans utiliser l’historique du navigateur.
2. La Marche des Mousquetaires Noirs : le volet « + » ne montre que l’attribution incertaine à Lully et le crédit de l’arrangement ; le responsable attend la présentation du conducteur fourni et corrigé. Utiliser uniquement le fichier du ZIP corrigé conservé dans Partitions, à transmettre à Codex ; mode détaillé de présentation et de diffusion à préciser lors de la reprise.
3. Orchestre de chambre : supprimer le petit volet de La Marche des Matelots jugé inutile. Le texte présent dans le HTML est en outre incompatible avec l’effectif à cinq parties de fifre confirmé par le responsable. Une notice historique et musicale pertinente pourra être proposée ultérieurement, sans reprendre ce texte.
4. Lecteur : l’écoute persiste à l’intérieur de Répertoire mais s’interrompt lors d’un changement de page dans le site. Le rapport technique confirme que ce comportement est la limite de la première prévisualisation, et non l’objectif final. Expliquer le changement de document et soumettre une solution de navigation progressive à validation avant d’étendre le chantier aux autres pages.
5. Notices : le responsable souhaite exploiter FT1RP_Repertoire_2027_releve_documentaire.md et sa version PDF, conservés dans la Bibliothèque, pour documenter chaque entrée. Préparer des notices rédactionnelles concises, distinguer les renseignements historiques, les arrangements et les attributions incertaines, sans publier mécaniquement le relevé préparatoire. Soumettre les notices à validation avant intégration.
6. Provenance : le responsable réitère la demande de mentionner explicitement que les enregistrements sont réalisés en multipiste par Jérôme Orlandini avec de vrais instruments. Formulation et emplacement à valider ; préserver la citation de Rousseau comme unique introduction générale.

### Procédure de transmission des ressources à Codex

Lors de la réalisation de la première prévisualisation, Codex n’a pas pu récupérer les ressources de la Bibliothèque ; le responsable a dû les joindre à sa mission. L’archive principale dépassait la limite de 32 Mio constatée dans ce contexte. ChatGPT a donc préparé et vérifié Repertoire_MP3_1_defile.zip (22,84 Mio), Repertoire_MP3_2_projets_anciens.zip (14,42 Mio) et Portrait_Rousseau_Alix.zip (143 Kio), conservés dans Documents de travail du site / Copies de transmission. Les ressources sont désormais intégrées dans GitHub. À l’avenir, anticiper les pièces jointes nécessaires, privilégier les ZIP indépendants de moins de 32 Mio pour les ressources non accessibles à Codex et ne pas lui demander d’accéder directement à la Bibliothèque lorsqu’il n’en a pas la capacité. Les autres ressources de travail restent privées dans la Bibliothèque. Aucun changement de code pendant cette reprise documentaire.

### Décisions de reprise du 30 décembre 2026

Le responsable autorise uniquement les deux corrections immédiates suivantes : agrandissement du portrait de Rousseau avec fermeture et retour à la page ; retrait du volet et du texte de La Marche des Matelots dans la rubrique orchestre de chambre, sans modifier l'audio ni l'entrée homonyme de défilé. **Différer l'intégration du conducteur des Mousquetaires Noirs** jusqu'à la rédaction et la validation des notices. La mention générale de provenance et la continuité d’écoute inter-pages ne font pas partie de cette intervention. Voir [mission de corrections ciblées](MISSION_CORRECTIONS_REPERTOIRE.md), prête à être transmise à Codex.

Le responsable souhaite travailler ensuite avec ChatGPT sur chaque notice, une à une, à partir du relevé documentaire Markdown et de ses précisions supplémentaires. Enregistrer chaque texte validé dans textes-valides/ et respecter la formulation exacte ; ne pas demander d'intégration technique avant la validation de toutes les notices. Une mission Codex unique intégrera ensuite les notices dans des volets dépliables, ainsi que l'exemple de partition selon l'accord final. Aucun code ni média modifié à ce stade.

### Notices musicales — répertoire de défilé, 01

Le responsable a validé le 30 décembre 2026 la notice [Auprès de ma Blonde](textes-valides/repertoire-notice-defile-01-aupres-de-ma-blonde.md). Le terme « arrangement » est retenu sur sa confirmation qu’il a entièrement créé la deuxième voix de fifre et la partie de tambour basse. Texte conservé sans modification ; intégration différée jusqu’à validation de l’ensemble des notices. Prochaine entrée : Bon Voyage M. Dumollet.

## Répertoire — deux corrections après la première revue

Le portrait de Rousseau s’agrandit désormais dans une fenêtre superposée, avec retour du focus au portrait et maintien de l’écoute et du défilement. Le lien direct reste disponible sans JavaScript. Le volet et la description de La Marche des Matelots ont été supprimés uniquement dans la ligne de chambre `chambre-03`. La version des Projets et les 34 enregistrements sont inchangés.

Les contrôles locaux sous Chromium ont réussi aux quatre formats habituels et en paysage à 844 × 390 et 568 × 320, avec et sans JavaScript. [Compte rendu technique et limites](COMPTE_RENDU_CORRECTIONS_REPERTOIRE.md). La validation visuelle de Jérôme reste attendue sur [Cloudflare Pages](https://fifres-tambours-provence-review.pages.dev/repertoire.html). Le conducteur des Mousquetaires Noirs reste privé. Les futures notices, la provenance des enregistrements et la continuité audio entre les pages restent hors de cette intervention.

### Notices musicales — répertoire de défilé, 02

Le responsable a validé le 30 décembre 2026 la notice [Bon Voyage M. Dumollet](textes-valides/repertoire-notice-defile-02-bon-voyage-m-dumollet.md), avec mise en valeur du lien fréjusien, de la création en 1809, de la tradition dunkerquoise et du réemploi dans Casse-Noisette. Il a souhaité raccourcir la présentation de l'arrangement, en indiquant seulement la mélodie de la Bravade de Fréjus et le crédit de l'arrangeur. Les précisions musicales sont conservées hors notice publique. Texte enregistré sans modification ; prochaine entrée : La Marche de Colinette à la Cour.

### Répertoire — validation des deux corrections ciblées

Le 30 décembre 2026, le responsable confirme avoir vérifié la prévisualisation Cloudflare Pages sur ordinateur et smartphone réels. Il valide définitivement l’agrandissement du portrait de Rousseau avec fermeture et la suppression du volet de La Marche des Matelots dans la rubrique orchestre de chambre. Voir [le compte rendu technique](COMPTE_RENDU_CORRECTIONS_REPERTOIRE.md). Ce chantier ciblé est clos. La partition, les nouvelles notices et la continuité d’écoute inter-pages restent différées. Reprise de la rédaction individuelle des notices : La Marche de Colinette à la Cour (défilé, 03). Aucun code modifié lors de cette validation.


### Notices musicales — présentation en fenêtre et illustration de Colinette

Le 30 décembre 2026, le responsable propose de remplacer les volets dépliables sous les titres par des fenêtres de notice ouvertes via le bouton « + », afin de préserver la compacité de la liste et d’accueillir des illustrations documentaires pertinentes sans obligation d’illustrer chaque air. ChatGPT approuve cette orientation : fenêtre centrée sur ordinateur, adaptée à la largeur et au défilement sur smartphone, facilement refermable et sans interruption de l’écoute. La présentation graphique et les détails d’interaction restent à valider en prévisualisation.

Pour La Marche de Colinette à la Cour (défilé, 03), le responsable reconnaît et retient la pochette du disque Les Musiciens de Provence, volume 6, *L’Art des flûtes provençales*, Arion ARN 36516 (parution référencée en 1980), face A, piste 8. Sources : [notice du disque au Mucem](https://mucem.org/notice/c/280791/), inventaire MUS1983.31.147-163 ; [recto de la pochette](https://mdc.mucem.org/assets/203405/thumbnail) ; [verso avec programme](https://mdc.mucem.org/assets/203404/thumbnail) ; [notice du morceau](https://mucem.org/notice/c/184493/), inventaire MUS1983.31.154. Le choix de l’illustration est confirmé, sous réserve de vérifier les droits de reproduction avant publication. Le texte définitif de la notice reste à valider. Aucune intégration de média ni modification du code à ce stade ; attendre la validation de toutes les notices.


### Notices musicales — répertoire de défilé, 03

Le responsable a définitivement validé le 30 décembre 2026 la notice [La Marche de Colinette à la Cour](textes-valides/repertoire-notice-defile-03-la-marche-de-colinette-a-la-cour.md). Le texte présente l'origine de l'air chez Grétry, sa présence dans le répertoire des tambourinaires provençaux et le crédit de l'arrangement. Le texte validé est conservé sans modification, avec les références de la pochette retenue hors notice publique. L'intégration et la vérification des droits de la pochette restent différées. Prochaine entrée : Le Cotillon du Roy.


### Notices musicales — répertoire de défilé, 04

Le responsable valide définitivement le 30 décembre 2026 la notice [Le Cotillon du Roy](textes-valides/repertoire-notice-defile-04-le-cotillon-du-roy.md). Elle présente Chédeville, la transmission par les tambourinaires provençaux, la fidélité des parties de fifre à l'écriture originale et l'inspiration américaine des percussions. Le crédit « Adaptation » est retenu à la demande du responsable. Le document original de Chédeville transmis en PDF et les précisions musicales sont référencés hors notice publique ; aucune mention du Rigodon du Roy comme projet ni du double répertoire n'a été ajoutée au texte final. Prochaine entrée : La Marche des Dragons du Roy. Aucune modification du site.


### Notices musicales — répertoire de défilé, 05

Le responsable valide définitivement le 30 décembre 2026 la notice [La Marche des Dragons du Roy](textes-valides/repertoire-notice-defile-05-la-marche-des-dragons-du-roy.md), en distinguant l'attribution de l'air à Philidor et celle de la batterie à Lully, ainsi que l'adaptation de la voix de basse et la fidélité du second motif de tambour. L'introduction du fac-similé déjà conservée en Bibliothèque a été consultée et confirme l'attribution de l'air ; la page 40 du manuscrit (page 43 du PDF) ne signe pas explicitement la batterie. Les précisions complémentaires restent hors notice publique.

Le responsable valide également l'illustration de cette notice par la page 40 du manuscrit original (Bibliothèque municipale de Versailles, Ms Mus. 168). Le JPEG natif a été extrait sans modification visuelle du PDF fourni puis enregistré en Bibliothèque, dossier Documentation historique : [Philidor_1705_Marche_des_Dragons_du_Roy_page_40.jpg](https://chatgpt.com/library?file_id=libfile_fde3_f-5eec5a5f6e30819196bac232abefe885_e1e7686d8cd081918ba8405517346178&account_id=personal). Résolution native 625 × 917 pixels, 294 767 octets, références et empreinte conservées dans le document validé. Préserver la page entière avec légende, et vérifier les conditions de réutilisation de la numérisation avant intégration publique. L'illustration documentaire est distincte du conducteur moderne des Mousquetaires Noirs. Prochaine entrée : Les Drapeaux. Aucune modification du site ni de main.


### Notices musicales — répertoire de défilé, 06

Le responsable valide définitivement le 30 décembre 2026 la notice [Les Drapeaux](textes-valides/repertoire-notice-defile-06-les-drapeaux.md). L'origine française est documentée par le cinquième recueil de contredanses de Landrin (p. 6, n° 9, série après 1774) et la présence de l'air dans le recueil de Neil Stewart à Édimbourg (vers 1784, p. 35, n° 73), dont le responsable confirme l'identité mélodique à quelques notes près. Le lien avec les troupes de Rochambeau en 1781 est prudemment attribué aux Middlesex County Volunteers Fifes & Drums. Crédits conservés à l'identique. La ressemblance signalée par le responsable entre La Dragonne dans le même recueil de Landrin et la Marche des Dragons du Roy est une piste documentaire, hors notice publique. La page 6 de Landrin est proposée comme illustration, non encore validée. Prochaine entrée : Fanfan la Tulipe. Aucune modification du site ni de main.

### Notice Bon Voyage M. Dumollet — illustration validée

Le 30 décembre 2026, le responsable retient la carte postale ancienne n° 2686 (E. Lacour, Marseille), montrant le monument-fontaine à Désaugiers tel qu'il se présentait place du Marché, aujourd'hui place de la Liberté. Référence exacte : [Geneanet, carte 7808304](https://www.geneanet.org/cartes-postales/view/7808304). Le responsable demande de mentionner les Tambourinaires du Var dans sa légende. Formulation consignée dans [la notice validée](textes-valides/repertoire-notice-defile-02-bon-voyage-m-dumollet.md) : « Le monument à Désaugiers dans son emplacement d’origine, place du Marché (aujourd’hui place de la Liberté). Le programme des festivités de son inauguration, le 20 juillet 1902, prévoyait notamment un concert des Tambourinaires du Var. » Les références historiques et l'URL de l'image exacte y sont également consignées. Le texte déjà validé reste inchangé. Le fichier image doit encore être récupéré et les conditions de réutilisation vérifiées avant toute intégration publique. Aucune modification du site ni de main.

### Carte postale de Désaugiers — fichier récupéré

La numérisation intégrale de la carte retenue (n° 2686, E. Lacour) a été récupérée depuis l'index d'images, en pleine taille, après refus de téléchargement direct par Geneanet. Elle est conservée dans la Bibliothèque, dossier Documentation historique : [Frejus_buste_Desaugiers_carte_postale_2686_Lacour.jpg](https://chatgpt.com/library?file_id=libfile_fde3_f-ad85a86a126081919d4ecae7aaf66f31_e1e7686d8cd081918ba8405517346178&account_id=personal). JPEG 1008 × 1536 pixels, 271 413 octets, sans recadrage ni retouche ; inscriptions d'origine préservées. L'image correspond visuellement à la carte choisie ; impossible de comparer ses octets au fichier du site source. L'erreur de date de décès imprimée sur la carte (1825 au lieu de 1827) est signalée hors notice publique. Références, empreinte et légende conservées dans la notice. Conditions de réutilisation encore à vérifier ; aucune intégration au site, aucun changement de main.

### Les Drapeaux — piste catalane

Le 30 décembre 2026, le responsable signale que plusieurs internautes identifient spontanément notre interprétation des Drapeaux comme *El gegant del Pi* dans les commentaires de vidéos Facebook. La chanson traditionnelle est catalane et la municipalité de Barcelone rattache ses paroles au Corpus de 1798. Les sources françaises et écossaises du XVIIIe siècle précèdent cette date. Une étude secondaire rapporte les hypothèses d'un air de danse ancien (Amades) ou d'une marche militaire préexistante (Sacasas), à ne pas confondre avec une filiation démontrée. Une partition de 1923 (Capmany et Baldelló, p. 24) est repérée pour comparaison. Témoignage, références et précautions consignés hors notice publique dans [Les Drapeaux](textes-valides/repertoire-notice-defile-06-les-drapeaux.md). Confirmation de la parenté mélodique par le responsable et validation d'un éventuel complément éditorial à obtenir. Texte validé intact ; aucun changement du site ni de main.

Complément du responsable : il confirme la très forte similitude mélodique de la comptine catalane avec le premier motif des Drapeaux (environ 80 % à son oreille). La confirmation de ce rapprochement est consignée dans les références de travail ; une formulation publique prudente doit encore être validée par lui. Aucun sens de transmission ni origine géographique ne peut être démontré par cette seule comparaison.

### Les Drapeaux — texte enrichi et frise validés

Le 30 décembre 2026, le responsable valide définitivement la [notice complète révisée des Drapeaux](textes-valides/repertoire-notice-defile-06-les-drapeaux.md) intégrant le rapprochement avec *El Gegant del Pi* et la formulation prudente de son premier paragraphe. Il valide également le principe et les cinq repères de la frise « Les Drapeaux à travers le temps » : après 1774 (Paris), vers 1784 (Édimbourg), 1798 (Barcelone, naissance présumée de la chanson), 1874 (Catalogne), 1923 (Barcelone). Le récit rapporté de Rochambeau en 1781 reste dans la notice seule. Présenter la frise après le texte, avec une proposition horizontale sur ordinateur et verticale sur smartphone selon l'espace disponible. Le rendu graphique reste à valider sur prévisualisation. Possibilité de frises ponctuelles pour les autres notices pertinentes, sans systématisation. Intégration différée jusqu'à la validation de toutes les notices ; aucune modification du site ni de main. Prochaine entrée : Fanfan la Tulipe.


### Notices musicales — répertoire de défilé, 07

Le responsable valide définitivement le 30 décembre 2026 la notice [Fanfan la Tulipe](textes-valides/repertoire-notice-defile-07-fanfan-la-tulipe.md), avec le crédit « Arrangement ». Il retient la présentation traditionnelle de la mélodie comme un air populaire anonyme du XVIIIe siècle pour justifier son maintien dans le répertoire instrumental, les paroles d'Émile Debraux (1819) n'étant pas chantées. Les indications de Weckerlin sur 1813 et 1816 et l'absence de source du XVIIIe siècle établissant formellement l'identité de la mélodie sont consignées hors notice publique. Le texte définitif reste inchangé et la piste historique ouverte.

**Point d'arrêt de la séance du matin :** sept notices de défilé définitivement validées. Reprendre avec Il Court Il Court le Furet (defile-08). Intégration dans les fenêtres de notice différée jusqu'à la validation de toutes les notices ; aucune modification du site ni de main.


### Notices musicales — répertoire de défilé, 08

Le responsable valide définitivement le 30 décembre 2026 la notice [Il Court Il Court le Furet](textes-valides/repertoire-notice-defile-08-il-court-il-court-le-furet.md). Le texte présente l'ancienneté du jeu (Rabelais), la référence au Chansonnier françois (1760–1762, au conditionnel faute de partition originale comparée) et l'hypothèse incertaine d'une satire du cardinal Dubois. Le responsable confirme avoir retranscrit à l'oreille la version du Tippecanoe Ancient Fife and Drum Corps. Le crédit « Transcription » et la formulation « Notre version s’inspire de l’interprétation… » sont définitivement validés. Fenêtre de notice uniquement textuelle, sans illustration ni photographie, selon le choix explicite du responsable. Prochaine entrée : La Marche des Gardes Françaises (defile-09). Intégration différée ; aucun changement du site ni de main.

### Notices musicales — répertoire de défilé, 09

Le responsable valide définitivement le 30 décembre 2026 la notice [La Marche des Gardes françaises](textes-valides/repertoire-notice-defile-09-la-marche-des-gardes-francaises.md). L'origine mélodique a été identifiée dans le premier rigaudon d'*Acis et Galatée* (Lully, 1686, LWV 73/6), dont le responsable a comparé lui-même la partition originale (p. XX–XXI) et confirmé l'identité malgré quelques variantes. La notice mentionne les reprises chez Balbastre (1770) et Corrette (1781), sans détailler la création de la seconde voix de fifre. L'origine de l'appellation militaire et la date de 1780 restent non authentifiées ; ne pas confondre avec la Marche française de Philidor. Le responsable envisage éventuellement la version à cinq parties de Lully pour l'orchestre de chambre, sans ajout décidé. Notice textuelle sans illustration. Prochaine entrée : La Marche du Huron (defile-10). Intégration différée ; aucun changement du site ni de main.

### Notices musicales — répertoire de défilé, 10

Le responsable valide définitivement le 30 décembre 2026 la notice [La Marche du Huron](textes-valides/repertoire-notice-defile-10-la-marche-du-huron.md). Le texte présente l'origine de la marche dans l'opéra-comique de Grétry (1768), sa reprise par Corrette (1773) et sa présence dans le répertoire des tambourinaires provençaux. Les parties de fifre sont adaptées fidèlement à l'écriture de Grétry ; les parties de tambour et de tambour basse sont des créations du responsable. Crédit « Arrangement » validé. Notice textuelle sans illustration. Prochaine entrée : La Complainte de Mandrin (defile-11). Intégration différée ; aucun changement du site ni de main.

### Notices musicales — répertoire de défilé, 11

Le responsable valide définitivement le 30 décembre 2026 la notice [La Complainte de Mandrin](textes-valides/repertoire-notice-defile-11-la-complainte-de-mandrin.md). La filiation mélodique Rameau (1733) – Favart (1744) est formulée au conditionnel ; le rapprochement historique entre le supplice de Mandrin à Valence (1755) et la dissolution du 75e RI, héritier du premier régiment de Provence, à Valence (1984), est validé. Arrangement entièrement original sur l'air traditionnel. Les anecdotes personnelles et la candidature aux Mandrinades sont écartées à la demande du responsable. Illustration souhaitée : portrait de Mandrin, à sélectionner et valider. Prochaine entrée : La Morisque (defile-12). Intégration différée ; aucun changement du site ni de main.

**Illustration validée — La Complainte de Mandrin :** le responsable choisit le portrait historique n° 2, gravure anonyme représentant Mandrin à Bourg le 6 octobre 1754, fusil à la main. Reproduction Gallica/Wikimedia Commons, domaine public, original JPEG 1260 × 1727 archivé dans la Bibliothèque du projet (Documentation historique). Références, lien direct et consigne de préservation de l'image complète consignés dans la notice. Légende proposée, à confirmer. Intégration différée ; aucun changement du site ni de main.

### Notices musicales — répertoire de défilé, 12

Le responsable valide définitivement le 30 décembre 2026 la notice [La Morisque](textes-valides/repertoire-notice-defile-12-la-morisque.md). Origine : *Danserye*, publié à Anvers en 1551 par Tielman Susato. Sources d'inspiration mentionnées : Old Guard Fife and Drum Corps pour les fifres et *Taptoe* de Robert Goute pour le tambour. Crédit « Arrangement » validé. Préférence éditoriale proposée : notice uniquement textuelle ; l'illustration n'est pas définitivement tranchée. Prochaine entrée : La Marche des Mousquetaires Noirs. Intégration différée ; aucun changement du site ni de main.

### Notices musicales — répertoire de défilé, 13

Le responsable valide définitivement le 30 décembre 2026 la notice [La Marche des Mousquetaires Noirs](textes-valides/repertoire-notice-defile-13-la-marche-des-mousquetaires-noirs.md). La formule « Traditionnellement attribuée à Jean-Baptiste Lully » est retenue sans réserve supplémentaire dans le texte public. Le responsable confirme que la mélodie jouée n'est pas celle des marches des mousquetaires du manuscrit de Philidor de 1705 ; le rapprochement avec LWV 10 dans une notice phonographique de la BnF est donc une piste non démontrée, consignée hors notice. Crédit « Arrangement » validé. Le conducteur corrigé conservé en Bibliothèque dans `Marche_mousquetaires_noirs_conducteur_corrige.zip` est définitivement retenu comme illustration documentaire de la notice, sans gravure supplémentaire ; il demeure l’unique exemple de partition prévu. Consultation et intégration différées jusqu'à la validation de toutes les notices, aucun PDF publié à ce stade. Prochaine entrée : L'Oiseau Royal (defile-14). Aucun changement du site ni de main.

### L'Oiseau Royal — précisions documentaires et crédits

Le 30 décembre 2026, le responsable confirme les crédits « Arrangement des parties de fifre : Jérôme Orlandini » et « Parties de tambour et de tambour basse : George P. Carroll ». Il possède le manuscrit numérisé de Trois-Rivières et confirme que ce recueil d'une douzaine de danses contient La Parisienne (projet futur), mais aucune mention de L'Oiseau Royal. Écarter cette attribution ancienne du relevé documentaire FT1RP_Repertoire_2027_releve_documentaire.md et des descriptions vidéo pour L'Oiseau Royal ; ne pas poursuivre cette piste pour cet air. La piste du manuscrit de John Greenwood (vers 1780, New-York Historical Society), signalée par le Continental Regiment Fife & Drum sous la graphie L'Oiseau Royale, demeure distincte ; la page originale n'a pas encore été consultée. Le rapprochement avec un air prussien signalé par un internaute reste non identifié. Texte complet en attente de validation ; aucune intégration au site ni modification de main.

### Notices musicales — répertoire de défilé, 14

Le responsable valide définitivement le 30 décembre 2026 la notice [L'Oiseau Royal](textes-valides/repertoire-notice-defile-14-l-oiseau-royal.md). Le texte présente la transmission américaine de l'air et sa mention dans le manuscrit de John Greenwood (vers 1780), sans affirmer une origine précise. Crédits distincts : arrangement des parties de fifre de Jérôme Orlandini et parties de tambour et tambour basse de George P. Carroll. Aucun rapprochement avec Trois-Rivières ni attribution prussienne dans le texte public. Notice uniquement textuelle, sans illustration, selon accord explicite. Prochaine entrée : La Marche du Prince d'Orange (defile-15). Intégration différée ; aucun changement du site ni de main.

### Notices musicales — répertoire de défilé, 15

Le responsable valide définitivement le 30 décembre 2026 la notice [La Marche du Prince d'Orange](textes-valides/repertoire-notice-defile-15-la-marche-du-prince-d-orange.md). Le texte présente Lilliburlero (attesté en 1686), sa popularité lors de la Glorieuse Révolution, sa reprise par Purcell, Protestant Boys, l'appellation française attestée dans le recueil de Philidor de 1695 (p. 223, catalogue BnF, sous-notice 85) et dans celui de 1705 (p. 81), ainsi que son usage comme indicatif du BBC World Service. Les hypothèses sur les origines et les corrections chronologiques des descriptions vidéo restent hors notice. Le responsable souhaite un portrait de Guillaume d'Orange et demande à consulter le manuscrit de 1695 en ligne. Choix de l'image et accès à la numérisation à établir. Intégration différée ; aucun changement du site ni de main.

**Source retrouvée — La Marche du Prince d'Orange :** manuscrit de Philidor de 1695, BnF RES F-533, Gallica bpt6k1036810 ; page 223, vue 230/231, partition à deux parties vérifiée sur la reproduction Gallica diffusée sur Wikimedia Commons. Liens consignés dans les références de la notice. Deux portraits anciens du Rijksmuseum proposés au responsable, choix en attente. Aucun changement du texte validé ni du site.

**Illustration validée — La Marche du Prince d'Orange :** le responsable confirme le 30 décembre 2026 le choix du portrait n° 2, Guillaume III d'Orange en pied et en armure, huile sur toile, Rijksmuseum SK-A-183. Original JPEG 2058 × 2568 archivé dans la Bibliothèque du projet (Documentation historique), `Guillaume_III_d_Orange_Rijksmuseum_SK-A-183.jpeg`. Après comparaison personnelle des partitions, le responsable confirme l'identité de la seconde voix des manuscrits Philidor de 1695 et 1705 ; observation consignée dans les références de travail hors notice publique. Texte validé inchangé, portrait à intégrer lors de la mise en œuvre des notices. Aucun changement du site ni de main.

### Notices musicales — répertoire de défilé, 16

Le responsable valide définitivement le 30 décembre 2026 la notice [La Retraite](textes-valides/repertoire-notice-defile-16-la-retraite.md). Le texte distingue les différents airs de retraite de leur thème de batterie de dix mesures et présente les sources de notre version : album Charge! de Felix Slatkin (1959), Pfeifer-Retraite bâloise pour le thème de tambour, les nuances et certaines variations. Crédit Adaptation validé. Notice textuelle sans illustration. Prochaine entrée : Le Second Air pour la Musique (defile-17). Intégration différée ; aucun changement du site ni de main.

### Le Second Air pour la Musique — choix iconographique

Le 30 décembre 2026, le responsable désire reprendre l'estampe allégorique de Jean-Jacques Rousseau debout auprès d'une lyre et de ses œuvres, proposée précédemment pour l'ouverture de la page mais écartée au profit du portrait Alix. Estampe anonyme éditée par Basset après 1778 : [notice du Louvre, L 488 LR/6 Recto](https://collections.louvre.fr/ark:/53355/cl020582827), un exemplaire de la Bibliothèque de Genève illustrant également [Orages, n° 11, 2012, vue PDF 10](https://orages.eu/wp-content/uploads/2016/06/Orages_11_pour-site.pdf#page=10). Image de la notice du Louvre vérifiée visuellement ; crédit © Musée du Louvre, dist. GrandPalaisRmn / Philippe Fuzeau. Choix de l'œuvre établi, reproduction destinée au site à sélectionner en fonction de ses conditions de réutilisation ; les [CGU du Louvre](https://collections.louvre.fr/page/cgu) autorisent certains usages pédagogiques et scientifiques, mais le statut de la diffusion sur notre site mixte reste à confirmer. Texte de la notice en attente de validation explicite. Aucun changement de code ni du portrait Alix.

### Notices musicales — répertoire de défilé, 17

Le responsable valide définitivement le 30 décembre 2026 la notice [Le Second Air pour la Musique](textes-valides/repertoire-notice-defile-17-le-second-air-pour-la-musique.md), avec la présentation du projet de musique militaire de Rousseau, l'alternance des deux airs, l'instrumentation du second et la source d'inspiration de la batterie de tambour (Swallow's Tail). Crédit Adaptation validé. Estampe Basset retenue ; reproduction utilisable sur le site à confirmer. Prochaine entrée : Vive Henri IV (defile-18). Intégration différée ; aucun changement du site ni de main.

### Notices musicales — répertoire de défilé, 18

Le responsable approuve le 30 décembre 2026 la notice [Vive Henri IV](textes-valides/repertoire-notice-defile-18-vive-henri-iv.md) et demande de remplacer Adaptation par Arrangement, les parties de tambour et tambour basse étant entièrement ses créations. Texte conservé avec cette seule modification. Le portrait n° 1, Henri IV en tenue royale par Frans Pourbus le Jeune (1613, Galerie des Offices), est définitivement choisi ; le dessin de Gravelot n° 2 est écarté pour sa faible lisibilité. Original JPEG archivé dans Documentation historique : `Henri_IV_Frans_Pourbus_1613_Offices.jpg`. Prochaine entrée : La Jeunesse (defile-19). Intégration différée ; aucun changement du site ni de main.

### Notices musicales — répertoire de défilé, 19

Le responsable valide définitivement le 30 décembre 2026 la notice [La Jeunesse](textes-valides/repertoire-notice-defile-19-la-jeunesse.md). Le texte présente la contredanse d’Esprit Philippe Chédeville et son lien documentaire avec Le Cotillon du Roy et Le Rigodon du Roy. Le responsable confirme avoir conservé l’écriture originale des deux parties de fifre et créé intégralement les parties de tambour et tambour basse. Crédit Arrangement validé. Notice uniquement textuelle, sans illustration. Les 19 notices du répertoire de défilé sont désormais validées. Prochaine rubrique dans l'ordre de la page : l’orchestre de chambre, première entrée Le Cotillon du Roy (chambre-01). Intégration différée ; aucun changement du site ni de main.

### Notices musicales — orchestre de chambre, 01

Le responsable valide définitivement le 30 décembre 2026 la notice [Le Cotillon du Roy — Orchestre de chambre](textes-valides/repertoire-notice-chambre-01-le-cotillon-du-roy.md). Les deux paragraphes historiques de la notice de défilé sont conservés ; la version pour chambre repose sur un arrangement à trois voix. Crédit Adaptation pour trois parties de fifre validé. L’auteur de l’arrangement source, non identifié, n’est pas mentionné dans la notice publique à la demande du responsable. Prochaine entrée : Erymanthe (chambre-02). Intégration différée ; aucun changement du site ni de main.

### Notices musicales — orchestre de chambre, 02

Le responsable valide définitivement le 30 décembre 2026 la notice [Érymanthe](textes-valides/repertoire-notice-chambre-02-erymanthe.md). Marche de la fin du prologue d’Hippolyte et Aricie de Rameau (1733), titrée Érymanthe par le responsable d’après le lieu de l’action. Remaniement de l’écriture orchestrale originale pour quatre voix de fifre ; crédit Arrangement pour trois parties de fifre et une partie de fifre basse validé. Formulation publique sans mention du nom du responsable dans le corps du paragraphe sur le titre, selon sa demande. Notice uniquement textuelle, sans illustration. Prochaine entrée : La Marche des Matelots (chambre-03). Intégration différée ; aucun changement du site ni de main.

### Notices musicales — orchestre de chambre, 03

Le responsable valide définitivement le 30 décembre 2026 la notice [La Marche des Matelots](textes-valides/repertoire-notice-chambre-03-la-marche-des-matelots.md). Origine : Alcyone de Marin Marais (1706) ; reprise mélodique dans Masters in This Hall (William Morris, 1860). Le responsable confirme la fidélité à l’écriture originale à cinq voix, avec quelques octaviations, et valide le crédit Transcription pour quatre parties de fifre et une partie de fifre basse. Le paragraphe sur le troisième acte est supprimé à sa demande. Prochaine entrée : Le Bransle de Montirande (chambre-04). Intégration différée ; aucun changement du site ni de main.

### Notices musicales — orchestre de chambre, 04

Le responsable valide définitivement le 30 décembre 2026 la notice [Le Bransle de Montirande](textes-valides/repertoire-notice-chambre-04-le-bransle-de-montirande.md). Origine : Caroubel, Terpsichore de Praetorius (1612) ; diffusion sous le titre Village Dance par les Middlesex County Volunteers Fifes & Drums. Le responsable a réalisé sa propre réduction à quatre voix à partir de l’écriture originale à cinq voix, et valide la formulation sobre Adaptation pour quatre voix de fifre. Notice uniquement textuelle, sans illustration. Prochaine entrée : L’Entrée des Habitants de la Forêt (chambre-05). Intégration différée ; aucun changement du site ni de main.

### Notices musicales — orchestre de chambre, 05

Le responsable valide définitivement le 30 décembre 2026 la notice [L’Entrée des Habitants de la Forêt](textes-valides/repertoire-notice-chambre-05-l-entree-des-habitants-de-la-foret.md). Origine : prologue d’Hippolyte et Aricie de Rameau (1733), hommage à Diane. Le responsable confirme la réduction fidèle de cinq à quatre voix ; crédit Adaptation pour quatre voix de fifre validé. Prochaine entrée : Le Tambourin d’Osman (chambre-06). Intégration différée ; aucun changement du site ni de main.

### Notices musicales — orchestre de chambre, 06

Le responsable valide définitivement le 30 décembre 2026 la notice [Le Tambourin d’Osman](textes-valides/repertoire-notice-chambre-06-le-tambourin-d-osman.md). Origine : Les Indes galantes de Rameau (1735), première entrée Le Turc généreux ; titre choisi par le responsable et lien avec la Provence. L’identification précise du premier ou deuxième tambourin n’est pas établie. Crédit Adaptation pour quatre parties de fifre et une partie de fifre basse validé. Prochaine entrée : Le Deuxième Air des Matelots (chambre-07). Intégration différée ; aucun changement du site ni de main.

### Notices musicales — orchestre de chambre, 07

Le responsable valide définitivement le 30 décembre 2026 la notice [Le Deuxième Air des Matelots](textes-valides/repertoire-notice-chambre-07-le-deuxieme-air-des-matelots.md). Origine : troisième acte d’Alcyone de Marin Marais (1706) ; crédit Adaptation pour quatre voix de fifre et une voix de fifre basse. Il confirme l'absence d'illustrations pour les sept notices de chambre validées jusqu'ici (chambre-01 à chambre-07). Les précédentes notices et leurs textes publics restent inchangés. Prochaine entrée : Le Rigaudon Galant (chambre-08). Intégration différée ; aucun changement du site ni de main.

**Confirmation iconographique explicite (30 décembre 2026) :** le responsable confirme le portrait d’Henri IV déjà validé et toutes les illustrations précédemment retenues. Il valide précisément l’absence d’illustration pour La Jeunesse (defile-19), Le Cotillon du Roy en version de chambre (chambre-01), Érymanthe (chambre-02), La Marche des Matelots (chambre-03), Le Bransle de Montirande (chambre-04), L’Entrée des Habitants de la Forêt (chambre-05), Le Tambourin d’Osman (chambre-06) et Le Deuxième Air des Matelots (chambre-07). Cette décision ne concerne aucune autre notice ; les choix iconographiques antérieurs sont intégralement préservés. Poursuivre les choix au cas par cas à partir du Rigaudon Galant.

### Notices musicales — orchestre de chambre, 08

Le responsable valide définitivement le 30 décembre 2026 la notice [Le Rigaudon Galant](textes-valides/repertoire-notice-chambre-08-le-rigaudon-galant.md). Origine : Les Indes galantes de Rameau (1735) ; titre choisi par le responsable. Crédit Adaptation pour trois voix de fifre et une voix de fifre basse confirmé. La présence de la même mélodie sous les noms de tambourin et de rigaudon demeure une piste non vérifiée consignée hors notice. Illustration non décidée. Intégration différée ; aucun changement du site ni de main.

**Point d’arrêt de la journée :** 19 notices de défilé et 8 notices d’orchestre de chambre validées sur GitHub. Le responsable interrompt la séance avant la notice de La Morisque (chambre-09) et indique la laisser de côté pour le moment. Aucun texte de chambre n’est rédigé ni validé pour cet air ; sa notice de défilé et sa présence dans le répertoire restent inchangées. Reprendre à ce point lors de la prochaine séance, selon les indications du responsable.

### Notices musicales — orchestre de chambre, 09

Le responsable valide définitivement le 30 décembre 2026 la notice [La Morisque — Orchestre de chambre](textes-valides/repertoire-notice-chambre-09-la-morisque.md). Le paragraphe historique de la notice de défilé est conservé à l’identique ; la version pour chambre repose sur un arrangement associant à la mélodie de Susato un motif mélodique supplémentaire, d’origine non identifiée. Crédit Adaptation pour quatre parties de fifre et une partie de fifre basse validé. Notice uniquement textuelle, sans illustration. Prochaine entrée : le Te Deum de Charpentier (chambre-10). Intégration différée ; aucun changement du site ni de main.

### Notices musicales — orchestre de chambre, 10

Le responsable valide définitivement le 30 décembre 2026 la notice [Le Prélude du Te Deum](textes-valides/repertoire-notice-chambre-10-le-prelude-du-te-deum.md). Origine : Te Deum H.146 de Marc-Antoine Charpentier, fin du XVIIe siècle ; indicatif de l’Eurovision. Adaptation de l’écriture originale pour quatre voix de fifre. Titre public Le Prélude du Te Deum retenu, en remplacement de Le Te Deum de Carpentier dans la liste actuelle. Notice uniquement textuelle, sans illustration, suivant l’avis du responsable. Prochaine entrée : Le Rondeau de Mouret (chambre-11). Intégration différée ; aucun changement du site ni de main.

### Notices musicales — orchestre de chambre, 11

Le responsable valide définitivement le 30 décembre 2026 la notice [Le Rondeau de Mouret](textes-valides/repertoire-notice-chambre-11-le-rondeau-de-mouret.md). Origine : première suite de Fanfares (1729), dédiée au prince de Dombes ; formation avignonnaise du compositeur et traditions musicales provençales, notamment La Provençale ajoutée aux Fêtes de Thalie en 1722. Crédit Adaptation pour quatre voix de fifre et une voix de fifre basse validé. Le responsable préfère un portrait historique de Mouret à une vue ancienne d’Avignon ; il signale le site des éditions Soldano. Identification, provenance et choix précis de l’illustration restent à établir. Onze notices de chambre et dix-neuf de défilé sont validées. Intégration différée ; aucun changement du site ni de main.

### Notices musicales — projets à venir, 01

Le responsable valide définitivement le 30 décembre 2026 la notice [Le Plaisir des Dames](textes-valides/repertoire-notice-projets-01-le-plaisir-des-dames.md). Origine : sixième Concerto comique de Michel Corrette, publié en 1733 ; contexte des foires de Saint-Germain et de Saint-Laurent. La partie de fifre 2 s’inspire fortement de la partie de hautbois de la partition utilisée, les deux parties de tambour sont des créations du responsable. Crédit Arrangement pour deux parties de fifre, tambour et tambour basse validé. Mouvement précis non identifié, notice uniquement textuelle sans illustration. Prochaine entrée : Ah ça Ira (projets-02). Intégration différée ; aucun changement du site ni de main.

### Notices musicales — projets à venir, 02

Le responsable valide définitivement le 30 décembre 2026 la notice [Ah ! Ça ira](textes-valides/repertoire-notice-projets-02-ah-ca-ira.md). Origine : Le Carillon national de Jean-Antoine Bécourt, composé vers 1786 (datation usuelle non certifiée par une source primaire), paroles de Ladré et préparatifs de la Fête de la Fédération de 1790. Crédit « Arrangement de la seconde voix de fifre : Jérôme Orlandini » validé ; les trois autres parties de la partition américaine sont conservées. Gravure d’Isidore-Stanislas Helman représentant la Fête de la Fédération le 14 juillet 1790, musée Carnavalet, définitivement choisie (CC0, sans recadrage) ; lien de la collection consigné, fichier original à récupérer avant intégration. Trente-deux notices validées. Prochaine entrée : La Descente des Armes (projets-03). Intégration différée ; aucun changement du site ni de main.

### Notices musicales — projets à venir, 03

Le responsable valide définitivement le 30 décembre 2026 la notice [La Descente des Armes](textes-valides/repertoire-notice-projets-03-la-descente-des-armes.md). Origine : commande royale de 1674 et air des hautbois de Philidor l'aîné, mentions vérifiées à la page 30 du manuscrit de 1705 ; batterie attribuée à Lully (LWV 75/5). Le lien avec les fêtes de Versailles célébrant la conquête de la Franche-Comté reste hypothétique. Adaptation de la batterie originale avec des rudiments contemporains, crédit Arrangement pour deux parties de fifre, tambour et tambour basse validé. Le responsable confirme que son enregistrement a été retenu par la Ville de Cannes et transmis pour le parcours immersif du Masque de fer au Fort Royal, sans confirmation de sa mise en service effective. Illustration validée : page 30 du manuscrit, extrait JPEG original intégral, archivé dans Documentation historique sous `Philidor_1705_Descente_des_Armes_page_30.jpg`. Trente-trois notices validées. Prochaine entrée : Érymanthe en version défilé (projets-04). Intégration différée ; aucun changement du site ni de main.

### Notices musicales — projets à venir, 04

Le responsable valide définitivement le 30 décembre 2026 la notice [Érymanthe — version défilé](textes-valides/repertoire-notice-projets-04-erymanthe.md). Les deux paragraphes historiques de la notice de chambre sont repris mot pour mot. La batterie américaine Crazy Army d'Ed Lemley (vers 1934), popularisée notamment par Steve Gadd, et sa pratique lors des rencontres internationales de tambours sont mises en valeur. Crédit Adaptation pour deux parties de fifre, tambour et tambour basse validé. Le responsable retire du texte public la précision sur l'utilisation de cette batterie aux tambours et aux tambours basses, ainsi que l'adjectif « célèbre » redondant. Illustration non décidée : proposition de notice uniquement textuelle soumise à son avis. Trente-quatre notices validées. Prochaine entrée : La Marche des Janissaires (projets-05). Intégration différée ; aucun changement du site ni de main.

### Notices musicales — projets à venir, 05

Le responsable valide définitivement le 30 décembre 2026 la notice [La Marche des Janissaires](textes-valides/repertoire-notice-projets-05-la-marche-des-janissaires.md). Origine : Les Deux Avares de Grétry, créé à Fontainebleau en 1770. Le témoignage des Mémoires de Grétry (édition de 1797, t. I, p. 214, cité par Francis Pieters) atteste la commande d'un colonel, le rejet initial de la marche puis son adoption par de nombreux régiments après le succès de l'opéra. Le responsable confirme avoir adapté fidèlement l'écriture originale pour trois voix de fifre et conservé les deux parties de tambour du répertoire des Colonial Williamsburg Fifes and Drums Alumni obtenues auprès d'eux. Crédit Adaptation pour trois voix de fifre validé. Illustration non décidée. Trente-cinq notices validées. Prochaine entrée : La Marche des Matelots en version défilé (projets-06). Intégration différée ; aucun changement du site ni de main.

**La Marche des Janissaires — citation et illustration validées :** le responsable approuve la nouvelle ouverture par un extrait des Mémoires de Grétry, première édition de 1789, p. 248, et le texte révisé en conséquence. Orthographe « régimens » préservée. Portrait de Grétry par Élisabeth-Louise Vigée Le Brun, 1785, château de Versailles, MV 4556, définitivement choisi. Reproduction en entier de 822 × 1000 pixels archivée dans Documentation historique sous `Gretry_Vigee_Le_Brun_1785_Versailles.jpg` ; source et lien vers l'original de 1644 × 2000 pixels consignés, téléchargement de la pleine résolution non abouti. Aucun recadrage ajouté. Intégration différée ; aucun changement du site ni de main. Prochaine entrée : La Marche des Matelots — version défilé (projets-06).

### Notices musicales — projets à venir, 06

Le responsable valide définitivement le 30 décembre 2026 la notice [La Marche des Matelots — version défilé](textes-valides/repertoire-notice-projets-06-la-marche-des-matelots.md). Les deux paragraphes historiques (Alcyone de Marin Marais, 1706, et Masters in This Hall, 1860) reprennent à l'identique ceux de la notice de chambre. Le responsable confirme la réduction de cinq à deux voix de fifre et les parties de tambour et tambour basse inspirées d'une batterie interprétée par le Grand Republic Fife and Drum Corps, légèrement remaniée ; formulation publique concise et crédit Adaptation pour deux parties de fifre, tambour et tambour basse validés. Notice uniquement textuelle, sans illustration, suivant son choix explicite. Trente-six notices validées. Prochaine entrée : La Marche des Targaïres (projets-07). Intégration différée ; aucun changement du site ni de main.

### Notices musicales — projets à venir, 07

Le responsable valide définitivement le 30 décembre 2026 la notice [La Marche des Targaïres](textes-valides/repertoire-notice-projets-07-la-marche-des-targaires.md). Air traditionnel de Provence et du Languedoc, également connu sous le titre Ti fau dansa, documenté par le responsable dans les carnets Bicay de 1833 et par le témoignage de Maurice Maréchal sur les joutes marseillaises des années 1950. Deuxième voix transcrite de l'arrangement enregistré en 1997 par Barcatraille, dirigé par Alain Bravay selon le responsable ; parties de tambour et tambour basse créées par Jérôme Orlandini. Crédit Arrangement validé. Illustration à choisir : le responsable propose de rechercher une scène des joutes de Sète incluant un tambour de joute. Trente-sept notices validées. Prochaine entrée : La Parisienne (projets-08). Intégration différée ; aucun changement du site ni de main.

**La Marche des Targaïres — illustration validée :** le responsable confirme le texte sans aucune modification et choisit définitivement la première illustration présentée, *Les Joutes dans le Vieux-Port de Marseille*, chromolithographie de Joseph Faust, 1905 (Archives départementales des Bouches-du-Rhône, cote 1 Fi 3433). La reproduction présentée et les références sont consignées dans la notice ; la récupération du fichier de qualité suffisante et la vérification des conditions de réutilisation restent à effectuer avant intégration. La seconde proposition, une carte postale ancienne des joutes sétoises, n'est pas retenue. Prochaine entrée : La Parisienne (projets-08). Aucun changement du site ni de main.

### Notices musicales — projets à venir, 08

Le responsable valide définitivement le 30 décembre 2026 la notice [La Parisienne](textes-valides/repertoire-notice-projets-08-la-parisienne.md). Origine : Livre de contredanses avec les figures, manuscrit de Trois-Rivières du milieu du XVIIIe siècle, associé à Pierre-René Boucher de La Bruère ; présence de La Parisienne et de son diagramme attestée par Chartrand et Gardette (2009). Le responsable confirme avoir trouvé l'air dans son exemplaire et créé la seconde partie de fifre ainsi que celle de tambour. Crédit Arrangement validé. La phrase sur l'absence de correspondance dans les autres recueils consultés est supprimée à sa demande. Illustration de principe : page originale du manuscrit, à obtenir et vérifier avec son exemplaire. Trente-huit notices validées. Prochaine entrée : Le Rigaudon du Roy (projets-09). Intégration différée ; aucun changement du site ni de main.

**La Parisienne — illustration différée :** le responsable confirme le texte validé sans changement et demande de mettre temporairement de côté la recherche de la reproduction du manuscrit ; il essaiera de retrouver son exemplaire ultérieurement. Aucune illustration de substitution n'est choisie. Reprendre immédiatement les notices à partir du Rigaudon du Roy (projets-09).

### Notices musicales — projets à venir, 09

Le responsable valide définitivement le 30 décembre 2026 la notice [Le Rigaudon du Roy](textes-valides/repertoire-notice-projets-09-le-rigaudon-du-roy.md). Origine : Esprit Philippe Chédeville, même ensemble de recueils que Le Cotillon du Roy et La Jeunesse ; tradition du galoubet-tambourin. Les deux parties de fifre conservent intégralement l'écriture originale ; la batterie emprunte deux motifs à Rytm Parade de Thierry Labille (1988 selon le responsable). Crédit Adaptation validé. Notice uniquement textuelle, sans illustration. Trente-neuf notices validées. Prochaine entrée : Le Rigaudon Galant en version défilé (projets-10). Intégration différée ; aucun changement du site ni de main.

### Notices musicales — projets à venir, 10

Le responsable valide définitivement le 30 décembre 2026 la notice [Le Rigaudon Galant — version défilé](textes-valides/repertoire-notice-projets-10-le-rigaudon-galant.md). Les deux paragraphes historiques de la notice de chambre sont repris mot pour mot. La batterie de tambour reprend en le simplifiant le thème introductif du solo Drachten-Elisabeth de Mark Reilly (2014), ancien chef du pupitre des tambours de l’Old Guard Fife and Drum Corps. Crédit Adaptation pour deux parties de fifre, tambour et tambour basse validé. Notice textuelle proposée, sans décision iconographique explicite. Quarante notices validées. Prochaine entrée : Le Tambourin d’Osman en version défilé (projets-11). Intégration différée ; aucun changement du site ni de main.

**Le Rigaudon Galant — retouche éditoriale :** à la demande explicite du responsable, remplacer « du tambour rudimental » par « du tambour » dans la notice de défilé. Tout le reste demeure inchangé.

### Notices musicales — projets à venir, 11

Le responsable valide définitivement le 30 décembre 2026 la notice [Le Tambourin d’Osman — version défilé](textes-valides/repertoire-notice-projets-11-le-tambourin-d-osman.md). Les trois paragraphes historiques de la notice de chambre sont repris mot pour mot. La batterie moderne repose sur des schémas rythmiques largement inspirés de Riff d’Yvonnick Tanguy, extrait du recueil Ra d’Armorique (Regia). Crédit Adaptation pour deux parties de fifre, tambour et tambour basse validé. Illustration non décidée. Quarante et une notices validées ; les onze projets à venir sont traités. Prochaine entrée : Le Défilé (anciens-01), puis La Marche de Saint-Henri (anciens-02). Intégration différée ; aucun changement du site ni de main.

### Notices musicales — au fil de notre répertoire, 01

Le responsable valide définitivement le 30 décembre 2026 la notice [Le Défilé](textes-valides/repertoire-notice-anciens-01-le-defile.md). Source primaire : cahier de Gustave Bret transmis en PDF, page manuscrite 6 (page 8 du fichier), numéro 13, « 6ᵉ Verset – Entrée de la Procession dans l’Église », vérifiée visuellement. Témoignage direct sur la batterie de Maurice Bosuïoc et la transmission orale de la seconde voix de Bernard Payet à Alain Lovera, puis à Jérôme Orlandini, qui l’a mise par écrit. Crédit Arrangement pour deux parties de fifre, tambour et tambour basse validé. Le responsable conserve le texte intégral malgré sa longueur. Illustration proposée : page 6 du cahier, choix à confirmer. Quarante-deux notices validées. Prochaine entrée : La Marche de Saint-Henri (anciens-02). Intégration différée ; aucun changement du site ni de main.

**Le Défilé — retouche éditoriale et illustration :** le responsable demande de supprimer la phrase « Notre air y figure à la page 6, sous le numéro 13, avec la mention “6ᵉ Verset – Entrée de la Procession dans l’Église”. » en retenant la page 6 en illustration. Le reste du texte demeure inchangé. L’extrait JPEG natif intégral, 1654 × 2338 pixels, sans recadrage, est archivé dans Documentation historique sous `Gustave_Bret_Bravade_page_06_Le_Defile.jpg` ; référence consignée dans la notice. Intégration différée ; aucun changement du site ni de main.

### Notices musicales — au fil de notre répertoire, 02

**La Marche de Saint-Henri — illustration validée (30 décembre 2026) :** le responsable choisit définitivement la première proposition, la carte postale ancienne « En Prouvènço – Lei Tambourinaire de Santo-Estello » (début du XXe siècle, auteur anonyme, domaine public selon Wikimedia Commons), qui représente précisément les tambourinaires de Santo Estello cités dans le projet de notice et illustre la tradition du galoubet-tambourin évoquée dans de nombreuses notices. Légende proposée : « Les tambourinaires de Santo Estello — Carte postale du début du XXᵉ siècle. » Préserver la carte entière, sans recadrage. Source : https://commons.wikimedia.org/wiki/File:Tambourinaires_de_la_Santo-Estello.jpg ; fichier original (JPEG 1168 × 754) : https://upload.wikimedia.org/wikipedia/commons/c/c8/Tambourinaires_de_la_Santo-Estello.jpg . L'image a été vérifiée visuellement ; le téléchargement direct de l'original n'a pas abouti et reste à réaliser avant intégration. Le choix de l'illustration est définitif ; la validation explicite du texte complet reste à recueillir. Quarante-deux textes validés à ce stade. Intégration différée ; aucun changement du site ni de main.

**La Marche de Saint-Henri — texte validé :** le responsable valide définitivement le 30 décembre 2026 la notice [La Marche de Saint-Henri](textes-valides/repertoire-notice-anciens-02-la-marche-de-saint-henri.md). Air du répertoire du galoubet-tambourin, attribué à M. Sicard et documenté dès 1888 (Acamp des Camoins-les-Bains et carnet de P. Rochas), joué par les tambourinaires de Santo Estello dans les années 1920 et enregistré par Jean Coutarel en 1973. Le responsable confirme la modulation du troisième motif, la création de la seconde voix de fifre et des parties de tambour et tambour basse. Crédit Arrangement pour deux voix de fifre, tambour et tambour basse validé. La carte postale de Santo Estello, définitivement choisie précédemment, et ses références sont reprises dans le document de référence. **Quarante-trois notices validées : 19 de défilé, 11 d’orchestre de chambre, 11 de projets à venir et 2 au fil de notre répertoire. La rédaction des notices est terminée.** Avant intégration, vérifier l’ensemble des textes, les correspondances des titres, les illustrations retenues et les fichiers à récupérer, puis transmettre les instructions à Codex après accord du responsable. Intégration différée ; aucun changement du site ni de main.

### Inventaire préparatoire des notices — 30 décembre 2026

Le [rapport d’inventaire](INVENTAIRE_NOTICES_REPERTOIRE.md) vérifie la correspondance des 43 notices approuvées avec les 43 entrées HTML par identifiant, la présence des 34 MP3 référencés dans GitHub, les neuf entrées sans audio, les choix iconographiques et les ressources documentaires présentes en Bibliothèque ou restant à récupérer. Le responsable confirme explicitement de conserver tous les titres sans audio et apprécie le filtre « Disponibles à l’écoute » : préserver son fonctionnement pour afficher la liste entière ou uniquement les morceaux écoutables. Les 43 textes validés, l’introduction, la frise des Drapeaux et les choix d’illustrations sont conservés sans changement. Les choix iconographiques encore ouverts, la formulation de la provenance multipiste et les modalités d’affichage de la partition restent à soumettre au responsable. Aucune intervention sur le code ni publication, aucun test de lecture ou de rendu effectué dans le cadre de cet inventaire documentaire.

### Fin de séance — 30 décembre 2026

Le responsable autorise la récupération des cinq illustrations déjà retenues avant de s’arrêter pour la soirée. Les cinq reproductions exactes (pochette des Musiciens de Provence, Rousseau devant sa lyre, gravure de la Fête de la Fédération, joutes marseillaises, carte de Santo Estello) ont été contrôlées visuellement et archivées individuellement en Bibliothèque dans Documentation historique. Les références, fichiers et résolutions sont consignés dans le [complément à l’inventaire](INVENTAIRE_NOTICES_REPERTOIRE.md#complément--récupération-des-cinq-illustrations-30-décembre-2026). Il s'agit de reproductions de qualité variable, pas des originaux binaires vérifiés. La gravure Carnavalet est CC0 et la carte Santo Estello signalée domaine public par Commons ; la diffusion des trois autres reproductions reste à confirmer. Aucune illustration de substitution, aucune demande extérieure, aucune publication. Les 43 textes sont définitivement enregistrés, le choix de conserver tous les titres et le filtre audio est validé. À la prochaine séance : régler les derniers détails de diffusion et les décisions iconographiques/éditoriales encore ouvertes, préparer l’archive autorisée et le prompt Codex, puis soumettre au responsable. Aucune intervention sur HTML/CSS/JS ni main.

### Dossier de transmission et mission des notices — 31 décembre 2026

Contrôle actualisé : les 43 fichiers Markdown approuvés et les 34 MP3 référencés sont présents sur la branche `patrimoine-design-v2` ; aucune modification des textes validés. Jérôme demande expressément d'utiliser également les illustrations dont les droits de réutilisation sont incertains. Cette décision éditoriale ne constitue pas une confirmation des droits de diffusion ; les sources, crédits, limites et réserves sont conservés dans le manifeste. Les deux illustrations différées (Mouret, Parisienne) ne sont pas remplacées.

Archive privée préparée, vérifiée et conservée en Bibliothèque dans Copies de transmission : [Repertoire_illustrations_partition_2026-12-31.zip](https://chatgpt.com/library?file_id=libfile_fde3_f-8044abdede28819196460e74279687aa_e1e7686d8cd081918ba8405517346178&account_id=personal). 13 illustrations sélectionnées, le PDF corrigé de deux pages (empreinte conforme au ZIP de référence), et un manifeste, 8 859 184 octets ; SHA-256 `f35de1cf61b7d248432e8edee3346475752a84056f06eaf285c0a4a7b6969845`. Aucun MP3 ni texte à retransmettre : ils sont déjà sur GitHub.

[Mission technique pour Codex](MISSION_CODEX_NOTICES_REPERTOIRE.md) enregistrée sur la branche de prévisualisation. Elle spécifie la modale pour chaque notice, les associations par identifiant, les crédits, la frise des Drapeaux, le conducteur et les tests. Les dernières propositions (mention multipiste, modal avec conducteur sans bouton de téléchargement, absence d'images supplémentaires pour les notices non tranchées) sont incluses pour revue par Jérôme ; sa transmission du prompt à Codex autorisera leur essai en prévisualisation. Aucun changement de code ni de main, aucune publication de production, aucun test de rendu ou déploiement constaté à ce stade. Attendre l'intervention de Codex et son rapport puis faire valider le résultat sur ordinateur et smartphone.


## Répertoire — intégration des 43 notices pour revue, 31 décembre 2026

Les 43 notices approuvées sont intégrées par identifiant sur `patrimoine-design-v2`. La liste conserve les quatre rubriques dans leur ordre initial, 34 enregistrements inchangés et neuf titres consultables sans MP3. Les boutons « + » ouvrent un livret avec défilement indépendant et accès au lecteur. Le filtre reste désactivé par défaut. Sans JavaScript, les notices et les pistes restent accessibles par les commandes du navigateur.

Les 13 illustrations du manifeste sont reprises entières avec leurs légendes et crédits. La frise des Drapeaux comporte les cinq repères validés. L’autorisation du 31 décembre porte uniquement sur la présentation des deux pages du conducteur corrigé des Mousquetaires Noirs, sous forme de rendus agrandissables. La mention multipiste est proposée à proximité du filtre. Les textes sources et les autres pages restent inchangés.

**Contrôles locaux réussis** sous Chromium aux quatre résolutions habituelles et en paysage à 844 × 390 et 568 × 320, avec et sans script. Vérification des correspondances éditoriales et des médias, du filtre, de la continuité d’écoute, du clavier, du tactile émulé et des agrandissements. [Compte rendu, inventaire et réserves](COMPTE_RENDU_INTEGRATION_NOTICES_REPERTOIRE.md).

**À valider par Jérôme** sur [Cloudflare Pages](https://fifres-tambours-provence-review.pages.dev/repertoire.html) sur ordinateur et smartphone réel, notamment la lisibilité, les légendes, le conducteur et la mention multipiste. Les droits de plusieurs reproductions restent à confirmer. Cette prévisualisation ne vaut pas accord pour une diffusion définitive.

### Revue de la page Répertoire — 31 décembre 2026

Retour de Jérôme après la consultation sur ordinateur et smartphone : résultat jugé spectaculaire et techniquement quasiment parfait. Validation enthousiaste de la direction générale, mais pas de validation exhaustive ni définitive de tous les textes : le responsable prévoit une relecture intégrale des contenus du site à la fin, avant publication.

- **Vive Henri IV (defile-18)** : le responsable corrige le nombre de parties de fifre (trois, en raison d'un solo central). Le crédit du [texte de référence](textes-valides/repertoire-notice-defile-18-vive-henri-iv.md) devient « Arrangement pour trois parties de fifre, tambour et tambour basse : Jérôme Orlandini. » Le reste est inchangé.
- **Le Bransle de Montirande (chambre-04)** : ajouter en dernier paragraphe, avant le crédit, « Notre version se veut la plus fidèle possible à l’écriture originale de Caroubel. » [Texte de référence](textes-valides/repertoire-notice-chambre-04-le-bransle-de-montirande.md) modifié à sa demande. Ces deux retouches devront être reportées à l'identique dans le HTML par Codex.
- **Le Second Air pour la Musique (defile-17)** et **La Marche des Targaïres (projets-07)** : le responsable demande de rogner uniquement les bords qui laissent apparaître le support extérieur de la gravure de Rousseau devant sa lyre et de la reproduction des joutes de Marseille. Conserver intacte l'œuvre, ses marges et inscriptions, les crédits et les originaux documentaires ; utiliser un dérivé recadré pour l'ensemble de la consultation, y compris agrandissement. Ne pas toucher au portrait Alix en introduction. Recadrages à réaliser par Codex et à revoir visuellement.
- **Alignement de la liste** : pour les neuf entrées dépourvues d'audio, le « + » doit rester dans la même colonne que les boutons « + » des entrées avec audio. Réserver la place de la commande de lecture absente sans bouton factice ni état de lecture trompeur, préserver l'accessibilité et le filtre. Vérifier les quatre rubriques à différentes tailles.
- **Photos du régiment** : le responsable signale une présence trop importante de tenues d'été et demande au moins une photo en tenue complète. Proposition pour la page Répertoire : remplacer la photo estivale de la première rubrique Défilé par une photographie d'ensemble en habit gris complet. Candidat vérifié visuellement en Bibliothèque : [entrevaux_2022_02.webp](https://chatgpt.com/library?file_id=libfile_fde3_f-2520d299f00c8191b8b2230587d4e924_e1e7686d8cd081918ba8405517346178&account_id=personal), Entrevaux 2022, groupe en tenue complète avec instruments et drapeau. Choix de la photographie et de l'emplacement à valider avant modification ; question de l'équilibre vestimentaire à reprendre lors de la revue générale du site.
- **Le Rondeau de Mouret (chambre-11)** : le responsable souhaite à nouveau un portrait. Recherche complémentaire : le portrait coloré déjà identifié chez [Soldano](https://les-editions-soldano.fr/mouret-jean-joseph-2) est également repris, détouré, par le [Centre d'étude et de diffusion du patrimoine immatériel (CEDPI)](https://centrepatrimoineimmateriel.fr/jean-joseph-mouret-compositeur/) (programme de 2020). La concordance des images atteste leur circulation mais non une identification originale vérifiée. Aucun auteur, date ni inventaire d'œuvre identifié ; droits non établis. Proposer le portrait Soldano en entier avec légende prudente « Portrait présenté comme Jean-Joseph Mouret — identification non confirmée. Source : éditions Soldano. », sous réserve du choix explicite de Jérôme et des réserves de diffusion. Ne pas ajouter de portrait de substitution.

Deux textes de référence mis à jour sur la branche `patrimoine-design-v2` ; aucun changement HTML/CSS/JS, aucun recadrage encore effectué, aucune image ajoutée, aucune intervention sur main. Prochaine étape : arrêter les choix photographique et iconographique, puis transmettre les corrections ciblées à Codex en prévision d'une nouvelle prévisualisation. Ne pas rouvrir l'ensemble des notices avant la revue finale.

### Validation des deux images et préparation des corrections — 31 décembre 2026

Jérôme valide explicitement la photographie `entrevaux_2022_02.webp` d'Entrevaux en tenue complète, en remplacement de la photo estivale de la rubrique Défilé de la page Répertoire, et l'utilisation du portrait de Mouret précédemment proposé chez Soldano avec légende prudente. « Portrait présenté comme Jean-Joseph Mouret — identification non confirmée. Source : éditions Soldano. » Choix iconographique consigné dans [la notice de référence](textes-valides/repertoire-notice-chambre-11-le-rondeau-de-mouret.md) ; l'authenticité et les droits de diffusion ne sont pas établis. La reproduction entière de faible définition (195 × 280) est enregistrée en Bibliothèque dans Documentation historique.

Archive [Repertoire_correctifs_images_2026-12-31.zip](https://chatgpt.com/library?file_id=libfile_fde3_f-e024e02820e481919eb36fdbf32be552_e1e7686d8cd081918ba8405517346178&account_id=personal), vérifiée, 384 105 octets, SHA-256 `c064aaed6e021dd5ea988778e63b1eb503e4e709ae0e0d20dc67aa5ebafdbfae`, deux médias et manifeste, conservée dans Copies de transmission. [Mission Codex pour les sept retouches](MISSION_CODEX_CORRECTIFS_REPERTOIRE.md) enregistrée sur la branche de prévisualisation : deux retouches de texte, deux recadrages localisés, deux images, alignement des « + ». Préserver tout le reste et ne pas engager de revue globale avant la fin du site. Aucun code, fichier image du site ou branche main modifié par ChatGPT ; attendre l'exécution technique et le rapport de Codex, puis revue ciblée par Jérôme.

### Répertoire — sept retouches pour prévisualisation, 31 décembre 2026

Le crédit de Vive Henri IV et le dernier paragraphe du Bransle de Montirande correspondent aux références corrigées. Les notices du Second Air pour la Musique et de La Marche des Targaïres emploient des dérivés recadrés sans retouche des pixels conservés. Les originaux restent intacts. La photographie d’Entrevaux en tenue complète remplace celle de Tarascon uniquement pour Défilé. Le Rondeau de Mouret présente le portrait choisi chez Soldano avec sa légende prudente et un agrandissement limité à la définition originale. Les « + » s’alignent aussi sur les neuf lignes sans MP3.

Contrôles locaux réussis sous Chromium aux quatre résolutions habituelles, complétés par deux formats paysage pour les listes et les notices. Les 43 titres, les 34 enregistrements et le filtre sont conservés. Les essais de consultation avec lecture en cours ont confirmé la continuité d’écoute sur les quatre formats habituels. Le contrôle visuel par Jérôme sur [la prévisualisation](https://fifres-tambours-provence-review.pages.dev/repertoire.html) reste attendu, notamment pour le cadrage des deux documents. L’identification du portrait et ses droits de diffusion restent à établir. La relecture générale est différée. [Compte rendu technique](COMPTE_RENDU_CORRECTIFS_REPERTOIRE.md).

### Validation des sept retouches du Répertoire — 31 décembre 2026

Jérôme a vérifié la prévisualisation corrigée et valide les six premières retouches. Après réexamen de la reproduction des joutes marseillaises, il retire sa demande de recadrage supplémentaire : l'image est légèrement de biais, et un recadrage rectangulaire plus poussé couperait une partie de l'œuvre. Le cadrage actuel est donc accepté, sans nouvelle intervention. Les sept corrections sont validées. **La page Répertoire est considérée achevée à ce stade,** sous réserve de la relecture générale des textes, des droits de diffusion encore incertains et de la validation de publication finale de l'ensemble du site. Aucune nouvelle mission Codex, aucune modification du site ni de main, aucune fusion ou publication de production.

### Point de reprise — La formation, 31 décembre 2026

Le Répertoire est achevé à ce stade. Prochaine page envisagée : La formation (actuellement une page provisoire). Le responsable accepte de reprendre sur la base de trois chapitres proposés : 01 — La naissance d'une formation (genèse, liens avec la Bravade de Fréjus, choix du XVIIIe siècle et évolution) ; 02 — La formation aujourd'hui (rattachement à La Miougrano, direction musicale, pupitres, défilé et orchestre de chambre) ; 03 — Les musiciens (trombinoscope organisé par pupitre, photos et noms/fonctions à valider). Ouverture photographique proposée avec une photo d'ensemble en tenue complète, issue des archives. Éviter les répétitions de Patrimoine, Instruments et Répertoire. Aucune rédaction ni illustration de cette page n'est encore validée individuellement. À la prochaine séance, commencer par le premier chapitre. Aucun changement de code, main ni publication.


### La formation — choix éditoriaux et photographiques validés, 31 décembre 2026

Jérôme valide les orientations des trois chapitres : 01 — La naissance d'une formation, récit chronologique et humain illustré comme un reportage photographique, sans multiplication de vignettes dépliables ; 02 — La formation aujourd'hui, présentation visuelle des deux configurations musicales avec textes courts sans redondance ; 03 — Les musiciens, trombinoscope par pupitre, portraits en tenue complète et présentation homogène à organiser. La mise en page précise reste à concrétiser et à valider sur la prévisualisation.

Pour le chapitre 01, Jérôme a transmis 28 photographies de la première manifestation à Fréjus et valide les huit retenues ci-dessous. Numéros = ordre d'envoi dans les deux messages, et non noms de fichiers. Les photographies doivent rester dans leur rendu couleur d'origine, sans effet de vieillissement artificiel. L'ouverture devant la cathédrale, la cérémonie, le défilé, la dimension humaine et l'image nocturne en pleine largeur structurent le reportage. L'accent est mis sur les n°24, 16 et 5.

| N° | Fichier original (Bibliothèque) | Sujet / usage proposé |
| --- | --- | --- |
| 7 | [117291927_290513335508535_1768651349729028625_n - Copie.webp](https://chatgpt.com/library?file_id=libfile_fde3_f-77ce980790a481918a45569afdf428a3_e1e7686d8cd081918ba8405517346178&account_id=personal) | Vue d'ensemble devant la cathédrale — ouverture proposée |
| 24 | [P1080054.webp](https://chatgpt.com/library?file_id=libfile_fde3_f-ef7efdcd67b08191b1c09883a381e993_e1e7686d8cd081918ba8405517346178&account_id=personal) | Remise du drapeau par Nicole Lyan |
| 6 | [117236310_671470580381255_1842624257498110814_n.webp](https://chatgpt.com/library?file_id=libfile_fde3_f-35f18b9489508191a3815c1912d52151_e1e7686d8cd081918ba8405517346178&account_id=personal) | Bénédiction du drapeau dans la cathédrale |
| 15 | [essai_2.webp](https://chatgpt.com/library?file_id=libfile_fde3_f-56df693319bc81919945d00f3e9f624b_e1e7686d8cd081918ba8405517346178&account_id=personal) | Défilé devant le mur de pierre |
| 21 | [P1080026.webp](https://chatgpt.com/library?file_id=libfile_fde3_f-2326a67b853c8191bc0793e93f3eb0d9_e1e7686d8cd081918ba8405517346178&account_id=personal) | Tambours en défilé devant la façade provençale |
| 14 | [dav et greg 2.webp](https://chatgpt.com/library?file_id=libfile_fde3_f-5dc4ea14d1b8819186ae99361fcd6fa0_e1e7686d8cd081918ba8405517346178&account_id=personal) | Deux musiciens souriants au tambour basse |
| 16 | [P1070988.webp](https://chatgpt.com/library?file_id=libfile_fde3_f-3ef5f2ef4a9c81919a469fd9ea8026b3_e1e7686d8cd081918ba8405517346178&account_id=personal) | Jérôme Orlandini et Rolland Peyré, encadré spécifique |
| 5 | [117235835_297102208294450_5049691993313764083_n.webp](https://chatgpt.com/library?file_id=libfile_fde3_f-db335def68e48191a4cfb5a58510802f_e1e7686d8cd081918ba8405517346178&account_id=personal) | Ensemble devant la cathédrale à la nuit tombée — conclusion proposée |

La rubrique particulière consacrée à Rolland Peyré est validée dans son principe, avec la photo n°16. Témoignage de Jérôme : maître tambour, il a beaucoup œuvré dans le Var pour l'instruction du tambour ; fondateur des Tambours de l'Odyssée et de l'Académie française du tambour d'ordonnance (AFTO), aujourd'hui décédé ; professeur de Jérôme durant **cinq ans** (correction explicite, et non trois). Invité à la première manifestation, il lui a donné sa bénédiction. Orthographe initialement écrite par Jérôme : « Rolland Peyré » ; confirmer l'orthographe si nécessaire avant publication.

Compléments confirmés au récit de création : le musicien ayant fabriqué les nouveaux tambours et tambours basses est Grégory Lerda. Les anciens membres ayant facilité l'achat des uniformes grâce à leurs contacts sont **Fabrice et Laurène Sarraco** (orthographe rectifiée explicitement). Le projet date de 2018, la création de 2019. Date exacte de la première manifestation encore à préciser.

**À faire :** finaliser et soumettre le texte du chapitre 01 et le texte de l'hommage à validation explicite de Jérôme ; les enregistrer dans `textes-valides/` après accord. Puis poursuivre les chapitres 02 et 03 et préparer les consignes et médias pour Codex. Aucun texte définitif enregistré, aucun code modifié, aucune mission technique ni publication. Les huit choix iconographiques et le principe de l'hommage sont validés.

### La formation — validation intégrale du chapitre 01, 31 décembre 2026

Jérôme valide explicitement le texte complet de « La naissance d'une formation » et l'encadré « La transmission d'un savoir ». Dernière correction : « Grâce aux contacts de Fabrice et Laurène Sarraco, musiciens de la Bravade et passionnés de reconstitution historique, vingt-cinq tenues sont commandées et financées par La Miougrano. » Les précisions sur le confectionneur pakistanais et le fabricant vénitien des tricornes sont retirées du texte public. Tout le reste de la dernière proposition est validé, dont les cinq années de cours avec Rolland Peyré. Référence exacte : [formation-01-la-naissance-d-une-formation.md](textes-valides/formation-01-la-naissance-d-une-formation.md). Les huit photographies déjà validées restent inchangées. Date précise de première prestation toujours à confirmer ; aucun ajout au texte sans accord. **Chapitre 01 achevé sur le plan éditorial**, réalisation technique à venir. Prochaine étape : chapitre 02 — La formation aujourd'hui, puis chapitre 03 — Les musiciens. Aucun changement de code ni de main, aucune publication.

### La formation — validation du texte du chapitre 02, 31 décembre 2026

Jérôme confirme les effectifs au grand complet (configuration rarement réunie) : 15 fifres, 5 tambours, 4 tambours basses, 1 porte-drapeau, 2 porteurs de pertuisane, 4 accompagnatrices dites « Drôles de dames », enfants en nombre variable. Soit 24 musiciens et 31 personnes hors enfants. Accord sur la présentation des effectifs par grands chiffres et deux ensembles musicaux (défilé et orchestre de chambre), illustrés par de grandes photographies. Les quatre accompagnatrices ont confectionné elles-mêmes leurs tenues d'inspiration XVIIIe siècle, distinctes de leurs costumes traditionnels provençaux portés pour danser ou chanter au sein de La Miougrano. Enfants vêtus de tenues inspirées de celles des adultes, appréciés du public. Jérôme valide le texte intégral avec ces précisions. [Texte de référence validé du chapitre 02](textes-valides/formation-02-la-formation-aujourdhui.md). **Texte achevé**, photographies du chapitre 02 à sélectionner et valider ; puis chapitre 03, trombinoscope. Aucun changement de code, de main, ni publication.

### La formation — choix iconographiques complémentaires validés, 31 décembre 2026

Jérôme valide l'ajout de la photographie n° 2 du nouvel envoi (les essayages de tenues) au chapitre 01. Les huit photographies déjà validées sont conservées : il s'agit d'un ajout, non d'un remplacement. Ne pas présenter ces essayages comme antérieurs à la première manifestation sans confirmation de leur date.

Pour le chapitre 02, sur les 23 photographies transmises en deux envois (numérotation selon l'ordre d'affichage, indépendante des noms de fichiers), Jérôme valide explicitement les n° 20, 3, 15 et 17 ainsi que les orientations graphiques proposées : grands chiffres associés à une photographie de la formation ; deux portraits collectifs des accompagnatrices et des enfants côte à côte sur ordinateur ; grandes illustrations pour les deux expressions musicales, dans un esprit plus humain et visuel que le récit historique du chapitre 01.

| Chapitre | N° | Fichier original (Bibliothèque) | Sujet / usage validé |
| --- | --- | --- | --- |
| 01 | 2 | [20220524_195514.webp](https://chatgpt.com/library?file_id=libfile_fde3_f-ebccf99d5ddc8191b838eff5d9998121_e1e7686d8cd081918ba8405517346178&account_id=personal) | Essayages des tenues ; ajout au récit de naissance de la formation |
| 02 | 20 | [photo_06.webp](https://chatgpt.com/library?file_id=libfile_fde3_f-2bd55ca05ac08191b5f86622015f15e6_e1e7686d8cd081918ba8405517346178&account_id=personal) | Effectifs : musiciens en prestation sur les marches de la chapelle du Bon Pasteur ; ne pas présenter cette photo comme montrant les effectifs au grand complet |
| 02 | 3 | [DSC01486.webp](https://chatgpt.com/library?file_id=libfile_fde3_f-5c67478278608191907955bfbc3e0cd9_e1e7686d8cd081918ba8405517346178&account_id=personal) | Formation de défilé le long des murs de pierre |
| 02 | 15 | [DSC03024.webp](https://chatgpt.com/library?file_id=libfile_fde3_f-f6f6581b220881919f76675bf40946ca_e1e7686d8cd081918ba8405517346178&account_id=personal) | Les quatre « Drôles de dames » en défilé |
| 02 | 17 | [image_05.webp](https://chatgpt.com/library?file_id=libfile_fde3_f-c66b8a7c71fc8191a28ce6946c170257_e1e7686d8cd081918ba8405517346178&account_id=personal) | Portrait collectif des enfants ; vérifier les autorisations de diffusion avant publication publique |

**Orchestre de chambre : choix encore à valider.** Jérôme exprime une réserve sur la n° 13 (`DSC02130.webp`), craignant une répétition d'image. Vérification du dépôt : la n° 11 (`DSC02113.webp`, même série de Colmars) correspond à l'image `images/patrimoine/tenue-orchestre-colmars.webp` déjà utilisée dans Patrimoine et Répertoire. Ne pas répéter cette photographie. La n° 1 (`06_ensemble.jpeg`), concert nocturne sous éclairage bleu, montre encore les guêtres de défilé car les musiciens n'avaient pas eu le temps de changer de tenue après la prestation ambulante ; ne pas la retenir comme illustration principale de l'orchestre de chambre. Proposition de substitution, **non validée à ce stade** : n° 12 [DSC02123.webp](https://chatgpt.com/library?file_id=libfile_fde3_f-9b243afa31ac81918b5e06dab4d21b96_e1e7686d8cd081918ba8405517346178&account_id=personal), vue verticale des quatre fifres en concert avec bas blancs et chaussures à boucles, à intégrer à côté du texte dans son cadre original.

Les textes de référence des deux chapitres demeurent inchangés. Aucun changement de code ni des images du site à ce stade, aucune intervention sur main ni publication. Prochaine étape : accord sur la photographie de chambre, puis organisation du chapitre 03.

### La formation — validation définitive des illustrations du chapitre 02, 31 décembre 2026

Jérôme valide explicitement la photographie n° 12 [DSC02123.webp](https://chatgpt.com/library?file_id=libfile_fde3_f-9b243afa31ac81918b5e06dab4d21b96_e1e7686d8cd081918ba8405517346178&account_id=personal) pour illustrer l'orchestre de chambre, en substitution de la n° 13 proposée initialement. La sélection validée du chapitre 02 est donc complète : n° 20 (effectifs), n° 3 (défilé), n° 15 (Drôles de dames), n° 17 (enfants), n° 12 (orchestre de chambre). Les orientations graphiques, les textes et les illustrations des chapitres 01 et 02 sont arrêtés ; les choix de mise en page effective resteront soumis à la prévisualisation et à la validation de Jérôme. Prochaine étape : chapitre 03 — Les musiciens, organisation du trombinoscope par pupitre. Aucun code ni média du site modifié, aucune intervention sur main, aucune publication.

### La formation — préparation du trombinoscope du chapitre 03, 31 décembre 2026

Jérôme prépare lui-même des dossiers individuels de photographies pour les membres de la formation. Lorsqu'il aura terminé cette collecte, il transmettra les photographies personne par personne ; ChatGPT proposera la meilleure de chaque série (qualité, cadrage, tenue, expression, cohérence avec les autres portraits) et Jérôme conservera la décision finale. Aucun portrait individuel sélectionné ni validé à ce stade. Ne pas inventer de portrait ni identifier des personnes sur une photo sans leurs noms fournis par Jérôme ; signaler les portraits manquants.

Jérôme souhaite expressément distinguer une rubrique des musiciens actuels et une rubrique consacrée aux musiciens ayant participé à l'histoire de la formation et qui n'en font plus partie. Le titre exact, le périmètre des accompagnateurs et de la garde du drapeau, l'ordre de présentation et les modalités d'affichage restent à préciser avec Jérôme. Les deux premiers chapitres restent validés, sans changement. Attendre la collecte des portraits ; aucune intervention technique, aucun changement de main ni publication.

### La formation — premier portrait du trombinoscope, 31 décembre 2026

Jérôme confirme le nom **Hédi Boulahrouf**, pupitre **Tambours**, et valide le choix de la quatrième photographie de sa série, avec recadrage. Le format proposé pour les portraits (vertical 4:5, cadrage en buste, tricorne complet autant que possible, couleurs naturelles, aucune retouche de visage) est accepté pour ce premier essai. Source : [DSC02403.webp](https://chatgpt.com/library?file_id=libfile_fde3_f-c75fc9da04cc81918be286f527639dea_e1e7686d8cd081918ba8405517346178&account_id=personal). Copie recadrée présentée à Jérôme : [Hedi_Boulahrouf.webp](https://chatgpt.com/library?file_id=libfile_fde3_f-3c4914a2450c8191b7c36c7d9a8f89b9_e1e7686d8cd081918ba8405517346178&account_id=personal), 880 × 1100 px, fenêtre de recadrage 880 × 1100 à l'origine (45, 610) dans l'image de 1365 × 2048 px. Le recadrage est encodé en WebP sans perte, entièrement fidèle aux pixels conservés (comparaison : 0 pixel différent). L'original demeure intact. Le cadrage précis est présenté pour contrôle visuel par Jérôme ; aucune intégration au site, aucun changement de main ni publication. Les prochains portraits seront traités membre par membre.

### La formation — validation du premier portrait du trombinoscope

Jérôme valide explicitement le résultat recadré de Hédi Boulahrouf (tambour) présenté précédemment, et le principe de cadrage 4:5 pour les portraits suivants. Copie définitive de référence : [Hedi_Boulahrouf.webp](https://chatgpt.com/library?file_id=libfile_fde3_f-3c4914a2450c8191b7c36c7d9a8f89b9_e1e7686d8cd081918ba8405517346178&account_id=personal). Le portrait suivant à sélectionner est celui d'Alain Lovera, fifre et membre de l'orchestre de chambre, selon les précisions de Jérôme. Aucun autre portrait validé ni intégré au site à ce stade.

### La formation — deuxième portrait du trombinoscope, 31 décembre 2026

Jérôme précise le nom **Alain Lovera**, fifre et membre de l'orchestre de chambre, et valide le choix de la septième photographie de sa série, après examen d'une huitième photographie complémentaire. Source : [DSC03192.webp](https://chatgpt.com/library?file_id=libfile_fde3_f-3623a3d948f88191bd49acd9fb0125ed_e1e7686d8cd081918ba8405517346178&account_id=personal). Copie recadrée présentée pour validation visuelle : [Alain_Lovera.webp](https://chatgpt.com/library?file_id=libfile_fde3_f-48c703c6d1d48191868586ac8926e03d_e1e7686d8cd081918ba8405517346178&account_id=personal), format 4:5, 880 × 1100 px, fenêtre de recadrage 880 × 1100 à l'origine (320, 450) sur l'original de 1365 × 2048 px. Tricorne et fifre entiers, mains visibles, couleurs naturelles ; WebP sans perte (0 pixel différent après comparaison avec le recadrage source). Original intact. Le cadrage précis reste soumis à validation par Jérôme ; aucune intégration au site, aucun changement de main ni publication.

### La formation — troisième portrait du trombinoscope, 31 décembre 2026

Jérôme précise le nom **Fabrice Sarraco**, ancien fifre ne faisant plus partie de la formation. Il accepte le choix de la sixième photographie, confirme avoir déjà obtenu l'autorisation du photographe et demande un portrait sans crédit photographique visible, excluant la canne de tambour-major. Source : [348375849_812375350604997_9125495143761569298_n.webp](https://chatgpt.com/library?file_id=libfile_fde3_f-a266ffaa21548191a4d3be1d8bc1a464_e1e7686d8cd081918ba8405517346178&account_id=personal). Copie recadrée présentée pour validation visuelle : [Fabrice_Sarraco.webp](https://chatgpt.com/library?file_id=libfile_fde3_f-f1ee315c86b481918b1d608cba1068f5_e1e7686d8cd081918ba8405517346178&account_id=personal), format 4:5, 520 × 650 px, fenêtre de recadrage 520 × 650 à l'origine (280, 165) sur l'original de 2048 × 1404 px. Tricorne complet, portrait souriant en buste, canne et signature hors cadre, aucune retouche ni modification des pixels conservés. Original intact. Cadrage précis soumis à validation par Jérôme ; aucune intégration au site ni publication.

### La formation — validation du portrait de Fabrice Sarraco

Jérôme valide explicitement le résultat recadré de Fabrice Sarraco, ancien fifre. Copie définitive de référence : [Fabrice_Sarraco.webp](https://chatgpt.com/library?file_id=libfile_fde3_f-f1ee315c86b481918b1d608cba1068f5_e1e7686d8cd081918ba8405517346178&account_id=personal). Ce portrait sera présenté dans la rubrique des anciens membres de la formation. Aucune intégration au site ni publication à ce stade.

### La formation — quatrième portrait du trombinoscope, 31 décembre 2026

Jérôme précise le nom **Florian Romero**, tambour, et valide le choix de la sixième photographie de sa série, avec recadrage en buste. Source : [DSC01886.webp](https://chatgpt.com/library?file_id=libfile_fde3_f-e0bee780bf008191a5b95dcb7389e4cc_e1e7686d8cd081918ba8405517346178&account_id=personal). Copie recadrée présentée pour validation visuelle : [Florian_Romero.webp](https://chatgpt.com/library?file_id=libfile_fde3_f-9dd2e647058881918d5d54186969991c_e1e7686d8cd081918ba8405517346178&account_id=personal), format 4:5, 1120 × 1400 px, fenêtre de recadrage 1120 × 1400 à l'origine (110, 365) sur l'original de 1365 × 2048 px. Tricorne complet, baudrier et porte-baguettes bien visibles, couleurs naturelles ; WebP sans perte (0 pixel différent après comparaison avec le recadrage source). Original intact. Cadrage précis soumis à validation par Jérôme ; aucune intégration au site ni publication.

### La formation — validation du portrait de Florian Romero

Jérôme valide explicitement le résultat recadré de Florian Romero, tambour. Copie définitive de référence : [Florian_Romero.webp](https://chatgpt.com/library?file_id=libfile_fde3_f-9dd2e647058881918d5d54186969991c_e1e7686d8cd081918ba8405517346178&account_id=personal). Le membre suivant dont les photos sont examinées est Frédéric Lyan, ancien fifre ne faisant plus partie de la formation. Aucune intégration au site ni publication à ce stade.

### La formation — validation du cinquième portrait, 31 décembre 2026

Jérôme précise le nom **Frédéric Lyan**, ancien fifre ne faisant plus partie de la formation. Les deux photos initiales sont de qualité insuffisante par rapport aux portraits déjà choisis ; Jérôme transmet une vidéo et indique que Frédéric est visible vers 5 s. Source : [20230708_184456.mp4](https://chatgpt.com/library?file_id=libfile_fde3_f-2dbcbab8131c8191ac5a2c637a6a9026_e1e7686d8cd081918ba8405517346178&account_id=personal), vidéo 1920 × 1080. Image extraite à 6,6 s et recadrée en 4:5, 584 × 730 px à l'origine (170, 0), sans retouche ni reconstruction : [Frederic_Lyan_proposition.webp](https://chatgpt.com/library?file_id=libfile_fde3_f-7a77b53909348191aa0baa639125e360_e1e7686d8cd081918ba8405517346178&account_id=personal). Jérôme valide explicitement le résultat ; cette copie est définitive pour la rubrique des anciens membres, malgré son nom de fichier provisoire. Aucune intégration au site ni publication.

### La formation — sixième portrait du trombinoscope, 31 décembre 2026

Jérôme précise le nom **Elfie Orlandini**, fifre et membre de l'orchestre de chambre. Après comparaison des photographies nº 7 et nº 12 recadrées au format 4:5 ([comparatif](https://chatgpt.com/library?file_id=libfile_fde3_f-09a0bf47732881919e728b1983b36bcb_e1e7686d8cd081918ba8405517346178&account_id=personal)), il choisit explicitement la nº 12 et demande un léger éclaircissement. Source : [DSC03084.webp](https://chatgpt.com/library?file_id=libfile_fde3_f-22026571b038819185d853619d4c0d1a_e1e7686d8cd081918ba8405517346178&account_id=personal), 2048 × 1365 px. Copie : [Elfie_Orlandini.webp](https://chatgpt.com/library?file_id=libfile_fde3_f-41f54fd16b1081919b88b8cd9b9226cf_e1e7686d8cd081918ba8405517346178&account_id=personal), 4:5, 960 × 1200 px, origine du recadrage (655, 165), correction gamma 1,17, WebP sans perte. Aucun changement de contenu ni retouche des traits du visage ; original intact. L'éclaircissement est soumis à validation visuelle ; aucune intégration au site ni publication.

### La formation — validation du portrait d'Elfie Orlandini

Jérôme valide explicitement le portrait nº 12 recadré et légèrement éclairci d'**Elfie Orlandini**, fifre et membre de l'orchestre de chambre. Copie définitive de référence : [Elfie_Orlandini.webp](https://chatgpt.com/library?file_id=libfile_fde3_f-41f54fd16b1081919b88b8cd9b9226cf_e1e7686d8cd081918ba8405517346178&account_id=personal). Aucune intégration au site ni publication à ce stade.

### La formation — septième portrait du trombinoscope, 31 décembre 2026

Jérôme précise le parcours de **David Tallent**, musicien professionnel, ancien tambour basse de la formation, aujourd'hui fifre et membre de l'orchestre de chambre. Parmi les trois photographies fournies, choix validé de la nº 2, en interprétation au fifre : [11_image.webp](https://chatgpt.com/library?file_id=libfile_fde3_f-609b50089cf881918e5e4ba38f512664_e1e7686d8cd081918ba8405517346178&account_id=personal), 2048 × 1365 px. Copie : [David_Tallent.webp](https://chatgpt.com/library?file_id=libfile_fde3_f-cf1401aa56c481919e2d5e841934ce9b_e1e7686d8cd081918ba8405517346178&account_id=personal), format 4:5, 720 × 900 px, origine du recadrage (535, 160), légère réduction de la dominante bleue de scène (gamma B 0,90, G 1,02), WebP sans perte. Tricorne et fifre entiers ; partie du pupitre conservée, aucun contenu reconstruit, original intact. Résultat soumis à validation visuelle ; aucune intégration au site ni publication.

### La formation — validation du portrait de David Tallent

Jérôme valide explicitement le résultat recadré et corrigé de **David Tallent**. Copie définitive de référence : [David_Tallent.webp](https://chatgpt.com/library?file_id=libfile_fde3_f-cf1401aa56c481919e2d5e841934ce9b_e1e7686d8cd081918ba8405517346178&account_id=personal). Mention complémentaire demandée pour sa description : **Tambour-Major de la batterie-fanfare de la bravade de Fréjus.** Il est aujourd'hui fifre et membre de l'orchestre de chambre des Fifres et Tambours du 1er Régiment de Provence, après avoir commencé comme tambour basse. Aucune intégration au site ni publication à ce stade.

### La formation — huitième portrait du trombinoscope, 31 décembre 2026

Jérôme précise le nom **Quentin Billeton**, tambour basse, et valide le choix de la deuxième photographie de la série. Source : [DSC03088.webp](https://chatgpt.com/library?file_id=libfile_fde3_f-c749c7e45bf88191af92c325b90e546a_e1e7686d8cd081918ba8405517346178&account_id=personal), 1365 × 2048 px. Copie : [Quentin_Billeton.webp](https://chatgpt.com/library?file_id=libfile_fde3_f-15beedb74f088191aabfbeedb143a927_e1e7686d8cd081918ba8405517346178&account_id=personal), format 4:5, 680 × 850 px, origine du recadrage (245, 630), tricorne complet et baudrier visible, verre hors cadre. WebP sans perte (0 pixel différent du recadrage source), original intact, aucune retouche. Résultat soumis à validation visuelle ; aucune intégration au site ni publication.

### La formation — validation du portrait de Quentin Billeton

Jérôme valide explicitement le résultat recadré de **Quentin Billeton**, tambour basse. Copie définitive de référence : [Quentin_Billeton.webp](https://chatgpt.com/library?file_id=libfile_fde3_f-15beedb74f088191aabfbeedb143a927_e1e7686d8cd081918ba8405517346178&account_id=personal). Aucune intégration au site ni publication à ce stade.

### La formation — neuvième portrait du trombinoscope, 31 décembre 2026

Jérôme précise le nom **Louis Hénon**, ancien tambour basse, ne faisant plus partie de la formation. Parmi quatre photos, choix validé de la nº 3 : [DSC01082.webp](https://chatgpt.com/library?file_id=libfile_fde3_f-f51dffa5efdc8191ac85995d2db8c2c7_e1e7686d8cd081918ba8405517346178&account_id=personal), 1365 × 2048 px. Copie : [Louis_Henon.webp](https://chatgpt.com/library?file_id=libfile_fde3_f-a3a3bf34d710819186a76c7f50494271_e1e7686d8cd081918ba8405517346178&account_id=personal), format 4:5, 720 × 900 px, origine du recadrage (200, 510), éclaircissement léger (gamma 1,13), WebP sans perte. Tricorne complet, baudrier et tenue visibles. Aucun contenu reconstruit, original intact. Résultat soumis à validation visuelle ; aucune intégration au site ni publication.

### La formation — validation du portrait de Louis Hénon

Jérôme valide explicitement le résultat recadré et légèrement éclairci de **Louis Hénon**, ancien tambour basse, ne faisant plus partie de la formation. Copie définitive de référence : [Louis_Henon.webp](https://chatgpt.com/library?file_id=libfile_fde3_f-a3a3bf34d710819186a76c7f50494271_e1e7686d8cd081918ba8405517346178&account_id=personal). Aucune intégration au site ni publication à ce stade.

### La formation — réouverture de la validation du portrait de Louis Hénon

Jérôme revient sur sa validation : la photographie paraît trop pâle et manque de contraste. Le recadrage 4:5 reste inchangé. Nouvelle correction à partir du recadrage original (gamma 1,08, contraste sigmoïdal 3 × 50 %), sans retouche des traits. [Louis_Henon.webp](https://chatgpt.com/library?file_id=libfile_fde3_f-a3a3bf34d710819186a76c7f50494271_e1e7686d8cd081918ba8405517346178&account_id=personal) : version 1, version 0 conservée dans l'historique de la Bibliothèque. Nouvelle version soumise à validation visuelle ; aucune intégration au site ni publication.

### La formation — validation définitive du portrait corrigé de Louis Hénon

Jérôme valide explicitement le portrait après correction du contraste. La version 1 de [Louis_Henon.webp](https://chatgpt.com/library?file_id=libfile_fde3_f-a3a3bf34d710819186a76c7f50494271_e1e7686d8cd081918ba8405517346178&account_id=personal) est la référence définitive pour **Louis Hénon**, ancien tambour basse ; elle remplace la version 0 précédemment approuvée. Aucune intégration au site ni publication à ce stade.

### La formation — dixième portrait du trombinoscope, 31 décembre 2026

Jérôme précise le nom **Gérard Ceppi**, fifre et vice-président de la Miougrano, et valide le choix de la première photographie : [355135671_678257651012364_3802787697430882993_n.webp](https://chatgpt.com/library?file_id=libfile_fde3_f-855cd0f28e9c8191a6cd7c18a748e4bf_e1e7686d8cd081918ba8405517346178&account_id=personal), 2048 × 1365 px. Copie : [Gerard_Ceppi.webp](https://chatgpt.com/library?file_id=libfile_fde3_f-d152f6079a308191b3ae681ad6c4081f_e1e7686d8cd081918ba8405517346178&account_id=personal), format 4:5, 840 × 1050 px, origine du recadrage (445, 30), tricorne et fifre entiers ; marge supérieure réduite par le cadrage d'origine. WebP sans perte (0 pixel différent du recadrage source), original intact, aucune retouche. Résultat soumis à validation visuelle ; aucune intégration au site ni publication.

### La formation — validation du portrait de Gérard Ceppi

Jérôme valide explicitement le résultat recadré de **Gérard Ceppi**, fifre et vice-président de la Miougrano. Copie définitive de référence : [Gerard_Ceppi.webp](https://chatgpt.com/library?file_id=libfile_fde3_f-d152f6079a308191b3ae681ad6c4081f_e1e7686d8cd081918ba8405517346178&account_id=personal). Aucune intégration au site ni publication à ce stade.

### La formation — onzième portrait du trombinoscope, 31 décembre 2026

Jérôme précise le nom **Nicole Lyan**, présidente de la Miougrano et « Drôle de dame », et valide le choix de la première photographie : [356639553_678255751012554_9113698827725578107_n.webp](https://chatgpt.com/library?file_id=libfile_fde3_f-7959ee219d788191ae9ce8d79e51b92f_e1e7686d8cd081918ba8405517346178&account_id=personal), 1133 × 2048 px. Copie : [Nicole_Lyan.webp](https://chatgpt.com/library?file_id=libfile_fde3_f-19074ff54f5881918997e33452dbbef6_e1e7686d8cd081918ba8405517346178&account_id=personal), format 4:5, 680 × 850 px, origine du recadrage (235, 33), chapeau complet et détails du corsage. WebP sans perte (0 pixel différent du recadrage source), original intact, aucune retouche. Résultat soumis à validation visuelle ; aucune intégration au site ni publication. La photo nº 2 de sa série [395428282_10231714685400250_9017329466148396312_n.webp](https://chatgpt.com/library?file_id=libfile_fde3_f-f832db71d5bc81918054eca83582b658_e1e7686d8cd081918ba8405517346178&account_id=personal) est proposée pour une éventuelle présentation collective des Drôles de dames, proposition non validée à ce stade.

### La formation — validation du portrait de Nicole Lyan

Jérôme valide explicitement le résultat recadré de **Nicole Lyan**, présidente de la Miougrano et « Drôle de dame ». Copie définitive de référence : [Nicole_Lyan.webp](https://chatgpt.com/library?file_id=libfile_fde3_f-19074ff54f5881918997e33452dbbef6_e1e7686d8cd081918ba8405517346178&account_id=personal). Aucune validation de la photographie collective proposée ni intégration au site ni publication à ce stade.

### La formation — douzième portrait du trombinoscope, 31 décembre 2026

Jérôme précise le nom **Grégory Lerda**, tambour, et valide le choix de la photo nº 6 : [DSC01564.webp](https://chatgpt.com/library?file_id=libfile_fde3_f-cd73b1b873908191a0a894ba1ebb1722_e1e7686d8cd081918ba8405517346178&account_id=personal), 1365 × 2048 px. Copie : [Gregory_Lerda.webp](https://chatgpt.com/library?file_id=libfile_fde3_f-ffed44684c6081919e36b729bce7131e_e1e7686d8cd081918ba8405517346178&account_id=personal), format 4:5, 720 × 900 px, origine du recadrage (230, 600), tricorne entier, habit gris et baudrier, décor historique. WebP sans perte (0 pixel différent du recadrage source), original intact, aucune retouche. Résultat soumis à validation visuelle ; aucune intégration au site ni publication.

### La formation — validation du portrait de Grégory Lerda

Jérôme valide explicitement le résultat recadré de **Grégory Lerda**, tambour. Copie définitive de référence : [Gregory_Lerda.webp](https://chatgpt.com/library?file_id=libfile_fde3_f-ffed44684c6081919e36b729bce7131e_e1e7686d8cd081918ba8405517346178&account_id=personal). Aucune intégration au site ni publication à ce stade.

### La formation — treizième portrait du trombinoscope, 31 décembre 2026

Jérôme précise le nom **Laurène Sarraco**, ancienne fifre, qui n'est plus membre actuellement, et accepte la proposition de recadrage de sa seule photographie disponible : [355102059_678257594345703_2812473655438537287_n.webp](https://chatgpt.com/library?file_id=libfile_fde3_f-27d8637f58f88191880b2fef3682be3f_e1e7686d8cd081918ba8405517346178&account_id=personal), 2048 × 1365 px. Copie : [Laurene_Sarraco.webp](https://chatgpt.com/library?file_id=libfile_fde3_f-bab7ce91b5588191b966d873b027d393_e1e7686d8cd081918ba8405517346178&account_id=personal), format 4:5, 960 × 1200 px, origine du recadrage (210, 65), tricorne, fifre et mains visibles en entier, visage légèrement décentré, autre musicienne exclue pour l'essentiel. WebP sans perte (0 pixel différent du recadrage source), original intact, aucune retouche. Photographie signée Dream'Shoot by Mickaël V. sur l'original. Résultat soumis à validation visuelle ; aucune intégration au site ni publication.

### La formation — validation du portrait de Laurène Sarraco

Jérôme valide explicitement le résultat recadré de **Laurène Sarraco**, ancienne fifre, qui n'est plus membre actuellement. Copie définitive de référence : [Laurene_Sarraco.webp](https://chatgpt.com/library?file_id=libfile_fde3_f-bab7ce91b5588191b966d873b027d393_e1e7686d8cd081918ba8405517346178&account_id=personal). Aucune intégration au site ni publication à ce stade.

### La formation — quatorzième portrait du trombinoscope, 31 décembre 2026

Jérôme précise le nom **Jérôme Orlandini**, directeur musical, fifre et tambour. Après comparaison des deux recadrages des photos nº 3 et nº 5, il choisit la photo nº 3 : [DSC01674.webp](https://chatgpt.com/library?file_id=libfile_fde3_f-7da5b3edca448191abba6d8823bcba50_e1e7686d8cd081918ba8405517346178&account_id=personal), 1365 × 2048 px. Copie retenue : [Jerome_Orlandini.webp](https://chatgpt.com/library?file_id=libfile_fde3_f-1bf859b840588191b7ec699f3b01a03b_e1e7686d8cd081918ba8405517346178&account_id=personal), format 4:5, 1120 × 1400 px, origine du recadrage (120, 460), tricorne entier, habit complet et baudrier. WebP sans perte (0 pixel différent du recadrage source), original intact, aucune retouche. Le portrait est retenu par Jérôme ; la formulation complémentaire « Fondateur et directeur musical » et la mention de l'orchestre de chambre ont été proposées pour la légende mais restent à valider. Aucune intégration au site ni publication.

### La formation — validation de la légende de Jérôme Orlandini

Jérôme valide explicitement la légende suivante pour son portrait déjà retenu :

**Jérôme Orlandini**  
*Fondateur et directeur musical*  
*Fifre, tambour et membre de l'orchestre de chambre*

Aucune intégration au site ni publication à ce stade.

### La formation — quinzième portrait du trombinoscope, 31 décembre 2026

Jérôme précise le nom **Patrick Roziak**, fifre, et valide le choix de la photo nº 6 : [DSC03089.webp](https://chatgpt.com/library?file_id=libfile_fde3_f-f3503d0aa6a88191ab2f2cae55735c17_e1e7686d8cd081918ba8405517346178&account_id=personal), 2048 × 1365 px. Copie : [Patrick_Roziak.webp](https://chatgpt.com/library?file_id=libfile_fde3_f-18416e0cb01c81919e5cc39544cebd6b_e1e7686d8cd081918ba8405517346178&account_id=personal), format 4:5, 1000 × 1250 px, origine du recadrage (510, 75), tricorne entier, visage de trois quarts et haut de l'uniforme. WebP sans perte (0 pixel différent du recadrage source), original intact, aucune retouche. Résultat soumis à validation visuelle ; aucune intégration au site ni publication.

### La formation — validation du portrait de Patrick Roziak

Jérôme valide explicitement le résultat recadré de **Patrick Roziak**, fifre. Copie définitive de référence : [Patrick_Roziak.webp](https://chatgpt.com/library?file_id=libfile_fde3_f-18416e0cb01c81919e5cc39544cebd6b_e1e7686d8cd081918ba8405517346178&account_id=personal). Aucune intégration au site ni publication à ce stade.

### La formation — seizième portrait du trombinoscope, 31 décembre 2026

Jérôme précise le nom **Myriam Ceppi**, fifre, et valide le choix de la photo nº 1 : [DSC00321.webp](https://chatgpt.com/library?file_id=libfile_fde3_f-36c19b8f2f84819196c0c426436746b1_e1e7686d8cd081918ba8405517346178&account_id=personal), 1365 × 2048 px. Copie : [Myriam_Ceppi.webp](https://chatgpt.com/library?file_id=libfile_fde3_f-ed783a530860819180cca1ac9fb524af_e1e7686d8cd081918ba8405517346178&account_id=personal), format 4:5, 840 × 1050 px, origine du recadrage (0, 535), tricorne, fifre et mains entiers. Léger éclaircissement global des tons moyens et sombres (gamma 1,10), sans modification du visage ou reconstruction ; WebP sans perte après traitement, original intact. Résultat soumis à validation visuelle ; aucune intégration au site ni publication.

### La formation — validation du portrait de Myriam Ceppi

Jérôme valide explicitement le résultat recadré et légèrement éclairci de **Myriam Ceppi**, fifre. Copie définitive de référence : [Myriam_Ceppi.webp](https://chatgpt.com/library?file_id=libfile_fde3_f-ed783a530860819180cca1ac9fb524af_e1e7686d8cd081918ba8405517346178&account_id=personal). Aucune intégration au site ni publication à ce stade.

### La formation — portrait d'Olivier Lyan à reprendre, 31 décembre 2026

**Olivier Lyan**, fifre et membre de l'orchestre de chambre : trois photographies examinées ([DSC00362.webp](https://chatgpt.com/library?file_id=libfile_fde3_f-c348c57b1f008191994c3405011033ee_e1e7686d8cd081918ba8405517346178&account_id=personal), [DSC01325.webp](https://chatgpt.com/library?file_id=libfile_fde3_f-ee6928c93f94819186166b8717235c15_e1e7686d8cd081918ba8405517346178&account_id=personal), [DSC02119.webp](https://chatgpt.com/library?file_id=libfile_fde3_f-0883728b17648191b2e4e263053090d8_e1e7686d8cd081918ba8405517346178&account_id=personal)). La photo nº 1 est une solution provisoire possible, mais Jérôme décide de différer la sélection afin de rechercher d'autres clichés. Aucun portrait ni recadrage validé.

### La formation — dix-septième portrait du trombinoscope, 31 décembre 2026

Jérôme précise le nom **Paul Lyan**, fifre, et valide le choix de la photo nº 1 : [DSC00322.webp](https://chatgpt.com/library?file_id=libfile_fde3_f-8fcafab81544819191900d9749671e65_e1e7686d8cd081918ba8405517346178&account_id=personal), 1365 × 2048 px. Copie : [Paul_Lyan.webp](https://chatgpt.com/library?file_id=libfile_fde3_f-ba4fa426a41c8191b4c1aff7f7e3e644_e1e7686d8cd081918ba8405517346178&account_id=personal), format 4:5, 840 × 1050 px, origine du recadrage (305, 605), tricorne, fifre et mains entiers. WebP sans perte (0 pixel différent du recadrage source), original intact, aucune retouche. Résultat soumis à validation visuelle ; aucune intégration au site ni publication.

### La formation — validation du portrait de Paul Lyan, 31 décembre 2026

Jérôme valide explicitement le portrait [Paul_Lyan.webp](https://chatgpt.com/library?file_id=libfile_fde3_f-ba4fa426a41c8191b4c1aff7f7e3e644_e1e7686d8cd081918ba8405517346178&account_id=personal) et l'intitulé **Paul Lyan — Fifre**. Aucune intégration au site ni publication à ce stade.

### La formation — dix-huitième portrait du trombinoscope, 31 décembre 2026

**Robert Brosolo**, porte-drapeau. Jérôme valide le choix de la photo nº 3 : [DSC01909.webp](https://chatgpt.com/library?file_id=libfile_fde3_f-896c6cc4f36c8191a2cc80a23a8e1d60_e1e7686d8cd081918ba8405517346178&account_id=personal), 1365 × 2048 px. Proposition recadrée : [Robert_Brosolo.webp](https://chatgpt.com/library?file_id=libfile_fde3_f-91637b0148b48191b2037cbdd68728b1_e1e7686d8cd081918ba8405517346178&account_id=personal), format 4:5, 1120 × 1400 px, origine (0, 500). Le cadrage conserve le tricorne et une portion du drapeau en diagonale ; quelques éléments du décor restent visibles. WebP sans perte (0 pixel différent du recadrage source), original intact, aucune retouche. Résultat soumis à validation visuelle ; aucune intégration au site ni publication.

### La formation — validation du portrait de Robert Brosolo, 31 décembre 2026

Jérôme valide explicitement le portrait [Robert_Brosolo.webp](https://chatgpt.com/library?file_id=libfile_fde3_f-91637b0148b48191b2037cbdd68728b1_e1e7686d8cd081918ba8405517346178&account_id=personal) et l'intitulé **Robert Brosolo — Porte-drapeau**.

### La formation — Stéphanie Tallent, 31 décembre 2026

Jérôme précise que **Stéphanie Tallent**, fifre, dirige la formation lors des prestations en tant que premier fifre, car le directeur musical n'est pas placé à l'avant. Proposition de légende : « 1er fifre — Direction de la formation lors des prestations ». L'intitulé précis et le choix de la photographie restent à valider. Aucune intégration au site ni publication à ce stade.

### La formation — dix-neuvième portrait du trombinoscope, 31 décembre 2026

**Stéphanie Tallent**, premier fifre et direction de la formation lors des prestations. Proposition à partir de la photo nº 3 : [DSC01603.webp](https://chatgpt.com/library?file_id=libfile_fde3_f-224eae62ba98819180de9299dfa8c55c_e1e7686d8cd081918ba8405517346178&account_id=personal), 1365 × 2048 px. Portrait recadré : [Stephanie_Tallent.webp](https://chatgpt.com/library?file_id=libfile_fde3_f-7dc1731d502c8191a9d39c70c777b71d_e1e7686d8cd081918ba8405517346178&account_id=personal), format 4:5, 1000 × 1250 px, origine (290, 575). Tricorne entier, sourire, drapeau et membres de la formation en arrière-plan. WebP sans perte (0 pixel différent du recadrage source), original intact, aucune retouche. Le résultat et la formulation de la légende (« 1er fifre — Direction de la formation lors des prestations ») sont soumis à approbation définitive ; aucune intégration au site ni publication.

### La formation — validation du portrait de Stéphanie Tallent, 31 décembre 2026

Jérôme valide explicitement le portrait [Stephanie_Tallent.webp](https://chatgpt.com/library?file_id=libfile_fde3_f-7dc1731d502c8191a9d39c70c777b71d_e1e7686d8cd081918ba8405517346178&account_id=personal) et sa légende définitive :

**Stéphanie Tallent**  
1er fifre  
*Direction de la formation lors des prestations*

Fin de la séance. Olivier Lyan reste en attente de nouvelles photographies. Les portraits ne sont pas encore intégrés au site ; aucune publication ni fusion.

### La formation — nouvelle comparaison du portrait de Louis Hénon, 1er janvier 2027

Jérôme a retrouvé trois photographies de Louis Hénon. Sur demande, comparaison du portrait déjà validé (version 1) avec la nouvelle photo nº 3 [475845254_922652463190187_169688865123032599_n.webp](https://chatgpt.com/library?file_id=libfile_fde3_f-7760ccca48948191a55ce3dfd6a296ab_e1e7686d8cd081918ba8405517346178&account_id=personal), recadrée en 4:5, 1040 × 1300 px, origine (0, 20) dans l'original 2048 × 1441 px, sans retouche. [Comparatif A/B](https://chatgpt.com/library?file_id=libfile_fde3_f-2caa85ad419c81918d3abbe935ec32ff_e1e7686d8cd081918ba8405517346178&account_id=personal). A : portrait validé, B : nouveau cliché avec instrument. Préférence à confirmer par Jérôme ; la version 1 validée demeure la référence tant qu'aucun remplacement n'est autorisé.

### La formation — confirmation du portrait de Louis Hénon, 1er janvier 2027

Après comparaison A/B, Jérôme confirme le choix A : [Louis_Henon.webp](https://chatgpt.com/library?file_id=libfile_fde3_f-a3a3bf34d710819186a76c7f50494271_e1e7686d8cd081918ba8405517346178&account_id=personal), version 1 déjà validée. La nouvelle photographie nº 3 n'est pas retenue pour le trombinoscope. Portrait et légende inchangés ; aucune intégration au site ni publication.

### La formation — correction du nom et nouvelle comparaison du portrait de Hédi Boulahrouf, 1er janvier 2027

Jérôme confirme l'orthographe définitive **Hédi Boulahrouf** (et non Bouhahrouf). Le fichier du portrait validé a été renommé [Hedi_Boulahrouf.webp](https://chatgpt.com/library?file_id=libfile_fde3_f-3c4914a2450c8191b7c36c7d9a8f89b9_e1e7686d8cd081918ba8405517346178&account_id=personal), même identifiant et mêmes pixels. Deux nouvelles photos ont été fournies : la première [Hédi et Christian Bonneau](https://chatgpt.com/library?file_id=libfile_fde3_f-ea32e7ebad948191b4e50b6770419e03_e1e7686d8cd081918ba8405517346178&account_id=personal) réunit Hédi et son premier professeur de tambour ; proposition d'utilisation entière pour illustrer la transmission du savoir musical, emplacement et diffusion à valider. La deuxième [nouveau portrait](https://chatgpt.com/library?file_id=libfile_fde3_f-9e0c6685071081918e7bb632bc755b10_e1e7686d8cd081918ba8405517346178&account_id=personal), 1536 × 2048 px, recadrage 600 × 750 px à l'origine (420, 0), sans retouche. [Comparatif A/B](https://chatgpt.com/library?file_id=libfile_fde3_f-acbd70df89508191a18df2c25b1aed09_e1e7686d8cd081918ba8405517346178&account_id=personal) : A, portrait validé ; B, nouvelle photo n° 2. Le choix A reste en vigueur jusqu'à décision explicite de Jérôme.

### La formation — validation du nouveau portrait de Hédi Boulahrouf, 1er janvier 2027

Jérôme choisit explicitement le portrait B, nouvelle photo nº 2, en remplacement du portrait A. La version 1 de [Hedi_Boulahrouf.webp](https://chatgpt.com/library?file_id=libfile_fde3_f-3c4914a2450c8191b7c36c7d9a8f89b9_e1e7686d8cd081918ba8405517346178&account_id=personal) est la référence définitive : 600 × 750 px, recadrage 4:5 sans retouche. La version 0 demeure conservée dans l'historique de la Bibliothèque ; légende **Hédi Boulahrouf — Tambour**. Aucune intégration au site ni publication.

### La formation — portrait de Sandy Busnel, 1er janvier 2027

Intitulé explicitement validé par Jérôme : **Sandy Busnel — Fifre**. Deux photos fournies ; proposition de retenir la photo nº 2, en situation de jeu ([DSC00703.webp](https://chatgpt.com/library?file_id=libfile_fde3_f-aa5c27ee7298819199c3346c72698e43_e1e7686d8cd081918ba8405517346178&account_id=personal)). [Portrait recadré](https://chatgpt.com/library?file_id=libfile_fde3_f-e0b3d484afe48191ba84cd4d1008aaf8_e1e7686d8cd081918ba8405517346178&account_id=personal), version 0, au format 4:5, recadrage 640 × 800 px à l'origine (280, 720) sur le fichier 1365 × 2048 px, légère correction globale de luminosité (gamma 1,10), sans modification du visage. Portrait présenté pour validation visuelle ; pas encore validé définitivement. Aucune intégration au site ni publication.

### La formation — correction des couleurs du portrait de Sandy Busnel, 1er janvier 2027

Jérôme valide explicitement le recadrage 4:5 mais demande de corriger les couleurs, jugées blanchies. [Sandy_Busnel.webp](https://chatgpt.com/library?file_id=libfile_fde3_f-e0b3d484afe48191ba84cd4d1008aaf8_e1e7686d8cd081918ba8405517346178&account_id=personal), version 1 : même recadrage depuis l'original, 640 × 800 px à l'origine (280, 720), suppression de l'éclaircissement gamma 1,10, contraste sigmoïdal 3 × 50 %, saturation +8 %, sans modification du visage. La version 0 demeure dans l'historique de la Bibliothèque. Intitulé et cadrage validés ; rendu colorimétrique de la version 1 soumis à validation. Aucune intégration ni publication.

### La formation — validation définitive du portrait de Sandy Busnel, 1er janvier 2027

Jérôme valide explicitement le rendu corrigé de la version 1 de [Sandy_Busnel.webp](https://chatgpt.com/library?file_id=libfile_fde3_f-e0b3d484afe48191ba84cd4d1008aaf8_e1e7686d8cd081918ba8405517346178&account_id=personal). Portrait, recadrage 4:5, couleurs et intitulé **Sandy Busnel — Fifre** définitivement validés. La version 1 constitue la référence pour le trombinoscope. Aucune intégration au site ni publication à ce stade.

### La formation — proposition de portrait de Julien Martel, 1er janvier 2027

Julien Martel, ancien fifre, n'est plus membre de la formation actuellement (information fournie par Jérôme). À classer parmi les anciens musiciens. Une seule [photo disponible](https://chatgpt.com/library?file_id=libfile_fde3_f-230740c1f57c8191977828899869db9a_e1e7686d8cd081918ba8405517346178&account_id=personal), portrait avec Sandy Busnel. Proposition de [Julien_Martel.webp](https://chatgpt.com/library?file_id=libfile_fde3_f-e2d729cd0f848191a52cc94224cdcd04_e1e7686d8cd081918ba8405517346178&account_id=personal), version 0, recadrage 4:5 de 520 × 650 px à l'origine (705, 15) sur l'original 1536 × 2048 px. Correction de la forte dominante bleue : gamma par canal R 1,10, G 0,94, B 0,79 ; contraste sigmoïdal 2 × 50 % ; réduction sélective de la saturation cyan/bleu jusqu'à 72 %. Aucune modification des traits ni reconstruction de l'image. Proposition d'intitulé **Julien Martel — Ancien fifre**, portrait soumis à validation. Aucune intégration ni publication.

### La formation — validation définitive du portrait de Julien Martel, 1er janvier 2027

Jérôme valide explicitement le portrait et l'intitulé. [Julien_Martel.webp](https://chatgpt.com/library?file_id=libfile_fde3_f-e2d729cd0f848191a52cc94224cdcd04_e1e7686d8cd081918ba8405517346178&account_id=personal), version 0, est la référence définitive pour la rubrique des anciens musiciens ; légende **Julien Martel — Ancien fifre**. Recadrage et correction colorimétrique validés. Aucune intégration ni publication à ce stade.

### La formation — comparaison de portraits de Virginie Bodeau, 1er janvier 2027

Virginie Bodeau — Fifre. Jérôme demande la comparaison des photos nº 3 et nº 5 (numérotation selon l'ordre d'envoi). A : [605623963_1160505052738259_2095075883112981705_n.webp](https://chatgpt.com/library?file_id=libfile_fde3_f-41147da168388191811a95d25feaafa3_e1e7686d8cd081918ba8405517346178&account_id=personal), en situation de jeu, 2048 × 1365 px, recadrage 1000 × 1250 px à l'origine (735, 100), gamma R 1,12, G 1,05, B 0,96 puis gamma global 1,10, contraste sigmoïdal 2 × 50 %. B : [742531027_1311111771010919_6404777687171007127_n.webp](https://chatgpt.com/library?file_id=libfile_fde3_f-ad292050b5288191b5932eb9f141f94e_e1e7686d8cd081918ba8405517346178&account_id=personal), portrait souriant signé Philippe Meurisse, 1536 × 2048 px, recadrage 1200 × 1500 px à l'origine (170, 260), sans correction colorimétrique ; crédit reproduit sous le portrait dans le comparatif, autorisation de diffusion à confirmer si retenu. [Comparatif A/B](https://chatgpt.com/library?file_id=libfile_fde3_f-9909d04e1e6c8191a9722aa002b47c02_e1e7686d8cd081918ba8405517346178&account_id=personal). Choix non encore validé, aucune intégration ni publication.

### La formation — choix du portrait de Virginie Bodeau, 1er janvier 2027

Jérôme choisit explicitement la photo nº 5 (B du comparatif) et demande de ne pas mentionner le photographe dans la légende publique. [Virginie_Bodeau.webp](https://chatgpt.com/library?file_id=libfile_fde3_f-04b6d3d719708191b202c567119ef35c_e1e7686d8cd081918ba8405517346178&account_id=personal), version 0, est le portrait retenu, identique au recadrage 1200 × 1500 px présenté en B, sans correction colorimétrique. Légende **Virginie Bodeau — Fifre**. Provenance conservée dans le journal ; autorisation de diffusion sans crédit apparent à confirmer avant publication. Aucune intégration ni publication à ce stade.

### La formation — autorisation de diffusion du portrait de Virginie Bodeau, 1er janvier 2027

Jérôme confirme avoir contacté Philippe Meurisse et obtenu son autorisation de diffusion de la photographie nº 5. Conformément au choix éditorial de Jérôme, la légende publique demeure **Virginie Bodeau — Fifre**, sans mention du photographe. Provenance documentée dans le journal. Portrait retenu : [Virginie_Bodeau.webp](https://chatgpt.com/library?file_id=libfile_fde3_f-04b6d3d719708191b202c567119ef35c_e1e7686d8cd081918ba8405517346178&account_id=personal), version 0. Aucune intégration ni publication à ce stade.

### La formation — comparaison de portraits de Jean-Marc Bodeau, 1er janvier 2027

Jean-Marc Bodeau — Pertuisanier. Jérôme demande la comparaison des photos nº 3 et nº 4 (numérotation selon l'ordre d'envoi). A : [764881042_1331187605670002_6822882844695724482_n.webp](https://chatgpt.com/library?file_id=libfile_fde3_f-d910e316cce08191aa3fb8f4ba2e7648_e1e7686d8cd081918ba8405517346178&account_id=personal), portrait en prestation nocturne, 2048 × 1365 px, recadrage 4:5 de 1080 × 1350 px à l'origine (480, 0), correction colorimétrique modérée (gamma R 1,06 ; G 1,07 ; B 0,94 ; contraste sigmoïdal 2 × 50 %). B : [981130020_1459910156131079_6646508888084849788_n.webp](https://chatgpt.com/library?file_id=libfile_fde3_f-1da86c3b2a008191927f6a67849338c5_e1e7686d8cd081918ba8405517346178&account_id=personal), portrait de face, 1365 × 2048 px, recadrage 4:5 de 920 × 1150 px à l'origine (160, 525), gamma global 1,30 et contraste sigmoïdal 1,8 × 50 %. Aucun changement des traits ni reconstruction des images. [Comparatif A/B](https://chatgpt.com/library?file_id=libfile_fde3_f-90173649ee988191af9702b0c0562429_e1e7686d8cd081918ba8405517346178&account_id=personal), choix en attente de validation.

Jérôme retient explicitement la photo nº 5, [DSC01833.webp](https://chatgpt.com/library?file_id=libfile_fde3_f-5ecb207cf9388191b304e531d81494c1_e1e7686d8cd081918ba8405517346178&account_id=personal), comme illustration éventuelle de la fonction de pertuisanier pour la page *Patrimoine*, notamment la partie consacrée au drapeau et à sa garde. L'emplacement et l'intégration restent à décider ; ne pas modifier la page validée sans nouvel accord. Aucune intégration ni publication à ce stade.

### La formation — troisième proposition de portrait de Jean-Marc Bodeau, 1er janvier 2027

À la demande de Jérôme, proposition C : photo nº 1, [506857959_1015463377242428_8027410081501565608_n.webp](https://chatgpt.com/library?file_id=libfile_fde3_f-fff27d831a5c819199fe389d941e0d5f_e1e7686d8cd081918ba8405517346178&account_id=personal), portrait sous une arche, pertuisane à l'épaule. Original 1365 × 2048 px, recadrage 4:5 de 1080 × 1350 px à l'origine (0, 675), sans correction colorimétrique ni retouche. [Jean_Marc_Bodeau_proposition_C.webp](https://chatgpt.com/library?file_id=libfile_fde3_f-0a1020edbd008191bc13363bb91a17c3_e1e7686d8cd081918ba8405517346178&account_id=personal). Choix entre A, B et C en attente de validation ; aucune intégration ni publication.

### La formation — choix définitif du portrait de Jean-Marc Bodeau, 1er janvier 2027

Jérôme choisit explicitement la proposition C (photo nº 1). [Jean_Marc_Bodeau.webp](https://chatgpt.com/library?file_id=libfile_fde3_f-0a1020edbd008191bc13363bb91a17c3_e1e7686d8cd081918ba8405517346178&account_id=personal), version 0, est le portrait retenu, identique au recadrage 1080 × 1350 px à l'origine (0, 675) présenté en C, sans correction colorimétrique ni retouche. Le fichier de proposition a été renommé sans changement de contenu ni d'identité. Intitulé transmis par Jérôme : **Jean-Marc Bodeau — Pertuisanier**. La photo nº 5 reste réservée comme illustration éventuelle de la fonction dans la page *Patrimoine*. Aucune intégration ni publication à ce stade.

### La formation — réexamen du portrait d'Alain Lovera, 1er janvier 2027

À la demande de Jérôme, comparaison du portrait précédemment retenu (A : [Alain_Lovera.webp](https://chatgpt.com/library?file_id=libfile_fde3_f-48c703c6d1d48191868586ac8926e03d_e1e7686d8cd081918ba8405517346178&account_id=personal), recadrage inchangé) avec deux des cinq nouvelles photographies. B : nouvelle photo nº 4 [981332983_1459910212797740_2173147829421011043_n.webp](https://chatgpt.com/library?file_id=libfile_fde3_f-f49787f34b9c819183f65edb5265839a_e1e7686d8cd081918ba8405517346178&account_id=personal), portrait souriant de profil en habit gris ; original 1365 × 2048 px, recadrage 1000 × 1250 px à l'origine (130, 490), gamma 1,18 et contraste sigmoïdal 2 × 50 %. C : nouvelle photo nº 5 [981441621_1459909682797793_1647946017252819445_n.webp](https://chatgpt.com/library?file_id=libfile_fde3_f-8384813baf6081918cc7c8b532cfafc2_e1e7686d8cd081918ba8405517346178&account_id=personal), en situation de jeu en tenue sans habit ; original 2048 × 1365 px, recadrage 960 × 1200 px à l'origine (560, 165), gamma 1,16 et contraste sigmoïdal 2 × 50 %. [Comparatif A/B/C](https://chatgpt.com/library?file_id=libfile_fde3_f-35d5e114a86c8191b414779f0bc053e8_e1e7686d8cd081918ba8405517346178&account_id=personal). Aucune retouche des traits. Le choix définitif reste à confirmer ; portrait précédent intact, intitulé inchangé, aucune intégration ni publication.

### La formation — choix du portrait initial et proposition d'éclaircissement d'Alain Lovera, 1er janvier 2027

Jérôme confirme le choix A (portrait précédemment retenu), mais le trouve un peu sombre. [Alain_Lovera_proposition_eclaircie.webp](https://chatgpt.com/library?file_id=libfile_fde3_f-158ea3a52f408191af873e455fe03711_e1e7686d8cd081918ba8405517346178&account_id=personal) : même cadrage 880 × 1100 px, correction globale gamma 1,35, contraste sigmoïdal 2,5 × 50 %, saturation 103 % ; aucun changement des traits, du cadrage ou du contenu photographique. Le portrait de référence [Alain_Lovera.webp](https://chatgpt.com/library?file_id=libfile_fde3_f-48c703c6d1d48191868586ac8926e03d_e1e7686d8cd081918ba8405517346178&account_id=personal) demeure intact en attente de validation de la correction. Aucune intégration ni publication.

### La formation — validation définitive du portrait d'Alain Lovera, 1er janvier 2027

Jérôme valide explicitement le résultat éclairci (« OK je valide »). [Alain_Lovera.webp](https://chatgpt.com/library?file_id=libfile_fde3_f-48c703c6d1d48191868586ac8926e03d_e1e7686d8cd081918ba8405517346178&account_id=personal), version 1, remplace la version 0 sans modifier son identité dans la Bibliothèque ; le contenu est identique à la proposition éclaircie validée. Cadrage 880 × 1100 px inchangé, gamma 1,35, contraste sigmoïdal 2,5 × 50 %, saturation 103 %. Intitulé : **Alain Lovera — Fifre et membre de l'orchestre de chambre**. Le portrait est définitivement validé. Aucune intégration ni publication à ce stade.

### La formation — proposition de portrait de Gérard Rajot, 1er janvier 2027

Intitulé fourni par Jérôme : **Gérard Rajot — Fifre**. Six photographies fournies, dont les n° 1 et 4, puis les n° 2 et 5, quasiment identiques. Deux portraits proposés au format 4:5 dans [Gerard_Rajot_comparatif.webp](https://chatgpt.com/library?file_id=libfile_fde3_f-b800d59208908191acece2ce09bf776a_e1e7686d8cd081918ba8405517346178&account_id=personal) :
- A : photo n° 2, [606470966_1160504979404933_2380451647976107960_n.webp](https://chatgpt.com/library?file_id=libfile_fde3_f-23d15432cbe48191bcec20ff21aea8d6_e1e7686d8cd081918ba8405517346178&account_id=personal), crop 960 × 1200 px, origine (180, 690), gamma 1,14, contraste sigmoïdal 2 × 50 %.
- B : photo n° 3, [742254067_1311111727677590_5642411333481959292_n.webp](https://chatgpt.com/library?file_id=libfile_fde3_f-c40f5f68ff4081919f09ee68c24438a6_e1e7686d8cd081918ba8405517346178&account_id=personal), crop 960 × 1200 px, origine (180, 85), couleurs d'origine. Photographe : Philippe Meurisse ; autorisation de diffusion à confirmer si cette photo est retenue.
Aucune modification des traits ni reconstruction de l'image. Préférence éditoriale pour B, A constituant une bonne alternative en habit gris. Choix de Jérôme en attente ; aucune intégration ni publication.

### La formation — validation définitive du portrait de Gérard Rajot, 1er janvier 2027

Jérôme choisit explicitement la proposition B (photo n° 3) et confirme l'autorisation de diffusion de Philippe Meurisse (« La B et autorisation aussi accordée »). Portrait définitif enregistré dans la Bibliothèque : [Gerard_Rajot.webp](https://chatgpt.com/library?file_id=libfile_fde3_f-eb2dedbad77481919c688fbc9e7fd07b_e1e7686d8cd081918ba8405517346178&account_id=personal), version 0, identique au recadrage B présenté : 960 × 1200 px, origine (180, 85), couleurs d'origine, sans retouche des traits. Intitulé : **Gérard Rajot — Fifre**. Choix et autorisation validés ; aucune intégration ni publication à ce stade.

### La formation — nouvelles propositions de portrait d'Olivier Lyan, 1er janvier 2027

Jérôme fournit trois nouveaux clichés après avoir différé le choix précédent. Intitulé inchangé : **Olivier Lyan — Fifre et membre de l'orchestre de chambre**. Comparaison 4:5 dans [Olivier_Lyan_comparatif.webp](https://chatgpt.com/library?file_id=libfile_fde3_f-5e54b7fc46e48191abc7f5cad8540043_e1e7686d8cd081918ba8405517346178&account_id=personal).
- A : nouvelle photo n° 1, [736314271_1305592818229481_5339610406245565614_n.webp](https://chatgpt.com/library?file_id=libfile_fde3_f-419a6e7435e48191ba1ed4d9df2dc06f_e1e7686d8cd081918ba8405517346178&account_id=personal), crop 800 × 1000 px, origine (650, 365), couleurs originales. Photographe : Alain Mistral ; autorisation de diffusion à confirmer si retenue. Recommandation éditoriale.
- B : nouvelle photo n° 3, [793159017_1354597313329031_7410377834918358251_n.webp](https://chatgpt.com/library?file_id=libfile_fde3_f-ba90cfdcd35081918958bc175516a4ad_e1e7686d8cd081918ba8405517346178&account_id=personal), crop 680 × 850 px, origine (855, 75), gamma 1,16 et contraste sigmoïdal 2 × 50 %.
- Nouvelle photo n° 2, [765872195_1333641022091327_3448778649198835196_n.webp](https://chatgpt.com/library?file_id=libfile_fde3_f-c171ef1014e481918c9e6d554fe3a616_e1e7686d8cd081918ba8405517346178&account_id=personal) : illustration éventuelle de l'orchestre de chambre, à soumettre à Jérôme. 
Aucune modification des traits ni reconstruction. Choix définitif en attente ; aucune intégration ni publication.

### La formation — validation définitive du portrait d'Olivier Lyan, 1er janvier 2027

Jérôme choisit explicitement A (nouvelle photo n° 1) et confirme l'autorisation de diffusion d'Alain Mistral. Portrait définitif enregistré dans la Bibliothèque : [Olivier_Lyan.webp](https://chatgpt.com/library?file_id=libfile_fde3_f-8b7b52b567348191862d65f4c59b366b_e1e7686d8cd081918ba8405517346178&account_id=personal), version 0, identique au recadrage A présenté (800 × 1000 px, origine (650, 365), couleurs originales, sans retouche des traits). Intitulé : **Olivier Lyan — Fifre et membre de l'orchestre de chambre**. Choix et autorisation validés ; l'illustration éventuelle de l'orchestre de chambre par la photo n° 2 reste une proposition. Aucune intégration ni publication à ce stade.

### La formation — proposition de portrait d'Evelyne Brosolo, 1er janvier 2027

Intitulé fourni par Jérôme : **Evelyne Brosolo — « Drôle de dame »**. Cinq photographies fournies. Comparaison de deux portraits recadrés au format 4:5 : [Evelyne_Brosolo_comparatif.webp](https://chatgpt.com/library?file_id=libfile_fde3_f-0cf6ff9799c081918185430475a7477f_e1e7686d8cd081918ba8405517346178&account_id=personal).
- A : photo n° 2, [DSC02471.webp](https://chatgpt.com/library?file_id=libfile_fde3_f-c5e5c53f551c819181f9cdfa94a535a2_e1e7686d8cd081918ba8405517346178&account_id=personal), crop 1120 × 1400 px, origine (245, 130), gamma 1,19, contraste sigmoïdal 2 × 50 %. Recommandation éditoriale.
- B : photo n° 4, [DSC02838.webp](https://chatgpt.com/library?file_id=libfile_fde3_f-5711b5df9fdc8191a5162bda81784b2f_e1e7686d8cd081918ba8405517346178&account_id=personal), crop 1088 × 1360 px, origine (665, 5), gamma 1,10, contraste sigmoïdal 1,5 × 50 %. Extrémités du chapeau légèrement coupées.
- Photo n° 5, [photo_21(1).jpg](https://chatgpt.com/library?file_id=libfile_fde3_f-1122eb38ed4c8191827aeb3514471152_e1e7686d8cd081918ba8405517346178&account_id=personal) : proposition d'illustration collective des « Drôles de dames », à valider séparément.
Aucune retouche des traits ni reconstruction. Choix définitif de Jérôme en attente ; aucune intégration ni publication.

### La formation — validation définitive du portrait d'Evelyne Brosolo, 1er janvier 2027

Jérôme valide la proposition A (photo n° 2). Portrait définitif enregistré dans la Bibliothèque : [Evelyne_Brosolo.webp](https://chatgpt.com/library?file_id=libfile_fde3_f-2c004a8467e4819193c0db83e3cb2286_e1e7686d8cd081918ba8405517346178&account_id=personal), version 0, identique au recadrage A présenté : 1120 × 1400 px, origine (245, 130), gamma 1,19, contraste sigmoïdal 2 × 50 %, sans retouche des traits. Intitulé : **Evelyne Brosolo — « Drôle de dame »**. La photographie collective n° 5 reste une proposition non validée.

Fin de la séance de sélection des portraits : 26 portraits individuels validés, dont des anciens membres, à intégrer ultérieurement au site. Aucun portrait n'a été intégré ni publié dans cette séance ; la branche main reste inchangée. À la reprise, vérifier le classement des personnes, l'exhaustivité du trombinoscope et les propositions photographiques collectives, puis soumettre la mise en page à Jérôme.

### La formation — réexamen du portrait d'Elfie Orlandini

Jérôme transmet un nouveau cliché d'Elfie Orlandini pour comparaison avec son portrait précédemment validé. Intitulé inchangé : **Elfie Orlandini — Fifre et membre de l'orchestre de chambre**. A : [Elfie_Orlandini.webp](https://chatgpt.com/library?file_id=libfile_fde3_f-41f54fd16b1081919b88b8cd9b9226cf_e1e7686d8cd081918ba8405516178&account_id=personal), portrait validé inchangé. B : [nouveau cliché](https://chatgpt.com/library?file_id=libfile_fde3_f-d4517c2107e08191975c909f075e1cae_e1e7686d8cd081918ba8405516178&account_id=personal), original 2048 × 1538 px, recadrage 4:5 de 1224 × 1530 px à l'origine (510, 0), couleurs originales, sans retouche. [Comparatif A/B](https://chatgpt.com/library?file_id=libfile_fde3_f-04f381cbfe8c819186dcff98de70f9ee_e1e7686d8cd081918ba8405516178&account_id=personal). B valorise la pratique du fifre, mais l'instrument est partiellement coupé et la netteté du visage est moindre ; préférence éditoriale pour A au format trombinoscope. Choix de Jérôme en attente ; portrait de référence intact, aucune intégration ni publication.

### La formation — confirmation du portrait d'Elfie Orlandini

Après comparaison avec le nouveau cliché, Jérôme confirme le choix A : [Elfie_Orlandini.webp](https://chatgpt.com/library?file_id=libfile_fde3_f-41f54fd16b1081919b88b8cd9b9226cf_e1e7686d8cd081918ba8405516178&account_id=personal), portrait déjà validé. Aucun changement de recadrage, de couleur ni d'intitulé. Le nouveau cliché B reste une possibilité pour une galerie, sans validation de cet usage. Aucune intégration ni publication.

### La formation — réexamen du portrait de David Tallent

Jérôme souhaite comparer un nouveau cliché avec le portrait déjà validé. A : [David_Tallent.webp](https://chatgpt.com/library?file_id=libfile_fde3_f-cf1401aa56c481919e2d5e841934ce9b_e1e7686d8cd081918ba8405516178&account_id=personal), portrait validé inchangé, en situation de jeu. B : [nouveau cliché](https://chatgpt.com/library?file_id=libfile_fde3_f-01ee3c8ad3bc81918919dcd0352c9ce5_e1e7686d8cd081918ba8405517346178&account_id=personal), original 1600 × 1200 px, proposition de recadrage de la personne au premier plan à gauche (à confirmer par Jérôme), 440 × 550 px à l'origine (290, 245). Flasque hors cadre, tricorne complet ; correction globale du contre-jour (niveaux 22 %, 100 %, gamma 1,15 ; gamma bleu 0,94 ; contraste sigmoïdal 2 × 50 % ; saturation 103 %), sans retouche des traits. [Comparatif A/B](https://chatgpt.com/library?file_id=libfile_fde3_f-d2fc12ed3a6881919036a1c48012dc17_e1e7686d8cd081918ba8405516178&account_id=personal). B présente une expression souriante, l'habit gris et un regard direct, mais souffre encore du voile du contre-jour et d'une résolution plus réduite ; préférence éditoriale pour A, en tant que portrait musical. Choix de Jérôme en attente ; légende et portrait de référence intacts ; aucune intégration ni publication.

### La formation — choix B et nouvelle correction photographique de David Tallent

Jérôme choisit explicitement B, notamment parce que David a les yeux fermés sur A, et demande d'améliorer le contre-jour et les couleurs. [David_Tallent_proposition_corrigee.webp](https://chatgpt.com/library?file_id=libfile_fde3_f-c20c1c368a3c81919e0cf8670bffeb7b_e1e7686d8cd081918ba8405516178&account_id=personal) : même recadrage 440 × 550 px à l'origine (290, 245), à partir de l'original B, correction des niveaux par canal R 30 %, G 34 %, B 39 % (blanc 100 %, gammas respectifs 1,55, 1,48, 1,40), contraste sigmoïdal 2 × 50 %, saturation 95 %, légère augmentation du contraste local (masque flou 0 × 8 + 0,18 + 0,04). Aucun changement des traits ni reconstruction ; voile résiduel et définition limitée par la source. [Comparaison des corrections](https://chatgpt.com/library?file_id=libfile_fde3_f-91de9bcd1d788191981eda31cdba7726_e1e7686d8cd081918ba8405516178&account_id=personal). Choix du cliché B validé ; nouvelle correction soumise à validation avant remplacement du fichier de référence. Intitulé inchangé, aucune intégration ni publication.

### La formation — validation définitive du nouveau portrait de David Tallent

Jérôme valide explicitement le rendu B après la nouvelle correction du contre-jour et des couleurs (« Je valide »). La référence définitive pour le trombinoscope est désormais [David_Tallent_proposition_corrigee.webp](https://chatgpt.com/library?file_id=libfile_fde3_f-c20c1c368a3c81919e0cf8670bffeb7b_e1e7686d8cd081918ba8405516178&account_id=personal), version 0, 440 × 550 px. L'ancienne copie [David_Tallent.webp](https://chatgpt.com/library?file_id=libfile_fde3_f-cf1401aa56c481919e2d5e841934ce9b_e1e7686d8cd081918ba8405516178&account_id=personal) n'a pas été remplacée dans la Bibliothèque (erreur NOT_FOUND avant invocation de l'action de remplacement) : ne pas l'utiliser comme référence actuelle, se reporter au nouveau fichier validé. Intitulé et mentions complémentaires inchangés. Toujours 26 portraits validés. Aucune intégration ni publication.

### La formation — proposition de portrait d'Antonin Tallent

Jérôme présente **Antonin Tallent — Pertuisanier**, nouvellement dans cette fonction. Deux photos comparées au format 4:5 : [comparatif A/B](https://chatgpt.com/library?file_id=libfile_fde3_f-178c632ed6508191be20d306da6f7269_e1e7686d8cd081918ba8405516178&account_id=personal). A : [photo n° 1](https://chatgpt.com/library?file_id=libfile_fde3_f-a9ce95d9a6ac8191b59765441e513e72_e1e7686d8cd081918ba8405516178&account_id=personal), portrait souriant avec pertuisane, original 1536 × 2048 px, recadrage 480 × 600 à l'origine (320, 790), gamma 1,10, contraste sigmoïdal 2 × 50 %. B : [photo n° 2](https://chatgpt.com/library?file_id=libfile_fde3_f-b4955029b0108191802b7bfff9309d12_e1e7686d8cd081918ba8405516178&account_id=personal), défilé en fonction, original 1154 × 2048 px, recadrage 400 × 500 à l'origine (610, 790), gamma 1,12. A privilégiée pour le regard direct, le sourire et la meilleure netteté ; B intéressante en contexte collectif. Aucun changement de contenu ni retouche des traits. Choix de Jérôme en attente ; vérifier les autorisations de diffusion avant intégration au site. Aucun nouveau portrait définitif ni publication à ce stade.

### La formation — validation définitive du portrait d'Antonin Tallent

Jérôme choisit explicitement A (photo n° 1) et confirme l'accord des parents pour la diffusion du portrait. [Antonin_Tallent.webp](https://chatgpt.com/library?file_id=libfile_fde3_f-102d624342248191a5fb045c8d20764b_e1e7686d8cd081918ba8405516178&account_id=personal), version 0, est le portrait définitif, identique au recadrage 480 × 600 px à l'origine (320, 790) présenté en A, avec gamma 1,10 et contraste sigmoïdal 2 × 50 %, sans retouche des traits. Intitulé : **Antonin Tallent — Pertuisanier**, à classer dans la garde du drapeau. 27 portraits individuels validés, dont 22 membres actuels et 5 anciens membres. La photo n° 2 reste une proposition d'illustration collective, non validée. Aucune intégration ni publication.

### La formation — réexamen du portrait de Robert Brosolo

Jérôme a transmis un nouveau cliché de Robert Brosolo, porte-drapeau : [source originale](https://chatgpt.com/library?file_id=libfile_fde3_f-79ed4921a9708191acc8ab5601eb8404_e1e7686d8cd081918ba8405517346178&account_id=personal), 1536 × 2048 px. [Comparatif A/B](https://chatgpt.com/library?file_id=libfile_fde3_f-2e6c824441988191b7a8af21d568155b_e1e7686d8cd081918ba8405516178&account_id=personal) : A = portrait précédemment validé [Robert_Brosolo.webp](https://chatgpt.com/library?file_id=libfile_fde3_f-91637b0148b48191b2037cbdd68728b1_e1e7686d8cd081918ba8405517346178&account_id=personal) ; B = nouveau cliché, recadrage 4:5 de 880 × 1100 px à l'origine (650, 370), sans correction colorimétrique ni retouche des traits. B recommandée pour le sourire, le regard direct, la luminosité et la présence du drapeau. Choix de Jérôme en attente : A demeure le portrait validé jusqu'à décision explicite. Aucun changement sur le site.

### La formation — validation du nouveau portrait de Robert Brosolo

Jérôme choisit explicitement B. Le nouveau portrait définitif de **Robert Brosolo — Porte-drapeau** est [Robert_Brosolo_portrait_valide.webp](https://chatgpt.com/library?file_id=libfile_fde3_f-0d620e1161cc81919c0c6bcc0d968f4b_e1e7686d8cd081918ba8405517346178&account_id=personal), version 0, recadrage 880 × 1100 px à l'origine (650, 370), identique à B du comparatif, sans correction de couleurs ni retouche des traits. Le remplacement de la version précédente dans la Bibliothèque n'a pas été possible (référence non trouvée par l'opération de remplacement) ; l'ancien fichier reste une archive et ne doit plus être utilisé comme portrait définitif. Effectif inchangé : 27 portraits validés (22 actuels et 5 anciens). Aucun changement du site, ni publication.

### La formation — proposition de portrait de Sébastien Declémenti

Jérôme précise la fonction : **Sébastien Declémenti — Tambour basse**. Six photographies fournies. [Comparatif A/B](https://chatgpt.com/library?file_id=libfile_fde3_f-51a9bf962480819182e390328fde5419_e1e7686d8cd081918ba8405517346178&account_id=personal), format 4:5 : A = [photo n° 1](https://chatgpt.com/library?file_id=libfile_fde3_f-c27854614e2881918954a47f45bd670f_e1e7686d8cd081918ba8405517346178&account_id=personal), original 1693 × 2048 px, recadrage 480 × 600 px à l'origine (835, 265), sans correction colorimétrique ; B = [photo n° 5](https://chatgpt.com/library?file_id=libfile_fde3_f-889a4b635ac88191ae422b1d01ef9fbd_e1e7686d8cd081918ba8405517346178&account_id=personal), original 2048 × 1365 px, recadrage 880 × 1100 px à l'origine (490, 90), gamma 1,13 et contraste sigmoïdal 2 × 50 %. A recommandée pour le regard direct, le sourire discret et l'uniforme. Photo n° 1 entière intéressante également comme illustration éventuelle des deux tambours basses. Aucune retouche des traits. Choix de Jérôme en attente ; aucun portrait définitif ni intégration sur le site.

### La formation — deux autres propositions pour Sébastien Declémenti

À la demande de Jérôme, [comparatif C/D](https://chatgpt.com/library?file_id=libfile_fde3_f-0d3815428dbc81919c537f364e062d8c_e1e7686d8cd081918ba8405517346178&account_id=personal) : C = [photo n° 3](https://chatgpt.com/library?file_id=libfile_fde3_f-e64960d67c148191a7e1ed2608fb1b25_e1e7686d8cd081918ba8405517346178&account_id=personal), original 2048 × 1365, recadrage 1000 × 1250 à l'origine (320, 100), gamma 1,17, contraste sigmoïdal 2 × 50 % ; D = [photo n° 4](https://chatgpt.com/library?file_id=libfile_fde3_f-240979c2bb4c8191b02526a53db78247_e1e7686d8cd081918ba8405517346178&account_id=personal), original 1365 × 2048, recadrage 1040 × 1300 à l'origine (110, 530), gamma 1,26, contraste sigmoïdal 2 × 50 %. D privilégiée parmi ces deux variantes pour la composition et l'arrière-plan. A reste une alternative de face. Choix définitif de Jérôme en attente.

### La formation — validation définitive du portrait de Sébastien Declémenti

Jérôme choisit explicitement D (photo n° 4). [Sebastien_Declementi.webp](https://chatgpt.com/library?file_id=libfile_fde3_f-01a1407776b081919a6929194a1470f7_e1e7686d8cd081918ba8405517346178&account_id=personal), version 0, portrait définitif identique à la variante D du comparatif : source DSC00834(1).webp, recadrage 1040 × 1300 à l'origine (110, 530), gamma 1,26 et contraste sigmoïdal 2 × 50 %, sans retouche des traits. Légende : **Sébastien Declémenti — Tambour basse**. Photo n° 1 entière reste une proposition d'illustration du pupitre, non validée. Total : 28 portraits individuels validés, 23 membres actuels et 5 anciens membres. Aucun changement sur le site.

### La formation — propositions de portrait pour Danièle Rajot

**Danièle Rajot — « Drôle de dame »**. [Comparatif A/B/C](https://chatgpt.com/library?file_id=libfile_fde3_f-7b2e304aeb588191a2e324ee7f0d78b8_e1e7686d8cd081918ba8405517346178&account_id=personal) au format 4:5 : A = [photo n° 1](https://chatgpt.com/library?file_id=libfile_fde3_f-0b636adf8860819195582b2df7d2996c_e1e7686d8cd081918ba8405517346178&account_id=personal) (1536 × 2048), recadrage 520 × 650 à l'origine (600, 220), gamma 1,10 ; B = [photo n° 4](https://chatgpt.com/library?file_id=libfile_fde3_f-31a19e9fd1308191bffb8ae880552c94_e1e7686d8cd081918ba8405517346178&account_id=personal) (1600 × 1200), recadrage 460 × 575 à l'origine (465, 100), couleurs d'origine ; C = [photo n° 5](https://chatgpt.com/library?file_id=libfile_fde3_f-667833d60b9481918fa192b953a64247_e1e7686d8cd081918ba8405517346178&account_id=personal) (1200 × 1600), recadrage 640 × 800 à l'origine (0, 295), couleurs d'origine. B recommandée pour le sourire, le regard et le costume. A montre le contexte du défilé ; C offre un portrait lumineux. Choix de Jérôme en attente ; aucun portrait définitivement validé pour Danièle à ce stade. Aucun changement sur le site.

### La formation — validation définitive du portrait de Danièle Rajot

Jérôme choisit explicitement B (photo n° 4). [Daniele_Rajot.webp](https://chatgpt.com/library?file_id=libfile_fde3_f-435c5c3ee69481918a42a4ea7a5b37db_e1e7686d8cd081918ba8405517346178&account_id=personal), version 0, portrait définitif identique à la variante B du comparatif : source photo_21(2).jpg, recadrage 460 × 575 à l'origine (465, 100), couleurs d'origine, sans retouche des traits. Légende : **Danièle Rajot — « Drôle de dame »**. Total : 29 portraits individuels validés, 24 membres actuels et 5 anciens membres. Aucun changement sur le site.

### La formation — propositions de portrait pour Sylvain Beaudray

**Sylvain Beaudray — Fifre et membre de l'orchestre de chambre**. [Comparatif A/B/C](https://chatgpt.com/library?file_id=libfile_fde3_f-0fbe3c35c3908191852cc5b0ae8dd46d_e1e7686d8cd081918ba8405517346178&account_id=personal) au format 4:5 : A = [photo n° 1](https://chatgpt.com/library?file_id=libfile_fde3_f-8648ac94ccb481918df491990481d5e8_e1e7686d8cd081918ba8405517346178&account_id=personal) (1365 × 2048), recadrage 600 × 750 à l'origine (400, 815) ; B = [photo n° 2](https://chatgpt.com/library?file_id=libfile_fde3_f-568aca4850808191922a8ff47c95b50e_e1e7686d8cd081918ba8405517346178&account_id=personal) (1365 × 2048), recadrage 600 × 750 à l'origine (490, 805) ; pour A et B, gamma 1,24 et contraste sigmoïdal 2 × 50 %. C = [photo n° 3](https://chatgpt.com/library?file_id=libfile_fde3_f-915119d1570c8191827731a8f2115173_e1e7686d8cd081918ba8405517346178&account_id=personal) (2048 × 1365), recadrage 480 × 600 à l'origine (690, 490), gamma 1,35 et contraste sigmoïdal 2 × 50 %. Sans retouche des traits. B recommandée pour le regard et le fifre entier en situation ; la lumière reste contrastée. [Photo n° 4](https://chatgpt.com/library?file_id=libfile_fde3_f-9566d54795148191b87890fdd7b92050_e1e7686d8cd081918ba8405517346178&account_id=personal) non proposée initialement car yeux semblant fermés. Choix de Jérôme en attente. Aucun changement sur le site.

### La formation — quatrième proposition pour Sylvain Beaudray

À la demande de Jérôme, [proposition D](https://chatgpt.com/library?file_id=libfile_fde3_f-a92570ad89a88191a6af6c3d4be3d477_e1e7686d8cd081918ba8405517346178&account_id=personal) à partir de la photo n° 4 (photo_06(1).webp, 2047 × 1106) : recadrage 760 × 950 à l'origine (390, 0), couleurs d'origine, aucune retouche des traits. Bonne netteté, fifre entier et lumière favorable ; yeux fermés et sommet du tricorne au bord du cadre dès l'original. Choix définitif en attente.

### La formation — validation définitive du portrait de Sylvain Beaudray

Jérôme choisit explicitement D (photo n° 4). [Sylvain_Beaudray.webp](https://chatgpt.com/library?file_id=libfile_fde3_f-fc71c9cca26081918a6f508f2a9d7bad_e1e7686d8cd081918ba8405517346178&account_id=personal), version 0, portrait définitif identique à la variante D : source photo_06(1).webp, recadrage 760 × 950 à l'origine (390, 0), couleurs d'origine, sans retouche des traits. Le sommet du tricorne touche le bord supérieur dans la photographie originale. Légende : **Sylvain Beaudray — Fifre et membre de l'orchestre de chambre**. Total : 30 portraits individuels validés, 25 membres actuels et 5 anciens membres. Aucun changement sur le site.

### La formation — propositions de portrait pour Frédéric Rajot

**Frédéric Rajot — Fifre**. [Comparatif A/B/C](https://chatgpt.com/library?file_id=libfile_fde3_f-1a925560fa5c8191871656c1cfaf2c83_e1e7686d8cd081918ba8405517346178&account_id=personal) au format 4:5 : A = [photo n° 1](https://chatgpt.com/library?file_id=libfile_fde3_f-8bb8d3c09d2c81918fc53c0bbc189df4_e1e7686d8cd081918ba8405517346178&account_id=personal) (2048 × 1365), recadrage 720 × 900 à l'origine (625, 385), gamma 1,13 et contraste sigmoïdal 2 × 50 % ; B = [photo n° 2](https://chatgpt.com/library?file_id=libfile_fde3_f-c5c5183ecbb481918c66dc6d25d120e4_e1e7686d8cd081918ba8405517346178&account_id=personal) (1365 × 2048), recadrage 880 × 1100 à l'origine (485, 370), gamma 1,10 et contraste sigmoïdal 2 × 50 % ; C = [photo n° 3](https://chatgpt.com/library?file_id=libfile_fde3_f-46b2cf747d4c8191b662ed003f8f4760_e1e7686d8cd081918ba8405517346178&account_id=personal) (2048 × 1365), recadrage 1000 × 1250 à l'origine (530, 0), couleurs d'origine. Sans retouche des traits. A recommandée pour le fifre entier en situation et la tenue complète ; B est une alternative avec regard vers l'objectif ; C offre un portrait de trois quarts. Choix de Jérôme en attente. Aucun changement sur le site.

### La formation — validation définitive du portrait de Frédéric Rajot

Jérôme choisit explicitement B (photo n° 2), en appréciant le clin d'œil à la transmission familiale puisque le musicien à l'arrière-plan est, selon lui, le père de Frédéric. [Frederic_Rajot.webp](https://chatgpt.com/library?file_id=libfile_fde3_f-ed07f619d9d08191a18f8a6f4e2a7d9c_e1e7686d8cd081918ba8405517346178&account_id=personal), version 0, portrait définitif identique à la variante B du comparatif : source DSC01530.webp, recadrage 880 × 1100 à l'origine (485, 370), gamma 1,10 et contraste sigmoïdal 2 × 50 %, sans retouche des traits. Légende : **Frédéric Rajot — Fifre**. Le lien familial explique le choix mais ne constitue pas un ajout validé à la légende publique. Total : 31 portraits individuels validés, 26 membres actuels et 5 anciens membres. Aucun changement sur le site.

### La formation — propositions de portrait pour Elisa Gomis

Ancienne membre, porteuse de pertuisane et fifre, selon Jérôme. Légende proposée à confirmer : **Elisa Gomis — Ancienne pertuisanière et fifre** (féminisation régulière de pertuisanier, sans attestation lexicographique spécifique retrouvée). [Comparatif A/B/C](https://chatgpt.com/library?file_id=libfile_fde3_f-a21708ca02c48191936d04121090e555_e1e7686d8cd081918ba8405517346178&account_id=personal) au format 4:5 : A = [photo n° 1](https://chatgpt.com/library?file_id=libfile_fde3_f-b2f0933df58881918e28ea34ef6b6802_e1e7686d8cd081918ba8405517346178&account_id=personal) (871 × 720), recadrage 576 × 720 à l'origine (105, 0), couleurs d'origine ; B = [photo n° 2](https://chatgpt.com/library?file_id=libfile_fde3_f-06b0cecc07208191ad34c665d24c065e_e1e7686d8cd081918ba8405517346178&account_id=personal) (2048 × 1365), recadrage 800 × 1000 à l'origine (1000, 55), gamma 1,12 et contraste sigmoïdal 2 × 50 %, original signé Dream'Shoot by Mickaël V., autorisation à confirmer si retenue ; C = [photo n° 3](https://chatgpt.com/library?file_id=libfile_fde3_f-9189e536125c81918004f0bdb319f4a3_e1e7686d8cd081918ba8405517346178&account_id=personal) (898 × 2048), recadrage 520 × 650 à l'origine (145, 625), gamma 1,08 et contraste sigmoïdal 2 × 50 %. Sans retouche des traits. C recommandée pour le regard et le portrait de trois quarts ; la résolution est modeste et le tricorne proche du bord droit. Choix de Jérôme en attente. Aucun changement sur le site.

### La formation — validation définitive du portrait d'Elisa Gomis

Jérôme choisit explicitement A (photo n° 1), pour sa meilleure résolution et sa netteté. [Elisa_Gomis.webp](https://chatgpt.com/library?file_id=libfile_fde3_f-40837acde0988191aae250c1807a7d93_e1e7686d8cd081918ba8405517346178&account_id=personal), version 0, portrait définitif identique à la variante A du comparatif : source 117444728_10219587684136038_6014235634259697567_n.webp, recadrage 576 × 720 à l'origine (105, 0), couleurs d'origine, sans retouche des traits. Légende publique définitive explicitement demandée : **Elisa Gomis — Ancienne pertuisanière**, sans mention du fifre. À classer parmi les anciens membres. Total : 32 portraits individuels validés, 26 membres actuels et 6 anciens membres. Aucun changement sur le site.

### La formation — propositions de portrait pour Guillaume Lovera

**Guillaume Lovera — Ancien tambour**, ancien membre (ne fait plus partie de la formation selon Jérôme). [Comparatif A/B/C/D](https://chatgpt.com/library?file_id=libfile_fde3_f-453e41c80ae481919ca61d0990aeaf65_e1e7686d8cd081918ba8405517346178&account_id=personal) au format 4:5 : A = [photo n° 1](https://chatgpt.com/library?file_id=libfile_fde3_f-30ed07d2dbb881919e5d23e7b7b2d247_e1e7686d8cd081918ba8405517346178&account_id=personal) (2048 × 1704), recadrage 600 × 750 à l'origine (590, 145), gamma 1,32, contraste sigmoïdal 2 × 50 % ; B = [photo n° 2](https://chatgpt.com/library?file_id=libfile_fde3_f-ca8e2a608a388191bc23e7990d681515_e1e7686d8cd081918ba8405517346178&account_id=personal) (2048 × 1718), recadrage 640 × 800 à l'origine (655, 0), gamma 1,18 et contraste sigmoïdal 2 × 50 % ; C = [photo n° 3](https://chatgpt.com/library?file_id=libfile_fde3_f-1122323442e081919c7bff9bdb17f54e_e1e7686d8cd081918ba8405517346178&account_id=personal) (1349 × 2048), recadrage 880 × 1100 à l'origine (210, 80) ; D = [photo n° 4](https://chatgpt.com/library?file_id=libfile_fde3_f-5f4e423881f88191838aa08a5bbc7265_e1e7686d8cd081918ba8405517346178&account_id=personal) (1242 × 2048), recadrage 820 × 1025 à l'origine (130, 200). C et D conservent leurs couleurs d'origine. Sans retouche des traits. C recommandée pour le regard direct, le sourire et le centrage, avec réserve sur les reflets du flash dans les yeux ; D bonne alternative. Choix de Jérôme en attente. Aucun changement sur le site.

### La formation — validation définitive du portrait de Guillaume Lovera

Jérôme choisit explicitement D (photo n° 4). [Guillaume_Lovera.webp](https://chatgpt.com/library?file_id=libfile_fde3_f-d65e142c4be88191b8d838b72c61ede0_e1e7686d8cd081918ba8405517346178&account_id=personal), version 0, portrait définitif identique à la variante D du comparatif : source P1080103.webp, recadrage 820 × 1025 à l'origine (130, 200), couleurs d'origine, sans retouche des traits. Légende publique : **Guillaume Lovera — Ancien tambour**. À classer parmi les anciens membres. Total : 33 portraits individuels validés, 26 membres actuels et 7 anciens membres. Aucun changement sur le site.

### La formation — proposition de portrait de Nicolas Roméo

Nicolas Roméo — Ancien fifre. Jérôme fournit une photo et indique une séquence de vidéo autour de 9 secondes. [Comparatif A/B](https://chatgpt.com/library?file_id=libfile_fde3_f-d29f51e829f08191afcaed5c1a1dd1a7_e1e7686d8cd081918ba8405517346178&account_id=personal), version 0. A : [P1080075 - Copie.webp](https://chatgpt.com/library?file_id=libfile_fde3_f-e6459bd2cc1881919aea51bb5c486586_e1e7686d8cd081918ba8405517346178&account_id=personal), source 323 × 921, recadrage 320 × 400 à l'origine (0, 52). B : arrêt sur image à 10,0 s de [20230708_184456(1).mp4](https://chatgpt.com/library?file_id=libfile_fde3_f-fa3d1b2cdf408191803fc27a5152e706_e1e7686d8cd081918ba8405517346178&account_id=personal), image 1920 × 1080, recadrage 600 × 750 à l'origine (310, 60). Les deux variantes sont au format 4:5, sans modification des couleurs ni des traits. B recommandée pour sa définition et sa lumière. Choix de Jérôme en attente. Aucun changement sur le site.

### La formation — choix B et correction colorimétrique proposée pour Nicolas Roméo

Jérôme choisit la variante B (arrêt sur image à 10 s) et demande de corriger les couleurs un peu pâles et jaunâtres. [Nicolas_Romeo_proposition_corrigee.webp](https://chatgpt.com/library?file_id=libfile_fde3_f-f5125e1f61848191b5a5148769801af5_e1e7686d8cd081918ba8405517346178&account_id=personal), version 0 : même recadrage 600 × 750, gains R 0,96, G 0,985 et B 1,035, contraste sigmoïdal 3,2 × 50 %, saturation 103 %. Aucun changement des traits. Légende proposée : **Nicolas Roméo — Ancien fifre**. Validation finale des couleurs en attente. Aucun changement sur le site.

### La formation — validation définitive du portrait de Nicolas Roméo

Jérôme valide explicitement la version B corrigée (« Oui je valide »). [Nicolas_Romeo.webp](https://chatgpt.com/library?file_id=libfile_fde3_f-f5125e1f61848191b5a5148769801af5_e1e7686d8cd081918ba8405517346178&account_id=personal), version 0, fichier de la proposition corrigée renommé sans modification du contenu. Arrêt sur image à 10 s, recadrage 600 × 750 et correction colorimétrique décrite ci-dessus. Légende publique : **Nicolas Roméo — Ancien fifre**. À classer parmi les anciens membres. Total : 34 portraits individuels validés, 26 membres actuels et 8 anciens membres. Aucun changement sur le site.

### La formation — proposition de portrait de Florent Girard

Florent Girard — Tambour basse, nouveau membre. Jérôme fournit dix photographies de son mariage civil le 4 décembre 2026 à Roquebrune-sur-Argens, durant lequel Florent a choisi de porter la tenue du régiment. [Comparatif A/B](https://chatgpt.com/library?file_id=libfile_fde3_f-9bf974999ef88191a31a31a6ca5add59_e1e7686d8cd081918ba8405517346178&account_id=personal), version 0 : A, [photo n° 3](https://chatgpt.com/library?file_id=libfile_fde3_f-f0c604647e348191af1d7dd61510659d_e1e7686d8cd081918ba8405517346178&account_id=personal), recadrage 536 × 670 à l'origine (284, 145) ; B, [photo n° 9](https://chatgpt.com/library?file_id=libfile_fde3_f-312b903607fc819186aeda433561b118_e1e7686d8cd081918ba8405517346178&account_id=personal), recadrage 536 × 670 à l'origine (296, 125). Sources 1536 × 2048. Recadrages individuels 4:5, sans modification des couleurs ou des traits. A recommandée pour son sourire franc ; B alternative au regard plus ouvert et à l'expression plus posée. Légende publique proposée : **Florent Girard — Tambour basse**. Choix de Jérôme en attente. Aucun changement sur le site.

### La formation — validation définitive du portrait de Florent Girard

Jérôme choisit explicitement B (photo n° 9). [Florent_Girard.webp](https://chatgpt.com/library?file_id=libfile_fde3_f-70d6556869ac81918af520103bd465e4_e1e7686d8cd081918ba8405517346178&account_id=personal), version 0, portrait définitif identique à la variante B du comparatif : source 20261204_111707.webp, recadrage 536 × 670 à l'origine (296, 125), couleurs d'origine, sans retouche des traits. Légende publique : **Florent Girard — Tambour basse**. À classer parmi les membres actuels. Total : 35 portraits individuels validés, 27 membres actuels et 8 anciens membres. Aucun changement sur le site.

### La formation — mise au point des effectifs et portrait d'Isabelle Garrabé (1er janvier 2027)

Jérôme précise qu'il se compte parmi les cinq tambours (son rôle le plus fréquent en défilé), tout en conservant sa légende polyvalente déjà validée. Les portraits des membres actuels restant à compléter sont : Emma Franchino (fifre), Julien Ferrari (tambour), Melvin Gallois (tambour basse) et Isabelle Garrabé (« Drôle de dame »). Ainsi, les 31 membres hors enfants se répartissent bien en 15 fifres, 5 tambours, 4 tambours basses, 3 membres de la garde du drapeau et 4 Drôles de dames, sans double comptage.

Isabelle Garrabé : les deux fichiers fournis présentent la même prise de vue ; source de travail [DSC01929.webp](https://chatgpt.com/library?file_id=libfile_fde3_f-2869da08028c819181895cc9258501e6_e1e7686d8cd081918ba8405517346178&account_id=personal), 2048 × 1365, fichier légèrement plus volumineux que l'autre exemplaire. [Comparatif A/B](https://chatgpt.com/library?file_id=libfile_fde3_f-32dc434286648191af5ece8e5da38a2f_e1e7686d8cd081918ba8405517346178&account_id=personal), version 0 : A, 1040 × 1300 à l'origine (55, 65), chapeau entier ; B, 864 × 1080 à l'origine (235, 285), cadrage rapproché du visage, bord gauche du chapeau coupé. Les deux cadrages 4:5 ont reçu un léger éclaircissement (gamma 1,13, contraste sigmoïdal 2 × 50 %), sans retouche des traits. Légende publique proposée : **Isabelle Garrabé — « Drôle de dame »**. Choix de Jérôme en attente. Aucun changement sur le site.

### La formation — validation définitive du portrait d'Isabelle Garrabé

Jérôme valide explicitement le portrait B. [Isabelle_Garrabe.webp](https://chatgpt.com/library?file_id=libfile_fde3_f-93f9223239c48191ac57a816523f5cd8_e1e7686d8cd081918ba8405517346178&account_id=personal), version 0, identique à la variante B du comparatif : source DSC01929.webp, recadrage 864 × 1080 à l'origine (235, 285), gamma 1,13 et contraste sigmoïdal 2 × 50 %, sans retouche des traits. Légende publique : **Isabelle Garrabé — « Drôle de dame »**. Les quatre Drôles de dames disposent désormais d'un portrait validé. Total : 36 portraits individuels validés, 28 membres actuels et 8 anciens. Restent Emma Franchino, Julien Ferrari et Melvin Gallois parmi les membres actuels. Aucun changement sur le site.

### La formation — pause et reprise des portraits (1er janvier 2027)

Jérôme précise qu'Emma (nom écrit « Franquino » dans son dernier message, « Franchino » précédemment : orthographe à confirmer à la reprise), fifre, n'a pas encore effectué de prestation en tenue du 1er Régiment de Provence. Elle fait également partie de la batterie-fanfare : une photographie en tenue de grenadier de la batterie-fanfare ou en civil pourra être retenue provisoirement. Pour Julien Ferrari (tambour) et Melvin Gallois (tambour basse), Jérôme cherchera en priorité des photographies en tenue du régiment ; à défaut, des portraits en civil permettront d'amorcer la construction de la page. Ces trois portraits sont à fournir et à valider à la reprise ; ils pourront être remplacés ultérieurement avec son accord. Ne pas simuler une tenue du régiment. Les 36 portraits déjà validés restent inchangés (28 membres actuels sur 31 et 8 anciens). Aucun changement ni publication du site.

### La formation — nouvelle proposition de portrait d'Antonin Tallent (1er janvier 2027)

Jérôme fournit une nouvelle photographie en défilé à la Fête des bergers d'Istres, le 29 novembre 2026 (signature d'origine « J.c PIMOR »), et confirme avoir obtenu l'accord du photographe. [IMG-20261203-WA0003.webp](https://chatgpt.com/library?file_id=libfile_fde3_f-ac42b9d0166c8191803263219f8f50b8_e1e7686d8cd081918ba8405517346178&account_id=personal), 1068 × 1600. [Comparatif A/B/C](https://chatgpt.com/library?file_id=libfile_fde3_f-f549e41358dc8191ae59d75887b9faa7_e1e7686d8cd081918ba8405517346178&account_id=personal), version 0 : A, portrait déjà validé [Antonin_Tallent.webp](https://chatgpt.com/library?file_id=libfile_fde3_f-102d624342248191a5fb045c8d20764b_e1e7686d8cd081918ba8405517346178&account_id=personal) ; B, nouveau recadrage 432 × 540 à l'origine (316, 253), portrait rapproché en situation ; C, 640 × 800 à l'origine (214, 25), montre la tête de la pertuisane. Nouveaux cadrages 4:5 sans correction des couleurs ni retouche des traits. Les mentions figurant au bas de l'original sont hors cadrage, provenance conservée et crédit à préciser avant diffusion. Recommandation B pour le trombinoscope, original entier intéressant comme illustration éventuelle de la garde. Le portrait A et la légende **Antonin Tallent — Pertuisanier** restent validés, inchangés jusqu'au choix explicite de Jérôme. Aucun changement sur le site.

### La formation — validation du nouveau portrait d'Antonin Tallent

Jérôme choisit explicitement B. Le portrait définitif [Antonin_Tallent.webp](https://chatgpt.com/library?file_id=libfile_fde3_f-102d624342248191a5fb045c8d20764b_e1e7686d8cd081918ba8405517346178&account_id=personal) passe en version 1 (version 0 conservée dans l'historique). Nouveau fichier identique à B : source IMG-20261203-WA0003.webp, recadrage 432 × 540 à l'origine (316, 253), sans modification des couleurs ni des traits. Légende publique inchangée : **Antonin Tallent — Pertuisanier**. Autorisation du photographe confirmée par Jérôme ; crédit à préciser avant diffusion. L'original entier reste une proposition d'illustration de la garde, pas une illustration validée pour cet usage. Aucun changement dans le nombre de portraits validés (36, dont 28 actuels et 8 anciens) ni sur le site.

### La formation — proposition de portrait de Melvin Gallois

Jérôme fournit une photo de Melvin Gallois en tenue. Source [20261212_142155.webp](https://chatgpt.com/library?file_id=libfile_fde3_f-26738b1fd5e88191bb566aff851a08f8_e1e7686d8cd081918ba8405517346178&account_id=personal), 1536 × 2048. [Melvin_Gallois_proposition.webp](https://chatgpt.com/library?file_id=libfile_fde3_f-9af4f4db845c81918fb1c723ad1807a2_e1e7686d8cd081918ba8405517346178&account_id=personal), version 0, recadrage 720 × 900 à l'origine (414, 185), cadrage 4:5 en buste, tricorne entier, sans changement des couleurs ni retouche des traits. Légende publique proposée : **Melvin Gallois — Tambour basse**. Validation du recadrage en attente ; aucun changement sur le site.

### La formation — validation définitive du portrait de Melvin Gallois

Jérôme valide explicitement le recadrage proposé. [Melvin_Gallois.webp](https://chatgpt.com/library?file_id=libfile_fde3_f-9af4f4db845c81918fb1c723ad1807a2_e1e7686d8cd081918ba8405517346178&account_id=personal), version 0, renommé sans changement de contenu : source 20261212_142155.webp, recadrage 720 × 900 à l'origine (414, 185), couleurs d'origine et traits inchangés. Légende publique : **Melvin Gallois — Tambour basse**. Le pupitre des quatre tambours basses est complet. Total : 37 portraits validés (29 membres actuels sur 31 et 8 anciens). Restent Emma et Julien Ferrari parmi les membres actuels. Aucun changement sur le site.

### La formation — propositions de portrait provisoire de Julien Ferrari

Jérôme fournit quatre photographies de Julien Ferrari en tenue de grenadier de la batterie-fanfare de la Bravade de Fréjus, en attendant une photographie en tenue du Régiment de Provence. Portrait provisoire seulement, sans transformation de la tenue. Légende publique proposée : **Julien Ferrari — Tambour**.

- A : [DSC05896.webp](https://chatgpt.com/library?file_id=libfile_fde3_f-5a71c826c8048191ad38485d822cc4cd_e1e7686d8cd081918ba8405517346178&account_id=personal), 2048 × 1365 ; recadrage 4:5 760 × 950, origine (280, 120), sans retouche.
- B : [DSC07419.webp](https://chatgpt.com/library?file_id=libfile_fde3_f-b4905b6856848191b7d0f44b7a7b6641_e1e7686d8cd081918ba8405517346178&account_id=personal), 2048 × 1365 ; recadrage 4:5 840 × 1050, origine (340, 250), sans retouche.
- C : [DSC07421.webp](https://chatgpt.com/library?file_id=libfile_fde3_f-605fb8a6bde0819196ea89347ec7bea5_e1e7686d8cd081918ba8405517346178&account_id=personal), 1365 × 2048 ; recadrage 4:5 800 × 1000, origine (370, 580), gamma 1,16 pour éclaircir.
- D : [FB_IMG_1682845470671.jpg](https://chatgpt.com/library?file_id=libfile_fde3_f-7983a8ed8d888191a62ccae903b15afb_e1e7686d8cd081918ba8405517346178&account_id=personal), 720 × 960 ; recadrage 4:5 400 × 500, origine (180, 100), sans retouche.

[Julien_Ferrari_comparatif.webp](https://chatgpt.com/library?file_id=libfile_fde3_f-576fb53fd3808191ac70af16940135a7_e1e7686d8cd081918ba8405517346178&account_id=personal), version 0. Préférence éditoriale pour B (portrait isolé, visage bien visible ; bonnet de grenadier coupé dès la photographie originale). Choix et validation de Jérôme en attente. Aucun changement sur le site.

### La formation — validation du portrait provisoire de Julien Ferrari

Jérôme choisit explicitement B (« OK pour la B »). [Julien_Ferrari.webp](https://chatgpt.com/library?file_id=libfile_fde3_f-981a7bee37e4819181f45cc11bc581ff_e1e7686d8cd081918ba8405517346178&account_id=personal), version 0, portrait provisoire validé : source DSC07419.webp, recadrage 840 × 1050 à l'origine (340, 250), sans retouche des couleurs ni des traits. Légende publique : **Julien Ferrari — Tambour**. Le portrait en tenue de grenadier sera remplacé, après validation de Jérôme, par une photographie en tenue du Régiment de Provence dès qu'elle sera disponible. Le pupitre des cinq tambours est complet pour la construction de la page. Total : 38 portraits validés (30 membres actuels sur 31, dont Julien à titre provisoire, et 8 anciens). Reste Emma, fifre. Aucun changement sur le site.

### La formation — propositions de portrait provisoire d'Emma Franchino

Orthographe confirmée par Jérôme : Emma Franchino. Dernière membre actuelle dont le portrait est à valider. Elle n'a pas encore effectué de prestation en tenue du Régiment de Provence ; les trois photos fournies montrent la tenue de grenadier de la batterie-fanfare de la Bravade de Fréjus. Légende publique proposée : **Emma Franchino — Fifre**. Aucun changement de tenue ni des traits.

- A : [20230429_100752.webp](https://chatgpt.com/library?file_id=libfile_fde3_f-7bcc8a61625c81918337a13dc4e1bb7e_e1e7686d8cd081918ba8405517346178&account_id=personal), 881 × 2047 ; recadrage 600 × 750 à l'origine (140, 0), sans retouche.
- B : [DSC05306.webp](https://chatgpt.com/library?file_id=libfile_fde3_f-9ee69f96b6508191884ffe552cdeae90_e1e7686d8cd081918ba8405517346178&account_id=personal), 2048 × 1365 ; recadrage 840 × 1050 à l'origine (1120, 260), correction légère de l'exposition et de la dominante froide (gamma R 1,40, G 1,32, B 1,23 ; contraste sigmoïdal 2×50 %).
- C : [DSC07392.webp](https://chatgpt.com/library?file_id=libfile_fde3_f-d71cc302a13c8191964b7fb7d59cf2f3_e1e7686d8cd081918ba8405517346178&account_id=personal), 2048 × 1365 ; recadrage 880 × 1100 à l'origine (620, 240), sans retouche.

[Emma_Franchino_comparatif.webp](https://chatgpt.com/library?file_id=libfile_fde3_f-c908c2663c148191a41cc69ded89eff9_e1e7686d8cd081918ba8405517346178&account_id=personal), version 0. Préférence éditoriale pour A : sourire, regard face à l'objectif, bonnet de grenadier porté à la main. Portrait provisoire à remplacer après validation quand une photo en tenue du Régiment sera disponible. Choix de Jérôme en attente ; aucun changement sur le site.

### La formation — validation du portrait provisoire d'Emma Franchino et fin de la collecte des portraits

Jérôme choisit explicitement A (« OK pour la A »). [Emma_Franchino.webp](https://chatgpt.com/library?file_id=libfile_fde3_f-380e7fc3a78481919523237836bf3203_e1e7686d8cd081918ba8405517346178&account_id=personal), version 0, portrait provisoire validé : source 20230429_100752.webp, recadrage 600 × 750 à l'origine (140, 0), sans retouche des couleurs ni des traits. Légende publique : **Emma Franchino — Fifre**. Le portrait en tenue de grenadier sera remplacé, après validation de Jérôme, lorsqu'une photographie en tenue du Régiment de Provence sera disponible.

La collecte des portraits individuels est terminée : 39 portraits validés (31 membres actuels et 8 anciens), dont 2 provisoires (Julien Ferrari et Emma Franchino). Répartition actuelle : 15 fifres, 5 tambours (Jérôme compté dans ce pupitre), 4 tambours basses, 1 porte-drapeau, 2 pertuisaniers et 4 Drôles de dames. Étape suivante : conception et construction de la page « La formation », avec la maquette et l'organisation du trombinoscope soumises à Jérôme. Aucun changement sur le site.

### La formation — nouvelles photographies collectives des « Drôles de dames »

Jérôme transmet deux photos complémentaires des quatre accompagnatrices. [DSC03024(1).webp](https://chatgpt.com/library?file_id=libfile_fde3_f-155e01b555f481919f677bc061089e20_e1e7686d8cd081918ba8405517346178&account_id=personal), 2048 × 1365, est un doublon strictement identique (SHA-256 vérifié) de DSC03024.webp, photographie n° 15 déjà validée pour le chapitre 02. Conserver la référence validée. [DSC03060.webp](https://chatgpt.com/library?file_id=libfile_fde3_f-2f5754e79380819187898b249830ab39_e1e7686d8cd081918ba8405517346178&account_id=personal), 2048 × 1365 : quatre accompagnatrices en défilé avec le drapeau et des musiciens ; candidate de réserve, arrière-plan de véhicules et lumière plus sombre. Préférence éditoriale pour la photo déjà validée (tenues visibles en pied, public et ambiance du défilé). Aucun remplacement ni nouvel usage validé ; aucune modification du site.

### La formation — complément de la photothèque des enfants et des « Drôles de dames »

Jérôme poursuit sa collecte d'illustrations avant de reprendre la conception de la page. Les dix photos d'enfants transmises sont distinctes entre elles et de la photo collective n° 17 déjà validée ([image_05.webp](https://chatgpt.com/library?file_id=libfile_fde3_f-c66b8a7c71fc8191a28ce6946c170257_e1e7686d8cd081918ba8405517346178&account_id=personal)), y compris image_05(1).webp malgré le nom proche. La référence validée reste inchangée.

Candidats reçus, dans l'ordre d'envoi :
1. [293132607_440200411447416_1189975941233321475_n.webp](https://chatgpt.com/library?file_id=libfile_fde3_f-62bf459a495c819187bb8b80c7ef9902_e1e7686d8cd081918ba8405517346178&account_id=personal) — groupe sous la voûte de pierre, adultes, enfants et drapeau ; préférence éditoriale.
2. [743034617_1311111657677597_5480120972156086664_n.webp](https://chatgpt.com/library?file_id=libfile_fde3_f-d1094d92d89c81919cedc6cf2a3e2b40_e1e7686d8cd081918ba8405517346178&account_id=personal) — deux enfants souriants, crédit Philippe Meurisse ; préférence éditoriale.
3. [DSC01287.webp](https://chatgpt.com/library?file_id=libfile_fde3_f-df263a90998c81919900248f45c1c2e6_e1e7686d8cd081918ba8405517346178&account_id=personal)
4. [DSC01297.webp](https://chatgpt.com/library?file_id=libfile_fde3_f-99fd8eef74fc819192561fa4c8eb4a98_e1e7686d8cd081918ba8405517346178&account_id=personal)
5. [DSC01411.webp](https://chatgpt.com/library?file_id=libfile_fde3_f-aa69007a2a888191a7b5f43ca3da23c3_e1e7686d8cd081918ba8405517346178&account_id=personal)
6. [DSC01425.webp](https://chatgpt.com/library?file_id=libfile_fde3_f-230c2c58cb2c8191864f4e77d7b58099_e1e7686d8cd081918ba8405517346178&account_id=personal)
7. [DSC01428.webp](https://chatgpt.com/library?file_id=libfile_fde3_f-8195faa186fc8191b68a735a963dbb17_e1e7686d8cd081918ba8405517346178&account_id=personal)
8. [DSC01903.webp](https://chatgpt.com/library?file_id=libfile_fde3_f-7aa86a257098819182f5f90279056c55_e1e7686d8cd081918ba8405517346178&account_id=personal)
9. [image_05(1).webp](https://chatgpt.com/library?file_id=libfile_fde3_f-ef91db53fd6c81919096c6bcb5d7a5ab_e1e7686d8cd081918ba8405517346178&account_id=personal)
10. [IMG-20261203-WA0004.webp](https://chatgpt.com/library?file_id=libfile_fde3_f-28f0f3bb9fa081919581c2fa1390908e_e1e7686d8cd081918ba8405517346178&account_id=personal) — enfant en défilé devant le drapeau, Fête des bergers à Istres, 29/11/2026, crédit J. C. Pimor ; réserve de choix.

Deux autres photos des quatre Drôles de dames ont également été retransmises. Contrôle SHA-256 : [740406972_1309706907818072_720178304856244698_n(1).webp](https://chatgpt.com/library?file_id=libfile_fde3_f-d8802b4fe0a48191a75129ab07aaaaf1_e1e7686d8cd081918ba8405517346178&account_id=personal) est identique à [740406972_1309706907818072_720178304856244698_n.webp](https://chatgpt.com/library?file_id=libfile_fde3_f-a72ba8210c708191bc308dd2258c9bbd_e1e7686d8cd081918ba8405517346178&account_id=personal), et [742362302_1311992194256210_7525769159015986302_n(1).webp](https://chatgpt.com/library?file_id=libfile_fde3_f-ec000b2ea0748191ade32a13f44f7c30_e1e7686d8cd081918ba8405517346178&account_id=personal) à [742362302_1311992194256210_7525769159015986302_n.webp](https://chatgpt.com/library?file_id=libfile_fde3_f-db01c3feaa1c81919baea53947162f04_e1e7686d8cd081918ba8405517346178&account_id=personal). Utiliser de préférence les originaux sans suffixe (1). Avec DSC03024.webp et DSC03060.webp, quatre vues collectives distinctes repérées. Préférence éditoriale pour la seconde des deux vues ensoleillées (Philippe Meurisse) : les quatre dames visibles en pied, très bonne lumière et costumes mis en valeur. L'image n° 15 déjà validée n'est pas remplacée à ce stade.

Toutes ces nouvelles propositions sont à soumettre à Jérôme. Confirmer les autorisations de publication des photographes et des représentants légaux des mineurs pour les clichés retenus, conserver les crédits. Aucune modification du site ni de ses textes et illustrations validés.

### La formation — accord provisoire sur la présélection des illustrations (1er janvier 2027)

Jérôme confirme : « Pour l'instant je valide l'ensemble de tes choix. J'ai encore quelques photos à t'envoyer. » Présélection approuvée à ce stade : pour les Drôles de dames, 742362302_1311992194256210_7525769159015986302_n.webp (Philippe Meurisse) comme candidate principale ; pour les enfants, les photos n° 1 et 2 de la liste ci-dessus, et la n° 10 (Istres) en complément. Les illustrations précédemment validées restent conservées. Emplacements et éventuels remplacements définitifs à arrêter lors de la maquette avec Jérôme. Collecte encore en cours ; ne pas engager la construction de la page à ce stade.

### La formation — photographie de la préparation de la première prestation

Jérôme transmet [image_104.webp](https://chatgpt.com/library?file_id=libfile_fde3_f-01877b9f4ed08191a7e5b0eaec3e34fb_e1e7686d8cd081918ba8405517346178&account_id=personal) : selon son identification, Paul Lyan essayant le drapeau sur le mât qu'il a fabriqué. Photographie documentaire des préparatifs, proposée en complément du chapitre 01, dans « Une aventure collective », en transition vers « Les premiers pas ». Proposition de légende : « Paul Lyan procède aux premiers essais du drapeau sur le mât qu'il a lui-même fabriqué. » Emplacement et légende à valider avec Jérôme. Conserver les illustrations et le texte déjà validés ; pas de modification ni de publication du site.

### La formation — photographies de la dernière répétition avant la première prestation

Jérôme précise que les deux nouvelles photos documentent la dernière répétition avant la première prestation : [20211007_185351.webp](https://chatgpt.com/library?file_id=libfile_fde3_f-87f6300230288191977bd68d00fdec28_e1e7686d8cd081918ba8405517346178&account_id=personal), trois tambours en répétition ; [Resized_20211007_221015.jpg](https://chatgpt.com/library?file_id=libfile_fde3_f-24ff8687ab948191a369d45e41377513_e1e7686d8cd081918ba8405517346178&account_id=personal), pupitre des fifres devant les pupitres de partitions. Les noms de fichiers suggèrent le 7 octobre 2021, date à confirmer avant usage public. Proposition : conserver les deux vues complémentaires, en diptyque dans « Une aventure collective » (chapitre 01), avant « Les premiers pas », avec une légende commune « Dernière répétition avant la première prestation publique de la formation. » La photo des tambours est légèrement floue mais présente une valeur documentaire. Sélection, emplacement et légende à valider. Aucun changement de texte validé ni du site.

### La formation — archives de la répétition générale avant la première prestation

Jérôme transmet neuf photographies et une vidéo de la répétition générale en extérieur avant la première. Proposition éditoriale pour le chapitre 01, « Une aventure collective », en transition vers « Les premiers pas » : montrer le travail du pas, les fifres et tambours en marche, et la convivialité. Inventaire dans l'ordre d'envoi (présélection à valider) :

1. [20210708_203944(0).webp](https://chatgpt.com/library?file_id=libfile_fde3_f-650ec918457881919d1ac766045d1d3b_e1e7686d8cd081918ba8405517346178&account_id=personal) — convivialité ; à retenir.
2. [210279946_4220557944667582_7036507596024795274_n.webp](https://chatgpt.com/library?file_id=libfile_fde3_f-3b0fa109cd6081919e10d9ad36cfe3df_e1e7686d8cd081918ba8405517346178&account_id=personal) — travail du pas et de la formation ; à retenir.
3. [211058269_283255450264481_5857139774767711243_n.webp](https://chatgpt.com/library?file_id=libfile_fde3_f-5bac3a9221e48191876ef47d84265cdf_e1e7686d8cd081918ba8405517346178&account_id=personal) — fifres en marche ; réserve.
4. [212370963_553814175799245_990950106597148879_n.webp](https://chatgpt.com/library?file_id=libfile_fde3_f-744439aa3c148191b88698922773bc1b_e1e7686d8cd081918ba8405517346178&account_id=personal) — travail du défilé ; réserve.
5. [212642468_951423468768522_4296688803486581363_n.webp](https://chatgpt.com/library?file_id=libfile_fde3_f-bfe5b48a599c819183f74efbc941f498_e1e7686d8cd081918ba8405517346178&account_id=personal) — fifres en marche ; réserve.
6. [213732258_1990419521125483_5984433915842358046_n.webp](https://chatgpt.com/library?file_id=libfile_fde3_f-d3c2115013ec81919ea5c04c7c114153_e1e7686d8cd081918ba8405517346178&account_id=personal) — tambours en marche ; à retenir.
7. [214308566_871772896754752_3468334594505027598_n.webp](https://chatgpt.com/library?file_id=libfile_fde3_f-7ec1ace346408191abd06330c1a08ddd_e1e7686d8cd081918ba8405517346178&account_id=personal) — deux tambours ; réserve.
8. [214893014_332461365177066_6231172185636252725_n.webp](https://chatgpt.com/library?file_id=libfile_fde3_f-7a2802b99e088191bea9c3691bca9786_e1e7686d8cd081918ba8405517346178&account_id=personal) — fifres en marche, vue collective ; à retenir.
9. [215435813_631476251579516_1436637462675759122_n.webp](https://chatgpt.com/library?file_id=libfile_fde3_f-40132a93c4788191b75594eb7def9b95_e1e7686d8cd081918ba8405517346178&account_id=personal) — trois tambours ; réserve.

Vidéo : [mousquetaires.mp4](https://chatgpt.com/library?file_id=libfile_fde3_f-79c44a0636888191ac118eb57d478b96_e1e7686d8cd081918ba8405517346178&account_id=personal), environ 31 s, 1920 × 1080, 68 Mo ; image verticale intégrée avec bandes noires latérales, présence d'une piste audio. Les images montrent les fifres puis les tambours en marche en tenue civile. Le contenu sonore n'a pas été vérifié. Candidate pour une courte séquence d'archive intégrée au récit, avec lancement volontaire et optimisation ultérieure (éventuel recadrage des seules bandes noires, conservation de l'original). Ne pas assimiler sans confirmation cette répétition générale aux deux photos de répétition en salle déjà référencées. Le nom de la photo de convivialité suggère le 8 juillet 2021 ; la répétition en salle suggère le 7 octobre 2021 : dates à confirmer par Jérôme avant toute légende publique. Vérifier les autorisations de publication, notamment pour les mineurs, et les crédits. Collecte en cours, aucune modification du site ni de ses textes ou illustrations validés.

### La formation — validation des archives de répétition et confirmation des dates (1er janvier 2027)

Jérôme confirme ses choix et les deux dates : répétition générale en extérieur le **8 juillet 2021** ; dernière répétition en salle le **7 octobre 2021**. Présélection des quatre photographies de la répétition générale (n° 1, 2, 6 et 8) et principe d'intégration de la vidéo mousquetaires.mp4 approuvés. Les autres vues restent en réserve. La mise en scène précise et l'optimisation technique de la vidéo seront arrêtées lors de la maquette. La collecte se poursuit ; ne pas lancer la construction de la page pour l'instant. Aucun changement sur le site.

### La formation — réception des tenues et essayages

Jérôme transmet quatre photographies de la réception des tenues et des essayages. Elles documentent l'étape évoquée dans « Une identité musicale et historique » du chapitre 01 (commande et financement de vingt-cinq tenues par La Miougrano). Sources reçues, dans l'ordre d'envoi :

1. [20220524_195503.webp](https://chatgpt.com/library?file_id=libfile_fde3_f-32fcdca20d248191a135ec7b4f36789c_e1e7686d8cd081918ba8405517346178&account_id=personal) — essayage, vue de trois quarts ; complément.
2. [20220524_195514(1).webp](https://chatgpt.com/library?file_id=libfile_fde3_f-0effc6b8f54481919953a5cdabb65795_e1e7686d8cd081918ba8405517346178&account_id=personal) — trois personnes de face dans leurs tenues en cours d'essayage ; le sujet et le nom correspondent à la photographie n° 2 déjà validée (20220524_195514.webp, doublon exact à vérifier avant toute intégration). Conserver la version précédemment validée.
3. [image_103.webp](https://chatgpt.com/library?file_id=libfile_fde3_f-53ca0feeca108191a9eef8da1676842d_e1e7686d8cd081918ba8405517346178&account_id=personal) — tenues encore conditionnées sur palette ; candidate pour illustrer la réception.
4. [image_105.webp](https://chatgpt.com/library?file_id=libfile_fde3_f-d51f8189d2f081918166b32f01c02dec_e1e7686d8cd081918ba8405517346178&account_id=personal) — tenues emballées disposées sur une table ; réserve.

Proposition : associer la vue de réception n° 3 et la vue d'essayage de face précédemment validée, dans une courte séquence photographique. La première vue d'essayage et la quatrième image peuvent servir de compléments. Date des essayages suggérée par noms de fichiers : 24 mai 2022, à confirmer ; ne pas attribuer automatiquement cette date à la livraison. Emplacement et nouvelle sélection à valider. Vérifier les autorisations de publication si nécessaire. Collecte encore en cours ; aucun texte ou visuel validé modifié, aucune intervention sur le site.

### La formation — implication des chanteuses de La Miougrano lors de la première

Jérôme transmet [image_108.webp](https://chatgpt.com/library?file_id=libfile_fde3_f-0b9a82845c088191b962337a065a84f2_e1e7686d8cd081918ba8405517346178&account_id=personal) : les chanteuses de La Miougrano préparent le repas qui devait suivre la première prestation. Jérôme souligne que cette photographie témoigne de l'implication de l'ensemble des membres de La Miougrano dans le projet. Proposition : retenir ce document d'archive au chapitre 01, dans « Une aventure collective », en transition vers « Les premiers pas », avec la légende candidate « Les chanteuses de La Miougrano préparent le repas qui suivra la première prestation de la formation. » Sélection, emplacement et légende à valider. Aucun changement de texte validé ni du site ; collecte en cours.

### La formation — fin de la collecte, validation des choix et mission Codex (1er janvier 2027)

Jérôme confirme avoir recensé les photos en sa possession et déclare : « Je valide tous tes choix et te laisse maintenant l'initiative et la rédaction des directives pour codex. » Les choix iconographiques complémentaires des chapitres 01 et 02 (Paul Lyan essayant le drapeau, diptyque du 7 octobre 2021, général du 8 juillet 2021 et vidéo, réception des tenues et essayages, chanteuses préparant le repas, quatre Drôles de dames et enfants) sont approuvés ; conserver toutes les illustrations antérieurement validées et respecter les réserves. Les dates 8 juillet et 7 octobre 2021 sont confirmées ; la date des essayages suggérée par nom de fichier (24 mai 2022) et la date de première prestation n'ont pas été explicitement confirmées. La collecte est close pour la première maquette. La répartition définitive des 39 portraits est contrôlée (31 actuels : 15 fifres, 5 tambours dont Jérôme, 4 tambours basses, 3 garde du drapeau, 4 Drôles de dames ; 8 anciens). Deux portraits restent provisoires mais validés : Julien Ferrari et Emma Franchino.

Deux archives privées de transmission sont préparées et vérifiées, sous le seuil de 32 Mio constaté précédemment :

- [Formation_portraits_2027-01-01.zip](https://chatgpt.com/library?file_id=libfile_fde3_f-b61b3a2804c08191add8d34776759a90_e1e7686d8cd081918ba8405517346178&account_id=personal) : 39 images WebP, versions/recadrages approuvés identiques, manifeste (nom, légende, pupitre et empreinte), 23 384 013 octets, SHA-256 `7bab5b1d86bafc9399371395e69e9cf25784ecc994074055254aa93c91523a34`.
- [Formation_reportage_2027-01-01.zip](https://chatgpt.com/library?file_id=libfile_fde3_f-a9080c102b348191b8f1153da63042b6_e1e7686d8cd081918ba8405517346178&account_id=personal) : 27 images approuvées, vidéo et manifeste, 18 474 003 octets, SHA-256 `bf3cf7b700855e4aec3b83ab78d60b40fb30ed7cfc08b0f75f71ad712a9cdc2d`. Photographies copiées sans modification. Vidéo d'archive optimisée (612 × 1080 après suppression des seules bandes noires, H.264 AAC, 30,656 s, 12 674 733 octets, durée entière et piste sonore présentes ; contenu musical non identifié, original intact). Les deux archives sont stockées dans Documents de travail du site / Copies de transmission. Les ressources et leurs identités locales ont été vérifiées ; ne pas intégrer les manifestes privés dans le dépôt.

Note de traçabilité : deux liens du journal concernant les portraits Elfie Orlandini et David Tallent (nouveau portrait corrigé) comportaient une erreur de suffixe. Les identités locales et versions effectivement validées ont été vérifiées sur les fichiers : Elfie [Elfie_Orlandini.webp](https://chatgpt.com/library?file_id=libfile_fde3_f-41f54fd16b1081919b88b8cd9b9226cf_e1e7686d8cd081918ba8405517346178&account_id=personal) v0 et David [David_Tallent_proposition_corrigee.webp](https://chatgpt.com/library?file_id=libfile_fde3_f-c20c1c368a3c81919e0cf8670bffeb7b_e1e7686d8cd081918ba8405517346178&account_id=personal) v0. C'est leur contenu exact qui a été inclus dans l'archive, sans changement.

Mission technique détaillée [MISSION_CODEX_FORMATION.md](MISSION_CODEX_FORMATION.md) enregistrée sur patrimoine-design-v2. Elle fixe l'organisation des trois chapitres, la mise en scène des photos, le trombinoscope avec rôles, la prise en compte des autorisations et crédits (notamment mineurs), la compatibilité avec l'ensemble du site et la revue Cloudflare. Proposition graphique à contrôler sur prévisualisation : trois chapitres, reportage photo, grands chiffres, cartes par pupitre, anciens séparés, dirigeants en tête de leur pupitre sans doublon. Les textes sources approuvés restent rigoureusement inchangés. Jérôme transmet les deux archives à Codex avec le prompt de mission ; Codex est chargé de l'implémentation et des tests sur la seule branche de revue. Les autorisations de diffusion restant à confirmer doivent être résolues avant exposition publique des médias concernés, indépendamment de la validation des choix. Aucune intervention sur le code ni les médias du site par ChatGPT ; main et production inchangées.

## 1er janvier 2027 — La formation, compte rendu de la version de revue

**Périmètre et autorisations.** Travail sur `patrimoine-design-v2` à partir de `9b9bcc3b955d8eadc5cd0bf2c60ff0e3bf1c2958`. Jérôme a confirmé les autorisations de diffusion pour l'ensemble des médias des deux archives, notamment les mineurs, les photographies signées et la vidéo, ainsi que l'usage de la prévisualisation publique Cloudflare. Il a confirmé la forme « J. C. Pimor » pour Antonin Tallent. Cette confirmation lève les réserves de diffusion signalées dans la mission. La validation graphique de la page reste à obtenir.

### Mise en page et contenus

- `formation.html` reprend l'en-tête, le menu et le pied de page existants. `css/formation.css` et `js/formation.js` sont chargés uniquement ici. Aucun changement dans les autres pages, les textes de référence, les styles et scripts communs ou le lecteur du Répertoire.
- **01 — La naissance d'une formation.** Le groupe devant la cathédrale ouvre le récit une seule fois, en regard du titre sur ordinateur et sous celui-ci sur téléphone. Les photographies gardent leur cadre entier. Les tenues, les répétitions, la préparation et la première sortie alternent petits ensembles et grandes vues. La remise du drapeau ouvre la séquence sur fond bordeaux. Le passage sur Rolland Peyré précède la vue de nuit. Les dates des deux répétitions sont reprises, sans attribuer de date aux essayages ou à la première prestation.
- **02 — La formation aujourd'hui.** Les six chiffres accompagnent la photographie de défilé sans prétendre que tous les membres y figurent. Les Drôles de dames et les enfants disposent de deux compositions voisines, superposées sur téléphone. Les signatures sont conservées. La formation de défilé occupe la première place, suivie de l'orchestre de chambre et d'un lien vers le Répertoire.
- **03 — Les musiciens.** 31 membres actuels hors enfants (15 fifres, 5 tambours, 4 tambours basses, 3 membres de la garde et 4 Drôles de dames) et 8 anciens dans un espace distinct. Stéphanie Tallent et Jérôme Orlandini figurent en tête de leur pupitre, Nicole Lyan en tête des Drôles de dames. Aucun doublon. Les noms et les fonctions restent lisibles sous les portraits. Les crédits indiquent Alain Mistral pour Olivier Lyan, Philippe Meurisse pour Gérard Rajot, J. C. Pimor pour Antonin Tallent et Dream'Shoot by Mickaël V. pour Laurène Sarraco. Aucun crédit apparent pour Virginie Bodeau et Fabrice Sarraco, selon la décision consignée.
- Les ancres `#naissance`, `#aujourdhui` et `#musiciens` sont accessibles par un sommaire compact sous l'en-tête. Les filtres par pupitre proposent un retour à « Tous ». La visionneuse conserve la légende, permet le zoom à la définition originale et limite les flèches et les gestes tactiles à la série ou au pupitre. Les vues isolées restent indépendantes. Sans script, tous les textes et portraits restent affichés, les liens ouvrent les originaux et la vidéo conserve ses commandes natives.

### Médias et chargement

Les deux ZIP correspondent aux tailles et empreintes SHA-256 de la mission. Vérification CRC des archives et comparaison des 67 fichiers aux manifestes puis aux copies intégrées. Aucun ZIP, manifeste, identifiant privé ou média de réserve ajouté.

- `images/formation/reportage/` contient 27 photographies inchangées (5 816 820 octets). `images/formation/portraits/` conserve les 39 portraits approuvés (23 411 636 octets). Les 39 vignettes WebP de `images/formation/vignettes/` représentent 1 909 410 octets au total, soit environ 92 % de moins pour la grille. Elles sont limitées à 480 × 600, sans agrandissement ni recadrage. Comparaison visuelle et contrôle sur trois échantillons par rapport aux références redimensionnées (PSNR de 39,5 à 42,1 dB). Pour remplacer un portrait, actualiser la photo et sa vignette homonyme, avec un seul emplacement HTML par personne.
- `videos/formation/repetition-video.mp4` reprend le fichier fourni à l'identique (12 674 733 octets, 612 × 1080, H.264 et AAC, 30,656 s). L'affiche `images/formation/repetition-video.webp` provient de la vidéo. Lecture à la demande, sans préchargement du MP4, lancement automatique ni boucle. La lecture se suspend à l'ouverture de la visionneuse et en quittant la page. Aucun titre musical attribué.
- Dans Chromium, sur serveur local sans compression et sans police externe, environ 802 ko transférés à l'ouverture aux quatre tailles de la mission (12 requêtes locales), sans chargement des grands portraits ou de la vidéo. Sans JavaScript, Chromium charge aussi les images différées, soit environ 8,1 Mo pour la page et ses ressources initiales, toujours sans le MP4. Ce sont des mesures locales, indépendantes du cache et de la compression Cloudflare.

### Contrôles et limites

- Comparaison automatique des 31 lignes éditoriales non vides des deux documents validés avec les titres, paragraphes et effectifs du HTML. Vérification des noms, fonctions, sauts de ligne, ordre, affectations et fichiers des 39 portraits. Lecture du HTML avec lxml, contrôle des identifiants, ancres, chemins relatifs, liens aller et retour et ressources locales. Vérification de la syntaxe JavaScript et du diff Git.
- Chromium 156 sous Linux, écrans 1 440 × 900 et 1 280 × 720, émulation tactile 390 × 844 et 360 × 800. Avec et sans JavaScript, contrôle du menu, des trois ancres sous l'en-tête, des liens directs, des dimensions et proportions des images et de la stabilité de la hauteur après décodage. Un défaut de priorité CSS qui laissait le bouton de lecture supplémentaire visible sans script a été corrigé puis vérifié.
- Avec script, contrôle des six filtres et du retour à l'ensemble, de la lecture effective de la vidéo et de sa pause, des agrandissements isolés et groupés, du clavier, du balayage sur mobile, du zoom, de la fermeture par Échap et du retour du focus. Parcours des 66 agrandissements sur 1 440 × 900 et 390 × 844 avec comparaison des images, textes alternatifs et légendes. Contrôle du nom et de la fonction longue de David Tallent. Navigation testée avec animations ordinaires et réduites.
- Contrôles complémentaires de mise en page à 17 largeurs comprises entre 320 et 1 920 pixels, dont 640 pixels pour le rendu à largeur réduite. Aucun débordement horizontal constaté. Zoom de page ×2 simulé. Contrastes calculés sur six couples de texte et de fond de la page, de 5,1:1 à 13,0:1.
- Sur les quatre formats de la mission, vérification du menu et du retour vers La formation, de la pause et reprise du film d'accueil, de la navigation et des fiches de Patrimoine et des Instruments, des onglets des reportages, des 43 notices et 34 commandes d'écoute du Répertoire. Vérification de la poursuite effective d'une écoute pendant l'ouverture d'une notice, de la pause, reprise et fermeture du lecteur. Aucun fichier de ces rubriques modifié.
- Essais supplémentaires avec et sans script en 320 × 568, 1 920 × 1 080 et 844 × 390. Aucune erreur JavaScript, erreur console locale ou réponse HTTP locale en échec relevée sur les parcours vérifiés. Les services tiers, dont Google Fonts, étaient exclus des tests locaux. Les captures des trois chapitres sur ordinateur et smartphone sont jointes à la restitution hors dépôt.

**À valider.** [Prévisualisation Cloudflare de La formation](https://fifres-tambours-provence-review.pages.dev/formation.html) sur la seule branche de revue. La vérification visuelle et ergonomique par Jérôme, notamment sur téléphone réel, reste à faire. Les essais automatisés ne couvrent pas Safari, Firefox ou un lecteur d'écran. Les portraits de Julien Ferrari et Emma Franchino restent provisoires et approuvés en l'état. Les dates des essayages et de la première manifestation restent à confirmer. Aucune fusion ni mise en production.


## 1er janvier 2027 — La formation, revue de Jérôme sur ordinateur et smartphone

Jérôme a terminé les deux examens. Il apprécie le premier rendu, bonne base de travail, et particulièrement le trombinoscope avec filtrage par pupitre ; ces acquis doivent être préservés. La validation définitive de la page reste en attente d'une version corrigée.

Les directives consolidées sont consignées dans [MISSION_CODEX_FORMATION_CORRECTIONS.md](MISSION_CODEX_FORMATION_CORRECTIONS.md) : harmonisation du titre, sommaire et légendes avec les pages existantes ; huit retraits de photographies de reportage (19 conservées), nouvelles légendes fournies par Jérôme ; retrait des trois premières secondes de la vidéo et correction de son seek défaillant ; nomenclature des dames et des anciens membres, précisions Emma Franchino et Paul Lyan. La qualification « accompagnatrices » doit disparaître ; le libellé de remplacement proposé sera soumis à la revue. **Choix final sur les deux appareils : aucune modification des couleurs, de la luminosité ou des contrastes, y compris pour Rolland Peyré.** Le souhait de recadrage de la signature de Philippe Meurisse et de retrait de crédits apparents (photo des dames et portraits Olivier Lyan, Gérard Rajot, Antonin Tallent) est consigné ; l'autorisation spécifique de supprimer signature/attribution reste à confirmer, conserver les crédits requis en attendant. Aucun retrait supplémentaire de crédit demandé. Les 39 portraits, les textes non concernés et les fonctionnalités approuvées restent inchangés.

Mission technique enregistrée sur `patrimoine-design-v2` (commit `bca264c98cbf208ccdd3f3f684221900c51ed6e4`). Codex réalisera et testera les corrections avant nouvelle revue Cloudflare. Aucune intervention sur le code ou les médias par ChatGPT ; aucune fusion, aucun changement de `main`, aucune mise en production.


### 1er janvier 2027 — Date exacte de la première manifestation : correction de chronologie

Jérôme a retrouvé et certifie la date de la première prestation des Fifres et Tambours du 1er Régiment de Provence : **samedi 8 août 2020**, d'après la page Facebook du régiment. La référence directe de la publication n'a pas été communiquée ; la confirmation du responsable fait foi pour le site. Les dates 8 juillet 2021 et 7 octobre 2021 précédemment attribuées aux répétitions préparatoires sont par conséquent invalidées ; ne pas les reprendre ni supposer d'autres années. Conserver les archives de préparatifs sans date publique jusqu'à identification fiable. La date de fondation (2019) est inchangée et distincte de cette première ; la date des essayages reste incertaine.

La mission de corrections [MISSION_CODEX_FORMATION_CORRECTIONS.md](MISSION_CODEX_FORMATION_CORRECTIONS.md) comporte désormais un addendum prioritaire et les références contradictoires y ont été corrigées. Le contexte projet est actualisé. Pour la prochaine revue, proposer l'ajout minimal « Le samedi 8 août 2020, » au début du paragraphe « Les premiers pas », sans autre reformulation que la minuscule initiale de « la remise ». Ne pas modifier le texte source validé avant acceptation de cette formulation. Codex retirera les dates infondées des légendes et libellés, y compris les commandes de la vidéo. Aucune modification du site ni de main par ChatGPT ; validation finale en attente.

## 1er janvier 2027 — La formation, corrections pour la deuxième revue

Version de départ `a37da75328c31f1580f7922594c3977eaffd4967`. Les dernières consignes et l'addendum historique ont été repris jusqu'à `1b6c769c579ed50604af420a84415ead80d01231`. Intervention limitée à `formation.html`, `css/formation.css`, `js/formation.js`, `videos/formation/repetition-video.mp4`, `textes-valides/formation-02-la-formation-aujourdhui.md` et au présent journal. Aucun changement dans les autres rubriques, les scripts ou styles partagés. Travail sur `patrimoine-design-v2` pour la [revue Cloudflare](https://fifres-tambours-provence-review.pages.dev/formation.html), sans fusion ni mise en production.

### Chronologie et textes à relire

- La fondation en 2019 et la première prestation du samedi 8 août 2020 sont distinctes. Jérôme a confirmé la date de la première après consultation de la page Facebook du régiment, sans fournir de lien direct. Dans « Les premiers pas », la page propose « Le samedi 8 août 2020, la remise du drapeau… » sans autre changement du paragraphe. Le document validé du chapitre 01 reste intact jusqu'à acceptation de la rédaction.
- Les dates de répétition antérieurement indiquées sont invalidées. Aucun remplacement conjectural. Les légendes, textes alternatifs, commandes et lien de secours de la vidéo ne les reprennent plus. Les dates des répétitions, de la réception des tenues et des essayages restent à établir.
- Le seul changement du document de référence 02 est « 4 dames en costumes civils du XVIIIᵉ siècle ». La nouvelle première phrase du paragraphe des dames est proposée pour validation dans la page. « Au-delà des musiciens et de la garde du drapeau, la formation compte également quatre dames en costumes civils du XVIIIᵉ siècle, affectueusement surnommées les « Drôles de dames ». » La suite est inchangée.

### Reportage et légendes

Titre unifié en ivoire sur bordeaux. Le sommaire reprend la typographie des onglets des Instruments, la graisse et les couleurs actives et inactives communes aux deux pages de référence. Les numéros sont conservés. Les légendes sont centrées, en Arial 14 px sur fond clair et 15 px sur bordeaux, avec un interligne de 1,4. Les légendes de reportage de la visionneuse sont en ivoire.

19 photographies conservées sur 27. Retrait de l'affichage et des séries de la première vue du pas, du diptyque en salle et de sa légende, de la vue de nuit, de la deuxième photo des dames et des trois vues complémentaires des enfants. Les fichiers restent conservés. Comparaison des empreintes des photographies et contrôle des vignettes dans Git, sans correction de couleur ni de luminosité. L'ouverture est unique. Les deux photos de marche sont désormais en regard, suivies du groupe et de la vidéo. Un filet marque la transition après Rolland Peyré. Les deux photos de groupe du chapitre 02 sont voisines sur grand écran et superposées sur mobile.

Légendes de la nouvelle revue, également reprises pour les agrandissements et les textes accessibles selon le cas.

- Ouverture, en agrandissement uniquement — Les musiciens face au drapeau sur le parvis de la cathédrale.
- Répétitions — « Fifres en marche », « Tambours en marche », « Après l'effort, le réconfort autour d'un apéritif bien mérité. » et « Répétition générale ».
- Remise du drapeau par Nicole Lyan, présidente de La Miougrano.
- Bénédiction du drapeau dans la cathédrale Saint-Léonce.
- Départ du défilé place Clémenceau, devant le buste de l'abbé Sieyès.
- Le pupitre de tambour arrive sur le parvis de la cathédrale.
- La belle complicité des deux tambours basses.
- Effectifs, en agrandissement — La formation devant la porte de la chapelle du Bon Pasteur, Draguignan.
- Les « Drôles de dames » au grand complet.
- La formation défile devant les remparts de Colmars-les-Alpes.
- L'orchestre de chambre à la nocturne de la fête 1700, Colmars-les-Alpes.

### Trombinoscope et attributions

Les 31 membres actuels et les 8 anciens conservent leurs portraits, leur ordre et leurs pupitres. Emma Franchino est « Fifre et membre de l'orchestre de chambre » et Paul Lyan « Fifre et doyen de la formation ». Le filtre « Les dames » mène à « Les dames en costumes XVIIIᵉ ». Nicole Lyan garde « Présidente de La Miougrano ». Les trois autres cartes donnent le nom seul. Le filtre « Anciens membres » affiche « Ils ont marqué notre histoire » et la phrase « Ils ne sont plus aujourd'hui au sein de la formation mais ont contribué à son essor. » Les fonctions deviennent « Pertuisanière », « Tambour basse », « Tambour » et « Fifre » pour les cinq autres anciens. Les portraits de Julien Ferrari et Emma Franchino restent provisoires.

**Autorisations complémentaires confirmées par Jérôme après la première livraison des corrections** (`f8ee550b74180d6a537e1f6bfb134f1494cda11b`). Ces décisions lèvent les réserves de la mission sur le recadrage et les mentions apparentes.

- Philippe Meurisse autorise le rognage de la signature de la photo de groupe et la diffusion sans crédit apparent. Le fichier signé `droles-de-dames.webp` reste intact. Le dérivé `images/formation/reportage/02/droles-de-dames-revue.webp`, utilisé dans la page et la visionneuse, conserve les 2 048 colonnes et les 1 440 premières lignes. Seules les 96 lignes inférieures ont été retirées. Les quatre silhouettes et les chaussures restent entières. Contrôle du profil ICC et comparaison octet par octet des valeurs RVB de la zone conservée, sans différence. Le WebP sans perte pèse 2 915 804 octets, contre 449 568 pour la source compressée. Chargement différé, hors premier écran.
- Autorisation de diffusion sans crédit visible confirmée pour les portraits d'Olivier Lyan (Alain Mistral), de Gérard Rajot (Philippe Meurisse) et d'Antonin Tallent (J. C. Pimor). Les mentions sont retirées des cartes et de la visionneuse. La provenance reste consignée ici. Le crédit Dream'Shoot by Mickaël V. de Laurène Sarraco reste visible.
- Contrôles complémentaires aux sept formats ci-dessous avec et sans scripts. Vérification du dérivé, de l'absence de débordement, des 19 vues et 39 portraits, des liens directs et des légendes. Avec script, vérification des quatre cartes concernées, des agrandissements, de la fermeture et du retour du focus. Le déploiement Cloudflare du premier commit de corrections a réussi. Le proxy a encore refusé le contrôle HTTP Range après ce déploiement.

### Vidéo de répétition et déplacement du curseur

- Coupe à 3,000 s dans le seul MP4 du site. Durée de 30,656 s ramenée à 27,656 s. Les 828 images H.264 restantes gardent la géométrie verticale 612 × 1080 et la cadence de 29,97 images/s. La piste AAC stéréo à 48 kHz a été coupée sans réencodage, sans modification de volume ni ajout sonore. Les originaux d'archive et de Bibliothèque sont intacts. L'affiche à 15,3 s dans la source reste pertinente.
- L'index MP4 était déjà en tête. L'ancien fichier présentait des écarts allant jusqu'à 8,34 s entre images clés. Le nouveau conserve l'index en tête et comporte 28 images clés, espacées d'au plus 1,002 s. Le poids passe de 12 674 733 à 13 802 832 octets. Indice de similarité structurelle vidéo SSIM de 0,983 sur la partie conservée. Le fichier ne se charge qu'après action de lecture, sans boucle.
- Aucune réécriture de la position par l'ancien script ni interception du curseur par le bouton central observée. Le défaut a été reproduit localement avec la version initiale en ignorant les requêtes Range côté serveur. En HTTP 200 sans plages acceptées, Chromium indiquait une durée de 30,656 s et une fin de plage accessible à 0 s. En pause à 1,71 s, les glissements ne déclenchaient aucun événement de recherche et la position restait à 1,71 s. Avec HTTP 206 et Content-Range, le même fichier permettait le déplacement. Ce scénario explique le symptôme sans établir à lui seul la réponse du serveur distant de Jérôme.
- Le lecteur conserve les contrôles natifs. Si la durée entière est accessible, aucune intervention supplémentaire. Sinon, après le démarrage volontaire, le script récupère le fichier complet en mémoire et réutilise la position et l'état de pause au moment de la bascule. Ce repli peut occasionner un second transfert, une brève interruption et un délai avant que toute la durée devienne accessible. Sans JavaScript, la possibilité de se déplacer dépend du serveur et du navigateur.
- Interaction réelle avec la barre native dans Chromium à la souris (1 440 × 900) et par gestes tactiles émulés (390 × 844), en lecture puis en pause. Tests avec réponses HTTP 206 et avec réponses 200 sans plages après activation du repli. Durée et fin de plage accessible de 27,656 s, sauts vers 20,4 s puis 6,4 s, événements seeking et seeked observés, position stable en pause et progression conjointe de l'horloge, des images et des octets audio décodés à la reprise. La pause pendant le chargement du repli est respectée. Vérification de la pause à l'ouverture de la visionneuse et sur l'événement de sortie de page. Même parcours du curseur sans scripts de page en HTTP 206 sur 1 280 × 720 et 360 × 800.

### Contrôles de revue

- Chromium 156 sous Linux, avec et sans JavaScript en 1 440 × 900, 1 280 × 720, 390 × 844, 360 × 800, 320 × 568, 844 × 390 et 1 920 × 1 080. Smartphones émulés. Contrôle du menu, des ancres et de la progression, des tailles et du chargement des images, du clavier, du retour de focus, du balayage, du zoom et de la réduction des animations. Aucun débordement horizontal constaté. Contrastes calculés d'au moins 5,66:1 sur les couples de couleurs vérifiés. Comparaison des styles calculés avec Patrimoine et Instruments, hors chargement des polices distantes.
- Comparaison des paragraphes, noms, fonctions, crédits, textes alternatifs et légendes aux références et aux exceptions demandées. Vérification des 58 agrandissements en 1 440 et 390 px, des limites des séries et des cartes sans rôle. Essai des six filtres, dont « Anciens membres » et retour à « Tous ». Contrôle final spécifique des deux photographies de tambours, du texte daté et de l'absence de 2021 dans les pages et scripts. Aucun fichier lié manquant. Seule la demande automatique de Chromium pour une icône /favicon.ico absente du site a produit une 404 lors d'un test sans interception réseau.
- Contrôles de non-régression sur quatre formats pour l'accueil, Patrimoine, les Instruments et le Répertoire. Navigation, vidéo d'accueil, carrousels, fiches, onglets, 43 notices et 34 commandes audio, poursuite de l'écoute à l'ouverture d'une notice, pause, reprise et fermeture du lecteur. Vérification HTML, syntaxe JavaScript et contrôle Git des différences.
- Le proxy de l'environnement a refusé la requête Range adressée au domaine Cloudflare de revue avant déploiement (HTTP 403). La vérification locale ne remplace pas un essai du serveur distant. Sur la prévisualisation, démarrer la répétition, faire glisser le curseur vers 20 s puis 6 s, répéter en pause et vérifier à la reprise que le son et l'image repartent ensemble à la position choisie. En cas de chargement sans plages HTTP, refaire l'essai une fois le transfert terminé. Refaire le geste sur smartphone réel.

**En attente de Jérôme** — validation visuelle et ergonomique de cette deuxième revue, confirmation des deux formulations proposées et essai de la vidéo sur les appareils réels. Aucun changement de production.

### 1er janvier 2027 — La formation, observations de la deuxième revue et nouvelle mission

Jérôme a terminé son examen. Il demande une correction de la superposition de deux boutons de lecture (marron et blanc) au premier chargement sur smartphone, ainsi qu'un éclaircissement modéré des trois seules photographies suivantes : Paul Lyan essayant le drapeau sur son mât, départ du défilé devant le buste de l'abbé Sieyès, complicité des deux tambours basses. Cette décision remplace pour ces trois vues la précédente consigne de ne pas retoucher les photos ; aucune retouche pour Rolland Peyré ou les autres images. Il souhaite également retirer le crédit apparent du portrait de Laurène Sarraco (Dream'Shoot by Mickaël V.), sous réserve de confirmer l'autorisation de diffusion sans cette attribution.

La phrase « La préparation de notre première représentation officielle a nécessité de nombreuses répétitions, tant sur le plan musical que dans l'apprentissage du défilé. » a été validée et enregistrée dans `textes-valides/formation-01-la-naissance-d-une-formation.md`. Elle reste à intégrer à la page dans « Une aventure collective ». Les légendes et libellés des archives restent sans date ni précision chronologique supplémentaire.

Les directives complètes sont consignées dans [MISSION_CODEX_FORMATION_REVUE_3.md](MISSION_CODEX_FORMATION_REVUE_3.md), commit `f8880137e407806899d907eddf1bbeb5841d4abf`. Nouvelle réalisation technique et validation finale par Jérôme en attente. Aucun changement de code, de média ni de production par ChatGPT.

**Confirmation complémentaire du 1er janvier 2027 :** Jérôme confirme explicitement l'autorisation de supprimer le crédit photographique apparent de Laurène Sarraco (Dream'Shoot by Mickaël V.). La réserve de la troisième mission est levée ; conserver la provenance documentaire. Jérôme transmettra la directive à Codex à sa prochaine reprise. Aucune intervention sur le code ou les médias à ce stade.

## 2 janvier 2027 — La formation, troisième revue

### Corrections réalisées sur `patrimoine-design-v2`

- Dans `formation.html`, insertion mot pour mot de la phrase validée sur la préparation de la première représentation, juste avant le reportage dans « Une aventure collective ». Le texte est centré devant les deux photos sur ordinateur et aligné à gauche sur petit écran. Les archives restent sans date. La fondation en 2019 et la première manifestation du samedi 8 août 2020 sont inchangées.
- La carte de Laurène Sarraco et sa légende dans la visionneuse conservent son nom et « Fifre ». **Attribution réglée** — Jérôme a confirmé le 1er janvier 2027 le retrait de la mention apparente. La provenance du portrait reste Dream'Shoot by Mickaël V. Les fichiers du portrait et de sa vignette sont intacts. Aucune autorisation complémentaire en attente pour cette revue.
- Le lecteur natif et le bouton bordeaux pouvaient s'afficher simultanément. Dans `js/formation.js` et `css/formation.css`, le lecteur natif est seul visible avant initialisation ou sans JavaScript. Au repos, le script le masque avant de présenter la même affiche avec le bouton bordeaux. Il respecte une lecture déjà engagée ou le focus déjà placé sur le lecteur. L'activation volontaire masque le bouton et rend le lecteur visible avec le focus et ses commandes natives. Le MP4 de 27,656 s, l'affiche et la solution de repli pour les serveurs sans plages HTTP sont inchangés.

### Photographies

Les trois nouveaux fichiers de `images/formation/reportage/01/` sont utilisés à l'identique pour la page et l'agrandissement. Éclaircissement des ombres et des tons moyens, sur la seule composante de clarté L* de l'espace Lab, avec une courbe progressive différente par image. Aucun recadrage, aucune génération, aucune modification des personnes ni réglage de saturation. Export WebP en qualité 92.

| Fichier | Dimensions | Poids en octets | Gain moyen de L* entre 10 et 50 |
| --- | ---: | ---: | ---: |
| `essai-drapeau-lumiere.webp` | 574 × 610 | 60 462 | +5,89 |
| `premier-defile-lumiere.webp` | 1 151 × 580 | 178 396 | +7,98 |
| `premiere-convivialite-lumiere.webp` | 1 208 × 1 058 | 164 278 | +7,29 |

La courbe laisse les hautes lumières intactes dès L* = 82. Après compression, la variation moyenne mesurée dans cette zone va de −0,10 à −0,05 point. Les trois dérivés totalisent 403 136 octets, soit 116 406 octets de plus que les trois originaux. Les photos gardent leur chargement différé. Contrôle des empreintes des fichiers sources, dont la photographie de Rolland Peyré. Comparatif avant/après fourni séparément pour la validation.

### Contrôles et limites

- Comparaison de `formation.html` à `7f9ed41`, en isolant uniquement la phrase, la suppression de la mention et les six chemins d'images. Tout le reste est identique. Vérification des identifiants, des liens locaux, des dimensions et des fichiers originaux, de la syntaxe JavaScript et des différences Git.
- Chromium 156.0.8078.79 sous Linux, écrans mobiles émulés, polices distantes non chargées. À 1 920 × 1 080, 1 440 × 900, 390 × 844 et 320 × 568, contrôle du premier chargement et du rechargement, avec et sans JavaScript. Retard volontaire du script d'au moins 1,25 s. À chaque rafraîchissement observé pendant cette transition, un seul élément de lecture visible, hauteur stable à moins d'un pixel, aucune requête MP4 avant action. Tabulation, focus visible, Entrée, transfert du focus, pause et contrôle de la légende de Laurène et des trois photos agrandies. À 390 et 1 440 px, une lecture déclenchée avant la fin du chargement du script se poursuit.
- En HTTP 206, essai du curseur natif à la souris en 1 440 × 900 avec transfert ralenti et au toucher émulé en 390 × 844. Avance vers 20,4 s, retour vers 6,4 s, en lecture puis en pause. Position stable en pause et progression du son et de l'image décodés à la reprise. Même parcours sans JavaScript en 1 280 × 720 et 360 × 800. Sans script, le déplacement dépend de la prise en charge des plages HTTP par le serveur.
- Simulation d'un serveur répondant en HTTP 200 sans plages avec JavaScript, en 1 440 × 900 et 390 × 844. Après transfert complet en mémoire, le curseur natif permet les mêmes déplacements dans les deux sens en lecture et en pause. Le repli peut nécessiter un second transfert. Pause à l'ouverture de la visionneuse et à la sortie de la page vérifiée.
- Contrôles avec et sans JavaScript sur les quatre formats ci-dessus et en 1 280 × 720, 360 × 800 et 844 × 390. Aucun débordement horizontal constaté. Menu, sommaire, ancres, réduction des animations, proportions, clavier et accès direct aux photos sans JavaScript. Avec script, filtres du trombinoscope, retour à « Tous », balayage, zoom, limites des séries et restitution du focus. Les 58 agrandissements (19 vues et 39 portraits) ont été contrôlés individuellement à 390 et 1 440 px.
- La politique réseau de l'environnement interdit l'accès HTTP direct à [la page de revue](https://fifres-tambours-provence-review.pages.dev/formation.html) (refus 403 du proxy). Le contrôle du déploiement repose sur le résultat Cloudflare Pages associé au commit sur GitHub. Les essais du lecteur sont locaux. Aucun essai sur iPhone, Android physique ou dans Safari.

**Validation à obtenir de Jérôme** — apprécier la luminosité des trois photographies sur ordinateur et smartphone et confirmer le bouton unique dès le premier affichage, après rechargement et lors des déplacements dans la vidéo sur téléphone réel. La validation définitive reste ouverte. Aucune fusion ni mise en production.

### 2 janvier 2027 — Validation provisoire de La formation

Jérôme a terminé l'examen de la troisième version de revue sur ordinateur et smartphone. Il considère la page « La formation » comme **provisoirement validée**, tout en réservant d'éventuels détails à peaufiner lors de la relecture générale avant le déploiement final. Préserver les acquis de cette version ; ne pas assimiler cette validation intermédiaire à une validation définitive ou à une autorisation de publication. Les pages encore à traiter sont Agenda, Archives, Galerie et Contact. La prochaine étape proposée est Agenda, en anticipant son articulation avec Archives pour éviter les doubles saisies lors du passage des manifestations futures aux manifestations passées. Le choix de l'ordre et de la conception reste soumis à Jérôme. Aucun test ni changement de code, d'images, de main ou de production par ChatGPT.

### 2 janvier 2027 — Nouvelle page à prévoir : la vie de la formation dans les coulisses

Jérôme confirme l'Agenda comme prochaine page à traiter. Il souhaite ajouter ultérieurement une page à part entière, au titre provisoire « Dans les coulisses », pour contrebalancer le sérieux du site et faire découvrir la dimension humaine, chaleureuse, conviviale et humoristique du régiment, y compris en civil. Cette page doit notamment donner aux musiciens l'envie de rejoindre la formation au-delà de la seule qualité musicale des prestations.

Orientation explicitement souhaitée : utiliser des photographies réelles, non transformées en dessins, et ajouter à certaines des bulles de texte dans l'esprit de la bande dessinée. Jérôme transmettra les documents et photographies dont il dispose. Attendre leur réception avant de déterminer les chapitres, l'architecture, le contenu, le titre définitif et les choix graphiques ou techniques. Ne pas anticiper leur rédaction ni lancer de mission Codex pour cette page. La nouvelle page est inscrite dans la feuille de route comme étape future ; l'Agenda reste la priorité immédiate. Aucun changement de code, de média ni de production.

### 2 janvier 2027 — Lancement de la conception d'Agenda

Jérôme confirme l'ouverture du chantier Agenda et valide le principe de connecter Agenda et Archives : une prestation doit basculer de l'Agenda vers les Archives dès qu'elle a été effectuée, en évitant les doubles saisies. Concevoir les deux pages autour d'un référentiel commun des manifestations, compatible avec l'architecture statique du site. Les modalités précises de bascule (date de fin, annulation, report, éventuelle confirmation de réalisation), les informations affichées et la direction graphique restent à définir avec Jérôme avant mission Codex. Aucun changement de code ni de production.

### 2 janvier 2027 — Agenda : trois statuts de manifestation validés

Jérôme valide les statuts **pressenti**, **confirmé** et **effectué** pour le référentiel commun Agenda/Archives. Les propositions pressenties ne doivent pas apparaître dans l'Agenda public ; les manifestations confirmées y figurent, même si certaines dates exactes restent à préciser ; les manifestations effectuées rejoignent les Archives. Le principe de bascule automatique déjà validé demeure, avec traitement des dates inconnues, annulations et reports à définir. Puisque GitHub est public, ne pas confondre masquage visuel et confidentialité des données pressenties : le mode de stockage non public de ces éventuelles propositions reste à convenir avant intégration.

Le calendrier de travail 2027 a été communiqué dans la conversation de conception ; les propositions et dates non confirmées restent à gérer hors des fichiers de publication. Aucune intervention sur le code ou les médias, aucune modification de main ou publication.

### 2 janvier 2027 — Orientation graphique d'Agenda et d'Archives

Jérôme souhaite un Agenda très visuel, efficace et interactif, avec peu ou pas de texte superflu, en contraste avec les pages riches en contenu éditorial. Il propose de combiner une frise chronologique et une carte géographique des lieux des manifestations ; les manifestations futures relèvent d'Agenda, les manifestations passées d'Archives. Retenir cette orientation pour la conception commune. Les modalités précises (disposition, interactions, fond de carte, informations des repères, affichage mobile) restent à définir et à valider avant intervention de Codex. Aucun changement de code ni publication.

Jérôme valide également le principe de synchronisation entre frise chronologique et carte géographique (sélection dans l'une répercutée dans l'autre) et le basculement entre les vues sur smartphone. Pour les Archives, la carte permettra notamment de visualiser le rayonnement géographique du régiment depuis sa création. Les modalités graphiques de réalisation restent à définir.

Jérôme approuve le schéma de principe présenté : frise chronologique à gauche, carte géographique à droite sur ordinateur, vues alternées sur smartphone et fiche illustrée de manifestation à la sélection. Il s'agit d'une validation d'organisation, pas d'une maquette graphique définitive. Prévoir une présentation soignée même en l'absence de dates confirmées, et ne pas afficher de propositions de prestations comme des manifestations confirmées. La réalisation reste à préparer.

### 2 janvier 2027 — Première mission de réalisation d'Agenda

Jérôme laisse l'initiative de la réalisation et confirme explicitement que Codex doit disposer d'une grande liberté artistique, à l'intérieur des principes déjà approuvés. Mission [MISSION_CODEX_AGENDA_V1.md](MISSION_CODEX_AGENDA_V1.md), enregistrée au commit `cc864329d5609436f7332c9262b72b3f5cb56f09`. Elle prévoit un Agenda essentiellement visuel, frise et carte synchronisées, vues alternées sur smartphone, un référentiel commun extensible aux Archives, les trois statuts et le classement automatique à date de fin (exceptions et dates incertaines à traiter), cartographie géographique ouverte/gratuite et accessible. Aucun événement 2027 non confirmé ne doit être publié. ChatGPT propose un démonstrateur séparé, explicitement fictif, uniquement pour permettre d'évaluer toutes les interactions en prévisualisation ; aucune proposition réelle de Jérôme dans ce démonstrateur. Cette décision et le choix technique/graphique de la carte restent à examiner avec la réalisation. Les Archives complètes seront conçues plus tard. Aucun changement de code ni de main, aucune publication par ChatGPT ; prochaine étape : réalisation Codex et revue par Jérôme.

### 2 janvier 2027 — Nouvelle décision : affichage public des manifestations pressenties

Jérôme souhaite désormais que les dates pressenties puissent apparaître dans l'Agenda avec une mention claire de leur caractère non définitif, afin que le public et notamment les musiciens disposent d'un calendrier prévisionnel consultable sans solliciter le directeur. Cette décision remplace la restriction antérieure, sans rendre publiques les notes privées de négociation. Données autorisées pour cette première revue : dimanche 2 mai 2027, Miramas, « Racino e Jitello » ; samedi 12 juin 2027, Colmars-les-Alpes, « Fête 1700 ». Les deux entrées sont **pressenties**, nullement confirmées. Dates précises et intitulés des deux manifestations communiqués par Jérôme ; aucun horaire, lieu précis ou détail supplémentaire supposé. Les autres prestations évoquées restent à préciser et à autoriser pour affichage. Une manifestation pressentie ne doit jamais basculer automatiquement dans Archives comme réalisée. La mission Agenda a été actualisée en conséquence (commit `e501741dde9d48ea81cda612914d82c61b370559`) ; conserver la liberté artistique et le reste des principes validés. Aucun changement de code ni de main, aucune mise en production.

**Précision validée par Jérôme :** l'Agenda public doit contenir seulement les manifestations dont la date précise (ou les dates précises pour plusieurs jours) est connue, qu'elles soient pressenties ou confirmées. Ne pas annoncer les deux manifestations de Fréjus tant que leurs dates ne sont pas fixées. Cette exigence remplace la possibilité d'afficher une période approximative ou une date à préciser. Les deux entrées déjà autorisées restent pressenties. Mission actualisée ; aucun code modifié ni publication.

### 2 janvier 2027 — Agenda V1, réalisation pour la revue de Jérôme

- [Agenda de revue](https://fifres-tambours-provence-review.pages.dev/agenda.html) et [démonstration séparée](https://fifres-tambours-provence-review.pages.dev/agenda-demo.html) sur Cloudflare Pages, branche `patrimoine-design-v2`. La validation graphique et ergonomique de Jérôme reste à obtenir. Pas de mise en production.
- Deux propositions autorisées uniquement, **« Pressenti — sous réserve de confirmation »** dans la frise, la fiche et la légende de la carte. Dimanche 2 mai 2027 à Miramas, *Racino e Jitello*. Samedi 12 juin 2027 à Colmars-les-Alpes, *Fête 1700*. Les repères localisent les communes, sans indiquer d'adresse. Aucun horaire, lieu précis, programme ou média supposé. Les manifestations sans date précise restent hors de l'Agenda.
- Frise ivoire à fil doré, losanges, rose des vents et carte au relief ocre bordée par la Méditerranée. Sélection dans les deux sens, fiche commune, accès aux autres dates d'une commune, zoom et recentrage. Sur petit écran, la bascule Dates / Carte conserve la fiche. Épingles claires avec point d'interrogation pour les propositions, pleines pour les confirmations. L'état vide ne crée aucune annonce. En-tête, navigation, pied de page et autres pages conservés.
- Fond géographique local dessiné dans le navigateur, sans clé, tuiles distantes ni géolocalisation. Natural Earth (domaine public), altitudes NASA/NGA SRTM (données ouvertes), GeoNames (CC BY 4.0), contours IGN ADMIN EXPRESS COG 2018 (Licence Ouverte). Relief régional, fond vectoriel au-delà, précision de repérage et non de guidage. [Sources, licences, limites et mode d'emploi](docs/agenda.md).
- Une seule saisie dans [data/agenda.json](data/agenda.json). Conserver l'identifiant, renseigner la date complète et le statut, n'ajouter `"annonce": true` à une proposition qu'après autorisation. Régénérer la liste HTML avec `node outils/agenda.mjs`, puis contrôler avec `node outils/test-agenda.mjs`. Sans JavaScript, la liste décrit le dernier état généré et ne peut expirer seule.
- [Classement partagé](js/manifestations.mjs) avec les futures Archives, sans écriture dans le référentiel. Une proposition échue disparaît sans être archivée. Une date confirmée change de vue à la fin connue ou à minuit après le dernier jour, heure de Paris. Ce calcul ne certifie pas la réalisation. Le responsable garde la main sur le statut effectué, les reports, les annulations et les non-réalisations. Aucun développement éditorial d'Archives.
- Démonstration publique signalée comme fictive, hors menu et en `noindex`, avec données séparées, référence fixe au 2 janvier 2027 et mêmes composants. Avant la publication finale, **retirer agenda-demo.html et data/agenda-demo.json** et vérifier leur absence.

#### Vérifications de la V1

- Chromium 156 local avec et sans JavaScript en 1 920 × 1 080, 1 440 × 900, 390 × 844, 320 × 568 et 844 × 390 paysage. Contrôles réussis sur les deux annonces et les six dates visibles de démonstration, la sélection croisée, les dates multiples au même endroit, les bascules mobiles, le clavier, Échap, le retour du focus, le menu, le zoom et le recentrage. Contrôles avec animations normales et réduites. Glissement horizontal sur le fond et défilement vertical de la page vérifiés en émulation tactile.
- Liste vide aux cinq formats. Simulations à 1 440 et 390 px avec une seule date hors Provence, 37 dates, fond retardé ou indisponible et ombrage absent. Frise et fiches accessibles pendant le chargement ou en cas d'échec du fond. Aucun débordement horizontal constaté.
- Tests Node avec dates injectées, en hiver et en été, sur plusieurs jours, fin à heure connue, dates inconnues ou invalides, statuts et exceptions. Contrôle avant et après minuit à Paris les 3 mai et 13 juin 2027, aucune des deux propositions ne rejoint automatiquement les Archives. Vérification des liens locaux, identifiants, références accessibles, séparation des données, intégrité des autres pages et reproduction à l'identique des deux HTML par le générateur.
- Limites de vérification : smartphones émulés, polices distantes bloquées pendant les essais, pas de test Safari ni sur appareil physique. Le proxy de l'environnement refuse l'accès direct à pages.dev (HTTP 403 au tunnel). Vérification du déploiement par le contrôle Cloudflare Pages associé au commit sur GitHub. À revoir sur appareils réels, notamment la lisibilité des repères, la position des fiches et le confort du passage entre les deux vues.

### 2 janvier 2027 — Campagne documentaire complémentaire, document 01

Jérôme souhaite consacrer la séance à la collecte, l'analyse et l'inventaire de nouveaux documents, éventuellement pour différentes pages, sans nouvelle mission Codex ni intervention technique. Document 01 : `liste_prestations.txt`, fourni par Jérôme et conservé dans la Bibliothèque ; original inchangé. Inventaire de travail de 38 manifestations datées de 2020 à 2026, dans 18 communes/libellés de communes distincts. Répartition : 2020 (1), 2021 (2), 2022 (5), 2023 (9), 2024 (4), 2025 (7), 2026 (10). Deux manifestations de deux jours sont comptées chacune comme une seule entrée. Six entrées ne donnent que la date et la commune, sans nom de manifestation. La liste mêle différents formats de date et une inversion d'ordre en 2025 ; quelques graphies sont à vérifier et normaliser avec l'accord de Jérôme. Ne pas inventer d'intitulés, horaires, lieux précis ou détails d'événements. Document très pertinent comme base chronologique et cartographique de la future page Archives ; exhaustivité et détails à confirmer, iconographie à associer ultérieurement. Aucun import de données dans le site, aucune modification du fichier source ni annonce publique. Réserve documentaire, en attente de la conception d'Archives et des validations du responsable.

### 2 janvier 2027 — Campagne documentaire complémentaire, documents 02 à 04

Jérôme a transmis trois PDF d'une page conservés dans la Bibliothèque, originaux inchangés : `intervention_presidente_1.pdf`, `_2.pdf`, `_3.pdf`. Ils forment un dossier cohérent de textes préparés pour les interventions de la présidente de La Miougrano lors de l'inauguration et de la remise du drapeau, dans le contexte de la Fête du raisin. La date n'est pas inscrite sur les documents ; le rapprochement avec la première sortie officielle du 8 août 2020 et l'identité de la présidente sont cohérents avec les renseignements déjà validés, mais à confirmer par Jérôme s'il convient d'attribuer/citer publiquement les textes. Les indications de mise en scène montrent qu'il s'agit de textes préparatoires ; ils ne prouvent pas à eux seuls que tout a été prononcé ou exécuté exactement comme écrit.

- Doc. 02 : allocution principale, rappel de la pratique du fifre et du tambour à La Miougrano, de la création de la formation, des uniformes et instruments restaurés, du nouveau pupitre de tambours basses, du répertoire et des remerciements à l'équipe. Intérêt majeur comme témoignage contemporain ; formule évocatrice « une pratique propre alliant la rigueur militaire à la gaieté provençale ». Proposition non validée : courte citation documentaire près de la remise du drapeau dans « Les premiers pas » (La formation), ou pièce consultable depuis l'entrée inaugurale des Archives, sans redondance ni modification du texte déjà validé. Toute diffusion du discours nécessite accord, attribution et distinction entre texte préparé et paroles effectivement prononcées.
- Doc. 03 : bref texte d'acclamations et de vœux en français/provençal, intérêt patrimonial et humain, éventuellement à associer au premier événement des Archives, à conserver surtout comme pièce du dossier.
- Doc. 04 : déroulement annoncé de la Fête du raisin, messe de bénédiction puis retraite aux flambeaux et programme du lendemain. Intérêt documentaire pour la chronologie de la journée inaugurale, sans assimiler le programme annoncé à une preuve d'exécution. Moins pertinent pour une publication autonome.

Les trois documents sont répertoriés, sans intégration au site, publication, retouche des pages validées ou nouvelle mission Codex. L'attribution, la date correspondant précisément au dossier et l'autorisation de diffusion restent à valider.

Jérôme approuve le principe d'un extrait du discours présenté entre guillemets, dans l'esprit des citations de Rousseau et de Grétry déjà présentes sur le site. Proposition d'extrait à lui soumettre : « Sans le savoir, nos musiciens et musiciennes défendaient et développaient un savoir faire particulier, une pratique propre alliant la rigueur militaire à la gaieté provençale. » Le choix exact, l'attribution et la disposition restent à valider avant ajout à La formation. Aucun changement de texte validé, aucune mission Codex.

**Confirmation de Jérôme :** le document 02 (`intervention_presidente_1.pdf`) est bien le discours lu par Nicole Lyan lors de la remise du drapeau le samedi 8 août 2020. L'attribution, la date et la lecture effective de cette allocution sont donc certifiées par le responsable ; la réserve documentaire concernant ces points est levée. L'extrait exact proposé et son intégration restent à valider séparément. Ne pas modifier le site à ce stade.

### 2 janvier 2027 — Campagne documentaire complémentaire, document 05

Jérôme propose la photographie `fifre_healy_3.webp`, conservée dans la Bibliothèque, pour renouveler l'illustration des fifres à dix trous dans la page Les instruments. La photographie actuellement intégrée (`images/patrimoine/instruments/fifres/fifre-dix-trous.webp`) montre un instrument sombre sur fond rouge, au format horizontal. La nouvelle photographie présente deux instruments de teintes contrastées en entier, sur un fond clair, au format vertical étroit. Intérêt visuel et comparatif évident ; réserve : les trous du fifre sombre sont peu lisibles dans les ombres, et le format vertical est différent de l'image actuelle. Proposer lors de la reprise une orientation horizontale et, si nécessaire, un éclaircissement très modéré des ombres, sans recadrage des instruments ni déformation ; ces ajustements et la légende définitive restent à valider. Original inchangé ; aucun remplacement actuel, aucune mission Codex.

### 2 janvier 2027 — Agenda V1 : retour très favorable de Jérôme

Après examen sur ordinateur et smartphone réel, Jérôme exprime un enthousiasme marqué pour la première réalisation de Codex : fleur de lys sous le titre Agenda, frise chronologique et repères en losanges, fond de carte à l'aspect ancien et harmonie de ses tons avec l'ensemble de la page. Aucun défaut ou souhait de correction signalé pour l'instant. Conserver cette direction artistique et ces acquis lors des prochaines étapes, notamment réfléchir à leur réutilisation cohérente dans Archives. Retour favorable à ce stade, sans assimiler cette appréciation à une validation définitive de publication. Aucun test ni changement de code par ChatGPT ; aucune nouvelle mission Codex durant la séance documentaire.

### 2 janvier 2027 — Lancement des Archives et de deux compléments

Jérôme confirme le souhait de pages jumelles Agenda/Archives : reprendre le graphisme réussi (fleur de lys, frise avec losanges, fond cartographique ancien, palette et ergonomie), les interactions et le référentiel commun, avec filtre par année et vue globale « Toutes les années ». Il autorise dans la même mission l'intégration des 38 manifestations effectuées de 2020 à 2026 issues de `liste_prestations.txt`, l'ajout de la citation de Nicole Lyan dans « Les premiers pas » (La formation) et le remplacement ciblé de l'image des fifres à dix trous par `fifre_healy_3.webp` (Les instruments). La citation et son attribution sont enregistrées dans `textes-valides/formation-citation-nicole-lyan.md` (commit `73bb2234a297c6b8920ccec733cb5c271d037e5c`), reproduites littéralement. L'original de la photographie sera à joindre par Jérôme à Codex ; pas de retouche colorimétrique non autorisée, présentation et légende à revoir.

Mission [MISSION_CODEX_ARCHIVES_V1_ET_COMPLEMENTS.md](MISSION_CODEX_ARCHIVES_V1_ET_COMPLEMENTS.md), commit `a6afb2121737fca96349f4fce1b011af6a802735`. Les 38 lignes sources sont reproduites dans la mission, avec répartition et consignes de ne pas inventer les six intitulés manquants, géolocalisation vérifiée à l'échelle communale et deux événements multi-jours. Première proposition de vue globale, regroupement par année, plus récentes d'abord, à évaluer en revue. Les deux annonces pressenties d'Agenda, le rendu apprécié et les autres pages validées restent inchangés. Validation Cloudflare après réalisation par Codex ; aucune intervention sur le code ou les images par ChatGPT, aucune fusion ou mise en production.

### 2 janvier 2027 — Archives V1 et citation de Nicole Lyan, revue graphique en attente

[Mission](MISSION_CODEX_ARCHIVES_V1_ET_COMPLEMENTS.md) sur `patrimoine-design-v2`. Prévisualisation Cloudflare uniquement. [Archives](https://fifres-tambours-provence-review.pages.dev/archives.html) · [La formation](https://fifres-tambours-provence-review.pages.dev/formation.html) · [Les instruments](https://fifres-tambours-provence-review.pages.dev/instruments.html). Le retour très favorable sur Agenda guide cette adaptation. Aucune validation définitive de publication.

#### Réalisation

- Ouverture sur « Toutes les années » pour voir d’emblée le rayonnement géographique de la formation. Les dates vont de la plus récente à la première prestation officielle du 8 août 2020, par année. Même fleur de lys, frise à losanges, palette, fond géographique et commandes qu’Agenda. Le filtre reste accessible au défilement, agit sur les deux vues et se complète avec les années des nouvelles archives. Sur smartphone, Dates et Carte conservent le filtre et la sélection. Les repères regroupent les prestations répétées. Dans la fiche, un sélecteur permet notamment de rejoindre directement l’une des douze dates de Fréjus.
- Import contrôlé ligne à ligne dans [data/agenda.json](data/agenda.json). 38 manifestations au statut `effectué`, dans 18 communes. De 2020 à 2026, les effectifs sont respectivement de 1, 2, 5, 9, 4, 7 et 10. Les week-ends à Signes et Gémenos comptent chacun pour une manifestation. Six titres restent à compléter sous « Prestation ». Les deux propositions 2027 restent strictement identiques. Aucun événement de démonstration importé.
- [Guide de maintenance et provenance](docs/agenda.md) mis à jour avec le détail des graphies et codes INSEE. Normalisation des dates, des initiales et des libellés Besse-sur-Issole, La Roque-d'Anthéron, Foire aux santons, Festival des vents, Félibrige et Saint-Éloi. Tri des dates de 2025, sans modification de leur valeur. Le libellé du 13 juin 2026 est conservé sans extrapoler la nature du label. Positions communales calculées à partir des contours IGN ADMIN EXPRESS COG 2018 diffusés par Grégoire David sous Licence Ouverte. Contrôle de l’inclusion des points après arrondi. Fond local existant inchangé, sans nouveau service cartographique.
- Une seule saisie. Depuis la racine, `node outils/agenda.mjs` produit les deux listes de secours et `node outils/test-agenda.mjs` vérifie le classement. Les Archives distinguent « Date échue — réalisation à vérifier » de « Effectué ». Les propositions échues, annulations, reports et non-réalisations ne deviennent pas des prestations réalisées. Sans script, la liste reste celle de la dernière génération. Démonstration inchangée et toujours à retirer avant publication.
- La formation, « Les premiers pas ». Citation littérale de Nicole Lyan sous les deux photographies de la cérémonie, avant le départ du défilé. Attribution et date conformes au [document validé](textes-valides/formation-citation-nicole-lyan.md). Aucun changement aux autres textes, photographies, à la vidéo ou au trombinoscope.

#### Contrôles et limites

- Chromium 156 local en 1 920 × 1 080, 1 440 × 900, 390 × 844, 320 × 568 et 844 × 390 paysage. Vérifications de la vue générale et des sept années, des décomptes, de la séparation des repères, de la synchronisation, de la sélection multiple à Fréjus, des fiches, du clavier, du retour de focus, du zoom et du recentrage. Bascule et gestes tactiles sur les trois formats mobiles. Essais avec et sans animations, sans script et en cas d’échec du fond. Citation contrôlée caractère par caractère et ouverture des photographies de la cérémonie testée. Les captures d’ouverture d’Agenda sont identiques aux captures de la V1 sur les cinq formats. Les pages HTML Agenda et démonstration, les menus et les pieds de page sont inchangés.
- Ouverture et fermeture des 38 fiches contrôlées à 1 440 et 390 px. Référentiel de 11 982 octets, fond local réutilisé de 912 264 octets avant compression HTTP. Lors d’une mesure locale par format avec des tests en parallèle, création des boutons de la frise en 1,75 s et 1,33 s respectivement, puis repères disponibles à 2,16 s et 2,14 s depuis le début de la navigation. Ces temps ne mesurent pas le réseau Cloudflare. Tests à dates injectées, avec bascule à minuit à Paris, heure de fin, plusieurs jours, exceptions, extension du filtre à 2027 et distinction entre date échue et réalisation attestée.
- Smartphones émulés, polices distantes désactivées. Rendu sur appareils réels à revoir. La consultation directe de pages.dev est refusée par le proxy de cet environnement (403 au niveau du tunnel). Le contrôle du déploiement repose sur le résultat Cloudflare Pages du commit de revue dans GitHub.

#### Deux compléments en attente

- La Garde, le 18 mai 2025, reste dans la frise et dispose de sa fiche. Le département n’est pas précisé. Les homonymes du Var et des Alpes-de-Haute-Provence ont des contours distincts. En attendant la précision de Jérôme, 17 communes disposent d’un repère, sans attribuer une position incertaine à la dix-huitième.
- Instruments inchangés. L’image intégrée au message est visible, mais aucun fichier original `fifre_healy_3.webp` n’est accessible dans l’espace de travail. Une archive ZIP a été demandée. Après réception, conserver l’original et l’ancien fichier, proposer une présentation horizontale des deux fifres entiers et la légende « Fifres à dix trous. », puis contrôler l’agrandissement. Aucune substitution ou retouche de luminosité. L’éventuel éclaircissement des ombres du fifre sombre resterait soumis à accord séparé.

### 2 janvier 2027 — Archives et Instruments, deux compléments réalisés

- Jérôme confirme La Garde dans le Var (83). La fiche du 18 mai 2025 conserve son identifiant et reçoit le centroïde de la commune INSEE 83062, vérifié dans le contour IGN ADMIN EXPRESS COG 2018 (longitude 6,01929°, latitude 43,12678°). Ce repère communal ne précise pas le lieu de la prestation. Les 18 communes des 38 manifestations sont désormais cartographiées. La liste de secours a été régénérée pour cette seule entrée.
- Dans « Des instruments de qualité », la photographie originale `fifre_healy_3.webp` (579 × 2 048 px) remplace l’ancienne illustration à l’écran. Le fichier reçu est conservé octet pour octet et l’ancien fichier reste disponible. Rotation d’affichage horizontale dans le volet et en agrandissement paysage, orientation d’origine en agrandissement portrait. Les deux fifres restent entiers, sans étirement ni correction de lumière ou de couleur. Légende proposée pour la revue visuelle « Fifres à dix trous. » et texte alternatif adapté.
- Contrôles réussis sous Chromium 156 aux formats 1 920 × 1 080, 1 440 × 900, 390 × 844, 320 × 568 et 844 × 390, mobiles émulés. Sélection de La Garde dans les deux sens entre frise et carte, 18 repères en vue générale et 6 en 2025, proportions et légende de la photographie, agrandissement isolé sans flèches ni compteur, fermeture par Échap et retour du focus. Sans JavaScript, fiche et lien direct vers l’original vérifiés. Tests de classement Agenda/Archives réussis. Revue visuelle sur Cloudflare à effectuer.

### 2 janvier 2027 — Validation des Archives V1 et nouvelle piste iconographique

Jérôme valide le rendu sur smartphone et ordinateur après les deux compléments (La Garde dans le Var et nouvelle illustration des fifres à dix trous). Conserver le graphisme, l’ergonomie et la cartographie appréciés ; validation de cette étape de revue, distincte de l’autorisation de publication finale.

Jérôme souhaite enrichir les Archives par l’accès à une galerie de photographies à partir du repère d’une ville lorsque l’on consulte une année. Proposition de conception à examiner : accès également par la frise, aperçu et bouton « Voir la galerie » dans la fiche de la manifestation, galerie agrandissable avec navigation entre les images ; distinguer les différentes manifestations d’une même commune dans une même année. Les associations date–manifestation–photographies restent à établir à partir des ressources existantes et à valider avec Jérôme. Ne pas attribuer une photographie à une manifestation sans identification certaine. Aucune intervention sur le code ni nouvelle mission Codex à ce stade.
### 2 janvier 2027 — Archives : sélection photographique validée, Fréjus, 8 août 2020

Jérôme a terminé la collecte de cette manifestation (26 photographies candidates supplémentaires). Il valide une galerie resserrée de 12 photographies, dont 8 nouvelles et 4 déjà présentes sur le site, et leur ordre ci-dessous. Couverture proposée : série 1, photo 2. Les originaux des nouvelles photographies sont dans la Bibliothèque ; réutiliser les fichiers du site sans duplication pour les quatre autres. Les numéros des séries correspondent à l'ordre des envois dans la conversation.

| Ordre | Sujet / repère de travail (pas une légende publique) | Fichier source |
|---|---|---|
| 1 | Départ du défilé devant le buste de l'abbé Sieyès | images/formation/reportage/01/premier-defile-lumiere.webp |
| 2 | Fifres et tambours en défilé (série 1, photo 2 ; couverture proposée) | P1080025(1).webp |
| 3 | Les cinq tambours (série 1, photo 4) | P1080032.webp |
| 4 | Musiciens devant les anciennes pierres de Fréjus (série 2, photo 3) | 117590866_1613806822113115_2443102219787344299_o.webp |
| 5 | Vue d'ensemble de la cérémonie (série 1, photo 8) | P1080053.webp |
| 6 | Remise du drapeau | images/formation/reportage/01/remise-drapeau.webp |
| 7 | Drapeau déployé (série 1, photo 12) | P1080059 - 2(1).webp |
| 8 | Drapeau du régiment et bannière des Amis de Saint-François de Paule (série 1, photo 16) | P1080072 - Copie.webp |
| 9 | Bénédiction du drapeau | images/formation/reportage/01/benediction-drapeau.webp |
| 10 | Fifres dans la cathédrale (série 1, photo 18) | 117431846_10218185211966965_2099120812047441197_o(1).webp |
| 11 | Formation en nocturne (série 2, photo 1) | P1080106.webp |
| 12 | Jérôme Orlandini et Rolland Peyré | images/formation/reportage/01/rolland-peyre.webp |

Jérôme confirme l'ordre chronologique hormis la photographie de Rolland Peyré, prise avant le défilé et placée volontairement en conclusion. Précision factuelle de Jérôme : la bannière visible sur la photo 16 appartient aux Amis de Saint-François de Paule, présents avec des bravadeurs qui ont tiré des salves de mousqueterie. Ne pas l'appeler bannière de Fréjus.

Orientation éditoriale demandée : privilégier un récit de la journée plutôt que des légendes décrivant chaque image ; ne conserver une légende ponctuelle que si elle apporte un renseignement utile. Le texte du récit reste à proposer et à valider. Les descriptions du tableau servent uniquement à identifier les fichiers. Poursuivre la collecte dans l'ordre des manifestations à partir du 13 juillet 2021, Le Muy. Pas de modification du code ni de nouvelle mission Codex à ce stade.

### 2 janvier 2027 — Archives : vidéo validée, Fréjus, 8 août 2020

En complément des 12 photographies déjà validées, Jérôme valide le choix d'une seule vidéo de défilé. Il a lui-même effectué le découpage du fichier initial `defile_04.mp4` et transmet la version définitive à retenir : `defile_04(1).mp4` (Bibliothèque, identifiant `libfile_fde3_f-d0c0ba02701c819181756d019be22e19_e1e7686d8cd081918ba8405517346178`). Utiliser cette version et non le fichier initial ; ne pas la redécouper sans accord explicite. Lecture à la demande avec son original. Les 12 photographies et leur ordre restent inchangés. Le récit de la journée reste à valider avant intégration. Aucune intervention sur le code ni nouvelle mission Codex à ce stade.

### 2 janvier 2027 — Archives : Le Muy, 13 juillet 2021

Jérôme confirme l'absence de photographies pour cette manifestation et propose comme unique média candidat la vidéo `le_muy_2021.mp4` (Bibliothèque, identifiant `libfile_fde3_f-b245978a2f28819188bce14bdeba6b40_e1e7686d8cd081918ba8405517346178`). Sélection à confirmer par Jérôme après examen, puis éventuel découpage à définir avant intégration. Aucun changement de code ni nouvelle mission Codex.

Jérôme a raccourci lui-même la vidéo et transmet `le_muy_2021_2.mp4` (Bibliothèque, identifiant `libfile_fde3_f-3371a834009c8191afc5f5088a4c5906_e1e7686d8cd081918ba8405517346178`). Jérôme confirme cette version raccourcie comme unique média de la manifestation ; aucune autre coupe demandée. Aucun changement de code.

### 2 janvier 2027 — Archives : Fréjus, Fête du raisin, 6 août 2021

Jérôme transmet les deux seuls documents dont il dispose pour cette manifestation : une photographie de groupe (`230797540_1905546869604943_8220949202030097742_n.webp`, Bibliothèque `libfile_fde3_f-eddf46460d6081919e8de7512e50432c_e1e7686d8cd081918ba8405517346178`) et la vidéo `frejus_2021.mp4` (Bibliothèque `libfile_fde3_f-c85ff3a242f481918ba71725a8662aee_e1e7686d8cd081918ba8405517346178`, 4 min 05 s, 1920 × 1080). Proposition : conserver la photo et une version raccourcie de la vidéo (prestation nocturne devant la mairie et défilé ; alternance de plans horizontaux et verticaux). Sélection et découpage à confirmer par Jérôme ; aucune modification des fichiers ni du code.

Jérôme a raccourci lui-même la vidéo pour privilégier la prestation statique devant la mairie au format paysage et éviter la suite comportant des bandes noires latérales. Version à retenir : `frejus_2021_2.mp4` (Bibliothèque, identifiant `libfile_fde3_f-68578153f9dc8191a2d9198510de15cf_e1e7686d8cd081918ba8405517346178`), associée à la photographie de groupe ci-dessus. Ne pas imposer de durée minimale ni effectuer de nouvelle coupe sans accord. Pas de modification du code.

### 2 janvier 2027 — Archives : ajout d'une manifestation omise en 2021

Jérôme confirme une date manquante dans la liste initiale : samedi 18 décembre 2021, Fréjus, Foire aux santons (effectuée). À ajouter dans le référentiel `data/agenda.json` et les listes de secours lors de la prochaine mission Codex, sans modifier les autres dates. Le recensement corrigé est de 39 manifestations (3 en 2021), toujours 18 communes ; le site comporte encore 38 manifestations jusqu'à intégration. Collecte documentaire à effectuer pour cette nouvelle entrée avant de passer à 2022. Aucun changement de code ni nouvelle mission Codex à ce stade.

Pour la Foire aux santons du 18 décembre 2021, Jérôme ne dispose que d'une vidéo, qu'il a lui-même raccourcie en un extrait musicalement cohérent selon lui. Fichier à retenir proposé : `prestation_decembre_2021_2.mp4` (Bibliothèque, identifiant `libfile_fde3_f-e7e2a484b8f48191a50ddb3ec2aff0e3_e1e7686d8cd081918ba8405517346178`, 13,63 s, 1920 × 1080), défilé en journée dans les rues de Fréjus. Malgré un cadrage légèrement incliné, les musiciens sont suffisamment visibles ; intérêt documentaire. Aucune photographie disponible. Jérôme valide cette version comme unique média de la manifestation, sans nouvelle coupe. Aucun changement de code.

### 2 janvier 2027 — Archives : rectification de la date d'Entrevaux en 2022

Jérôme corrige la date de la prestation d'Entrevaux initialement recensée le 14 juillet 2022 : elle a eu lieu le dimanche 10 juillet 2022, avant Le Muy du 13 juillet. Rectifier l'entrée `prestation-2022-07-14-04076` dans `data/agenda.json` ainsi que les éventuelles références et listes de secours lors de la prochaine mission Codex ; ne pas créer de doublon. Le total corrigé reste de 39 manifestations. Commencer la collecte 2022 par Entrevaux le 10 juillet. Site et code inchangés à ce stade.

### 2 janvier 2027 — Archives : Entrevaux, 10 juillet 2022, sélection proposée

17 photographies reçues ; Jérôme précise qu'il ne dispose pas de vidéo. Proposition de 9 photographies, en ordre narratif (chronologie exacte non vérifiée), à valider :

| Ordre | Repère de travail (pas une légende publique) | Fichier source |
|---|---|---|
| 1 | Pont, formation et citadelle, couverture proposée | 470589378_893127562809344_6814015569900642151_n.webp |
| 2 | Porte-drapeau dans les ruelles | 904704335_1418795646909197_2379818373981534827_n.webp |
| 3 | Fifres en défilé dans le village | 904965625_1418795566909205_6617738278014189268_n.webp |
| 4 | Musiciens jouant devant le public | 470521843_893127416142692_6985642635371932651_n.webp |
| 5 | Formation sur les marches, tambours et drapeau | 470561061_893128456142588_7174390907192463038_n.webp |
| 6 | Pupitre des fifres devant la porte d'Italie | 470680288_893128522809248_6517542683720765116_n.webp |
| 7 | Sept tambours avec leurs instruments | 905457355_1418795046909257_5517309868230029464_n.webp |
| 8 | Dames en costumes civils du XVIIIe siècle et musiciens | 470568424_893127649476002_7547891467320101799_n.jpg |
| 9 | Enfants de la formation | 470585743_893127759475991_3775214761669670875_n.jpg |

Écarter les vues redondantes. Originaux dans la Bibliothèque ; aucune retouche ni modification de code. Jérôme valide les neuf photographies, leur ordre narratif et la couverture (plan le plus large du pont et de la citadelle).

### 2 janvier 2027 — Archives : Le Muy, 13 juillet 2022

Jérôme confirme ne disposer d'aucune photographie ni vidéo pour cette manifestation. Conserver la prestation dans la frise et la carte, sans galerie ni média de substitution. Collecte terminée pour cette date ; prochaine manifestation : Fête du raisin, Fréjus, vendredi 5 août 2022. Aucun changement de code.
