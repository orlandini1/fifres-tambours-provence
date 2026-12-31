# Mission Codex — intégration des notices de la page Répertoire
31 décembre 2026. Mandat technique à exécuter uniquement après transmission du prompt et du ZIP par Jérôme Orlandini.

## 1. Périmètre et références
Dépôt `orlandini1/fifres-tambours-provence`, branche `patrimoine-design-v2` exclusivement. Lire `AGENTS.md`, `CONTEXTE_PROJET.md`, `ETAT_AVANCEMENT.md`, `INVENTAIRE_NOTICES_REPERTOIRE.md`, `repertoire.html` et les sources éditoriales `textes-valides/`. L'inventaire du 30 décembre, y compris le complément iconographique, sert à identifier les 43 entrées ; cette mission actualise ses propositions d'intégration et son état de livraison des médias. Ne modifier aucun texte validé, aucune illustration choisie, ni la structure éditoriale déjà approuvée. Aucun changement de main, fusion, publication de production ou intervention sur d'autres pages. La prévisualisation Cloudflare de la branche est seule concernée ; pas de déploiement en production.

Contrôle documentaire renouvelé le 31 décembre : 43 notices disponibles sur GitHub, 34 MP3 référencés existants (30 dans defile, 4 dans chambre), 9 titres sans MP3. ZIP joint : `Repertoire_illustrations_partition_2026-12-31.zip`, 8 859 184 octets, SHA-256 `f35de1cf61b7d248432e8edee3346475752a84056f06eaf285c0a4a7b6969845`. 13 illustrations, 1 conducteur PDF, 1 manifeste. Ne pas demander une retransmission des textes et MP3, déjà disponibles sur la branche ; ne pas tenter d'accéder à la Bibliothèque. Vérifier l'intégrité de l'archive et utiliser les fichiers exacts. Si une ressource manque ou ne correspond pas au manifeste, signaler le cas et ne pas substituer de matériau ou inventer de contenu.

