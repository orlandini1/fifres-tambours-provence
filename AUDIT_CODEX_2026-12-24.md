# Audit du site — Patrimoine, version expérimentale V2

**Mon avis général est que la direction artistique mérite d’être poursuivie.** Le site possède déjà une identité reconnaissable, élégante et cohérente avec l’histoire de la formation. La page Patrimoine constitue une base particulièrement intéressante pour proposer une véritable expérience de découverte.

J’ai également identifié plusieurs dysfonctionnements techniques précis, dont certains expliquent directement les problèmes d’animation que tu avais signalés.

## Périmètre de la mission

J’ai respecté tes consignes de travail.

| Vérification | Résultat |
|---|---|
| Dépôt GitHub | `orlandini1/fifres-tambours-provence` |
| Branche initiale | `work` |
| Branche de travail actuelle | `patrimoine-design-v2` |
| Dernier commit vérifié | `cba062d` |
| Version classique de Patrimoine | Branche `patrimoine`, commit `827886b` |
| Lecture des trois fichiers de transmission | ✅ Intégrale |
| Comparaison avec les autres branches | ✅ Effectuée |
| Modification de fichiers | Aucune |
| Commit et publication | Aucun |

J’ai testé le site dans Chromium, notamment en 1440 × 900 et 1920 × 1080 sur ordinateur, ainsi qu’en 390 × 844 et 320 × 568 en émulation de smartphone tactile.

Les essais comprennent également la navigation au clavier, le fonctionnement sans JavaScript et la réduction des animations.

**Limite de l’audit.** L’environnement de test bloque le chargement de Google Fonts et du portrait hébergé sur Wikimedia. J’ai donc observé une police de substitution et un portrait manquant. Ces deux éléments devront être contrôlés dans un environnement connecté normalement. Les essais mobiles ont été réalisés en émulation, sans appareil physique ni Safari iOS.

---

# 1. Ma compréhension du projet et de nos objectifs

## Une identité historique et vivante

J’ai bien intégré que les Fifres et Tambours du 1<sup>er</sup> Régiment de Provence sont une section de La Miougrano de Fréjus, inscrite dans une tradition musicale provençale vivante.

Plusieurs principes me paraissent fondamentaux pour la suite.

- Le XVIIIᵉ siècle constitue une inspiration historique et artistique.
- La formation assume une démarche d’évocation historique avec une liberté artistique.
- Le défilé ambulant demeure son activité principale.
- L’orchestre de chambre conserve une place complémentaire.
- La transmission, le savoir-faire artisanal et l’attachement aux traditions locales font partie de son identité.

La signature validée résume très bien cette orientation.

> Au son des fifres et tambours, entre tradition et musique.

Le site doit permettre au grand public de découvrir cet univers et aux organisateurs de manifestations de comprendre immédiatement ce que la formation peut leur proposer.

## Une identité graphique déjà bien définie

J’ai relevé une palette cohérente.

| Élément | Couleur | Fonction |
|---|---|---|
| Bordeaux | `#741e27` | Identité principale |
| Bordeaux profond | `#591820` | Titres et contrastes |
| Ivoire | `#f8f5ed` | Fond général |
| Parchemin | `#eae2d2` | Encadrés et respirations |
| Or ancien | `#ad9058` | Détails et ornements |
| Brun anthracite | `#292724` | Texte courant |

La typographie Cormorant Garamond, les photographies en tenue complète, les filets dorés et les grandes compositions éditoriales forment un ensemble pertinent.

**Je recommande de conserver cette identité.** La modernisation peut venir principalement de la composition, du rythme et des interactions.

## Les décisions éditoriales à préserver

J’ai également consulté les documents du dossier `textes-valides`.

Les trois premiers chapitres disposent de validations explicites portant notamment sur les textes, les illustrations, les légendes, les recadrages et les mises en page. Le chapitre 04 possède également des textes de référence.

La comparaison automatisée entre Patrimoine classique et V2 confirme que les 113 éléments textuels comparés sont identiques.

Je considère donc ces contenus comme des références à préserver. Toute évolution graphique qui affecterait les compositions validées devra rester identifiable et soumise à ton appréciation.

---

# 2. Mon diagnostic technique

## Une architecture simple et adaptée

