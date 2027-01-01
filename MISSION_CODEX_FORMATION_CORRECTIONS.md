# Mission Codex — La formation, corrections après revue ordinateur et smartphone (1er janvier 2027)

## Addendum prioritaire — chronologie certifiée par Jérôme

Jérôme a retrouvé sur la page Facebook du régiment la date exacte de la première prestation : **samedi 8 août 2020**. Cette confirmation rend incohérentes les dates précédemment attribuées aux répétitions préparatoires (8 juillet 2021 et 7 octobre 2021). Elle prévaut sur toutes les mentions antérieures, y compris les anciennes validations de dates dans le journal et la mission initiale.

- Retirer toute date non fiable des photographies et de la vidéo de répétition : légendes, textes alternatifs, attributs d'accessibilité, libellé de lecture, éventuel texte de la visionneuse et lien de secours de la vidéo. Garder les séquences et leurs sujets, mais sans dates. Ne pas déduire « 8 juillet 2020 » ou « 7 octobre 2019 » à partir des dates anciennes. La date de réception/essayage reste également non confirmée.
- Dans « Les premiers pas », proposer à la prochaine revue la seule addition factuelle de la date au début du paragraphe approuvé : « Le samedi 8 août 2020, la remise du drapeau par Nicole Lyan, présidente de La Miougrano, sa bénédiction dans la cathédrale et le premier défilé dans les rues de Fréjus marquent l'aboutissement de cette aventure et le début de la vie publique de la formation. » Ne pas changer le reste du texte historique ni la date de fondation (2019). Le texte de référence sera actualisé lorsqu'accepté.
- Vérifier qu'aucune date 2021 n'est encore attribuée aux préparatifs de cette première dans le site. Ne pas modifier d'autres dates réelles ailleurs. La provenance de la date de la première est la confirmation de Jérôme après consultation de la page Facebook du régiment ; le lien direct de la publication n'a pas été fourni.
- Toutes les autres directives de cette mission restent valables.

## 1. Périmètre et décisions

Jérôme a terminé sa revue sur ordinateur et smartphone. Il est satisfait du premier rendu, qu'il considère comme une bonne base, et apprécie particulièrement le trombinoscope et la sélection par pupitre. Il demande les corrections ci-dessous, communes aux deux formats. La page corrigée devra être soumise à une nouvelle validation ; la version actuelle n'est pas définitivement validée.

Lire les versions actuelles de `AGENTS.md`, `CONTEXTE_PROJET.md`, `ETAT_AVANCEMENT.md` et la mission initiale `MISSION_CODEX_FORMATION.md` sur `patrimoine-design-v2`. Cette nouvelle mission prévaut pour les seuls points qu'elle modifie. Partir de la version de revue existante (implémentation initiale : `a37da75328c31f1580f7922594c3977eaffd4967`), vérifier l'état Git et les ressources. Aucun nouveau fichier source à réclamer à Jérôme : toutes les images et la vidéo utiles à cette mission sont déjà présentes.

Ne modifier que la page La formation (HTML, CSS/JS dédiés, ressources strictement concernées) ; conserver structure en trois chapitres, choix graphiques appréciés, ensemble des 39 portraits, filtres, visionneuse, navigation, chargement optimisé et accessibilité. Ne pas modifier le menu général, les styles partagés ni les autres pages par effet de bord. Aucun changement de `main`, aucune fusion ni mise en production. La prévisualisation de revue Cloudflare seule est attendue.

**Décision finale concernant les couleurs : aucune correction colorimétrique sur aucune photographie.** Les différences de luminosité constatées entre ordinateur et smartphone semblent liées aux écrans. La demande initiale de retouche de la photographie de Rolland Peyré est annulée. Ne pas éclaircir les photos de Paul Lyan, du départ devant l'abbé Sieyès, des deux tambours basses, ni toute autre photo. Ne pas appliquer de filtre CSS, de gamma, de contraste, de saturation, de nivellement automatique ; conserver les versions déjà approuvées, y compris les portraits.

## 2. Harmonisation visuelle

- Titre d'ouverture « La formation » : supprimer la dissociation actuelle entre « La » doré italique encadré par deux liserés et « formation » blanc droit. Employer le traitement typographique cohérent avec les grands titres des autres pages ; l'article et le substantif doivent former un titre visuellement unifié. Conserver la grande photo d'ouverture et l'identité bordeaux/ivoire. Ne pas changer le libellé.
- Sommaire sous le bandeau : conserver le dessin des numéros, harmoniser couleur, graisse et police des intitulés avec ceux des sommaires des pages Patrimoine et Instruments, en inspectant leurs styles effectivement rendus ; conserver état actif, fixation, clic et accès clavier/mobile.
- Légendes des photographies : reprendre les caractéristiques visuelles des légendes des pages déjà validées (police, taille, couleur, interlignage/espacement) dans un style local à Formation. Appliquer à toutes les légendes de reportage, y compris celles de la réception des tenues, des essayages, des répétitions et de Rolland Peyré. Assurer contraste et lisibilité dans la visionneuse sur son fond sombre. Ne pas modifier l'apparence des cartes du trombinoscope sauf demandes textuelles et ajustements nécessaires à leur longueur.
- Lorsque le surnom est employé, écrire systématiquement « Drôles de dames » entre guillemets français (y compris les légendes de la visionneuse). Les noms institutionnels de groupe changent comme indiqué plus bas.

