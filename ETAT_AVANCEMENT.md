# État d'avancement — 24 décembre 2026
## Dépôt et branches
Dépôt : https://github.com/orlandini1/fifres-tambours-provence
- main : version publique à préserver.
- patrimoine-design-v2 : branche expérimentale confirmée sur GitHub le 24 décembre.
- Version classique de Patrimoine à conserver ; vérifier sa référence exacte avant toute intervention.
Dernier commit de travail mémorisé au 23 décembre : bf1a4723ac2e072168eb1f236530220901689977 (à vérifier contre la tête actuelle).
## État constaté
Lecture de index.html et du début de patrimoine.html sur la branche expérimentale : site statique, feuille css/style.css, script js/main.js sur l'accueil ; styles spécifiques intégrés à patrimoine.html, classe design-v2 et grande ouverture photographique. Menu : Accueil, La formation, Patrimoine, Répertoire, Agenda, Archives, Galerie, Contact ; lien EN présent. L'exhaustivité de la version anglaise n'a pas été vérifiée.
Selon la séance du 23 décembre : menu de raccourcis sticky, 11 sections dépliables, deux galeries à flèches intégrées. Plusieurs animations signalées comme non fonctionnelles par le responsable ; nature exacte et cause non établies. Rendu navigateur non vérifié par l'assistant. Iconographie des chapitres 05 et 06 encore à compléter avec le responsable.
## Première mission Codex
1. Lire les trois fichiers de transmission et inspecter l'arborescence, les branches, le code et les différences avec main. Ne rien modifier pendant cet audit.
2. Identifier les interactions existantes et reproduire les anomalies dans un navigateur si disponible. Examiner console, événements, styles, ancres, sticky, sections dépliables et galeries. Vérifier ordinateur, mobile et clavier.
3. Présenter un diagnostic étayé et des propositions d'expérience immersive ; distinguer corrections, améliorations et choix artistiques à valider.
4. Après accord, corriger les interactions sur la branche expérimentale ou une branche dérivée ; tester les régressions et mesurer les performances lorsque possible.
5. Soumettre les résultats au responsable avant fusion ou publication. Ne pas compléter les textes ou illustrations manquantes de sa propre initiative.
## Limites de cette transmission
Synthèse issue des décisions connues et d'une lecture partielle du dépôt, non d'un audit complet. Les fichiers existants et les validations explicites du responsable priment sur les résumés. Aucun changement de code ni test navigateur effectué lors de la rédaction de cette documentation.

## Suite de l’audit du 24 décembre 2026 — étape 1 validée

L’audit intégral figure dans `AUDIT_CODEX_2026-12-24.md` (commit `065ce34`). Le responsable a validé les corrections de l’étape 1 et leur envoi sur GitHub exclusivement sur `patrimoine-design-v2`. Il souhaite tester le résultat avant de donner son accord pour l’étape 2.

- Dans `patrimoine.html`, les deux galeries affichent une seule illustration à la fois et conservent le focus au clavier. Les commandes des manuscrits passent sous la légende sur petit écran. Sans JavaScript, les grilles restent disponibles.
- Les dimensions des 13 illustrations à chargement différé réservent leur place avant affichage. Le sommaire maintient le lien actif visible et sélectionne Sources en fin de page.
- Contrôle du contenu par comparaison avec `065ce34`. Textes, légendes, fichiers images, liens et règles de recadrage validées sont inchangés.
- Chromium 156, ordinateur 1440 × 900 et 1920 × 1080, émulation tactile 390 × 844 et 320 × 568. Les 28 accès directs aux chapitres au premier clic ont réussi. L’ancre Musique est restée à 85 px du haut même en retardant la photo de Tenue. Vérification des deux galeries, du clavier, du défilement dans les deux sens, de la préférence de réduction des animations et des onze volets sans JavaScript.
- Le réseau de test bloque Google Fonts et le portrait Wikimedia. Leur rendu réel reste à vérifier. Aucun essai sur appareil physique. Les étapes 2 à 4 restent en attente.
