# Mission Codex — première prévisualisation de la page Répertoire

**Autorisation du 29 décembre 2026 :** Jérôme autorise une première réalisation selon la direction artistique et interactive proposée. Cette version est un essai à examiner par lui et sa fille ; ce n’est ni une validation graphique définitive ni une autorisation de publier sur main.

## 1. Périmètre et règles

Lire AGENTS.md, CONTEXTE_PROJET.md et ETAT_AVANCEMENT.md dans leur version actuelle. Travailler uniquement sur patrimoine-design-v2. Préserver les pages et éléments validés ; aucun merge, aucune publication sur main. Ne pas modifier les textes, titres, légendes, illustrations et recadrages approuvés. Le site doit rester statique et compatible avec GitHub Pages et la prévisualisation Cloudflare Pages. Préserver le menu, les pieds de page, le fonctionnement mobile et les styles partagés. Isoler les styles et scripts propres à Répertoire, sans effets de bord. Le résultat doit être consultable dans la prévisualisation Cloudflare Pages. Ne pas modifier la version anglaise sans préciser les conséquences et obtenir accord pour les traductions.

## 2. Contenus éditoriaux à intégrer exactement

- textes-valides/repertoire-citation-rousseau.md : citation intégrale avec coupures, italique, attribution et orthographe ancienne ; titre Répertoire, aucune autre introduction générale. Illustration choisie : portrait de Rousseau de Pierre-Michel Alix (1791), Metropolitan Museum of Art, 1975.616.11, domaine public, lien et crédit dans le fichier. Utiliser uniquement ce portrait exact, sans recadrage involontaire ; si le fichier n'est pas accessible, signaler le blocage, sans substitution.
- textes-valides/repertoire-defile-validation.md
- textes-valides/repertoire-orchestre-de-chambre-validation.md (y compris citation de Jules Laforgue)
- textes-valides/repertoire-projets-a-venir-validation.md
- textes-valides/repertoire-au-fil-de-notre-repertoire-validation.md

Les mentions administratives des fichiers (« Texte validé par le responsable », par exemple) ne font pas partie des textes publics.

Le relevé documentaire de travail (FT1RP_Repertoire_2027_releve_documentaire.md), dans la Bibliothèque, est non validé pour publication. Ne pas inventer ni compléter les notices, dates, crédits ou attributions. Préparer l'architecture des détails dépliables et ne présenter en première prévisualisation que des renseignements dont l'origine est établie, en distinguant clairement l'attribution incertaine et les crédits restant à valider. Aucun texte documentaire non validé ne doit être considéré comme définitif. Les deux anciens morceaux exclus restent hors de la page.

## 3. Direction artistique autorisée pour un essai

Créer une page à mi-chemin entre un livret de concert et une médiathèque musicale ; conserver l'identité provençale, les tons bordeaux et papier, la typographie éditoriale et l'esprit de Patrimoine, sans aspect scolaire ni plateforme de streaming. Éviter les ornements redondants, les cartes individuelles répétitives et la profusion d'images.

