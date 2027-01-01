# Mission Codex — La formation, prévisualisation (1er janvier 2027)

## 1. Périmètre et état d'esprit

Jérôme a terminé la collecte des images et valide l'ensemble des choix éditoriaux proposés. Construire la page « La formation » dans son intégralité en version de revue, avec les textes approuvés, les archives et le trombinoscope complet. Il laisse l'initiative de la direction artistique et souhaite juger le résultat sur une vraie prévisualisation. Ne modifier ni les textes validés ni les recadrages définitifs. Ne pas modifier <code>main</code>, ne pas fusionner, ne pas publier en production.

Avant toute intervention, lire `AGENTS.md`, `CONTEXTE_PROJET.md` et les dernières entrées de `ETAT_AVANCEMENT.md` sur `patrimoine-design-v2`. Inspecter l'état Git et la version actuelle des pages Patrimoine, Instruments et Répertoire. Travailler sur `patrimoine-design-v2` (ou branche de travail fondée sur elle puis intégration sur cette seule branche de revue conformément au mode opératoire convenu). Préserver le site statique, les URLs, la navigation, la direction artistique déjà approuvée, notamment le menu, les éléments d'identité, les interactions et le lecteur audio existants. CSS/JS de la page isolés ou soigneusement scopés. Ne pas profiter de cette intervention pour résoudre d'autres chantiers. Aucune intervention sur les notices du Répertoire.

La formation est avant tout un ensemble de défilé vivant, humain et intergénérationnel, section musicale de La Miougrano de Fréjus. Proposer une expérience éditoriale chaleureuse et élégante : grands visuels, rythme, espaces respirants, lisibilité, nuances et mouvement mesuré. Ce n'est ni une fiche scolaire, ni un catalogue d'uniformes, ni une reconstitution. Les photos réelles sont le cœur de cette page, ne pas générer d'illustrations, ni appliquer de filtre artificiel, ni multiplier les titres redondants, badges ou décorations gratuites. La direction artistique expérimentée sur Patrimoine sert de référence, mais le rendu doit avoir une personnalité adaptée à l'histoire humaine de la formation.

## 2. Ressources à joindre à la mission

Jérôme joindra deux archives ZIP (elles sont aussi conservées dans la Bibliothèque privée, Documents de travail du site / Copies de transmission). Codex a précédemment constaté qu'il ne pouvait pas récupérer seul les médias de la Bibliothèque : ne pas rechercher les mêmes fichiers sur le web et ne pas remplacer une photo manquante par un portrait similaire.

- `Formation_portraits_2027-01-01.zip` — 39 portraits WebP approuvés, dans `portraits/`, et `manifest-portraits.json`. 23 384 013 octets, SHA-256 `7bab5b1d86bafc9399371395e69e9cf25784ecc994074055254aa93c91523a34`.
- `Formation_reportage_2027-01-01.zip` — 27 photographies et une vidéo, classées `reportage/01/` et `reportage/02/`, plus `manifest-reportage.json`. 18 474 003 octets, SHA-256 `bf3cf7b700855e4aec3b83ab78d60b40fb30ed7cfc08b0f75f71ad712a9cdc2d`.

Vérifier la présence des deux archives, leur intégrité et la correspondance de leurs fichiers à leurs manifestes avant intégration. Les manifestes privés facilitent l'identification des fichiers et ne sont pas destinés au dépôt public ; ne pas intégrer les archives, les copies privées, identifiants de Bibliothèque ni les ressources en réserve au site. Reprendre uniquement les fichiers approuvés, sous des chemins relatifs cohérents avec l'arborescence existante. Les fichiers d'image sont des copies exactes des originaux ou versions individuelles validées, à ne pas retoucher. Si nécessaire, produire des dérivés légers sans changer le cadrage, le contenu ou la colorimétrie, garder une version de lecture en grand de bonne qualité. Comparer les tailles/qualité avant de revendiquer une optimisation ; prévoir dimensions intrinsèques, lazy loading (hors premier écran), variantes selon résolution si utile. Respecter les crédits et les signatures existants.