## 3. Chapitre 01 — La naissance d'une formation

### Ouverture et identité musicale

- `images/formation/reportage/01/premiere-cathedrale.webp` : légende en agrandissement « Les musiciens face au drapeau sur le parvis de la cathédrale. » Ne pas ajouter de légende visible au bandeau. Harmoniser le texte accessible associé.
- Conserver les deux photos réception/essayage, leurs légendes et les textes validés.

### Une aventure collective

- Retirer de la page et de toute série de visionneuse exactement les trois fichiers : `reportage/01/repetition-pas.webp` (première photographie du travail en extérieur), `reportage/01/derniere-repetition-tambours.webp` et `reportage/01/derniere-repetition-fifres.jpg` (les deux photos en salle). Retirer la légende commune au diptyque supprimé, sans faire disparaître les textes historiques validés. La date du 7 octobre 2021 précédemment attribuée à ces préparatifs est invalidée ; ne pas créer un nouveau passage narratif.
- Conserver `repetition-fifres.webp`, `repetition-tambours.webp`, `repetition-convivialite.webp`, la vidéo, `essai-drapeau.webp` et `chanteuses-repas.webp`.
- `repetition-convivialite.webp` : « Après l'effort, le réconfort autour d'un apéritif bien mérité. » Conserver le contexte de la répétition préparatoire sans date.
- Recomposer la disposition des photos et de la vidéo après suppressions, sans emplacement vide ni galerie déséquilibrée.
- Vidéo `videos/formation/repetition-video.mp4` : couper exactement les trois premières secondes du fichier actuel de 30,656 s (durée attendue ≈ 27,656 s). Conserver le cadrage vertical, les images et le son restants synchronisés, sans musique ajoutée, filtre, modification de vitesse ou de niveau sonore. Ne remplacer ni l'original d'archive ni le fichier source conservé en Bibliothèque. Recalculer le poster si son image est issue des trois secondes retranchées. Assurer format compatible navigateur, index MP4 adapté à une lecture progressive (moov en tête), lecture à la demande, pas d'autoplay ni boucle, pas de préchargement lourd.
- **Anomalie à corriger :** lors d'un clic et glisser sur le curseur natif de la vidéo sur ordinateur, la progression revient à la position précédente au lieu de sauter au point choisi. Diagnostiquer les causes réelles, tant JS/événements ou recouvrement CSS des contrôles que média/encodage et distribution HTTP des plages d'octets. Vérifier `duration`, `seekable`, `currentTime`, les événements de seek et les réponses HTTP Range/206 sur le serveur de test et si possible sur la vraie prévisualisation Cloudflare. Ne pas conclure sur la seule inspection du code ni seulement tester play/pause. Tester un saut en avant et un retour en arrière pendant la lecture et en pause, par interaction réelle avec le contrôle sur ordinateur et émulation tactile ; vérifier que la position choisie est conservée et que le son et l'image reprennent au bon endroit, sans retour au point initial. Si l'environnement local ne supporte pas les plages d'octets, distinguer sa limitation du comportement en production de revue. Décrire la cause identifiée et les limites dans le rapport. Conserver les pauses lors de l'ouverture de la visionneuse et en quittant la page ainsi que le comportement sans JS.

### Les premiers pas

Appliquer les nouvelles légendes (dans la visionneuse et sous les images là où la légende est affichée ; si nécessaire rendre les nouvelles légendes visibles de manière harmonieuse, sans ajouter de redondance) et les textes accessibles associés :

| Fichier dans `reportage/01/` | Légende |
| --- | --- |
| `remise-drapeau.webp` | Remise du drapeau par Nicole Lyan, présidente de La Miougrano. |
| `benediction-drapeau.webp` | Bénédiction du drapeau dans la cathédrale Saint-Léonce. |
| `premier-defile.webp` | Départ du défilé place Clémenceau, devant le buste de l'abbé Sieyès. |
| `premiers-tambours.webp` | Le pupitre de tambour arrive sur le parvis de la cathédrale. |
| `premiere-convivialite.webp` | La belle complicité des deux tambours basses. |