- Ouverture sobre : titre Répertoire, portrait intégral de Rousseau et citation complète en regard sur ordinateur ; composition adaptée en une colonne sur petit écran. Pas de grand bandeau photographique supplémentaire. Crédit de l'image accessible.
- Sommaire de quatre rubriques dans l'ordre des fichiers validés, facilement accessible pendant le défilement, avec ancrages utilisables sans script et état courant si pertinent. Adapter sa disposition sur mobile ; aucune occultation.
- Quatre sections d'ambiance distincte, mais cohérentes. Défilé : dynamique, Régiment en marche ; chambre : sobriété, concert ; projets : dimension créative ; anciens morceaux : évocation de prestations passées. Une ou deux images réelles pertinentes au maximum par rubrique, pas une image par morceau. Employer si pertinent des ressources déjà disponibles du projet ; par exemple images/patrimoine/tenue-orchestre-colmars.webp (Colmars-les-Alpes, 7 juin 2025) est un candidat identifié, non un choix d'illustration définitif pour Répertoire. Ne pas présenter une image illustrative comme document d'une prestation non confirmée.
- Listes de morceaux inspirées d'un programme de concert : titre immédiatement lisible, bouton de lecture individuel uniquement si le MP3 réel est disponible, durée exacte si disponible, détails dépliables lorsque des informations pertinentes existent. Sur ordinateur, tester une composition éditoriale et musicale équilibrée ; sur smartphone, pas de défilement horizontal. Indiquer clairement les quatre catégories ; ne pas aplatir les projets et anciens morceaux dans le répertoire actif.
- Les 43 entrées doivent être présentes : 19 défilé, 11 chambre, 11 projets, 2 anciens. Prévoir un filtre « Disponibles à l'écoute » non destructif et permettre de revenir à l'ensemble. Les 9 titres sans MP3 restent visibles par défaut, sans bouton de lecture inactif. Distinguer les versions homonymes par leur rubrique et identifiant.
- Aucune mise en lecture automatique à l'arrivée, animations sobres, respect de prefers-reduced-motion. Clavier, focus, contraste suffisant et taille tactile confortable.

## 4. Audio et ressources autorisées

Les seules sources audio à intégrer sont les MP3 personnels transmis par Jérôme : Repertoire_MP3.zip et Repertoire_chambre_MP3.zip, classés dans la Bibliothèque du projet (Fifres et Tambours du 1er Régiment de Provence / Audios du répertoire). Inventaire_audios_repertoire.md et liste_audios.txt sont dans le même dossier. Les fichiers ont été contrôlés précédemment dans la Bibliothèque (34 MP3 décodés sans erreur, correspondances nominales ; durée totale 33 min 40 s) : vérifier à nouveau les fichiers effectivement présents dans l'environnement de travail. Ne pas remplacer un MP3 absent par une vidéo, un générateur ou une autre version. Si Codex ne dispose pas des archives, indiquer précisément quelles ressources doivent être jointes ou transférées et poursuivre la maquette sans lecture fictive. Ne pas intégrer les archives ZIP au site.

Les audios résultent d'enregistrements instrumentaux multipistes réalisés et interprétés par Jérôme Orlandini lui-même avec ses instruments, et non de captations du groupe complet ni de restitutions numériques de partitions. Prévoir une place discrète pour cette information de provenance, mais soumettre la formulation française définitive à Jérôme. Conserver les crédits établis des œuvres et parties de tiers ; les notices de travail ne constituent pas une validation des droits ni des attributions.

Utiliser des dossiers distincts pour les fichiers de défilé (y compris anciens et projets) et de chambre. Conserver les octets et les noms d'origine des MP3 sauf raison technique motivée ; le fichier cotillon_final.mp3 figure dans chacune des deux archives avec des contenus différents. Les durées ci-dessous sont indicatives ; utiliser les métadonnées mesurées pour l'affichage.

Prévoir un lecteur audio permanent, discret, apparaissant après une action volontaire : morceau et catégorie, lecture/pause, progression et durée, recherche de position, précédent/suivant parmi les morceaux réellement disponibles. Un seul audio actif ; les boutons individuels reflètent l'état du lecteur. Pas de bouton de téléchargement des MP3 (ne pas promettre une impossibilité technique de téléchargement). Pas de préchargement massif des 34 fichiers ; évaluer le chargement et le comportement en erreur. Ne pas auto-enchaîner les morceaux sans décision explicite ; l'action suivante doit rester volontaire. Prévoir l'usage clavier, l'état accessible et le comportement indépendant du volet de détails.

L'objectif déjà établi est la poursuite effective d'une écoute volontaire pendant la navigation vers les autres pages, y compris sur smartphone, sans serveur applicatif. Une navigation qui reprend le morceau après interruption n'est pas une lecture ininterrompue. Tester les options statiques, mesurer les limites et ne pas imposer une refonte globale non approuvée ; si une navigation persistante demande une modification d'architecture importante, proposer une solution documentée et soumettre cette décision au responsable. Préserver les fonctionnalités des pages existantes. Réserver pour le lecteur permanent un espace distinct du bouton flottant du chapitre suivant, sans chevauchement ni masquage.