Le site repose sur une architecture statique compatible avec GitHub Pages.

```text
fifres-tambours-provence/
├── index.html
├── formation.html
├── patrimoine.html
├── repertoire.html
├── agenda.html
├── archives.html
├── galerie.html
├── contact.html
├── mentions-legales.html
├── css/
│   └── style.css
├── js/
│   ├── main.js
│   └── galerie.js
├── images/
├── data/
├── en/
└── textes-valides/
```

Cette architecture présente plusieurs avantages.

- Hébergement simple et économique.
- Compatibilité avec GitHub Pages.
- Très peu de JavaScript.
- Absence de dépendances techniques lourdes.
- Possibilité de conserver un site facilement maîtrisable dans le temps.

Je ne vois actuellement aucune raison d'introduire React, Vue, un CMS ou une bibliothèque d’animation volumineuse.

## État général des pages

| Page | État constaté |
|---|---|
| Accueil | Maquette avancée, identité graphique établie |
| La formation | Contenu provisoire |
| Patrimoine | Page éditoriale avancée et expérimentation interactive |
| Répertoire | Contenu provisoire |
| Agenda | Structure présente, données à compléter |
| Archives | Structure présente, données à compléter |
| Galerie | Huit photographies, filtre et agrandissement fonctionnels |
| Contact | Coordonnées à compléter |
| Mentions légales | À compléter |
| Version anglaise | Page d’attente |

J’ai vérifié les chemins internes des pages et des ressources locales. Je n’ai trouvé aucun lien local manquant.

J’ai également testé le filtre photographique, l’agrandissement et la fermeture par la touche Échap sur les pages concernées. Ces fonctionnalités fonctionnent.

## Le principal problème de conception technique

La version expérimentale de Patrimoine comporte plusieurs générations de styles superposées directement dans `patrimoine.html`.

On retrouve successivement :

- les styles de la version classique ;
- les adaptations propres à chaque chapitre ;
- les nouvelles règles graphiques de la V2 ;
- les règles des galeries et des sections interactives.

Ces différentes couches se concurrencent parfois.

Certaines règles anciennes, plus prioritaires dans la cascade CSS, continuent à déterminer le rendu malgré l’ajout de nouvelles règles.

**C’est la cause principale des dysfonctionnements des galeries.**

Le JavaScript s’exécute correctement dans les essais réalisés. Je n’ai relevé aucune exception JavaScript bloquante sur la page Patrimoine.

---

# 3. Les dysfonctionnements constatés

## Tableau de synthèse

| Fonctionnalité | Résultat | Priorité |
|---|---|---|
| Galerie des artisans du drapeau | 🔴 Mise en page défectueuse | Critique |
| Galerie des documents historiques | 🔴 Changement d’image visuellement inopérant | Critique |
| Navigation directe vers les chapitres | 🔴 Décalages au premier accès | Critique |
| Menu fixe pendant le défilement | 🟢 Fonctionnel | — |
| Indication du chapitre actif | 🟠 Incomplète | Haute |
| Ouverture des onze sections | 🟢 Fonctionnelle | — |
| Animation des sections | 🟠 Partielle | Haute |
| Navigation tactile des galeries | 🟠 Balayage absent | Moyenne |
| Navigation au clavier | 🟠 Perte de focus dans une galerie | Haute |
| Réduction des animations | 🟢 Globalement fonctionnelle | Faible |

## 3.1. Galerie des artisans du drapeau

### Ce que j’ai observé

Sur ordinateur, la photographie apparaît dans une petite partie gauche de la galerie. Le compteur se trouve au milieu et la flèche droite est très éloignée de l’image.

Sur smartphone, le problème est encore plus visible.

La photographie de Paul Lyan est tellement tronquée que l’on distingue essentiellement le haut du décor et le mât.

Les flèches permettent néanmoins de passer d’une photographie à l’autre.

### Cause technique identifiée

L’ancienne mise en page en grille reste prioritaire.

```css
#drapeau .flag-artisans {
    display: grid;
}
```

Elle entre en concurrence avec la nouvelle règle.

```css
.design-v2 .explore-gallery.gallery-ready {
    display: block;
}
```

La présence de l’identifiant `#drapeau` donne davantage de priorité à la première règle.

Les mesures effectuées dans le navigateur sont particulièrement révélatrices.