Les lieux et sujets sont fournis par Jérôme ; ils remplacent les descriptions antérieures. La date du samedi 8 août 2020 est désormais confirmée par Jérôme ; voir l'addendum prioritaire.

### La transmission d'un savoir

- Conserver `rolland-peyre.webp` strictement inchangée et sa légende « Jérôme Orlandini et Rolland Peyré », avec style de légende harmonisé.
- Retirer définitivement de l'affichage et de la série `reportage/01/premiere-nuit.webp`, la photo de nuit devant la cathédrale. Soigner la transition entre les chapitres sans bandeau vide.

## 4. Chapitre 02 — La formation aujourd'hui

- `reportage/02/ensemble-effectifs.webp` : légende en agrandissement « La formation devant la porte de la chapelle du Bon Pasteur, Draguignan. » Ne pas prétendre que l'intégralité des effectifs y figure.
- Dans les effectifs, remplacer « 4 Drôles de dames » par « 4 dames en costumes civils du XVIIIᵉ siècle ». Adapter la disposition de ce libellé à toutes les largeurs sans modifier les chiffres ni les autres intitulés.
- Dans le paragraphe de présentation de ces quatre membres, Jérôme refuse le terme « accompagnatrices ». Formulation proposée pour la nouvelle revue : « Au-delà des musiciens et de la garde du drapeau, la formation compte également quatre dames en costumes civils du XVIIIᵉ siècle, affectueusement surnommées les « Drôles de dames ». » (Les guillemets intérieurs sont ceux du surnom ; les guillemets extérieurs ne font pas partie du texte.) Garder mot pour mot la suite du paragraphe et tous les autres paragraphes. Ne pas les présenter comme des accompagnatrices. Le remplacement de la qualification est explicitement demandé, le libellé complet proposé sera validé lors de la prochaine revue.
- Dames : uniquement `reportage/02/droles-de-dames.webp` (première photo actuellement affichée). Retirer `droles-de-dames-complement.webp` de la page et de la visionneuse.
- Enfants : uniquement `reportage/02/enfants-collectif.webp` (première photo actuellement affichée). Retirer `enfants-voute.webp`, `enfants-sourires.webp`, `enfant-istres.webp` de la page et de la visionneuse. Ne pas ajouter de portrait de mineur ni d'identification.
- Favoriser une disposition équilibrée des deux photographies conservées, côte à côte sur ordinateur et superposées sur smartphone. Garder les sujets entiers, sans espace réservé aux images supprimées.
- Jérôme souhaite la légende « Les « Drôles de dames » au grand complet. » pour la photo principale des dames (texte affiché : Les « Drôles de dames » au grand complet.) et un rognage limité au bas de la photo afin de faire disparaître la signature Philippe Meurisse, ainsi que l'absence de mention du photographe dans la légende. **Réserve à respecter :** l'autorisation de diffusion antérieure ne suffit pas à établir l'autorisation spécifique de supprimer la signature intégrée et l'attribution. Ne réaliser ce recadrage qu'après confirmation de Jérôme que le photographe l'autorise, et ne supprimer aucune attribution requise. En attendant, conserver le fichier entier et le crédit, tout en pouvant mettre à jour le contenu de la légende. Si confirmation obtenue : dérivé distinct, très léger rognage de la seule bande inférieure nécessaire, ne couper ni les pieds ni aucune partie des quatre dames, conserver originaux, provenance et couleurs, utiliser le même dérivé en vignette et en agrandissement. Si ce recadrage n'est pas réalisable sans dégrader la composition, le laisser en attente. Proposer au besoin un crédit discret hors des légendes (section crédits existante ou regroupée), et signaler toute attribution restant requise. Aucun effacement par retouche/inpainting.

### Deux expressions musicales

| Fichier dans `reportage/02/` | Légende |
| --- | --- |
| `formation-defile.webp` | La formation défile devant les remparts de Colmars-les-Alpes. |
| `orchestre-chambre.webp` | L'orchestre de chambre à la nocturne de la fête 1700, Colmars-les-Alpes. |

Mettre à jour légendes en agrandissement et texte accessible, et légendes visibles si nécessaire. Conserver la hiérarchie défilé puis chambre et les textes approuvés.

## 5. Chapitre 03 — Les musiciens

Préserver la présentation et le fonctionnement du trombinoscope appréciés sur les deux appareils. 31 membres actuels hors enfants + 8 anciens = 39, mêmes portraits, mêmes affectations et ordre, aucune carte supplémentaire ni doublon, mêmes possibilités d'agrandissement et de filtrage.

