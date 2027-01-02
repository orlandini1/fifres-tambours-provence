# Mission Codex — Archives V1 et deux compléments ciblés

## Périmètre

Lire `AGENTS.md`, `CONTEXTE_PROJET.md`, `ETAT_AVANCEMENT.md` et `docs/agenda.md`. Travailler exclusivement sur `patrimoine-design-v2`. Jérôme a donné son accord pour cette mission unique : construire Archives, intégrer une citation à La formation et remplacer une illustration des Instruments. Ne pas modifier main, fusionner, déployer en production, reprendre d'autres contenus validés ni engager Galerie, Contact ou Dans les coulisses. Prévisualisation Cloudflare de revue uniquement.

## 1. Archives : réutiliser l'identité réussie d'Agenda

Jérôme a exprimé un enthousiasme marqué sur ordinateur et smartphone pour la réalisation d'Agenda : fleur de lys sous le titre, frise avec losanges, carte au relief d'aspect ancien et harmonie des couleurs. Il souhaite retrouver **le même graphisme, le même environnement et la même ergonomie** dans Archives. Faire de ces deux pages des pages jumelles, en réutilisant les composants et le fond cartographique local existants ; ne pas réinventer la direction artistique ni modifier le rendu réussi d'Agenda. Laisser à Codex une liberté artistique intelligente pour adapter cette expérience à un corpus plus riche. Peu de texte, accès immédiat à l'information, pas de nouveau bandeau verbeux. Conserver en-tête, navigation, logos et pied de page.

- Frise chronologique et carte synchronisées comme sur Agenda, fiche de manifestation commune aux deux accès ; sur smartphone, bascule Dates / Carte avec filtre et sélection conservés. Réutiliser la fleur de lys, le traitement des losanges, la typographie, les teintes et le relief cartographique.
- Ajouter un filtre par année (2020 à 2026 initialement, extensible automatiquement aux années de prochaines archives) et « Toutes les années ». Préconisation pour le premier essai : vue d'ensemble « Toutes les années » au chargement, frise groupée par année, présentant les manifestations de la plus récente à la plus ancienne ; Codex peut proposer un autre état initial s'il est plus ergonomique, à expliquer dans le rapport. Ne pas imposer de listes ou de textes décoratifs superflus. Les 18 communes doivent être visibles sur la carte globale avec regroupement des manifestations répétées, sans perdre l'information ni superposer des repères indistinguables. Une sélection par commune permet d'accéder à ses différentes manifestations. Filtrer la carte et la frise ensemble ; permettre de recentrer, retrouver une date et revenir à la vue d'ensemble. Privilégier la simplicité, aussi avec 38 entrées et sur petit écran.
- Les fiches affichent uniquement des renseignements établis : date(s), commune, intitulé fourni, statut et éventuellement médias ou liens déjà spécifiquement autorisés. Aucune affiche, photo, description, adresse précise ou horaire inventés. Le contenu iconographique de chaque événement fera l'objet de compléments ultérieurs : la conception doit être convaincante sans image par manifestation.
- Les six entrées ne mentionnant que date et commune doivent être conservées : utiliser un libellé générique neutre « Prestation » avec la commune, ou une composition qui affiche directement la commune, sans inventer de nom d'événement. Prévoir un moyen simple de compléter le vrai titre plus tard. Rien n'est omis parce que le titre manque.
- Les deux événements de septembre sur deux jours comptent chacun comme une manifestation, avec début et fin inclus. Respecter toutes les dates fournies, y compris les années creuses. Ne pas extrapoler d'événements absents de la liste.
- Les positions sont celles des communes, sauf lieu de prestation précis établi et autorisé. Réutiliser le fond cartographique et les sources déjà documentées ; vérifier les 18 coordonnées et leurs homonymes, en particulier les libellés de Besse-sur-Issole et La Roque-d'Anthéron. Normalisation orthographique administrative ou typographique minimale autorisée pour la revue, documenter chacune, ne pas transformer un intitulé historique douteux en fait établi. Si une position ne peut être vérifiée, conserver la manifestation dans la frise et signaler la limite ; ne pas inventer de coordonnées. Garder les attributions et licences.