## 2. Notices et présentation
- Toutes les 43 entrées (19 défilé, 11 chambre, 11 projets à venir, 2 au fil de notre répertoire), y compris sans audio, ont un bouton « + » visuellement discret mais clairement identifiable, avec nom accessible spécifique au titre. Ouverture d'une vraie fenêtre de consultation (vignette modale, et non simple développement d'un texte dans la liste). Supprimer tout ancien comportement redondant ou contenu provisoire. Respecter l'identité visuelle de la page et du site.
- Relier chaque identifiant exact à la notice correspondante selon l'inventaire, jamais seulement par un titre qui peut exister dans plusieurs rubriques. Conserver intégralement le texte public, ses paragraphes, citations, italiques, crédits et prudences, sans reformuler. Ne pas afficher les lignes administratives « Rubrique », « Texte validé », ni les références de travail internes. Exception : la section publique de la frise des Drapeaux. Ne pas afficher les notes iconographiques de travail ; utiliser seulement les légendes, crédits de reproduction et références de source appropriés du manifeste joint. Respecter notamment le crédit distinct des deux parties des Drapeaux et la citation de Grétry en tête des Janissaires.
- Harmoniser les titres d'après les titres des notices approuvées, sans suffixe technique de version lorsque la rubrique la distingue (notamment Érymanthe, Ah ! Ça ira, Le Prélude du Te Deum, La Marche des Gardes françaises). Préserver le tri et les catégories actuels. Ne pas créer de nouvelles entrées, ni réintroduire les morceaux écartés (farandole de Fréjus, messe de Saint-François).
- Modal élégante, lisible sur ordinateur et smartphone : titre, texte, crédit d'arrangement/transcription/adaptation original, illustration si prévue. Sur grand écran, composition texte et image équilibrée quand la forme de l'image s'y prête ; sur mobile, empilement naturel, largeur fluide, texte lisible sans zoom horizontal. Les notices sans image sont des compositions textuelles complètes, sans emplacement vide. Pour les documents historiques nécessitant une grande largeur, les placer de manière à préserver leur lisibilité. Ne pas transformer toutes les notices en fiches uniformément illustrées : priorité à la lecture et à la variété des documents.
- Fermeture visible « × » (et par Échap sur clavier, clic extérieur si adapté), gestion correcte du focus initial, du clavier et du retour de focus au bouton qui a ouvert la fenêtre, scroll interne utilisable, aria-modal ou élément dialog natif correctement utilisé. Le bouton de fermeture reste accessible quelle que soit la longueur. Aucun nouveau chargement de page, aucun déplacement du lecteur audio, aucun blocage de la fermeture. Pas de conflit avec l'agrandissement du portrait introductif ou des images. Ne pas modifier le portrait Alix en introduction ni le texte de Rousseau.
- Pour chaque illustration du ZIP, utiliser le fichier correspondant à l'identifiant indiqué dans le manifeste ci-dessous, cadrage complet (object-fit: contain si approprié), pas de rognage, retouche ou remplacement. Prévoir agrandissement refermable sans perdre la notice. Chargement différé quand utile. Crédits et légendes sobres, lisibles ; les informations de droits restent dans la documentation technique. Les fichiers d'illustrations de choix non tranchés ne sont pas ajoutés (Auprès de ma Blonde, Cotillon du Roy défilé, Fanfan, Morisque défilé, Rigaudon Galant chambre et défilé, Érymanthe projet, Tambourin d'Osman projet). Mouret et La Parisienne restent sans illustration à cette étape, conformément à leur état de préparation. Pas d'autre illustration pour Les Drapeaux.
- Le 31 décembre, Jérôme a expressément demandé d'utiliser également les illustrations dont les droits sont incertains. Ne pas confondre sa décision éditoriale avec une autorisation juridique des ayants droit. Le dépôt et la prévisualisation peuvent être publics ; conserver les sources, les crédits et les réserves dans le rapport. Ne pas qualifier les fichiers incertains de domaine public ou de reproductions autorisées. Les légendes proposées du manifeste sont à contrôler lors de la revue visuelle. Ne pas élargir le périmètre à des images non sélectionnées.
- Pour les Mousquetaires Noirs, utiliser uniquement le PDF corrigé (597 627 octets, deux pages, SHA-256 `2b3ed2575e345ae17edab6dea3f5cfd8d5a5c681eeb92619b9fc07cd3567e4ec`). Montrer les deux pages complètes, agrandissables dans la vignette, sur ordinateur et smartphone. Si besoin produire deux rendus fidèles du PDF fourni pour assurer la compatibilité mobile (ni recadrage ni altération du contenu), sans bouton de téléchargement. Aucun autre conducteur contemporain. Ne pas prétendre empêcher la sauvegarde d'un média accessible. Le conducteur est un exemple documentaire distinct des reproductions de manuscrits anciens.
- Dans la notice « Les Drapeaux », après le texte et les crédits, intégrer la frise validée « Les Drapeaux à travers le temps » à partir du Markdown : cinq repères exacts, disposition horizontale si la largeur le permet, verticale sur smartphone. Ne pas lui ajouter 1781 (le texte rapporte déjà la tradition attribuée), ni faire de cette succession une preuve d'origine ou un itinéraire de la mélodie. Exactement :
  - **Après 1774 — Paris** : Publication dans le recueil de contredanses de Landrin.
  - **Vers 1784 — Édimbourg** : Publication dans le recueil d'airs et de marches de Neil Stewart.
  - **1798 — Barcelone** : Naissance présumée de la chanson *El Gegant del Pi*.
  - **1874 — Catalogne** : Mention écrite de la comptine par Francesc de Sales Maspons.
  - **1923 — Barcelone** : Publication de la partition de la chanson par Capmany et Baldelló.

## 3. Audios
Maintenir les 34 audios, sans réencodage, remplacement ni modification des chemins déjà validés. Maintenir les 9 titres sans audio et la case « Disponibles à l'écoute » avec comportement identique ; permettre de lire une notice sans MP3, sans afficher un contrôle de lecture trompeur. Ne pas modifier l'état par défaut du filtre et ne pas réorganiser les rubriques.
Insérer une fois, à proximité de la zone filtre/listes et sans toucher à l'introduction Rousseau, cette mention proposée : « Les enregistrements sont réalisés en multipiste par Jérôme Orlandini, qui interprète lui-même chaque partie sur de véritables instruments. » La mise en page et les dernières propositions sont soumises à la revue du responsable ; sa transmission de cette mission vaudra autorisation de les essayer en prévisualisation.
Préserver la lecture et la position audio quand on passe d'une rubrique de Répertoire à une autre ou ouvre/ferme une notice. Si l'audio joue, l'ouverture de l'illustration ou du conducteur ne doit ni arrêter ni relancer le morceau. Maintenir les contrôles du lecteur existant ; éviter chevauchement avec la modal et ses boutons, surtout sur portable. La continuité entre les pages différentes du site n'est pas demandée pour cette intervention.

## 4. Tests de réception et rapport
- Vérifier le manifeste et les 43 associations, 43 boutons visibles lorsque le filtre est désactivé ; 34 lignes avec audio lorsque le filtre est activé ; les quatre rubriques avec leurs compteurs 19/18, 11/4, 11/10, 2/2 (entrées/MP3). Vérifier que les versions homonymes n'affichent pas les mauvaises notices. Contrôler le contenu de toutes les notices et des crédits, l'absence de notes internes et l'intégrité des 34 fichiers audio. Contrôler le maintien de la lecture et du filtre, notamment en mode smartphone.
- Tester au minimum les notices sans illustration, avec portrait vertical (intégralité), pochette carrée, photo ancienne horizontale, manuscrit, conducteur de deux pages, citation Grétry, frise des Drapeaux ; afficher en desktop et mobile et essayer les fermetures, l'agrandissement, le clavier, le scroll, le focus. Vérifier absence de débordement horizontal et bon fonctionnement du lecteur ; ne pas régresser sur l'agrandissement de Rousseau existant. Vérifier absence d'erreurs JS, ressources 404, non-régression des autres fonctionnalités de Répertoire. Tester la prévisualisation déployée quand techniquement possible et distinguer tests réellement exécutés et non exécutés.
- Si l'environnement habituel exige une étape de PR pour déposer les changements, ne pas fusionner main ni créer de publication de production. Les modifications techniques doivent être présentes sur `patrimoine-design-v2` pour la prévisualisation, avec respect des permissions et de la procédure utilisée précédemment. Aucun changement d'hébergement. Donner le SHA exact du commit et l'URL Cloudflare correspondant à cette branche et ce commit ; ne pas déclarer un déploiement réussi si non constaté.
- Rédiger dans le dépôt un compte rendu technique daté `COMPTE_RENDU_INTEGRATION_NOTICES_REPERTOIRE.md` : fichiers modifiés, associations et médias vérifiés, tests effectués/résultats, limitations restantes (droits, résolution de quelques images, illustrations différées), commit et état de prévisualisation. Ne pas se substituer à la validation finale de Jérôme. Attendre sa revue de la page sur ordinateur et smartphone avant toute autre intervention.

## 5. Manifeste des médias joints
# Médias des notices du Répertoire — 31 décembre 2026

43 notices et 34 MP3 déjà présents sur GitHub : ce ZIP contient uniquement les 13 illustrations sélectionnées et le conducteur corrigé. Les identifiants sont ceux de INVENTAIRE_NOTICES_REPERTOIRE.md.

Les illustrations sont à conserver entières, sans recadrage. Légendes et crédits ci-dessous à afficher sobrement ; les mentions de statut juridique et les références de travail sont des informations techniques. Le responsable a demandé de conserver aussi les illustrations dont les droits de diffusion ne sont pas établis. Cette décision n'est pas une autorisation des titulaires des droits. Ne jamais présenter une reproduction incertaine comme libre. Les légendes proposées restent soumises à la revue du rendu.

## defile-02 — Frejus_buste_Desaugiers_carte_postale_2686_Lacour.jpg
- Fichier : `illustrations/Frejus_buste_Desaugiers_carte_postale_2686_Lacour.jpg`
- Légende : Le monument à Désaugiers dans son emplacement d’origine, place du Marché (aujourd’hui place de la Liberté). Le programme des festivités de son inauguration, le 20 juillet 1902, prévoyait notamment un concert des Tambourinaires du Var.
- Crédit : Carte postale ancienne, éd. E. Lacour, n° 2686 ; collection numérisée Geneanet.
- Source : https://www.geneanet.org/cartes-postales/view/7808304
- Statut (interne) : Conditions de réutilisation non établies.
- Dimensions : 1008 × 1536 ; 271413 octets ; SHA-256 `3ee47169f86afa931c2f307fda48213ba011efc50318e5b5b2cfe0c3d6edcebe`

## defile-03 — Musiciens_de_Provence_Art_des_flutes_vol6_Mucem_reference.png
- Fichier : `illustrations/Musiciens_de_Provence_Art_des_flutes_vol6_Mucem_reference.png`
- Légende : Les Musiciens de Provence — L’Art des flûtes provençales, vol. 6, Arion, 1980.
- Crédit : Mucem, MUS1983.31.147-163, pochette du disque ARN 36516 (face A, piste 8).
- Source : https://mucem.org/notice/c/280791/
- Statut (interne) : Droits de la pochette non établis ; le Mucem réserve la consultation à l’usage privé et prévoit l’accord des ayants droit.
- Dimensions : 350 × 350 ; 184326 octets ; SHA-256 `79cfa0880e5e9d0f4b692e67e8e84c7b1c1681a23b57e887e397d2a36b9b9100`

## defile-05 — Philidor_1705_Marche_des_Dragons_du_Roy_page_40.jpg
- Fichier : `illustrations/Philidor_1705_Marche_des_Dragons_du_Roy_page_40.jpg`
- Légende : Marche des Dragons du Roy, page 40 du manuscrit de Philidor (1705).
- Crédit : André Danican Philidor, recueil de marches et batteries de tambour (1705), p. 40 — Bibliothèque municipale de Versailles, Ms Mus. 168.
- Source : https://lasirene.versailles.fr/en-ce-moment/nos-partitions-sont-jouees
- Statut (interne) : Œuvre ancienne ; conditions de réutilisation de la numérisation fournie non confirmées.
- Dimensions : 625 × 917 ; 294767 octets ; SHA-256 `888d0202bc829f24a4ccb1341a91ba5a29e4ba07bc4d0a78db91e09017572326`

## defile-11 — Louis_Mandrin_gravure_Bourg_1754.jpg
- Fichier : `illustrations/Louis_Mandrin_gravure_Bourg_1754.jpg`
- Légende : Louis Mandrin, représenté à Bourg le 6 octobre 1754.
- Crédit : Gravure anonyme du XVIIIᵉ siècle, BnF/Gallica ; Wikimedia Commons.
- Source : https://commons.wikimedia.org/wiki/File:Louis_Mandrin_(1725-1755)_05.jpg
- Statut (interne) : Domaine public selon Commons.
- Dimensions : 1260 × 1727 ; 1459555 octets ; SHA-256 `a39796dd9d137c2b4acd604486a9ccd4e900f825fa7c61a13df3ecffc1f725ab`

## defile-15 — Guillaume_III_d_Orange_Rijksmuseum_SK-A-183.jpeg
- Fichier : `illustrations/Guillaume_III_d_Orange_Rijksmuseum_SK-A-183.jpeg`
- Légende : Guillaume III d’Orange, portrait en pied en armure.
- Crédit : Huile sur toile, 1670–1733, Rijksmuseum SK-A-183.
- Source : https://commons.wikimedia.org/wiki/File:Willem_III_(1650-1702),_prins_van_Oranje_en_sinds_1689_koning_van_Engeland_Rijksmuseum_SK-A-183.jpeg
- Statut (interne) : Domaine public selon Commons.
- Dimensions : 2058 × 2568 ; 3389107 octets ; SHA-256 `7c7947826b4ad147ace2323455f469f8f17aaaf9ee31f966da9fe1948679abc4`

## defile-17 — Rousseau_lyre_Basset_Louvre_reference.png
- Fichier : `illustrations/Rousseau_lyre_Basset_Louvre_reference.png`
- Légende : Jean-Jacques Rousseau devant une lyre et ses œuvres. Estampe anonyme éditée par Basset après 1778.
- Crédit : © Musée du Louvre, dist. GrandPalaisRmn / Philippe Fuzeau — L 488 LR/6 Recto.
- Source : https://collections.louvre.fr/ark:/53355/cl020582827
- Statut (interne) : Conditions de diffusion non confirmées ; CGU gratuites pour usages privés, scientifiques ou pédagogiques limitativement listés.
- Dimensions : 343 × 480 ; 268363 octets ; SHA-256 `f93aa3a2a193ac30fd577d897783d62669e81b5e5fc64f9ffc154208ea4614d0`

## defile-18 — Henri_IV_Frans_Pourbus_1613_Offices.jpg
- Fichier : `illustrations/Henri_IV_Frans_Pourbus_1613_Offices.jpg`
- Légende : Henri IV, portrait officiel par Frans Pourbus le Jeune, 1613.
- Crédit : Galerie des Offices, Florence, inv. 1890: 5232 ; photographie Kaho Mitsuki (2017).
- Source : https://commons.wikimedia.org/wiki/File:Pourbus,_Frans_-_Official_portrait_of_Henry_IV_as_King_of_France.jpg
- Statut (interne) : Public Domain Mark selon Commons.
- Dimensions : 1500 × 1658 ; 693047 octets ; SHA-256 `0899f96cf91c201cbfab09c08b8e93fac1a4dfddd9ea49f0b6f2df3c1408f0c9`

## projets-02 — Fete_de_la_Federation_Helman_Carnavalet_G29456_reproduction.jpg
- Fichier : `illustrations/Fete_de_la_Federation_Helman_Carnavalet_G29456_reproduction.jpg`
- Légende : Fédération générale des Français, au Champ de Mars, le 14 juillet 1790, gravure d’Isidore-Stanislas Helman.
- Crédit : CC0 Paris Musées / Musée Carnavalet – Histoire de Paris, G.29456.
- Source : https://www.parismuseescollections.paris.fr/fr/musee-carnavalet/oeuvres/federation-generale-des-francais-au-champ-de-mars-le-14-juillet-1790
- Statut (interne) : CC0 Paris Musées.
- Dimensions : 1421 × 1080 ; 415759 octets ; SHA-256 `aeeecd05a28e1a941a612eda288347c8f6ed609afda9992ecf26ea88da9715e8`

## projets-03 — Philidor_1705_Descente_des_Armes_page_30.jpg
- Fichier : `illustrations/Philidor_1705_Descente_des_Armes_page_30.jpg`
- Légende : La Descente des Armes, page 30 du manuscrit de Philidor (1705).
- Crédit : André Danican Philidor, recueil de marches et batteries de tambour (1705), p. 30 — Bibliothèque municipale de Versailles, Ms Mus. 168.
- Source : https://lasirene.versailles.fr/en-ce-moment/nos-partitions-sont-jouees
- Statut (interne) : Œuvre ancienne ; conditions de réutilisation de la numérisation fournie non confirmées.
- Dimensions : 625 × 915 ; 288491 octets ; SHA-256 `19c8b48b5b65a10bc4e421582ddb4f4638f162df214402be21d45b2713624f6b`

## projets-05 — Gretry_Vigee_Le_Brun_1785_Versailles.jpg
- Fichier : `illustrations/Gretry_Vigee_Le_Brun_1785_Versailles.jpg`
- Légende : Portrait d’André-Ernest-Modeste Grétry par Élisabeth-Louise Vigée Le Brun, 1785.
- Crédit : Château de Versailles, MV 4556 ; Wikimedia Commons.
- Source : https://commons.wikimedia.org/wiki/File:Andr%C3%A9_Ernest_Modeste_Gr%C3%A9try.jpg
- Statut (interne) : Domaine public selon Commons ; copie 822 × 1000.
- Dimensions : 822 × 1000 ; 184067 octets ; SHA-256 `e5e32e7cb2b72fec0d7a017def640df8037a07b443a9d1e1fb0a34dcf52f33fe`

## projets-07 — Joutes_Vieux_Port_Marseille_Faust_1905_reference.jpg
- Fichier : `illustrations/Joutes_Vieux_Port_Marseille_Faust_1905_reference.jpg`
- Légende : Les joutes dans le Vieux-Port de Marseille, lithographie de Joseph Faust, 1905.
- Crédit : Reproduction Poster Museum ; œuvre référencée aux Archives départementales des Bouches-du-Rhône, cote 1 Fi 3433.
- Source : https://postermuseum.com/products/les-joutes-dans-le-vieux-port-de-marseille-poster
- Statut (interne) : Réutilisation de la reproduction non confirmée.
- Dimensions : 1536 × 1176 ; 334081 octets ; SHA-256 `c94d7b0b2dcc8c3d8b93be203f79613cd971282fdec3768975bc50203e19891c`

## anciens-01 — Gustave_Bret_Bravade_page_06_Le_Defile.jpg
- Fichier : `illustrations/Gustave_Bret_Bravade_page_06_Le_Defile.jpg`
- Légende : Gustave Bret, Tradition des airs et chants anciens de la Bravade de Saint-François de Paule, p. 6.
- Crédit : Cahier de Gustave Bret, exemplaire fourni par Jérôme Orlandini.
- Source : document remis par le responsable
- Statut (interne) : Droits de diffusion non établis.
- Dimensions : 1654 × 2338 ; 524034 octets ; SHA-256 `2e7d34c65a00d4d7bc1aea23b7d2618b5fdb8bdcd31b9269c04296468faaabf0`

## anciens-02 — Santo_Estello_carte_postale_reproduction.jpg
- Fichier : `illustrations/Santo_Estello_carte_postale_reproduction.jpg`
- Légende : Les tambourinaires de Santo Estello — Carte postale du début du XXᵉ siècle.
- Crédit : Carte postale anonyme « En Prouvènço – Lei Tambourinaire de Santo-Estello » ; Wikimedia Commons.
- Source : https://commons.wikimedia.org/wiki/File:Tambourinaires_de_la_Santo-Estello.jpg
- Statut (interne) : Domaine public selon Commons ; copie 1000 × 646.
- Dimensions : 1000 × 646 ; 189565 octets ; SHA-256 `05203de3d1d2a2aab449aa884df1f4c5d7fc6dee235ca5f6664018f8c9f6559e`

## defile-13 — Conducteur corrigé des Mousquetaires Noirs
- Fichier : `partition/Marche_mousquetaires_noirs_conducteur.pdf`
- Légende : Conducteur — arrangement de Jérôme Orlandini.
- Source : PDF de référence issu du ZIP corrigé transmis lors du travail éditorial. Deux pages complètes.
- 597627 octets ; SHA-256 `2b3ed2575e345ae17edab6dea3f5cfd8d5a5c681eeb92619b9fc07cd3567e4ec`

