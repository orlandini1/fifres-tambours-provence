# Agenda et Archives

## Annoncer une manifestation

1. Obtenir l'accord de publication des informations et, le cas échéant, des médias. **Date précise et autorisation sont indispensables**, y compris au stade pressenti. Toutes les propositions non autorisées, les dates indéterminées et les notes de travail restent dans le référentiel maître privé, hors du dépôt. Le contenu d'un fichier public est accessible même si la page ne l'affiche pas.
2. Sur `patrimoine-design-v2`, ajouter ou modifier un objet dans [data/agenda.json](../data/agenda.json). Ce tableau JSON est la source publique commune. Les objets sont séparés par des virgules. Conserver le même identifiant lors d'un changement. Le tableau vide s'écrit `[]`.
3. Depuis la racine du dépôt, exécuter `node outils/agenda.mjs`, puis `node outils/test-agenda.mjs` avec Node 20 ou plus récent. La première commande valide les champs principaux et régénère les listes HTML de secours dans `agenda.html` et `archives.html`. La seconde vérifie les règles de classement. Aucun paquet à installer. Enregistrer ensemble le JSON, les pages régénérées et les éventuels médias autorisés.
4. Relire le résultat sur Cloudflare Pages, avec et sans scripts. Contrôler la date, la position, les crédits et les liens avant toute publication définitive.

Le site lit directement le JSON. La liste HTML reste lisible sans script, pendant le chargement ou si la lecture du JSON échoue. Elle reflète la dernière génération. Sans JavaScript, l'expiration à l'heure exacte exige une nouvelle génération du HTML. Une mise à jour éditoriale ne demande jamais de recopier la fiche dans Archives. L'ancien fichier vide `data/archives.json` n'est pas utilisé.

## Champs publics

| Champ | Format et usage |
| --- | --- |
| `id` | Obligatoire, unique et stable, lettres minuscules non accentuées, chiffres ou tirets. |
| `titre`, `commune` | Obligatoires, texte simple. Employer le même nom pour les rendez-vous de la même commune. |
| `statut` | Obligatoire. Valeurs possibles `pressenti`, `confirmé` ou `effectué`. |
| `annonce` | Pour un statut `pressenti`, indiquer le booléen `true` uniquement après validation explicite de la diffusion. Sans cette autorisation, ne pas créer la fiche publique. |
| `debut`, `fin` | Jours au format `AAAA-MM-JJ`. Début obligatoire pour l'Agenda. Pour plusieurs jours, saisir également la date de fin incluse. Ni saison, ni mois seul, ni approximation. |
| `periode` | Seulement pour une archive historique déjà effectuée dont le jour exact manque. Ne donne jamais lieu à une annonce dans l'Agenda. |
| `heure`, `heureFin` | Heure locale sur 24 heures, `HH:MM`. Pour une prestation sur plusieurs jours, indiquer l'ouverture du premier jour et la fin du dernier. Après minuit, donner explicitement la nouvelle date de fin. |
| `horaires` | Texte facultatif pour un horaire complexe. Prioritaire à l'affichage. Seule `heureFin` peut déclencher une bascule avant minuit. |
| `lieu`, `type` | Précision sur le lieu et type de prestation, si utiles. |
| `position` | Facultatif, deux nombres en degrés WGS 84, **longitude puis latitude**. Sans position vérifiée, laisser l'événement dans la frise sans repère. |
| `source`, `precision` | Obligatoires si position renseignée. Référence géographique vérifiable et niveau `commune` ou `lieu`. Les coordonnées de démonstration sont celles des communes, jamais celles d'un rendez-vous précis. |
| `image`, `alt` | Image validée sous `images/` et texte alternatif obligatoire si une image est présente. Vérifier ses droits et l'attribution avant ajout. |
| `programme` | Lien HTTPS public vers le programme fourni. |
| `exception` | Sur une fiche pressentie ou confirmée, une exception suspend la présence dans les deux vues. Valeurs admises ci-dessous. |

## Changer une date ou son classement

- Corriger `debut`, `fin` et les horaires sur la même fiche. Supprimer les anciennes valeurs devenues inutiles.
- Si la proposition est confirmée, remplacer `pressenti` par `confirmé` et retirer le champ `annonce`. Une proposition pressentie échue disparaît de l'Agenda et reste hors des Archives jusqu'à décision du responsable.
- Si une date déjà publique est reportée sans nouvelle date, inscrire `"exception": "reportée"` sur l'ancienne fiche datée ou la retirer du fichier public. Elle n'apparaît ni dans l'Agenda ni dans les Archives. Lorsque les nouvelles dates sont précises et autorisées, changer les dates et horaires, vérifier le statut et retirer l'exception.
- En cas d'annulation ou de non-réalisation, mettre `"exception": "annulée"` ou `"exception": "non effectuée"`. La fiche est exclue des deux vues. Si les informations ne doivent plus être publiques, retirer l'objet du fichier. Toute version déjà diffusée peut rester dans l'historique Git.
- Après constat de réalisation, enlever toute exception et passer le statut à `effectué`. L'événement relève des Archives, même si sa date précise manque.