## 2. Données communes

Toutes les 38 manifestations listées ci-dessous ont été fournies par Jérôme pour les Archives ; elles relèvent du statut `effectué`. Ajouter ces objets au **même référentiel `data/agenda.json`** que les deux propositions 2027, avec identifiants uniques et stables. Ne pas créer un second inventaire indépendant. Conserver à l'identique les deux prestations pressenties 2027, leurs dates, statuts et données. Ne pas importer les exemples fictifs du démonstrateur.

Étendre/réutiliser `js/manifestations.mjs`, les composants, styles et générateur déjà en place, en préservant Agenda. Adapter le générateur et les tests pour les deux pages (listes HTML de secours issues du même référentiel, sans double saisie). Une prestation future confirmée ayant dépassé sa fin est classée dans les Archives en suivant la logique existante ; distinguer explicitement une date échue d'une prestation attestée effectuée si le responsable n'a pas encore mis à jour son statut. Les propositions pressenties échues, les reports et annulations ne sont jamais présentés comme des manifestations réalisées. Préserver la règle des dates précises pour Agenda, le fuseau Paris, les exceptions et le caractère prévisionnel des deux annonces.

Répartition attendue : 38 entrées, 18 communes ; 2020 : 1, 2021 : 2, 2022 : 5, 2023 : 9, 2024 : 4, 2025 : 7, 2026 : 10. Tous les événements du document ci-dessous doivent avoir un correspondant unique dans la page Archives. Comparer source/import (dates, débuts/fins, lieux, titres) et contrôler le total.

### Source : liste_prestations.txt (transmise par Jérôme, reproduction intégrale des lignes utiles)

```text
08-08-2020: première prestation officielle, Fréjus
13_07_2021: Le Muy
06_08_2021: Fête du raisin, Fréjus
13_07_2022: Le Muy
14_07_2022: Entrevaux
05_08_2022: fête du raisin, Fréjus
15_08_2022: Allos
10 et 11 septembre 2022: fête du fifre, Signes
27_05_2023: jumelage, Fréjus
25-06-2023: fête de la Tarasque, Tarascon
08-07-2023: fête de Gaspard de Besse, Besse-sur-Issoles
04-08-2023: fête du raisin, Fréjus
19-08-2023: fête 1700, Colmars-les-Alpes
17-09-2023: fête des olives vertes, Mouriès
01-10-2023: rassemblement des bravades, Varages
22-10-2023: Gonfaron
09-12-2023: foire aux santons, Fréjus
07-07-2024: Entrevaux
02-08-2024: fête du raisin, Fréjus
10-08-2024: fête 1700, Colmars-les-Alpes
15-12-2024: foire aux santon, Fréjus
17-05-2025: festivaldes vents, Draguignan
18-05-2025: obtention du label felibrige, La Garde
06-07-2025: fête 1700, Colmars-les-Alpes
29-06-2025: fête de la Tarasque, Tarascon
01-08-2025: fête du raisin, Fréjus
21-09-2025: fête des olives vertes, Mouriès
07-12-2025: foire aux santons, Fréjus
24-05-2026: Fête de la cerise, Roque d'Anthéron
13_06_2026: label plus beau village de France, Colmars-les-Alpes
28_06_2026: fête de la Tarasque, Tarascon
05-07-2026: SaintEloi, Le Beausset
31-07-2026: fête du raisin, Fréjus
30-08-2026: fête du temps retrouvé, Maussane-les-Alpilles
12 et 13 septembre 2026: fête du fifre, Gémenos
20-09-2026: fête des olives vertes, Mouriès
29-11-2026: fête des bergers, Istres
11-12-2026: foire aux santons, Fréjus
```

Les dates 2025 seront triées chronologiquement, sans modifier les valeurs. Conserver le document source original dans la Bibliothèque ; le listage ci-dessus suffit à l'import.

## 3. La formation — Citation de Nicole Lyan

