# Compte rendu technique — Démarrage de la vidéo d’accueil sur ordinateur

## Anomalie et cause

Sur la page d’accueil française, la photographie d’Entrevaux apparaissait brièvement avant la vidéo. Deux étapes successives expliquaient ce défaut. Le navigateur pouvait afficher la mise en page photographique avant l’exécution du script différé. Le script passait ensuite au cadrage vidéo, mais la photographie restait visible jusqu’à l’événement de lecture effective du film (`playing`). Le délai devenait particulièrement perceptible sur une connexion lente.

## Correction

- Dans `index.html`, un court script prépare le bandeau avant son premier affichage sur ordinateur, à partir de 761 px avec pointeur précis et survol disponible. Il respecte les préférences de réduction des animations et l’économie de données signalée par le navigateur. Si le script de lecture est indisponible, la page rétablit la présentation photographique à la fin de l’analyse du document.
- Dans `js/accueil.js`, la sélection de la vidéo ordinateur utilise le même critère que le script initial. Les sources vidéo et les commandes de lecture sont conservées.
- Dans `css/accueil.css`, la photographie d’Entrevaux est masquée dès la préparation du film sur ordinateur. Le premier photogramme occupe le fond du bandeau, avec le même cadrage que le film. La vidéo le recouvre lorsque la lecture commence.
- Le fichier `images/bandeaux/accueil-premiere-image.webp` provient de la première image du MP4 paysage déjà validé. Il conserve ses dimensions de 1 600 × 900 pixels et pèse 152 826 octets. Les deux MP4 et la photographie de secours sont inchangés.

Le changement concerne uniquement le démarrage du bandeau sur ordinateur. Les textes, le slogan, les logos, le menu et les autres pages sont conservés. Le téléphone garde sa séquence d’ouverture habituelle.

## Vérifications locales

Les essais ont comparé la version de départ `8f8102d` et la correction sous Chromium 156 avec Playwright. Le serveur local a retardé séparément le script de lecture et le MP4. Pendant ces deux phases, un contrôle à chaque rafraîchissement du navigateur a relevé la visibilité de la photographie. Des captures ont permis de comparer le cadrage, le rendu du film arrêté à son début et la photographie de secours.

| Format | Résultat pendant le chargement | Lecture, pause, reprise et repli sans JavaScript |
| --- | --- | --- |
| 1 920 × 1 080 | Aucune apparition d’Entrevaux après correction | Réussis |
| 1 440 × 900 | Aucune apparition d’Entrevaux après correction | Réussis |
| 390 × 844, tactile émulé | Captures identiques avant et après correction | Réussis |
| 320 × 568, tactile émulé | Captures identiques avant et après correction | Réussis |

Sur les deux formats ordinateur, le défaut a été reproduit avant correction. Après correction, les captures prises avant l’exécution du script différé et pendant l’attente du MP4 sont identiques. Aux quatre formats, le rendu de la première image vidéo à l’arrêt et celui du repli sans JavaScript sont inchangés par rapport à la version de départ.

À 1 440 et 390 px, les essais ont aussi simulé une vidéo introuvable, un refus de lecture automatique, un script de lecture indisponible, la réduction des animations et l’économie de données. Dans chaque cas, la photographie d’Entrevaux a retrouvé sa présentation d’origine. Aucune exception JavaScript n’a été relevée. La syntaxe du script et les différences Git ont été contrôlées.

## Prévisualisation et limites

Les tests ont été exécutés localement, sans ressources HTTPS externes. Les petits formats ont été émulés. L’image de démarrage nécessite un téléchargement sur ordinateur et le navigateur peut encore télécharger la photographie de secours. Aucun gain de temps de chargement n’est revendiqué.

La branche de prévisualisation est `patrimoine-design-v2`. Le résultat du déploiement est associé au commit dans les contrôles GitHub de Cloudflare Pages. La vérification visuelle en conditions réelles reste à effectuer sur [la page d’accueil de prévisualisation](https://fifres-tambours-provence-review.pages.dev/), notamment lors d’une première visite sans cache.