[Le module partagé](../js/manifestations.mjs) fournit `classer(evenement, instant)` et `selection(donnees, 'agenda' ou 'archives', instant)`. Un événement confirmé daté change de vue à la minute de fin fiable ou à minuit après le dernier jour, heure de Paris, y compris au changement d'heure saisonnier. Sans date précise, aucune annonce dans l'Agenda. Le navigateur réévalue le classement à l'ouverture, au retour sur la page et toutes les 30 secondes si des données existent. L'horloge de l'appareil doit être juste. Pour une manifestation à l'étranger, vérifier le fuseau avant saisie, car cette version interprète toutes les heures en Europe/Paris.

**Une date passée ne prouve pas qu'une prestation a eu lieu.** Le classement calculé ne réécrit jamais le fichier. Les Archives distinguent « Effectué » de « Date échue — réalisation à vérifier » pour une fiche restée au statut `confirmé`. Le second libellé est aussi porté dans la frise. Les deux pages sont générées depuis le gabarit d'Agenda. Toute correction de contenu passe par le JSON, jamais par les articles HTML générés.

## Consulter ou compléter les Archives

La vue « Toutes les années » commence à la date la plus récente. Le filtre propose automatiquement les années de début des manifestations classées dans les Archives. Le nombre de dates compte les manifestations, pas les journées. Une archive sans jour connu peut utiliser `periode` et reste dans la vue globale, sans année inventée. Les repères réunissent les prestations à la même position et dans la même commune. Une nouvelle pression sur le repère parcourt le groupe. Dans la fiche, le sélecteur donne directement accès à chaque date de cette commune pour le filtre courant. La sélection reste active entre Dates et Carte. En l'absence de carte, le filtre et les fiches restent utilisables. Sans script, la liste complète de secours s'affiche.

Pour renseigner une des six entrées provisoirement intitulées « Prestation », modifier son seul champ `titre` et conserver l'identifiant. Si une date est corrigée, l'identifiant initial reste stable, même lorsqu'il contient une date. Pour ajouter une archive déjà attestée, utiliser `effectué`, sans `annonce`. Une manifestation de plusieurs jours se saisit une seule fois avec `debut` et `fin`. Lancer les deux commandes ci-dessus et contrôler les deux pages. Le démonstrateur conserve son propre fichier et sa date de référence.

### Import initial du 2 janvier 2027

[Liste de Jérôme](../MISSION_CODEX_ARCHIVES_V1_ET_COMPLEMENTS.md), 38 lignes de 2020 à 2026. Les jours sont transcrits au format ISO, les titres prennent une initiale majuscule, les dates de juin et juillet 2025 sont triées sans changer leur valeur. Les deux week-ends du 10 au 11 septembre 2022 et du 12 au 13 septembre 2026 gardent leurs deux bornes. Normalisations pour la revue :

- « Besse-sur-Issoles » devient « Besse-sur-Issole », « Roque d'Anthéron » devient « La Roque-d'Anthéron ». L'appellation usuelle « Colmars-les-Alpes » reste affichée pour Colmars.
- « foire aux santon » devient « Foire aux santons », « festivaldes vents » devient « Festival des vents », « obtention du label felibrige » devient « Obtention du label Félibrige » et « SaintEloi » devient « Saint-Éloi ». Le titre « Label plus beau village de France » reprend les mots transmis, sans préciser la nature de la distinction.
- « Prestation » désigne Le Muy (13 juillet 2021 et 13 juillet 2022), Entrevaux (14 juillet 2022 et 7 juillet 2024), Allos (15 août 2022) et Gonfaron (22 octobre 2023).

## Cartographie et droits

Le navigateur dessine le fond à partir des deux fichiers locaux du dossier [data/carte](../data/carte/). Aucun service de tuiles, clé, compte, localisation du visiteur ou requête cartographique externe. Les liens de crédit ne sont suivis qu'à la demande.