| Mesure | Ordinateur | Smartphone |
|---|---:|---:|
| Largeur disponible pour la galerie | 850 px | 346 px |
| Largeur réellement utilisée par le cadre photographique | 312 px | 159 px |

D’autres règles héritées imposent des dimensions incompatibles avec le nouveau cadre, ce qui provoque le masquage d’une partie des photographies.

**Diagnostic confirmé.** Le changement de photographie fonctionne, mais sa présentation est défectueuse.

## 3.2. Galerie des documents historiques

C’est probablement l’un des problèmes les plus gênants de la version actuelle.

Dans le chapitre 04, j’ai ouvert la section « Le tambour au service de la tactique militaire ».

Les deux documents historiques s’affichent simultanément.

Lorsque je clique sur la flèche suivante :

- le compteur passe de `1 / 2` à `2 / 2` ;
- le JavaScript change correctement l’image active ;
- les deux documents restent visibles ;
- aucun changement visuel significatif ne se produit.

### Cause technique identifiée

La règle historique suivante continue à imposer l’affichage des illustrations.

```css
#musique .hist-docs figure {
    display: flex;
}
```

Elle prend le dessus sur la règle destinée à masquer la photographie inactive.

```css
.design-v2 .explore-gallery.gallery-ready figure[hidden] {
    display: none;
}
```

J’ai vérifié directement les propriétés calculées par le navigateur. Une illustration portant l’attribut `hidden` conserve effectivement la valeur `display: flex`.

Sur ordinateur, les documents restent côte à côte. Sur smartphone, ils restent empilés.

**La cause est établie avec certitude.**

## 3.3. Le menu de navigation rapide et les décalages de défilement

Le principe du menu fixe est bon. Il reste accessible pendant la lecture et les sept raccourcis existent.

Un problème important apparaît toutefois lors d’une navigation directe depuis le haut de la page.

### Exemple reproduit

Sur smartphone, après le chargement initial, j’ai appuyé directement sur « Musique ».

| Comportement | Position du chapitre |
|---|---:|
| Position théorique attendue | 85 px du haut |
| Premier appui | 546 px du haut |
| Second appui | 85 px du haut |

Au premier appui, le menu indique encore « Tenue ».

J’ai reproduit le même phénomène sur ordinateur, avec une arrivée à 274 pixels au lieu de 85.

### Cause technique identifiée

Certaines images sont chargées progressivement avec `loading="lazy"`, sans dimensions intrinsèques renseignées dans le HTML.

Au début du défilement, le navigateur ne connaît donc pas encore leur hauteur définitive.

Dans le cas de la photographie de la tenue, j’ai mesuré sur smartphone un passage de **0 à 461 pixels de hauteur** pendant la navigation.

Cette différence correspond exactement au décalage constaté.

Le navigateur calcule sa destination, puis le chargement des images déplace cette destination.

Cela explique pourquoi une animation de défilement peut sembler s’arrêter au mauvais endroit ou nécessiter un second clic.

## 3.4. Le chapitre actif du menu

Deux autres difficultés ont été reproduites.

### Sur smartphone

Le menu horizontal est plus large que l’écran. Son balayage tactile fonctionne, mais il ne suit pas automatiquement le chapitre en cours de lecture.

À 390 pixels de largeur, les premiers raccourcis restent visibles pendant que l’utilisateur consulte « Instruments », dont le lien actif se trouve hors de l’écran.

Le visiteur perd alors son repère.

### Sur grand écran

En 1920 × 1080, une fois tout en bas de la page, le chapitre « Sources » est visible, mais « Instruments » reste sélectionné.

Le script utilise un seuil fixe de 150 pixels pour déterminer le chapitre actif. Le dernier chapitre ne peut pas toujours atteindre ce seuil, faute d’espace supplémentaire en fin de page.

## 3.5. Les onze sections dépliables

J’ai testé individuellement les onze sections, sur ordinateur au clavier et sur smartphone en interaction tactile.

Les onze s’ouvrent et se referment correctement.

L’animation actuelle présente cependant une limite importante.

Elle agit sur l’opacité du texte et sur un déplacement vertical de seulement sept pixels pendant 350 millisecondes.

