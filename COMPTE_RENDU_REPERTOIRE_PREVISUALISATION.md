# Répertoire — compte rendu de la première prévisualisation

**État** — Essai graphique et interactif à examiner par Jérôme et sa fille. La validation définitive reste ouverte. [Consulter la prévisualisation Cloudflare Pages](https://fifres-tambours-provence-review.pages.dev/repertoire.html).

La réalisation suit la [mission](MISSION_REPERTOIRE_PREVISUALISATION.md) sur `patrimoine-design-v2`, y compris la précision documentaire du commit `29195fe` sur la version corrigée du conducteur. Aucun changement de la branche principale, de la version anglaise ni des autres pages. Le contrôle de déploiement est attaché au commit de livraison dans GitHub.

## Parcours de revue

| Ordinateur | Smartphone émulé |
| --- | --- |
| [Ouverture et citation](docs/repertoire/1440-ouverture.jpg) | [Ouverture et portrait](docs/repertoire/390-ouverture.jpg) |
| [Défilé et programme](docs/repertoire/1440-defile.jpg) | [Filtre et écoute](docs/repertoire/390-filtre.jpg) |
| [Projets à venir](docs/repertoire/1440-projets.jpg) | [Notice et lecteur à 320 px](docs/repertoire/320-chambre.jpg) |
| [Au fil de notre répertoire](docs/repertoire/1440-anciens.jpg) | [Lecteur en paysage à 568 px](docs/repertoire/568-chambre.jpg) |

Les captures sont locales. Les quatre vues ordinateur mesurent 1 440 × 900. Le portrait est présenté en entier et s’agrandit par son lien. Son crédit dépliable renvoie à la [notice du Metropolitan Museum of Art](https://www.metmuseum.org/art/collection/search/639443).

## Choix de composition et textes

L’ouverture associe le portrait de Rousseau de Pierre-Michel Alix (1791, inv. 1975.616.11) à la citation en deux paragraphes, sur fond bordeaux. Le titre précède le portrait et la citation sur téléphone. Aucun autre texte introductif. Le sommaire ivoire reste sous l’en-tête pendant le défilement. Les ancres sont de simples liens.

Le défilé associe le texte et une vue de Tarascon au programme. L’orchestre de chambre inverse les colonnes sur un fond de papier plus soutenu, avec la photographie de Colmars-les-Alpes et la citation de Jules Laforgue. Les projets privilégient la typographie, sans illustration. Une vue de la Fête 1700 accompagne les deux anciens morceaux sur fond bordeaux. Les illustrations évoquent les formations et les lieux. Elles ne documentent pas l’exécution des airs qui figurent en regard.

Les cinq fichiers de référence de `textes-valides/repertoire-*.md` restent intacts. Comparaison automatisée des titres, paragraphes, extraits et attributions avec le texte HTML. Les coupures, l’italique et l’orthographe ancienne de Rousseau sont conservés. Les intitulés des 43 entrées suivent la mission, y compris les graphies provisoires. Les deux anciens morceaux exclus restent absents.

Les quatre volets documentaires se limitent aux éléments établis dans le suivi du projet et la mission. Ils concernent La Jeunesse, La Marche des Mousquetaires Noirs, La Marche des Matelots en version de chambre et Le Plaisir des Dames. L’attribution à J.-B. Lully est explicitement incertaine. Les formulations des notices, les autres crédits et les droits des tiers restent à vérifier avec le responsable. Le relevé documentaire de travail de la Bibliothèque n’a pas été importé.

## Inventaire vérifié

| Rubrique | Entrées | MP3 | Sans audio |
| --- | ---: | ---: | ---: |
| Le répertoire de défilé | 19 | 18 | 1 |
| L’orchestre de chambre | 11 | 4 | 7 |
| Les projets à venir | 11 | 10 | 1 |
| Au fil de notre répertoire | 2 | 2 | 0 |
| **Total** | **43** | **34** | **9** |

Le transfert de l’archive principale dépassait 32 Mio. Les deux archives fractionnées fournies par Jérôme, l’archive de chambre et celle du portrait ont permis de récupérer toutes les ressources demandées pour cette version. Les ZIP ne font pas partie du site. Le JPEG original de 913 × 1 200 pixels (164 351 octets) a été comparé à la pièce jointe. Aucun recadrage, aucune substitution.

Les 34 MP3 ont été comparés octet pour octet aux fichiers des archives, puis décodés entièrement avec FFmpeg sans erreur. Les durées affichées sont arrondies à la seconde à partir des mesures FFprobe. Durée cumulée de 2 019,84 secondes, soit **33 min 40 s**. Les fichiers totalisent **44 034 492 octets**. Les 30 fichiers de défilé, projets et anciens morceaux représentent 39 063 085 octets et les 4 fichiers de chambre 4 971 407 octets.

Les deux versions de `cotillon_final.mp3` ont conservé leur nom dans deux dossiers distincts. Les préfixes des empreintes SHA-256 sont `8fd00497d5a460` pour le défilé et `53d3646e97e76c` pour la chambre. Les identifiants de rubrique et de rang restent stables quand on filtre. Les neuf morceaux sans fichier n’ont ni commande factice ni durée indicative.

## Lecteur et accessibilité

Une action volontaire ouvre le lecteur fixe. Un seul élément audio pilote la lecture avec JavaScript. Le titre, la rubrique, les commandes individuelles, le temps courant et la durée restent synchronisés. Précédent et suivant parcourent uniquement les enregistrements réels, dans l’ordre du programme, avec retour circulaire sur action explicite. À la fin du morceau, la lecture s’arrête. Le volet documentaire s’ouvre indépendamment. Le filtre « Disponibles à l'écoute » conserve la lecture et s’annule en décochant la case.

La hauteur du lecteur est réservée en bas du document. La touche Tab depuis la commande active donne accès au raccourci « Aller au lecteur ». La fermeture arrête et décharge l’audio et rend le focus à l’entrée sélectionnée. Un échec de lecture est annoncé et permet de réessayer ou de changer de morceau. Aucun bouton de téléchargement de MP3 n’a été ajouté. Une ressource accessible à la lecture sur le Web reste techniquement récupérable.

Sans JavaScript, les 43 entrées, les liens, les volets, le crédit et les commandes audio natives restent accessibles. Le filtre et le lecteur synchronisé ne sont alors pas proposés. Le navigateur gère les lecteurs natifs indépendamment.

## Essais et résultats

Chromium 156 sous Playwright, avec serveur HTTP local. Les essais mobiles utilisent des fenêtres tactiles émulées. Les requêtes HTTPS externes étaient bloquées pour les comparaisons locales. Les ressources et polices distantes ne sont donc pas validées par les captures.

| Résolution | Navigation, filtre et commandes | Sans JavaScript | Largeur du document |
| --- | --- | --- | --- |
| 1 920 × 1 080 | Réussi | Réussi | 1 920 px |
| 1 440 × 900 | Réussi | Réussi | 1 440 px |
| 390 × 844 | Réussi | Réussi | 390 px |
| 320 × 568 | Réussi | Réussi | 320 px |
| 844 × 390 | Réussi | Réussi | 844 px |
| 568 × 320 | Réussi | Réussi | 568 px |

- Vérification des quatre ancres, du retour par l’historique, du chapitre actif, de la fermeture du menu par Échap, du filtre 43 → 34 → 43 et de l’absence de débordement horizontal. Contrôles avec animations ordinaires et préférence de réduction des animations.
- Parcours des 34 sources dans Chromium, correspondance des titres et rubriques, versions homonymes, passage d’une rubrique à l’autre et bouclage manuel. Vérification du démarrage, de la pause, de la reprise, de la recherche au clavier, de la fin sans enchaînement, des volets, de la fermeture et du retour de focus. Les contrôles techniques du décodage ne remplacent pas une écoute musicale intégrale par le responsable.
- Aucun MP3 demandé à l’arrivée sur la page ni lors du filtrage avant écoute. Une seule URL MP3 distincte pour la première lecture. L’essai initial avec un serveur sans prise en charge des requêtes HTTP par plages a montré une limite de recherche temporelle. Le déplacement dans le morceau fonctionne avec un serveur acceptant les plages d’octets (réponses 206). Ce point est à confirmer sur l’hébergement réel.
- À 1 440 et 390 px, essai d’une source renvoyant une erreur 404, affichage de l’erreur puis reprise sur le titre suivant. Lecture native sans JavaScript effectivement lancée aux mêmes formats. Le contraste insuffisant du bouton Pause en lecture a été corrigé pendant la revue.
- Contrôles ciblés des pages existantes aux quatre formats usuels, avec accès depuis le menu d’accueil, fiches des tenues et raccourci de Patrimoine, fiches des gestes et quatre reportages des Instruments. Comparaison du HTML d’en-tête et du pied de page avec la version antérieure. Les styles et scripts communs sont inchangés.

## Continuité entre les pages

La lecture continue dans Répertoire pendant le défilement, le filtrage et les déplacements par ancre. Dans le même onglet, quitter ce document pour une autre page interrompt l’écoute. Une reprise à la position mémorisée ne répondrait pas à l’objectif d’écoute ininterrompue.

Deux essais locaux ont utilisé le véritable enregistrement de chambre du Cotillon du Roy ou d’Erymanthe. Ouvrir Patrimoine dans un autre onglet a laissé avancer le premier lecteur de 0,17 à 1,82 s sur ordinateur et de 0,19 à 1,99 s en émulation mobile. Dans un prototype isolé, un document parent conservait le lecteur pendant le remplacement de Patrimoine par Instruments dans un cadre interne. Le temps de lecture a progressé de 0,16 à 1,01 s et de 0,21 à 1,49 s respectivement. Ces mesures confirment la progression de la lecture dans Chromium, sans mesure acoustique ni garantie sur un téléphone en arrière-plan.

**Décision à prendre** — Pour une continuité dans le même onglet, étudier une navigation progressive qui conserve le lecteur et remplace le contenu principal, en gardant les liens HTML comme repli. Elle exige de traiter l’historique, les ancres, les styles, le focus et la réinitialisation des scripts de chaque rubrique. Le prototype à cadre interne n’est pas livré. Aucune refonte générale n’est engagée. Le lecteur et le bouton flottant de Patrimoine se trouvent aujourd’hui sur des pages distinctes. Lors d’une extension, il faudra décaler le bouton de la hauteur mesurée du lecteur, en plus de la marge tactile, et vérifier leur coexistence sur appareil réel.

## Fichiers et décisions éditoriales

- `repertoire.html`, `css/repertoire.css` et `js/repertoire.js` portent la page, sa présentation et ses interactions.
- `images/repertoire/Rousseau_Alix_Met_1975.616.11.jpg`, `audio/repertoire/defile/` et `audio/repertoire/chambre/` contiennent les médias fournis. Les trois photographies déjà présentes sur le site sont référencées sans copie.
- Les huit captures de `docs/repertoire/`, ce compte rendu et `ETAT_AVANCEMENT.md` documentent l’essai. Les captures ne sont pas chargées par la page.

**Proposition de mention à valider avant affichage** — « Jérôme Orlandini interprète et enregistre lui-même les différentes parties instrumentales de ces morceaux, puis les réunit par mixage multipiste. » Une place est réservée à cette mention. Les enregistrements ne sont pas présentés comme des captations du groupe.

L’emplacement du conducteur est réservé auprès de La Marche des Mousquetaires Noirs. La référence à conserver est le PDF de l’archive corrigée indiquée dans la dernière version de la mission. Aucune partition, archive, piste individuelle, source WAV ou démonstration multipiste n’est publiée. Les crédits et les modalités de consultation ou de téléchargement du seul exemple restent soumis à accord.

La revue doit encore porter sur la composition, le choix des photographies, la lisibilité et l’écoute sur téléphone réel, les notices et la stratégie de continuité. Aucun essai physique sur smartphone ni contrôle sous Safari ou Firefox n’est revendiqué.