- [Natural Earth](https://www.naturalearthdata.com/about/terms-of-use/), domaine public. [Données vectorielles sources](https://github.com/nvkelso/natural-earth-vector/tree/ca96624a56bd078437bca8184e78163e5039ad19/geojson). Terres et frontières au 1/50 000 000 pour le monde, terres, frontières, lacs et cours d'eau au 1/10 000 000 pour l'extrait de 7° O à 18° E et de 37° N à 53° N. Sélection de capitales hors de France dans `ne_10m_populated_places_simple`. Extrait simplifié avec GDAL, tracés quantifiés au millième de degré et villes réunis dans `atlas.json`.
- [NASA / NGA, Shuttle Radar Topography Mission, SRTM GL1](https://doi.org/10.5067/MEaSUREs/SRTM/SRTMGL1.003), données d'altitude publiques américaines en accès ouvert, [politique de diffusion NASA Earthdata](https://www.earthdata.nasa.gov/engage/open-data-services-and-software/data-and-information-policy). [Copie des relevés utilisés](https://github.com/fafa1899/SRTM/tree/baefbef74e73d091ef94505492ca3b84526a9aa1/SRTM-GL1/Eurasia) de N43 à N44 et de E003 à E008. Certains en-têtes GeoTIFF présentent une clé de projection illisible. Les origines et pas en degrés ont permis de restituer l'emprise en WGS 84. Assemblage de données altimétriques, moyenne sur 2 400 × 1 100 points, ombrage GDAL et teinte ocre pour `relief.webp`. L'ombrage s'estompe aux bords de la zone de 3 à 9° E et de 43 à 45° N. Le reste de la carte utilise le fond vectoriel seul.
- [GeoNames](https://www.geonames.org/), [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/), via [cities.json 1.1.68](https://www.npmjs.com/package/cities.json/v/1.1.68). Sélection et mise en forme des coordonnées de villes françaises, de Monaco et des communes fictivement programmées. Les coordonnées sont réelles, les prestations de démonstration sont inventées.
- [IGN, ADMIN EXPRESS COG 2018](https://geoservices.ign.fr/adminexpress), [Licence Ouverte Etalab](https://www.etalab.gouv.fr/licence-ouverte-open-licence/). Centroïdes calculés par GDAL/OGR sur les contours communaux simplifiés de [Miramas, 13063](https://github.com/gregoiredavid/france-geojson/blob/5d34ee6d0140c29f785fdb047d9329f1aab58833/departements/13-bouches-du-rhone/communes-13-bouches-du-rhone.geojson) et [Colmars, 04061](https://github.com/gregoiredavid/france-geojson/blob/5d34ee6d0140c29f785fdb047d9329f1aab58833/departements/04-alpes-de-haute-provence/communes-04-alpes-de-haute-provence.geojson) diffusés par Grégoire David. Calcul en longitude et latitude, contrôle de l'inclusion dans le polygone puis arrondi à cinq décimales. Ces points localisent les communes, sans indiquer d'adresse pour les manifestations.

Pour les Archives, même millésime IGN et même méthode de calcul. Après arrondi, chaque point a été contrôlé à l'intérieur du contour de sa commune. Codes INSEE retenus par département :

- [Alpes-de-Haute-Provence](https://github.com/gregoiredavid/france-geojson/blob/5d34ee6d0140c29f785fdb047d9329f1aab58833/departements/04-alpes-de-haute-provence/communes-04-alpes-de-haute-provence.geojson) — Allos 04006, Colmars 04061, Entrevaux 04076.
- [Bouches-du-Rhône](https://github.com/gregoiredavid/france-geojson/blob/5d34ee6d0140c29f785fdb047d9329f1aab58833/departements/13-bouches-du-rhone/communes-13-bouches-du-rhone.geojson) — Gémenos 13042, Istres 13047, Maussane-les-Alpilles 13058, Mouriès 13065, La Roque-d'Anthéron 13084, Tarascon 13108.
- [Var](https://github.com/gregoiredavid/france-geojson/blob/5d34ee6d0140c29f785fdb047d9329f1aab58833/departements/83-var/communes-83-var.geojson) — Le Beausset 83016, Besse-sur-Issole 83018, Draguignan 83050, Fréjus 83061, Gonfaron 83067, Le Muy 83086, Signes 83127, Varages 83145.

La Garde, le 18 mai 2025, conserve sa fiche sans repère en attendant que Jérôme précise le département. Les contours distinguent notamment les homonymes du Var (83062) et des Alpes-de-Haute-Provence (04092). Pour ajouter ensuite la position vérifiée, conserver l'identifiant `prestation-2025-05-18-la-garde` et compléter `position`, `precision` et `source`.

La projection équirectangulaire privilégie la latitude de la Provence. Ce fond de repérage simplifie le littoral et les frontières. Il ne donne ni itinéraire ni précision de rue. Certains noms s'effacent pour éviter les chevauchements. Les points identiques de même statut sont groupés. L'épingle claire avec un point d'interrogation marque une proposition pressentie. Le repère plein indique une manifestation confirmée. Une légende explicite accompagne les repères. Les épingles proches peuvent être décalées avec un trait vers leur position. Les boutons de zoom, les flèches du clavier, les touches +, − et Origine complètent le déplacement à la souris ou le glissement horizontal tactile. Le geste vertical reste réservé au défilement de la page.

## Retirer la démonstration avant publication

La démonstration est publique pour la revue, absente du menu et signalée par un bandeau. La directive `noindex` ne constitue aucune confidentialité. Sa date de référence est le 2 janvier 2027 pour rendre les essais reproductibles. L'Agenda réel utilise la date courante. Régénérer la démonstration avec `node outils/agenda.mjs --demo` après un changement du gabarit. Avant toute publication définitive, exclure **agenda-demo.html** et **data/agenda-demo.json** de la version livrée, ne pas lancer la commande de démonstration et vérifier que les deux adresses ne servent plus ces contenus. Aucun exemple n'est à transférer dans le fichier réel.