```css
@keyframes heritage-open {
    from {
        opacity: 0;
        transform: translateY(-7px);
    }
    to {
        opacity: 1;
        transform: translateY(0);
    }
}
```

La hauteur du volet, elle, change immédiatement.

Sur l’un des volets testés, la hauteur passe directement de 89 à 919 pixels, puis le contenu apparaît progressivement à l’intérieur.

À la fermeture, le contenu disparaît brutalement.

Le symbole `+` devient également un `−` sans véritable mouvement, malgré la déclaration d’une transition sur `transform`.

**Cela explique l’impression d’une animation inachevée ou peu perceptible.**

## 3.6. Les animations réellement présentes

Il est utile de distinguer les interactions programmées de celles qui restent à concevoir.

| Effet | Présence dans le code |
|---|---|
| Défilement fluide vers les ancres | Oui |
| Apparition progressive des contenus dépliés | Oui |
| Léger agrandissement des photographies au survol | Oui |
| Transition entre deux photographies | Non |
| Fermeture progressive des volets | Non |
| Apparition des chapitres au défilement | Non |
| Animation de la photographie d’ouverture | Non |
| Déplacement animé de l’indicateur du menu | Non |
| Balayage tactile des photographies | Non |

Le changement de photographie repose actuellement sur un simple masquage et affichage des éléments HTML.

Même après correction des conflits CSS, aucune transition photographique sophistiquée ne pourra apparaître tant qu’elle n’aura pas été programmée.

---

# 4. Mes propositions pour une navigation plus immersive

## La direction artistique que je privilégierais

Je verrais volontiers cette page comme **une exposition numérique consacrée à une tradition musicale vivante**.

Le visiteur entrerait progressivement dans l’univers de la formation, à travers les photographies, les documents anciens, les uniformes, les instruments et les gestes artisanaux.

La base actuelle s’y prête particulièrement bien.

Je conserverais absolument :

- La grande photographie d’ouverture.
- La palette bordeaux, ivoire et or ancien.
- Les titres à caractère historique.
- Les grandes photographies en tenue.
- L’encadré « Un héritage musical vivant ».
- Les compositions alternant photographie et texte.
- Les contenus et illustrations validés.

### 4.1. Une ouverture plus cinématographique

La première photographie est réussie. Elle pourrait gagner en présence avec une animation très discrète à l’arrivée sur la page.

Je proposerais :

- Un léger mouvement de rapprochement photographique.
- Une apparition progressive du titre.
- Une apparition légèrement différée de la phrase introductive.
- Une invitation discrète à poursuivre la découverte.

L’ensemble durerait environ une seconde à une seconde et demie.

Le visiteur pourrait immédiatement faire défiler la page, sans attendre la fin de l’effet.

### 4.2. Un menu de chapitres plus élégant

Je conserverais le principe du menu horizontal fixe, en le rendant plus vivant et plus lisible.

Sur ordinateur, j’imaginerais un indicateur bordeaux qui se déplace doucement d’un chapitre au suivant, accompagné éventuellement d’un filet doré matérialisant la progression de lecture.

Sur smartphone, je proposerais un menu compact de ce type.

```text
┌─────────────────────────────────────┐
│  04   L’héritage musical        ☰   │
│  ━━━━━━━━━━━━━───────────────       │
└─────────────────────────────────────┘
```

Le visiteur saurait en permanence où il se trouve. Un appui permettrait d’afficher directement les sept chapitres.

Une autre possibilité, plus proche de la version existante, consisterait à conserver le bandeau horizontal en recentrant automatiquement le chapitre actif.

Je privilégierais cette seconde solution pour une première évolution, car elle préserve davantage le travail existant.

### 4.3. Donner un rythme différent à chaque chapitre

L’un des risques de la page actuelle est la répétition de grandes sections suivies de nombreux paragraphes et volets.

Je proposerais de renforcer la personnalité de chaque chapitre.

| Chapitre | Orientation visuelle proposée |
|---|---|
| 01 · Histoire | Composition éditoriale autour du portrait et du château |
| 02 · Drapeau | Immersion dans le bordeaux, galerie des détails et des artisans |
| 03 · Tenue | Grande photographie et lecture attentive des éléments de l’uniforme |
| 04 · Musique | Découverte de documents anciens dans une présentation de collection |
| 05 · Fréjus | Parcours historique illustré, selon les photographies à valider |
| 06 · Instruments | Immersion dans les gestes et les ateliers de fabrication |
| 07 · Sources | Présentation documentaire sobre et facilement consultable |