## 5. Partition : conducteur transmis, mode de diffusion en attente

Jérôme souhaite rendre accessible une seule partition de travail afin de montrer aux musiciens sur quoi repose le travail de la formation. Prévoir l'emplacement d'un exemple associé idéalement à un air enregistré, consultation et éventuel téléchargement de ce seul PDF après validation du morceau, du fichier, de ses crédits et du mode de diffusion par Jérôme. Ne pas publier de partition à ce stade, ni choisir une partition à sa place, ni utiliser de transcription inventée. Ne jamais intégrer les autres partitions, sources WAV ni pistes individuelles. La démonstration multipiste, déjà évoquée dans CONTEXTE_PROJET.md, reste un chantier distinct limité à un seul exemple ; ne pas la simuler.

Le responsable a depuis transmis le fichier original Marche_mousquetaires_noirs_conducteur.pdf, conservé dans la Bibliothèque du projet (Fifres et Tambours du 1er Régiment de Provence / Partitions). Le document comporte deux pages A4 (597 261 octets), avec deux voix de fifre, tambour et tambour basse, crédit « Arrgt: J.Orlandini », attribution prudente à J.-B. Lully, date imprimée du 20/10/2019. Il correspond à la rubrique défilé et au titre La Marche des Mousquetaires Noirs, dont l'audio est defile/mousquetaires.mp3. Le responsable a autorisé la correction de la seule métadonnée Title. La version corrigée porte le titre interne « La Marche des Mousquetaires Noirs » ; les deux pages ont été vérifiées identiques pixel pour pixel et les autres métadonnées inchangées. IMPORTANT : la Bibliothèque retire les métadonnées lors du remplacement direct d'un PDF ; la source exacte à utiliser est donc le PDF contenu dans Marche_mousquetaires_noirs_conducteur_corrige.zip, conservé dans le même dossier Partitions (archive vérifiée octet pour octet). Le PDF extrait pèse 597 627 octets, SHA-256 2b3ed2575e345ae17edab6dea3f5cfd8d5a5c681eeb92619b9fc07cd3567e4ec. Ne pas intégrer le ZIP au site. Préparer l'emplacement auprès du morceau correspondant ; ne pas diffuser le PDF en l'absence de validation du mode de diffusion.

## 6. Inventaire de référence pour la prévisualisation

Intitulés issus de la liste de Jérôme ; les corrections orthographiques et notices restent à valider. Les chemins de défilé et chambre sont volontairement distincts.

### Le répertoire de défilé

| Intitulé de référence | Chemin MP3 relatif proposé sous audio/repertoire/ | Durée indicative |
|---|---|---|
| Auprès de ma Blonde | defile/aupres_blonde.mp3 | 0:49 |
| Bon Voyage M. Dumollet | defile/bon_voyage_dumollet.mp3 | 1:12 |
| La Marche de Colinette à la Cour | defile/colinette.mp3 | 1:30 |
| Le Cotillon du Roy | defile/cotillon_final.mp3 | 1:07 |
| La Marche des Dragons du Roy | defile/dragons_roy.mp3 | 0:41 |
| Les Drapeaux | defile/drapeaux.mp3 | 1:10 |
| Fanfan la Tulipe | defile/fanfan.mp3 | 0:58 |
| Il Court Il Court le Furet | defile/furet_final.mp3 | 0:37 |
| La Marche des Gardes Françaises | defile/garde_francaise.mp3 | 0:39 |
| La Marche du Huron | defile/huron_final.mp3 | 0:51 |
| La Complainte de Mandrin | defile/mandrin_final.mp3 | 0:37 |
| La Morisque | defile/morisque.mp3 | 0:53 |
| La Marche des Mousquetaires Noirs | defile/mousquetaires.mp3 | 0:45 |
| L'Oiseau Royal | defile/oiseau_final.mp3 | 0:43 |
| La Marche du Prince d'Orange | defile/prince_orange.mp3 | 1:25 |
| La Retraite | defile/retraite_final.mp3 | 0:54 |
| Le Second Air pour la Musique | defile/second_air_final.mp3 | 0:40 |
| Vive Henri IV | defile/vive_henri_final.mp3 | 2:09 |
| La Jeunesse | — | — |

