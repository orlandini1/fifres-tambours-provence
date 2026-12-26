# État d'avancement

## Situation actuelle

Les étapes 1 et 2 de la feuille de route du 24 décembre 2026 ont été validées par le responsable après essais sur ordinateur et smartphone. L’étape 3 a été acceptée techniquement et enregistrée sur `patrimoine-design-v2` au commit `01d1446`. La validation graphique et ergonomique définitive reste liée aux essais sur Netlify. Le complément consacré à Fréjus est en attente de validation locale. L’étape 4 n’est pas engagée.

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

## Complément au chapitre 05 — Les fifres et tambours à Fréjus à travers les siècles

Travail local sur `patrimoine-design-v2`, à partir de `01d1446`. Le balisage des autres chapitres et celui des trois volets historiques de Fréjus ont été comparés à cette version et conservés intégralement. Aucune autre page modifiée. Aucun commit ni envoi de ce complément avant validation.

### Panorama de Fréjus vers 1650

Le réseau de développement refusait les requêtes vers le Rijksmuseum et la Société d’histoire de Fréjus. Les deux originaux transmis dans `Gravures_Frejus_Silvestre_HD.zip` ont été copiés dans `images/patrimoine/` et comparés octet par octet aux fichiers de l’archive.

- À gauche, `frejus-silvestre-aqueduc.jpg`, 5 308 × 2 860 pixels, [Rijksmuseum 200255468](https://id.rijksmuseum.nl/200255468).
- À droite, `frejus-silvestre-ville.jpg`, 5 418 × 2 868 pixels, [Rijksmuseum 200255467](https://id.rijksmuseum.nl/200255467).

Le fichier `frejus-silvestre.svg` assemble les deux JPEG par liens relatifs. Ces trois fichiers doivent rester ensemble. Le montage aligne les filets supérieur et inférieur des cadres par translation et mise à l’échelle uniforme de la partie gauche (+0,76 %). Les marges de montage sont masquées dans la composition. Les inscriptions gravées sont conservées et le trait de jonction reste perceptible à fort grossissement. Aucun dessin reconstitué et aucune retouche des originaux.

Dans `patrimoine.html`, le panorama occupe la largeur du chapitre. La légende crédite Israël Silvestre et renvoie aux deux notices du Rijksmuseum. La commande Agrandir ouvre une visionneuse propre à Fréjus, avec zoom, vue entière, glissement tactile, déplacement à la souris ou avec les flèches et fermeture par Échap ou par bouton. Sur téléphone, l’agrandissement s’ouvre sur la ville. Sans JavaScript, le lien ouvre directement le SVG agrandi.

### Frise et références

La frise dorée comporte neuf dates de 1541 à 1783. Les références du chapitre initial sont reprises et les deux événements de 1687–1688 partagent une date. La sélection initiale met en valeur CC 179. Le tableau distingue sept fifres et six tambours venant de Callas, Grasse, Roquebrune et Callian des tambours comptés séparément. Le paragraphe fourni sur les « petites bravades » suit le tableau.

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