Les numéros pourraient devenir des éléments graphiques secondaires, plus discrets, afin d’atténuer l’impression de plan de cours.

### 4.4. Transformer les galeries en véritables espaces de découverte

Pour les deux galeries actuelles, je recommande :

- Une photographie centrale suffisamment grande.
- Une légende soigneusement composée.
- Des flèches positionnées par rapport à l’image.
- Une transition douce entre deux illustrations.
- Un balayage naturel sur smartphone.
- Un agrandissement en plein écran.
- Une navigation au clavier.
- Un retour à la position de lecture après fermeture.

Pour les documents historiques, un agrandissement permettant d’examiner les détails serait particulièrement pertinent.

La version actuelle ouvre les illustrations dans un nouvel onglet. Le site dispose déjà d’une visionneuse fonctionnelle sur l’accueil et la galerie générale. Nous pourrions réutiliser ce principe en l’adaptant aux particularités de Patrimoine.

Je déconseille le défilement automatique des photographies. Le visiteur doit conserver le temps nécessaire à l’observation des détails et à la lecture des légendes.

### 4.5. Alléger les sections dépliables

Les onze volets sont utiles pour maîtriser la longueur de la page. Leur présentation successive peut toutefois rappeler une foire aux questions ou un manuel scolaire.

Je proposerais de faire évoluer leur apparence.

- Titres intégrés plus naturellement dans la composition.
- Filets de séparation plus discrets.
- Ouverture et fermeture réellement progressives.
- Transformation animée du symbole d’ouverture.
- Maintien de plusieurs sections ouvertes lorsque le visiteur le souhaite.
- Alternance de passages directement accessibles et de développements facultatifs.

Il faudra déterminer ensemble quels textes méritent de rester immédiatement visibles, en respectant les validations existantes.

### 4.6. Faire des savoir-faire artisanaux un moment fort

Le chapitre 06 me semble présenter un potentiel considérable.

Les photographies de fabrication et de rénovation pourraient constituer l’un des passages les plus singuliers du site.

Les emplacements prévus évoquent déjà :

- La restauration des tambours.
- La fabrication des nouveaux instruments.
- La presse artisanale.
- Le montage des peaux.
- La confection des éléments de tension.
- La mise en peinture.

Je privilégierais une grande photographie immersive accompagnée de détails et de légendes, avec une progression visuelle entre les différentes étapes.

Cette partie permettrait de montrer concrètement les personnes, les gestes et le travail qui donnent vie au patrimoine présenté.

Les neuf emplacements photographiques actuellement présents dans ce chapitre restent à compléter avec tes illustrations et ton accord.

---

# 5. Performances et accessibilité

## 5.1. Optimisation des images

Le dossier `images` représente actuellement environ 5,8 Mo, dont 2,1 Mo pour le sous-dossier Patrimoine.

Quelques exemples de fichiers observés :

| Illustration | Poids approximatif |
|---|---:|
| Fleur de lys | 510 Ko |
| Tenue à Colmars | 264 Ko |
| Château de Grignan | 260 Ko |
| Drapeau et sa garde | 259 Ko |
| Recueil de Philidor | 187 Ko |

Ces poids restent raisonnables pour des illustrations patrimoniales détaillées, mais plusieurs optimisations sont envisageables.

Je recommande, par ordre de priorité :

1. Renseigner les dimensions des images pour réserver leur espace avant chargement.
2. Prévoir des variantes adaptées à la largeur des smartphones avec `srcset`.
3. Conserver les versions de qualité supérieure pour les agrandissements.
4. Charger rapidement la photographie d’ouverture.
5. Conserver le chargement différé pour les illustrations éloignées.
6. Mesurer les gains avant et après intervention.

La priorité immédiate est la stabilité de la mise en page, puisqu’elle affecte directement le fonctionnement du menu.

## 5.2. Héberger localement les ressources essentielles

Le site dépend encore de deux ressources extérieures importantes.

- La police Cormorant Garamond, chargée depuis Google Fonts.
- Le portrait du comte de Grignan, chargé depuis Wikimedia.