### L’orchestre de chambre

| Intitulé de référence | Chemin MP3 relatif proposé sous audio/repertoire/ | Durée indicative |
|---|---|---|
| Le Cotillon du Roy | chambre/cotillon_final.mp3 | 1:07 |
| Erymanthe | chambre/erymanthe_final.mp3 | 0:44 |
| La Marche des Matelots | chambre/matelots_final.mp3 | 0:54 |
| Le Bransle de Montirande | chambre/montirande_ensemble.mp3 | 1:27 |
| L'Entrée des Habitants de la Forêt | — | — |
| Le Tambourin d'Osman | — | — |
| Le Deuxième Air des Matelots | — | — |
| Le Rigaudon Galant | — | — |
| La Morisque | — | — |
| Le Te Deum de Carpentier | — | — |
| Le Rondeau de Mouret | — | — |

### Les projets à venir

| Intitulé de référence | Chemin MP3 relatif proposé sous audio/repertoire/ | Durée indicative |
|---|---|---|
| Le Plaisir des Dames | — | — |
| Ah ça Ira | defile/ah_ca_ira.mp3 | 1:09 |
| La Descente des Armes | defile/descente_armes.mp3 | 0:57 |
| Erymanthe | defile/erymanthe.mp3 | 0:42 |
| La Marche des Janissaires | defile/janissaire_final.mp3 | 1:16 |
| La Marche des Matelots | defile/marche_matelots.mp3 | 0:39 |
| La Marche des Targaïres | defile/marche_targaires.mp3 | 0:51 |
| La Parisienne | defile/parisienne.mp3 | 0:42 |
| Le Rigaudon du Roy | defile/rigaudon_final.mp3 | 0:35 |
| Le Rigaudon Galant | defile/rigaudon_galant.mp3 | 0:45 |
| Le Tambourin d'Osman | defile/tambourin_final.mp3 | 0:56 |

### Au fil de notre répertoire

| Intitulé de référence | Chemin MP3 relatif proposé sous audio/repertoire/ | Durée indicative |
|---|---|---|
| Le Défilé | defile/defile.mp3 | 1:17 |
| La Marche de Saint-Henri | defile/StHenry.mp3 | 1:58 |

## 7. Contrôles et livraison

Tester 1920 × 1080, 1440 × 900, 390 × 844 et 320 × 568, ainsi que l'orientation paysage si pertinent, sur Chromium ; tester navigation interne et retour, liste et filtre, clavier/focus, lecteur et commandes, absence de lecture involontaire, morceau sans audio, erreur de source, titres homonymes, lecteur et bouton flottant, réduction des animations, comportement sans JavaScript et chargement réseau. Mesurer les fichiers et contrôler les correspondances par catégorie. Vérifier les pages déjà validées contre les régressions. Fournir des captures représentatives pour la revue et signaler les essais qui n'ont pas été effectivement réalisés (notamment smartphone réel). Décrire les limites d'une éventuelle continuité audio inter-pages.

Rédiger un compte rendu technique dans COMPTE_RENDU_REPERTOIRE_PREVISUALISATION.md, indiquer les fichiers modifiés et ressources manquantes, les tests et décisions en attente ; mettre à jour ETAT_AVANCEMENT.md en distinguant essai réalisé et validation définitive. Enregistrer sur patrimoine-design-v2 uniquement ; vérifier le déploiement Cloudflare Pages de la version cible avant de demander à Jérôme et sa fille leur appréciation.
