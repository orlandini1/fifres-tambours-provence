# Répertoire — intégration des 43 notices

31 décembre 2026 · Branche `patrimoine-design-v2` · [Cahier des charges](MISSION_CODEX_NOTICES_REPERTOIRE.md) · [Inventaire](INVENTAIRE_NOTICES_REPERTOIRE.md)

## Livraison et validation

La prévisualisation est destinée à la revue de Jérôme sur ordinateur et smartphone. La validation visuelle, les légendes proposées et la vérification des droits restent ouvertes. Aucune fusion ni publication définitive.

Base de travail `19026ad221ad970da101d775864d5e0f19d40207`. [Commit d’intégration `763569e26e163663e5345576aeca32b7335325f4`](https://github.com/orlandini1/fifres-tambours-provence/commit/763569e26e163663e5345576aeca32b7335325f4). La branche distante a été contrôlée après l’envoi. Les identifiants Git des 20 fichiers livrés et des 34 MP3 correspondent aux fichiers locaux.

Le [contrôle Cloudflare Pages sur GitHub](https://github.com/orlandini1/fifres-tambours-provence/runs/163861485877) est terminé avec le résultat `success` et le message « Deploy successful! » pour ce commit. [Prévisualisation précise de l’intégration](https://0eb6b4b5.fifres-tambours-provence-review.pages.dev/repertoire.html) · [Adresse habituelle de revue](https://fifres-tambours-provence-review.pages.dev/repertoire.html).

Le proxy de l’environnement bloque la connexion au domaine de revue avant d’atteindre le site (HTTP 403). La consultation web externe n’a pas pu ouvrir les adresses. Le statut du déploiement est confirmé par Cloudflare via GitHub. Les essais de rendu et d’interaction ci-dessous concernent la copie locale. La mise à jour documentaire suivant ce déploiement ne change aucun fichier du site.

## Réalisation

- **[repertoire.html](repertoire.html)** contient les 43 notices publiques, les crédits, les légendes, les liens de source, la frise et une seule mention multipiste entre le filtre et les listes. Les intitulés suivent les titres validés sans les suffixes de version. Les identifiants, l’ordre, les quatre introductions, le portrait et la citation de Rousseau restent inchangés. Les anciens textes provisoires ont été retirés. Les sources éditoriales et les MP3 sont intacts.
- **[css/repertoire.css](css/repertoire.css)** présente le texte sur fond ivoire avec titre bordeaux, repère de rubrique et filet doré. Les portraits et la pochette accompagnent le récit sur grand écran. Les manuscrits et documents horizontaux passent sous le texte. Les deux pages du conducteur se côtoient sur grand écran et se suivent sur téléphone. Les notices sans illustration ont une largeur de lecture réduite. Les règles propres au livret évitent notamment le style générique de la classe `.notice` et préservent la visibilité de la commande de pause.
- **[js/repertoire.js](js/repertoire.js)** utilise le contenu de chaque ligne, jamais une recherche par titre. Le titre et le « + » constituent une seule cible nommée par air et rubrique. Un dialogue natif conserve sa fermeture au-dessus du défilement. Une seconde vue permet de consulter l’image entière, puis de zoomer et de parcourir ses détails. Échap revient d’abord à la notice puis au bouton d’origine. La réduction des animations désactive la transition.
- Le lecteur reste fixe et utilisable. Pendant la consultation, ses commandes font partie du dialogue, à la même position. La hauteur du lecteur est réservée en bas et le même objet audio continue de jouer. Le filtre reste en place. Il n’y a pas de lecture automatique ni de continuité ajoutée entre pages.
- Sans script, chaque titre ouvre un volet HTML natif. Les illustrations mènent directement aux images et les 34 MP3 disposent de commandes natives. Le filtre, la fenêtre superposée, le zoom intégré et le lecteur commun nécessitent JavaScript. Ouvrir un fichier seul dans ce mode peut interrompre l’écoute.
- **[images/repertoire/notices/](images/repertoire/notices/)** contient les 13 originaux et deux rendus PNG, soit 8 851 076 octets au total. Le chargement est différé. Aucune requête initiale pour ces images ou pour un MP3 lors des essais avec script. Le ZIP et le PDF original restent hors du dépôt. Les seuls documents de suivi modifiés ou créés sont ce rapport et [ETAT_AVANCEMENT.md](ETAT_AVANCEMENT.md).

## Contrôles éditoriaux et techniques

| Rubrique | Notices | Avec MP3 | Sans MP3 |
|---|---:|---:|---:|
| Défilé | 19 | 18 | 1 |
| Chambre | 11 | 4 | 7 |
| Projets | 11 | 10 | 1 |
| Au fil de notre répertoire | 2 | 2 | 0 |
| **Total** | **43** | **34** | **9** |

- Comparaison du contenu de chaque dialogue avec son fichier Markdown de référence. Les 167 paragraphes ou lignes de crédit et les 130 passages en italique du récit et des crédits correspondent aux sources. Contrôle séparé des cinq repères de la frise, de leurs positions et de leur texte. Les crédits de J. Benoît et S. Southard restent distincts. La tradition de 1781 figure seulement dans le récit. La citation de Grétry et son attribution précèdent la notice des Janissaires. Aucun ajout de note administrative ou de référence de travail dans les notices.
- Comparaison des chemins et des durées avec la base Git, contrôle des 34 fichiers par identifiant de contenu Git et décodage intégral avec FFmpeg sans erreur. Lecture effective du début de chacun dans Chromium à 1 440 × 900, contrôle des titres, rubriques, durées et passage suivant/précédent aux deux extrémités. Ce contrôle ne constitue pas une écoute critique.
- Empreinte SHA-256 du ZIP de 8 859 184 octets conforme, `f35de1cf61b7d248432e8edee3346475752a84056f06eaf285c0a4a7b6969845`. Manifeste identique à celui de la mission. Intégrité ZIP, tailles, dimensions et empreintes des 13 illustrations vérifiées avant et après copie. Toutes restent entières.
- Conducteur corrigé de 597 627 octets, SHA-256 `2b3ed2575e345ae17edab6dea3f5cfd8d5a5c681eeb92619b9fc07cd3567e4ec`. Deux pages A4 contrôlées avec pdfinfo, rendues en couleur avec pdftoppm à 180 ppp, 1 488 × 2 105 pixels chacune. Seul conducteur contemporain intégré. Aucun bouton de téléchargement. Un média consultable reste techniquement enregistrable.

## Tests locaux

Chromium 156 sous Linux, via Playwright et serveur HTTP local avec requêtes par plages pour l’audio. Le téléphone est émulé avec écran tactile. Les ressources externes, dont la police distante, ne sont pas chargées pendant ces essais.

| Fenêtre en pixels | 43 notices et filtre 43/34 | Sans script, notices et audio natifs | Consultation pendant l’écoute |
|---|---|---|---|
| 1 920 × 1 080 | Conforme | Conforme | Conforme |
| 1 440 × 900 | Conforme | Conforme | Conforme |
| 390 × 844 | Conforme | Conforme | Conforme |
| 320 × 568 | Conforme | Conforme | Conforme |
| 844 × 390 | Conforme | Conforme | Conforme |
| 568 × 320 | Conforme | Conforme | Conforme |

- Ouverture des 43 fenêtres à chaque format, contrôle des noms accessibles distincts, du focus initial, du retour de focus, de la position de départ, de l’absence de dépassement horizontal et des associations visuelles. Contrôle du chargement et du décodage des 15 images, des légendes, des crédits et des adresses de source. Contrôle des listes et compteurs avant et après filtrage. Sans script, ouverture des 43 volets et contrôle des 34 commandes natives. Les neuf lignes sans MP3 restent consultables sans commande de lecture.
- Essais au clavier, à la souris et au toucher émulé. Menu général, ancres des quatre rubriques, portrait Alix, notice sans audio, Mandrin, pochette de Colinette, manuscrit de Philidor, carte de Santo Estello, deux pages des Mousquetaires Noirs, chronologie des Drapeaux et Janissaires. Vérification du défilement interne, du zoom, de la croix, du clic extérieur, d’Échap et des retours de focus et de défilement. Captures relues sur ordinateur et en petit format.
- Pendant ces parcours, contrôle de la progression du temps de lecture sans pause, abandon, rechargement ni déplacement de la tête de lecture induits par les notices. Vérification de la position du lecteur, du maintien du filtre, de la pause et reprise, de la recherche dans un morceau, du changement de piste et de la fermeture indépendante du lecteur.
- Aucune exception JavaScript ni erreur HTTP locale relevée pendant les parcours. Vérifications de syntaxe JavaScript et de cohérence du diff Git. Les tests ne couvrent pas Safari, Firefox, les lecteurs d’écran, un téléphone physique ni la disponibilité des sites documentaires externes.

## Registre des associations

Chaque ligne renvoie au document validé. Les noms des pistes sont relatifs à `audio/repertoire/`. L’absence de document ou d’enregistrement est indiquée par un tiret.

| Identifiant | Titre affiché | Enregistrement | Illustration ou complément |
|---|---|---|---|
| defile-01 | [Auprès de ma Blonde](textes-valides/repertoire-notice-defile-01-aupres-de-ma-blonde.md) | `defile/aupres_blonde.mp3` | — |
| defile-02 | [Bon Voyage M. Dumollet](textes-valides/repertoire-notice-defile-02-bon-voyage-m-dumollet.md) | `defile/bon_voyage_dumollet.mp3` | `Frejus_buste_Desaugiers_carte_postale_2686_Lacour.jpg` |
| defile-03 | [La Marche de Colinette à la Cour](textes-valides/repertoire-notice-defile-03-la-marche-de-colinette-a-la-cour.md) | `defile/colinette.mp3` | `Musiciens_de_Provence_Art_des_flutes_vol6_Mucem_reference.png` |
| defile-04 | [Le Cotillon du Roy](textes-valides/repertoire-notice-defile-04-le-cotillon-du-roy.md) | `defile/cotillon_final.mp3` | — |
| defile-05 | [La Marche des Dragons du Roy](textes-valides/repertoire-notice-defile-05-la-marche-des-dragons-du-roy.md) | `defile/dragons_roy.mp3` | `Philidor_1705_Marche_des_Dragons_du_Roy_page_40.jpg` |
| defile-06 | [Les Drapeaux](textes-valides/repertoire-notice-defile-06-les-drapeaux.md) | `defile/drapeaux.mp3` | Frise, 5 repères |
| defile-07 | [Fanfan la Tulipe](textes-valides/repertoire-notice-defile-07-fanfan-la-tulipe.md) | `defile/fanfan.mp3` | — |
| defile-08 | [Il Court Il Court le Furet](textes-valides/repertoire-notice-defile-08-il-court-il-court-le-furet.md) | `defile/furet_final.mp3` | — |
| defile-09 | [La Marche des Gardes françaises](textes-valides/repertoire-notice-defile-09-la-marche-des-gardes-francaises.md) | `defile/garde_francaise.mp3` | — |
| defile-10 | [La Marche du Huron](textes-valides/repertoire-notice-defile-10-la-marche-du-huron.md) | `defile/huron_final.mp3` | — |
| defile-11 | [La Complainte de Mandrin](textes-valides/repertoire-notice-defile-11-la-complainte-de-mandrin.md) | `defile/mandrin_final.mp3` | `Louis_Mandrin_gravure_Bourg_1754.jpg` |
| defile-12 | [La Morisque](textes-valides/repertoire-notice-defile-12-la-morisque.md) | `defile/morisque.mp3` | — |
| defile-13 | [La Marche des Mousquetaires Noirs](textes-valides/repertoire-notice-defile-13-la-marche-des-mousquetaires-noirs.md) | `defile/mousquetaires.mp3` | Conducteur, pages 1 et 2 |
| defile-14 | [L'Oiseau Royal](textes-valides/repertoire-notice-defile-14-l-oiseau-royal.md) | `defile/oiseau_final.mp3` | — |
| defile-15 | [La Marche du Prince d'Orange](textes-valides/repertoire-notice-defile-15-la-marche-du-prince-d-orange.md) | `defile/prince_orange.mp3` | `Guillaume_III_d_Orange_Rijksmuseum_SK-A-183.jpeg` |
| defile-16 | [La Retraite](textes-valides/repertoire-notice-defile-16-la-retraite.md) | `defile/retraite_final.mp3` | — |
| defile-17 | [Le Second Air pour la Musique](textes-valides/repertoire-notice-defile-17-le-second-air-pour-la-musique.md) | `defile/second_air_final.mp3` | `Rousseau_lyre_Basset_Louvre_reference.png` |
| defile-18 | [Vive Henri IV](textes-valides/repertoire-notice-defile-18-vive-henri-iv.md) | `defile/vive_henri_final.mp3` | `Henri_IV_Frans_Pourbus_1613_Offices.jpg` |
| defile-19 | [La Jeunesse](textes-valides/repertoire-notice-defile-19-la-jeunesse.md) | — | — |
| chambre-01 | [Le Cotillon du Roy](textes-valides/repertoire-notice-chambre-01-le-cotillon-du-roy.md) | `chambre/cotillon_final.mp3` | — |
| chambre-02 | [Érymanthe](textes-valides/repertoire-notice-chambre-02-erymanthe.md) | `chambre/erymanthe_final.mp3` | — |
| chambre-03 | [La Marche des Matelots](textes-valides/repertoire-notice-chambre-03-la-marche-des-matelots.md) | `chambre/matelots_final.mp3` | — |
| chambre-04 | [Le Bransle de Montirande](textes-valides/repertoire-notice-chambre-04-le-bransle-de-montirande.md) | `chambre/montirande_ensemble.mp3` | — |
| chambre-05 | [L’Entrée des Habitants de la Forêt](textes-valides/repertoire-notice-chambre-05-l-entree-des-habitants-de-la-foret.md) | — | — |
| chambre-06 | [Le Tambourin d’Osman](textes-valides/repertoire-notice-chambre-06-le-tambourin-d-osman.md) | — | — |
| chambre-07 | [Le Deuxième Air des Matelots](textes-valides/repertoire-notice-chambre-07-le-deuxieme-air-des-matelots.md) | — | — |
| chambre-08 | [Le Rigaudon Galant](textes-valides/repertoire-notice-chambre-08-le-rigaudon-galant.md) | — | — |
| chambre-09 | [La Morisque](textes-valides/repertoire-notice-chambre-09-la-morisque.md) | — | — |
| chambre-10 | [Le Prélude du Te Deum](textes-valides/repertoire-notice-chambre-10-le-prelude-du-te-deum.md) | — | — |
| chambre-11 | [Le Rondeau de Mouret](textes-valides/repertoire-notice-chambre-11-le-rondeau-de-mouret.md) | — | — |
| projets-01 | [Le Plaisir des Dames](textes-valides/repertoire-notice-projets-01-le-plaisir-des-dames.md) | — | — |
| projets-02 | [Ah ! Ça ira](textes-valides/repertoire-notice-projets-02-ah-ca-ira.md) | `defile/ah_ca_ira.mp3` | `Fete_de_la_Federation_Helman_Carnavalet_G29456_reproduction.jpg` |
| projets-03 | [La Descente des Armes](textes-valides/repertoire-notice-projets-03-la-descente-des-armes.md) | `defile/descente_armes.mp3` | `Philidor_1705_Descente_des_Armes_page_30.jpg` |
| projets-04 | [Érymanthe](textes-valides/repertoire-notice-projets-04-erymanthe.md) | `defile/erymanthe.mp3` | — |
| projets-05 | [La Marche des Janissaires](textes-valides/repertoire-notice-projets-05-la-marche-des-janissaires.md) | `defile/janissaire_final.mp3` | `Gretry_Vigee_Le_Brun_1785_Versailles.jpg` |
| projets-06 | [La Marche des Matelots](textes-valides/repertoire-notice-projets-06-la-marche-des-matelots.md) | `defile/marche_matelots.mp3` | — |
| projets-07 | [La Marche des Targaïres](textes-valides/repertoire-notice-projets-07-la-marche-des-targaires.md) | `defile/marche_targaires.mp3` | `Joutes_Vieux_Port_Marseille_Faust_1905_reference.jpg` |
| projets-08 | [La Parisienne](textes-valides/repertoire-notice-projets-08-la-parisienne.md) | `defile/parisienne.mp3` | — |
| projets-09 | [Le Rigaudon du Roy](textes-valides/repertoire-notice-projets-09-le-rigaudon-du-roy.md) | `defile/rigaudon_final.mp3` | — |
| projets-10 | [Le Rigaudon Galant](textes-valides/repertoire-notice-projets-10-le-rigaudon-galant.md) | `defile/rigaudon_galant.mp3` | — |
| projets-11 | [Le Tambourin d’Osman](textes-valides/repertoire-notice-projets-11-le-tambourin-d-osman.md) | `defile/tambourin_final.mp3` | — |
| anciens-01 | [Le Défilé](textes-valides/repertoire-notice-anciens-01-le-defile.md) | `defile/defile.mp3` | `Gustave_Bret_Bravade_page_06_Le_Defile.jpg` |
| anciens-02 | [La Marche de Saint-Henri](textes-valides/repertoire-notice-anciens-02-la-marche-de-saint-henri.md) | `defile/StHenry.mp3` | `Santo_Estello_carte_postale_reproduction.jpg` |

## Sources, crédits et réserves

Le dépôt et la prévisualisation peuvent être publics. La demande expresse du responsable d’inclure les reproductions à statut incertain ne vaut pas autorisation des titulaires des droits. Vérifier les conditions applicables avant toute diffusion définitive. Les indications ci-dessous reprennent le manifeste transmis.

**defile-02** · 1008 × 1536 · [Source](<https://www.geneanet.org/cartes-postales/view/7808304>)

Carte postale ancienne, éd. E. Lacour, n° 2686 ; collection numérisée Geneanet. Conditions de réutilisation non établies.

**defile-03** · 350 × 350 · [Source](<https://mucem.org/notice/c/280791/>)

Mucem, MUS1983.31.147-163, pochette du disque ARN 36516 (face A, piste 8). Droits de la pochette non établis ; le Mucem réserve la consultation à l’usage privé et prévoit l’accord des ayants droit.

**defile-05** · 625 × 917 · [Source](<https://lasirene.versailles.fr/en-ce-moment/nos-partitions-sont-jouees>)

André Danican Philidor, recueil de marches et batteries de tambour (1705), p. 40 — Bibliothèque municipale de Versailles, Ms Mus. 168. Œuvre ancienne ; conditions de réutilisation de la numérisation fournie non confirmées.

**defile-11** · 1260 × 1727 · [Source](<https://commons.wikimedia.org/wiki/File:Louis_Mandrin_(1725-1755)_05.jpg>)

Gravure anonyme du XVIIIᵉ siècle, BnF/Gallica ; Wikimedia Commons. Domaine public selon Commons.

**defile-15** · 2058 × 2568 · [Source](<https://commons.wikimedia.org/wiki/File:Willem_III_(1650-1702),_prins_van_Oranje_en_sinds_1689_koning_van_Engeland_Rijksmuseum_SK-A-183.jpeg>)

Huile sur toile, 1670–1733, Rijksmuseum SK-A-183. Domaine public selon Commons.

**defile-17** · 343 × 480 · [Source](<https://collections.louvre.fr/ark:/53355/cl020582827>)

© Musée du Louvre, dist. GrandPalaisRmn / Philippe Fuzeau — L 488 LR/6 Recto. Conditions de diffusion non confirmées ; CGU gratuites pour usages privés, scientifiques ou pédagogiques limitativement listés.

**defile-18** · 1500 × 1658 · [Source](<https://commons.wikimedia.org/wiki/File:Pourbus,_Frans_-_Official_portrait_of_Henry_IV_as_King_of_France.jpg>)

Galerie des Offices, Florence, inv. 1890: 5232 ; photographie Kaho Mitsuki (2017). Public Domain Mark selon Commons.

**projets-02** · 1421 × 1080 · [Source](<https://www.parismuseescollections.paris.fr/fr/musee-carnavalet/oeuvres/federation-generale-des-francais-au-champ-de-mars-le-14-juillet-1790>)

CC0 Paris Musées / Musée Carnavalet – Histoire de Paris, G.29456. CC0 Paris Musées.

**projets-03** · 625 × 915 · [Source](<https://lasirene.versailles.fr/en-ce-moment/nos-partitions-sont-jouees>)

André Danican Philidor, recueil de marches et batteries de tambour (1705), p. 30 — Bibliothèque municipale de Versailles, Ms Mus. 168. Œuvre ancienne ; conditions de réutilisation de la numérisation fournie non confirmées.

**projets-05** · 822 × 1000 · [Source](<https://commons.wikimedia.org/wiki/File:Andr%C3%A9_Ernest_Modeste_Gr%C3%A9try.jpg>)

Château de Versailles, MV 4556 ; Wikimedia Commons. Domaine public selon Commons ; copie 822 × 1000.

**projets-07** · 1536 × 1176 · [Source](<https://postermuseum.com/products/les-joutes-dans-le-vieux-port-de-marseille-poster>)

Reproduction Poster Museum ; œuvre référencée aux Archives départementales des Bouches-du-Rhône, cote 1 Fi 3433. Réutilisation de la reproduction non confirmée.

**anciens-01** · 1654 × 2338 · document remis par le responsable

Cahier de Gustave Bret, exemplaire fourni par Jérôme Orlandini. Droits de diffusion non établis.

**anciens-02** · 1000 × 646 · [Source](<https://commons.wikimedia.org/wiki/File:Tambourinaires_de_la_Santo-Estello.jpg>)

Carte postale anonyme « En Prouvènço – Lei Tambourinaire de Santo-Estello » ; Wikimedia Commons. Domaine public selon Commons ; copie 1000 × 646.

**defile-13** · Deux pages A4 · PDF de référence issu du ZIP corrigé transmis lors du travail éditorial. Deux pages complètes.

Conducteur — arrangement de Jérôme Orlandini.

La pochette du Mucem (350 × 350) et l’estampe du Louvre (343 × 480) ont peu de définition pour les forts agrandissements. Le zoom ne crée aucun détail supplémentaire. Le portrait de Grétry et la carte de Santo Estello conservent la résolution des exemplaires remis.

Mouret et La Parisienne restent sans image en attendant la suite du travail documentaire. Aucun ajout pour Auprès de ma Blonde, Le Cotillon du Roy en défilé, Fanfan la Tulipe, La Morisque en défilé, les deux Rigaudon Galant, Érymanthe et Le Tambourin d’Osman en projets. Aucune image supplémentaire pour Les Drapeaux.

La revue doit notamment porter sur la lisibilité des documents et des crédits, la mention multipiste, la présentation du conducteur et l’usage simultané du lecteur et des notices sur smartphone réel.