Leur indisponibilité pendant cet audit illustre la fragilité de cette dépendance.

Je recommande leur hébergement local, après vérification des conditions de réutilisation et en conservant les attributions nécessaires.

Cela renforcerait la stabilité graphique, l’autonomie du site et la maîtrise des requêtes vers des services tiers.

## 5.3. Accessibilité

Plusieurs bonnes pratiques sont déjà présentes.

- Lien d’évitement « Aller au contenu ».
- Utilisation de boutons natifs.
- Sections dépliables utilisant `<details>` et `<summary>`.
- Textes alternatifs des illustrations.
- Indicateur de page active.
- Compteurs de galerie avec `aria-live`.
- Prise en compte de `prefers-reduced-motion`.

J’ai vérifié que les onze volets restent utilisables au clavier. Sans JavaScript, les illustrations des deux galeries restent également consultables et les volets conservent leur fonctionnement natif.

Des améliorations restent nécessaires.

### Contrastes

Le contour de focus doré présente un contraste d’environ 2,79:1 sur le fond ivoire, inférieur au rapport de 3:1 généralement requis pour ce type d’indicateur.

Je recommande un bordeaux ou un or légèrement plus sombre pour les éléments interactifs concernés.

### Navigation au clavier

J’ai constaté une perte de focus lorsqu’une photographie du drapeau possède le focus et que l’utilisateur change d’image avec les flèches du clavier.

L’élément sélectionné devient invisible, le focus retourne au document et la navigation suivante échoue.

Ce comportement devra être corrigé.

### Réduction des mouvements

Les animations principales sont correctement désactivées lorsque l’utilisateur demande une réduction des mouvements.

Une petite transition de couleur du symbole des volets demeure active. Elle pourra être harmonisée avec le reste.

### Lisibilité mobile

L’en-tête occupe environ 209 pixels de hauteur sur un écran de 390 pixels de largeur.

Je recommande d’étudier ultérieurement un en-tête mobile plus compact, en conservant les deux logos et la lisibilité du nom de la formation.

Cette évolution concernerait toutes les pages et devra donc faire l’objet d’une décision distincte.

## 5.4. Organisation et maintenance du code

Pour faciliter la poursuite du développement, je recommande à terme une séparation plus claire.

```text
css/
├── style.css
└── patrimoine.css

js/
├── main.js
├── galerie.js
└── patrimoine.js
```

Les styles et comportements spécifiques à Patrimoine resteraient ainsi isolés des autres pages.

Cette organisation faciliterait les futures expérimentations et limiterait les conflits observés aujourd’hui.

---

# 6. La feuille de route que je recommande

Je propose de procéder en quatre étapes successives, chacune pouvant être examinée et validée indépendamment.

| Étape | Intervention | Priorité |
|---|---|---|
| **1** | Réparer les deux galeries, les ancres et le menu actif | Immédiate |
| **2** | Fluidifier les volets, ajouter les transitions photographiques et le balayage tactile | Haute |
| **3** | Travailler l’immersion, l’ouverture, le rythme et la personnalité des chapitres | Créative |
| **4** | Optimiser les ressources, l’accessibilité et vérifier les performances | Avant publication |

Je recommande de conserver la branche `patrimoine` comme référence classique et de poursuivre les expérimentations sur `patrimoine-design-v2`.

## Ma conclusion

Le travail réalisé jusqu’ici constitue une base solide. La photographie d’ouverture, le traitement du chapitre consacré au drapeau et l’encadré « Un héritage musical vivant » donnent déjà à Patrimoine une personnalité intéressante.

La principale faiblesse actuelle réside dans la rencontre entre les anciennes mises en page et les nouvelles interactions.

Les difficultés rencontrées sont techniquement explicables et peuvent être corrigées sans remettre en cause l’ensemble du travail accompli.

**Ma recommandation est de commencer par fiabiliser intégralement la V2 actuelle, puis de pousser plus loin son caractère immersif.** Nous pourrons ainsi apprécier chaque évolution artistique sur une base parfaitement fonctionnelle.

---

**État final de cette mission :** la branche `patrimoine-design-v2` est active, son contenu est intact et l’état Git est propre. Aucun fichier du projet n’a été modifié, aucun commit n’a été créé et rien n’a été publié.