Le fichier `reportage/01/repetition-video.mp4` est une copie optimisée par ChatGPT de l'archive `mousquetaires.mp4` : 30,656 s, recadrage des seules bandes noires (612 × 1080), H.264 + AAC, 12 674 733 octets, durée complète, piste audio conservée. Original intact en Bibliothèque. Aucun ajout ni remplacement sonore. Ne pas affirmer l'identité de l'air joué sans l'avoir vérifiée. Vidéo à la demande (poster pertinent, bouton play explicite, contrôles natifs, `preload="none"` ou `metadata`, pas d'autoplay ni boucle, comportement responsive vertical). Ne pas mettre simultanément deux sons en lecture ; respecter le fonctionnement existant du lecteur audio, ne pas réarchitecturer le lecteur dans cette mission.

**Droits et prévisualisation** : le choix éditorial des images a été approuvé. Ce choix n'établit pas à lui seul l'autorisation de chaque photographe ou des représentants légaux des mineurs présents. Des autorisations individuelles existent dans le journal ; en particulier Antonin, Gérard Rajot, Olivier Lyan, Virginie Bodeau et Fabrice Sarraco (voir conditions exactes). Remonter à Jérôme les autorisations ou crédits encore à confirmer (notamment photos collectives des enfants, Philippe Meurisse, J. C. Pimor, signature d'Antonin, Dream'Shoot by Mickaël V. pour Laurène). Ne pas embarquer dans un dépôt public ni exposer sur une URL publique des médias identifiés comme en attente d'autorisation de diffusion sans la confirmation de Jérôme ; les tester dans une prévisualisation locale ou à accès restreint en attendant. Le statut de déploiement n'est pas une validation des droits ; pas de mise en production.

## 3. Organisation éditoriale, maquette à réaliser

Conserver trois chapitres, accessibles depuis une navigation de page compacte (ancres et progression adaptées aux mécanismes existants ; ne jamais masquer le menu ou les titres derrière les éléments sticky). Un véritable haut de page présentant « La formation », ouvert sur une grande photo collective en habit complet. Proposition de mise en scène retenue : faire de `premiere-cathedrale.webp` l'ouverture visuelle historique du chapitre 01 et, si elle fonctionne à l'échelle, du haut de page (image 1065 × 704, ne pas l'agrandir artificiellement ; composition éditoriale image/texte en regard possible). Ne pas répéter cette image à l'intérieur du récit. Ne pas remplacer une photo validée ; si une autre bannière est nécessaire, en faire une proposition distincte à Jérôme avec une vraie prévisualisation. Sur mobile, préserver le sujet par des cadrages conservateurs, pas de visages coupés. Pas de lieu ajouté au bandeau sans demande.

### 01 — La naissance d'une formation

Reprendre à l'identique `textes-valides/formation-01-la-naissance-d-une-formation.md` (titre, quatre intertitres et tous les paragraphes, aucune reformulation). Donner un rythme de reportage et non d'accordéons : texte de largeur lisible, photos signifiantes en alternance, ensembles photographiques lisibles en un coup d'œil, agrandissement accessible en lightbox. La photo devant la cathédrale ouvre le chapitre ; préserver les huit images de première manifestation et l'ajout d'essayage déjà validés. Éviter la répétition de scènes analogues ; ne pas forcer toutes les archives en plein écran ; les petites photos doivent conserver une taille adaptée à leur définition.

- « Une identité musicale et historique » : courte séquence réception `reception-tenues.webp` puis essayages `essayage-tenues.webp` ; conserver la version antérieure approuvée (pas la copie suffixée (1)). Ne pas dater les essayages du 24 mai 2022 tant que Jérôme ne l'a pas confirmé explicitement, ni inventer de chronologie entre cette livraison et la première. 
- « Une aventure collective » : donner du relief aux répétitions, au savoir-faire et aux liens entre membres. Séquence du 8 juillet 2021 : `repetition-pas.webp`, `repetition-fifres.webp`, `repetition-tambours.webp`, `repetition-convivialite.webp`, puis la vidéo verticale volontairement déclenchée. Répétition du 7 octobre 2021 : diptyque tambours et fifres (`derniere-repetition-*.webp/.jpg`) avec légende commune. Les deux dates sont confirmées. Ne pas transformer la photo de convivialité en anecdote décorative ; elle témoigne de la vie collective. Compléter par l'essai du drapeau par Paul Lyan (`essai-drapeau.webp`) et les chanteuses de La Miougrano qui préparent le repas après la première (`chanteuses-repas.webp`), en transition vers « Les premiers pas ». Utiliser les légendes éprouvées ci-dessous. Veiller au fil du récit : groupes courts, photos panoramiques et portraits alternés, accès à un agrandissement plutôt que de longues séries de très grandes images.
- « Les premiers pas » : privilégier la remise du drapeau (`remise-drapeau.webp`), la bénédiction (`benediction-drapeau.webp`), les deux scènes de défilé (`premier-defile.webp`, `premiers-tambours.webp`) et la dimension humaine (`premiere-convivialite.webp`). Ne pas inventer la date de cette première manifestation. Garder les couleurs d'origine.
- « La transmission d'un savoir » : traiter le texte validé et `rolland-peyre.webp` dans une composition spécifique et digne, avec le nom Rolland Peyré inchangé. Pas de nouveau texte biographique. Conclure le reportage avec `premiere-nuit.webp`, en pleine largeur raisonnable, comme image de fin. Les n° 24 (remise), n° 16 (Rolland Peyré) et n° 5 (nuit) méritent un accent graphique particulier.

### 02 — La formation aujourd'hui

Reprendre à l'identique `textes-valides/formation-02-la-formation-aujourdhui.md`. Présenter visuellement les effectifs par grands chiffres (15, 5, 4, 1, 2, 4), en association avec `ensemble-effectifs.webp`. 24 musiciens en tout / 31 membres hors enfants ; ces effectifs ne sont pas nécessairement réunis lors d'une prestation, ne pas légender cette photo comme montrant tous les membres. Les enfants ne sont pas comptés dans les 31.

- Drôles de dames et enfants : deux compositions collectives voisines sur grand écran, empilées sur petit écran ; photo principale des quatre dames `droles-de-dames.webp` (Philippe Meurisse), photo précédemment validée `droles-de-dames-complement.webp` visible en complément ; ne pas supprimer l'illustration déjà approuvée. Pour les enfants, conserver `enfants-collectif.webp` et mettre en valeur `enfants-voute.webp` ainsi que `enfants-sourires.webp` (Philippe Meurisse) et `enfant-istres.webp` (J. C. Pimor), dans une galerie courte, sans identification supplémentaire ni noms individuels. Maintenir les signatures intégrées, aucun rognage de celles-ci. La photo de l'enfant d'Istres reste un complément, pas une bannière.
- « Deux expressions musicales » : l'ensemble de défilé, activité principale, avec une place visuelle plus importante (`formation-defile.webp`) ; puis l'orchestre de chambre (`orchestre-chambre.webp`, dont le format vertical appelle une composition en regard du texte). Ne pas survaloriser l'orchestre de chambre ni répliquer l'ensemble de la page Répertoire ; proposer le lien existant vers Répertoire si cela aide la navigation.

### 03 — Les musiciens

Conserver le titre de chapitre convenu. Le trombinoscope inclut aussi la garde et les Drôles de dames. Séparer visuellement les membres actuels des anciens membres, au sein du même chapitre ; proposition pour le titre de la partie dédiée aux anciens : « Ils ont marqué notre histoire ». Présenter des portraits de format uniforme 4:5, sans recadrage CSS supplémentaire `object-fit: cover` qui couperait les tricornes ou les visages. Le nom et le rôle doivent être lisibles au premier regard, pas seulement au survol ni dans une modale. Photos en cartes sobres, grille responsive affinée en fonction de la largeur (par exemple 4–5 colonnes sur ordinateur, 2 sur smartphone, 1 seulement si nécessaire). Pas de carte vide ni badge gratuit. Tous les portraits restent accessibles sans JavaScript ; prévoir un accès par pupitre (ancres ou véritables filtres accessibles selon le meilleur rendu), retour simple à la vue d'ensemble. Pour éviter la fatigue de navigation, la grille peut être structurée en groupes repliables uniquement si elle reste immédiatement compréhensible et sans perte d'accès. Les anciens disposent d'un espace distinct, de même qualité de présentation et non mélangés aux effectifs actuels. Aucun portrait d'enfant hors des membres explicitement listés. 

Mettre en valeur les fonctions de direction de Jérôme et Stéphanie **dans leurs pupitres respectifs** (Jérôme premier des tambours, Stéphanie première des fifres), sans créer deux cartes en double. Ordre des autres membres proposé alphabétique par nom dans chaque pupitre (pour les Drôles de dames, Nicole en premier en tant que présidente). Utiliser exactement les intitulés convenus, notamment les légendes sur plusieurs lignes pour la direction ; les points-virgules du tableau indiquent un saut de ligne et non du texte à rajouter. Respecter accents, traits d'union et majuscules des noms. Les deux portraits provisoires de Julien Ferrari et Emma Franchino sont approuvés en l'état malgré la tenue de la Bravade ; prévoir leur remplacement futur via une seule entrée de données, sans changer l'apparence. Leur statut provisoire reste un point de suivi, pas un badge public. 

Les portraits définitifs suivants remplacent les versions anciennes : `David_Tallent_proposition_corrigee.webp`, `Robert_Brosolo_portrait_valide.webp`, et versions courantes 1 de Hédi Boulahrouf, Alain Lovera, Sandy Busnel, Louis Hénon et Antonin Tallent. Le fichier `Frederic_Lyan_proposition.webp` est bien le portrait définitif d'un ancien membre, malgré son nom. Ne pas réintroduire d'anciens fichiers comparatifs. Les versions et empreintes des fichiers joints font foi. Présenter Gérard Rajot et Olivier Lyan avec le crédit photo approprié, selon le journal ; Virginie Bodeau et Fabrice Sarraco : ne pas ajouter de crédit apparent dans la légende publique, conformément à la décision spécifique et aux autorisations consignées. Prévoir un moyen discret de créditer les autres photographes quand nécessaire, sans changer les intitulés validés. La mention de J. C. Pimor pour Antonin reste à confirmer dans sa forme exacte.

### Fifres — 15

| Nom | Fonction / légende | Fichier validé (dans `portraits/`) |
| --- | --- | --- |
| Stéphanie Tallent | 1er fifre ; Direction de la formation lors des prestations | `Stephanie_Tallent.webp` |
| Sylvain Beaudray | Fifre et membre de l'orchestre de chambre | `Sylvain_Beaudray.webp` |
| Virginie Bodeau | Fifre | `Virginie_Bodeau.webp` |
| Sandy Busnel | Fifre | `Sandy_Busnel.webp` |
| Gérard Ceppi | Fifre et vice-président de La Miougrano | `Gerard_Ceppi.webp` |
| Myriam Ceppi | Fifre | `Myriam_Ceppi.webp` |
| Emma Franchino | Fifre | `Emma_Franchino.webp` (provisoire) |
| Alain Lovera | Fifre et membre de l'orchestre de chambre | `Alain_Lovera.webp` |
| Olivier Lyan | Fifre et membre de l'orchestre de chambre | `Olivier_Lyan.webp` |
| Paul Lyan | Fifre | `Paul_Lyan.webp` |
| Elfie Orlandini | Fifre et membre de l'orchestre de chambre | `Elfie_Orlandini.webp` |
| Frédéric Rajot | Fifre | `Frederic_Rajot.webp` |
| Gérard Rajot | Fifre | `Gerard_Rajot.webp` |
| Patrick Roziak | Fifre | `Patrick_Roziak.webp` |
| David Tallent | Fifre et membre de l'orchestre de chambre ; Tambour-Major de la batterie-fanfare de la bravade de Fréjus. | `David_Tallent_proposition_corrigee.webp` |

### Tambours — 5

| Nom | Fonction / légende | Fichier validé (dans `portraits/`) |
| --- | --- | --- |
| Jérôme Orlandini | Fondateur et directeur musical ; Fifre, tambour et membre de l'orchestre de chambre | `Jerome_Orlandini.webp` |
| Hédi Boulahrouf | Tambour | `Hedi_Boulahrouf.webp` |
| Julien Ferrari | Tambour | `Julien_Ferrari.webp` (provisoire) |
| Grégory Lerda | Tambour | `Gregory_Lerda.webp` |
| Florian Romero | Tambour | `Florian_Romero.webp` |

### Tambours basses — 4

| Nom | Fonction / légende | Fichier validé (dans `portraits/`) |
| --- | --- | --- |
| Quentin Billeton | Tambour basse | `Quentin_Billeton.webp` |
| Sébastien Declémenti | Tambour basse | `Sebastien_Declementi.webp` |
| Melvin Gallois | Tambour basse | `Melvin_Gallois.webp` |
| Florent Girard | Tambour basse | `Florent_Girard.webp` |

### Garde du drapeau — 3

| Nom | Fonction / légende | Fichier validé (dans `portraits/`) |
| --- | --- | --- |
| Robert Brosolo | Porte-drapeau | `Robert_Brosolo_portrait_valide.webp` |
| Jean-Marc Bodeau | Pertuisanier | `Jean_Marc_Bodeau.webp` |
| Antonin Tallent | Pertuisanier | `Antonin_Tallent.webp` |

### Les Drôles de dames — 4

| Nom | Fonction / légende | Fichier validé (dans `portraits/`) |
| --- | --- | --- |
| Nicole Lyan | Présidente de La Miougrano et « Drôle de dame » | `Nicole_Lyan.webp` |
| Evelyne Brosolo | « Drôle de dame » | `Evelyne_Brosolo.webp` |
| Isabelle Garrabé | « Drôle de dame » | `Isabelle_Garrabe.webp` |
| Danièle Rajot | « Drôle de dame » | `Daniele_Rajot.webp` |

### Ils ont marqué notre histoire — 8

| Nom | Fonction / légende | Fichier validé (dans `portraits/`) |
| --- | --- | --- |
| Elisa Gomis | Ancienne pertuisanière | `Elisa_Gomis.webp` |
| Louis Hénon | Ancien tambour basse | `Louis_Henon.webp` |
| Guillaume Lovera | Ancien tambour | `Guillaume_Lovera.webp` |
| Frédéric Lyan | Ancien fifre | `Frederic_Lyan_proposition.webp` |
| Julien Martel | Ancien fifre | `Julien_Martel.webp` |
| Nicolas Roméo | Ancien fifre | `Nicolas_Romeo.webp` |
| Fabrice Sarraco | Ancien fifre | `Fabrice_Sarraco.webp` |
| Laurène Sarraco | Ancienne fifre | `Laurene_Sarraco.webp` |

Contrôle : 31 actuels (15 + 5 + 4 + 3 + 4), 8 anciens, 39 portraits au total. Jérôme est compté comme tambour, non comme fifre supplémentaire. Stéphanie compte parmi les 15 fifres. Les membres de l'orchestre de chambre ne constituent pas une seconde liste à double comptage.

## 4. Index des photographies et vidéo

Les chemins ci-dessous sont relatifs à `reportage/<chapitre>/` dans l'archive. Les informations de sujet permettent de vérifier chaque illustration ; ne pas afficher systématiquement une légende si elle est redondante. Les légendes expressément proposées et validées (Paul Lyan, préparation du repas, répétitions) doivent être conservées. Les dates 8 juillet et 7 octobre 2021 sont confirmées, mais la date des essayages et celle de la première ne le sont pas. Éviter la fausse précision.

| Chapitre | Média de transmission | Sujet / légende |
| --- | --- | --- |
| 01 | `premiere-cathedrale.webp` | Vue d'ensemble devant la cathédrale — ouverture proposée |
| 01 | `remise-drapeau.webp` | Remise du drapeau par Nicole Lyan |
| 01 | `benediction-drapeau.webp` | Bénédiction du drapeau dans la cathédrale |
| 01 | `premier-defile.webp` | Défilé devant le mur de pierre |
| 01 | `premiers-tambours.webp` | Tambours en défilé devant la façade provençale |
| 01 | `premiere-convivialite.webp` | Deux musiciens souriants au tambour basse |
| 01 | `rolland-peyre.webp` | Jérôme Orlandini et Rolland Peyré |
| 01 | `premiere-nuit.webp` | Ensemble devant la cathédrale à la nuit tombée |
| 01 | `reception-tenues.webp` | Réception des tenues |
| 01 | `essayage-tenues.webp` | Essayage des tenues |
| 01 | `essai-drapeau.webp` | Paul Lyan procède aux premiers essais du drapeau sur le mât qu'il a lui-même fabriqué. |
| 01 | `repetition-convivialite.webp` | Moment de convivialité, 8 juillet 2021 |
| 01 | `repetition-pas.webp` | Travail du pas et de la formation de défilé, 8 juillet 2021 |
| 01 | `repetition-tambours.webp` | Tambours en marche, 8 juillet 2021 |
| 01 | `repetition-fifres.webp` | Fifres en marche, 8 juillet 2021 |
| 01 | `derniere-repetition-tambours.webp` | Dernière répétition avant la première prestation publique de la formation, 7 octobre 2021 |
| 01 | `derniere-repetition-fifres.jpg` | Dernière répétition avant la première prestation publique de la formation, 7 octobre 2021 |
| 01 | `chanteuses-repas.webp` | Les chanteuses de La Miougrano préparent le repas qui suivra la première prestation de la formation. |
| 02 | `ensemble-effectifs.webp` | Photo d'ensemble, effectifs non complets |
| 02 | `formation-defile.webp` | La formation de défilé |
| 02 | `orchestre-chambre.webp` | L'orchestre de chambre |
| 02 | `droles-de-dames.webp` | Les Drôles de dames — Philippe Meurisse |
| 02 | `droles-de-dames-complement.webp` | Les Drôles de dames en défilé |
| 02 | `enfants-collectif.webp` | Les enfants de la formation |
| 02 | `enfants-voute.webp` | Les enfants et les musiciens sous la voûte |
| 02 | `enfants-sourires.webp` | Deux enfants de la formation — Philippe Meurisse |
| 02 | `enfant-istres.webp` | Fête des bergers, Istres, 29 novembre 2026 — J. C. Pimor |
| 01 | `repetition-video.mp4` | Répétition générale, 8 juillet 2021 |

## 5. Exigences techniques et contrôle

- Respecter le système visuel, l'en-tête, les liens, l'architecture et les textes des autres pages. Vérifier les liens interpages depuis et vers La formation. N'ajouter aucun lien de navigation mort.
- Navigation interne claire ; lightbox accessible (clavier, précédent/suivant, bouton de fermeture visible, Échap, focus retourné, alt contextuels). Prévenir tout chevauchement avec menu, lecteur audio et boutons flottants. Respecter `prefers-reduced-motion`; aucun effet de scroll qui empêche la lecture. Éviter les sauts de mise en page au chargement ; images visibles et légendes utiles sur smartphone.
- Tester les vrais rendus desktop (p. ex. 1440 × 900 et 1280 × 720) et mobile (p. ex. 390 × 844 et 360 × 800), la navigation clavier, le zoom, le contraste, les longs noms/légendes, l'absence de débordements horizontaux, la stabilité des images, les liens et vidéos, les 39 portraits et leurs affectations. Tester le fonctionnement sans JS lorsque possible et l'absence de régression sur Patrimoine, Instruments, Répertoire et Accueil, en particulier le comportement audio déjà validé. Ne jamais prétendre avoir exécuté un test s'il n'est pas réellement effectué.
- Valider les fichiers statiques, l'absence de 404 et d'erreurs console, les chemins relatifs, la compatibilité GitHub Pages et Cloudflare Pages. Joindre des captures des trois chapitres sur desktop et mobile et mesurer les ressources transférées le cas échéant. 
- Respecter la prévisualisation Cloudflare de revue `https://fifres-tambours-provence-review.pages.dev/` (si usage autorisé pour les médias concernés, voir §2 ; sinon indiquer les limitations et fournir un rendu local/privé). Ne pas modifier main, ni mettre en production. À la fin, communiquer les SHAs, la branche, les fichiers modifiés, le lien exact de revue et l'état réel du déploiement, tests et limites. Mettre à jour `ETAT_AVANCEMENT.md` avec le compte rendu. Le travail de validation graphique reviendra à Jérôme : aucune approbation automatique.

