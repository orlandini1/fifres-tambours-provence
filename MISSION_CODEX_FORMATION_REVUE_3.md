# Mission Codex — La formation, corrections après la deuxième revue

Travailler exclusivement sur `patrimoine-design-v2`. Lire les versions actuelles de `AGENTS.md`, `CONTEXTE_PROJET.md` et `ETAT_AVANCEMENT.md`. Partir de la deuxième version de revue, préserver ses acquis et limiter l'intervention à la page La formation et à ses ressources spécifiques. Ne pas modifier main, fusionner ou mettre en production. La nouvelle version doit être disponible sur la prévisualisation Cloudflare de revue.

## 1. Texte validé des répétitions

Intégrer dans « Une aventure collective », avant le reportage des répétitions, la phrase déjà validée et enregistrée dans `textes-valides/formation-01-la-naissance-d-une-formation.md` :

> La préparation de notre première représentation officielle a nécessité de nombreuses répétitions, tant sur le plan musical que dans l'apprentissage du défilé.

Conserver les légendes et libellés des photos/vidéo sans date, sans ajouter de précision chronologique sur les archives. Ne pas changer la date certifiée de la première manifestation (samedi 8 août 2020) ni celle de la fondation (2019). Ne faire aucune autre reformulation.

## 2. Portrait de Laurène Sarraco

Jérôme souhaite retirer la mention apparente « Photo : Dream'Shoot by Mickaël V. » de la légende du portrait, dans la grille et dans la visionneuse (et dans tout autre affichage associé). Conserver le nom et la fonction. L'autorisation de diffusion déjà accordée ne vaut pas nécessairement autorisation de supprimer l'attribution : effectuer le retrait seulement après confirmation explicite de l'autorisation de diffusion sans crédit apparent ; sinon conserver le crédit et signaler ce point dans le rapport. Conserver la provenance dans le journal/documentation interne ainsi que le fichier source. Aucun changement sur les autres portraits.

## 3. Vidéo de répétition : deux boutons de lecture superposés

Sur le smartphone de Jérôme, au premier chargement, deux boutons de lecture sont visibles, l'un marron devant l'autre blanc. Diagnostiquer et corriger cette superposition dès le premier rendu, pendant l'initialisation du lecteur et avant toute interaction. Un unique bouton de lecture doit être visible au repos. Conserver l'affiche, le démarrage volontaire, l'accessibilité du bouton (clavier/focus), les contrôles natifs utilisables en cours de lecture et le fonctionnement sans JavaScript. Ne pas supprimer les commandes natives nécessaires ni dégrader le seek avant/arrière. Préserver la vidéo raccourcie de 3 secondes et sa solution de déplacement dans le temps. Vérifier sur ordinateur et mobile émulé, y compris au chargement initial et après rechargement, avec connexion lente si possible, avec/sans JS ; tester la lecture, pause, reprise et seek en avant/arrière, en lecture et en pause. Distinguer vérifications locales et test sur téléphone réel.

## 4. Retouche de trois photographies

Cette nouvelle décision explicite de Jérôme remplace la consigne précédente d'absence totale de retouche **pour ces trois seules photos** :
- Paul Lyan essayant le drapeau sur son mât ;
- « Départ du défilé place Clémenceau, devant le buste de l'abbé Sieyès. » ;
- « La belle complicité des deux tambours basses. »

Les photos paraissent désormais trop sombres à Jérôme sur ordinateur comme sur smartphone. Éclaircir modérément les ombres et les tons moyens, au cas par cas, en préservant les hautes lumières, la saturation naturelle, les teintes des uniformes et les détails. Ne pas modifier le cadrage, le contenu ni les personnes. Ne pas employer de retouche générative. Préserver les originaux intacts et utiliser des dérivés optimisés, y compris pour le zoom ; vérifier que la miniature et l'agrandissement montrent la même version. Pas de retouche de la photographie de Rolland Peyré ni d'aucune autre photo. Présenter un avant/après des trois images à Jérôme dans la restitution si possible, pour validation.

## 5. Contrôles et restitution

Préserver le titre, le sommaire, l'organisation, les légendes et les filtres du trombinoscope de la deuxième revue. Ne pas changer les autres pages ni les ressources communes, sauf nécessité démontrée et accord préalable. Vérifier la lisibilité et l'absence de régression de la page sur ordinateur et smartphone. Documenter précisément les fichiers changés, les retouches, les tests réellement exécutés et les limites, notamment les appareils/navigateurs testés. Actualiser `ETAT_AVANCEMENT.md`, en séparant corrections réalisées, point d'attribution éventuellement en attente et validation définitive à obtenir de Jérôme. Fournir l'identifiant du commit et le lien de la prévisualisation Cloudflare nouvelle version. Aucune mise en production.