Jérôme autorise l'intégration de l'extrait du discours effectivement lu par Nicole Lyan lors de la remise du drapeau le samedi 8 août 2020, précédemment proposé et désormais consigné dans `textes-valides/formation-citation-nicole-lyan.md`. Reproduire littéralement :

« Sans le savoir, nos musiciens et musiciennes défendaient et développaient un savoir faire particulier, une pratique propre alliant la rigueur militaire à la gaieté provençale. »

Nicole Lyan, présidente de La Miougrano de Fréjus.
Discours prononcé lors de la remise du drapeau, le samedi 8 août 2020.

Placer cette citation dans « Les premiers pas », à proximité immédiate de la photographie de la remise du drapeau (après celle-ci si la composition le permet), dans l'esprit graphique des citations de Rousseau et de Grétry déjà présentes sur le site : guillemets, typographie et attribution élégantes. Respecter la graphie du document, ne pas intégrer d'indications de mise en scène ni le discours intégral. Préserver rigoureusement le reste des textes, images, vidéo, trombinoscope et interactions. Aucun ajout à d'autres sections.

## 4. Les instruments — Image des fifres à dix trous

Jérôme a choisi la nouvelle photographie `fifre_healy_3.webp` (deux fifres en entier sur fond clair). **Le responsable la joindra à cette mission Codex** ; elle est conservée dans la Bibliothèque. Ne pas deviner son contenu, télécharger une image de substitution ou prétendre disposer du fichier s'il manque. Si indisponible, réaliser les autres volets et signaler l'illustration en attente.

Remplacer uniquement l'illustration actuellement référencée à `images/patrimoine/instruments/fifres/fifre-dix-trous.webp` dans le volet concerné. Préserver l'ancien fichier et l'original nouvellement fourni ; utiliser un dérivé optimisé ou le nouveau fichier tel quel. Les deux instruments doivent rester entiers, sans étirement ni recadrage des extrémités. Adopter une présentation horizontale de la photo si cela s'intègre mieux à la composition existante ; la rotation de présentation est proposée pour validation visuelle, ne pas retoucher les couleurs ou la luminosité sans accord supplémentaire. Adapter dimensions, texte alternatif et lien d'agrandissement à la nouvelle image, et proposer la légende au pluriel « Fifres à dix trous. » (adaptation minimale correspondant au nouveau visuel, à revoir avec Jérôme). Ne pas inventer de fabricant, matériau ou crédit. Préserver les autres visuels et textes validés. Si une retouche de luminosité paraît utile pour les trous du fifre noir, la proposer séparément dans le rapport sans l'appliquer à l'original.

## 5. Tests, restitution et prévisualisation

Vérifier sur ordinateur, smartphone émulé et paysage : affichage de toutes les archives et de chaque année, correspondance des comptes, sélection croisée et regroupement des communes, filtres, fiches, clavier/focus, zoom/recentrage, passage Dates/Carte, affichage sans scripts ou sans fond cartographique, lisibilité et performance avec l'ensemble des 38 manifestations. Tester le classement Agenda/Archives avec des dates simulées et exceptions, en veillant à ce que les deux annonces réelles restent dans Agenda à la date de revue et que les pressenties échues ne deviennent pas des archives. Régénérer les listes de secours ; documenter les commandes de maintenance dans `docs/agenda.md`. Ne pas modifier la démonstration autrement que pour la compatibilité nécessaire ; elle reste à retirer avant publication finale.

Vérifier l'absence de régression visuelle et fonctionnelle d'Agenda et les deux modifications ciblées (citation exacte et image, légende et agrandissement dans Instruments). Aucune autre page à modifier. Tester réellement ce qui est indiqué, distinguer émulation et appareil physique ; rendre compte des limites de vérification Cloudflare. Mettre à jour ETAT_AVANCEMENT.md, détailler l'import, les normalisations, la provenance géographique, le choix d'état initial et les éventuels points à compléter. Fournir les liens de la prévisualisation des trois pages concernées ainsi que l'identifiant du commit et les résultats des tests. Aucune publication finale.