- Filtre « Les Drôles de dames » → « Les dames » ; filtre « Anciens » → « Anciens membres ». Ne pas changer les identifiants internes sauf nécessité justifiée.
- Emma Franchino : « Fifre et membre de l'orchestre de chambre ».
- Paul Lyan : « Fifre et doyen de la formation ».
- Olivier Lyan, Gérard Rajot, Antonin Tallent : souhait de Jérôme de ne plus afficher respectivement « Photo : Alain Mistral », « Photo : Philippe Meurisse » et « Photo : J. C. Pimor » dans les légendes. Conserver les crédits de provenance et respecter les conditions d'autorisation (la suppression de crédit apparent avait été validée spécifiquement pour Virginie et Fabrice seulement ; ne pas extrapoler aux autres). Si Jérôme confirme que les trois photographes autorisent une diffusion sans mention apparente, retirer ces mentions dans la carte et la visionneuse. Sinon, proposer un crédit regroupé/discret conforme à l'autorisation au lieu d'effacer une attribution requise ; maintenir les crédits actuels en attendant cette confirmation. Ne pas supprimer le crédit Dream'Shoot by Mickaël V. pour Laurène Sarraco, qui ne fait pas partie des demandes.
- Titre de la section des quatre dames : « Les dames en costumes XVIIIᵉ ». Retirer « Drôle de dame » dans les fonctions individuelles. Nicole Lyan conserve « Présidente de La Miougrano » ; pour les trois autres, le nom seul suffit. Ne pas remplacer le surnom par un rôle fictif. La visionneuse doit gérer les cartes sans fonction affichée.
- Garder le titre « Ils ont marqué notre histoire ». Juste avant les portraits ajouter : « Ils ne sont plus aujourd'hui au sein de la formation mais ont contribué à son essor. » Ce texte n'apparaît que lorsque ce groupe est visible. Retirer « Ancien » / « Ancienne » de chaque fonction ; conserver les fonctions elles-mêmes avec majuscule initiale : Elisa Gomis = Pertuisanière, Louis Hénon = Tambour basse, Guillaume Lovera = Tambour, Frédéric Lyan, Julien Martel, Nicolas Roméo, Fabrice Sarraco et Laurène Sarraco = Fifre. Ne changer aucun autre intitulé, crédit non concerné ou affectation.

## 6. Contrôles et restitution

- Vérifier les 8 suppressions de reportage (19 photos de reportage restantes sur 27, aucune suppression de portrait), sans supprimer irréversiblement les originaux ni les réintroduire dans les séries. Pas de trous de grille, grands espaces vides ou flèches menant à un média supprimé. L'image d'ouverture est toujours unique.
- Comparer les légendes, noms et fonctions à cette mission ; à part les remplacements explicitement demandés et la formulation proposée pour « accompagnatrices », préserver les textes approuvés strictement. Mettre à jour la référence textuelle validée des effectifs dans `textes-valides/formation-02-la-formation-aujourdhui.md` pour ce changement explicite uniquement ; signaler la formulation de remplacement proposée comme en attente de validation finale. Ne pas remplacer les autres textes validés. Documenter les nouvelles légendes/intitulés dans le journal ou un fichier de suivi, sans les confondre avec une validation graphique définitive.
- Sur ordinateur (1440, 1280 px) et smartphone émulé (390, 360, 320 px et paysage), contrôler particulièrement le titre, le sommaire, les légendes, l'équilibre des photos après allègement, la vidéo avec seek, les intitulés longs des effectifs et les cartes des dames sans rôle. Faire un contrôle réel du filtre « Anciens membres » et du retour « Tous », de la fermeture et navigation de la visionneuse, de l'accès clavier et du focus, des gestes tactiles, des ancres, du contraste, des dimensions, des ressources et de l'absence de débordement. Sans JS, vérifier le contenu et l'usage des liens/contrôles natifs. Vérifier les empreintes des photos conservées : aucune modification des couleurs ou des cadrages, hormis le seul dérivé conditionnel décrit plus haut.
- Comparer le comportement vidéo local et sur la prévisualisation ; si la vérification Cloudflare après déploiement n'est pas possible, le préciser et indiquer les gestes exacts à refaire. Ne pas présenter une émulation comme un essai sur téléphone physique. Vérifier la régression sur Patrimoine/Instruments/Répertoire, en particulier navigation et lecteur audio existants.
- Mettre à jour `ETAT_AVANCEMENT.md` avec les fichiers modifiés, le diagnostic vidéo et les tests réellement effectués, les éventuelles réserves de droits, les éléments proposés et ceux restant à vérifier (dates des répétitions et essayages, portraits provisoires, formulation). Fournir le SHA exact du commit de revue et l'URL de prévisualisation : https://fifres-tambours-provence-review.pages.dev/formation.html .
- Attendre la validation de Jérôme après la nouvelle revue. Ne pas fusionner et ne pas publier en production.

