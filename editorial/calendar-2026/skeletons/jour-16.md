---
title: "Le score parfait qui cache une fuite"
day: 16
calendar: "2026"
status: "skeleton"
readingTimeTarget: "10–15 min"
canonicalConcept: "experimental-validation-and-data-leakage"
---

# Squelette éditorial — calendrier 2026

Ce document est un dossier de conception, pas un article publiable. Il sera converti en article autonome dans `calendar/days/jour-16.qmd` après validation. La connaissance canonique, son statut et ses sources restent dans Wiki Knowledge.

## Contrat éditorial

- Cible : 10–15 minutes ; plage acceptable : 7–20 minutes sans remplissage.
- L'article porte sur les mécanismes de fuite et leur diagnostic, pas sur le choix général du protocole de validation (J15).
- Le récit principal reste sans exercices ; questions et corrections détaillées iront dans un atelier séparé.
- Ne pas présenter un score synthétique comme un résultat empirique. Tout exemple artificiel doit être annoncé comme construit et ses règles de génération explicites.
- Toute variable doit être décrite par son sens, son instant de disponibilité et son mode de calcul.

## État documentaire

- Concept canonique : `experimental-validation-and-data-leakage`.
- Page Wiki : `wiki/concepts/validation-experimentale-et-fuites-de-donnees.md`.
- Statut de la fiche : `active` ; entrée du registre : `reviewed`.
- La fiche canonique traite notamment les fuites par groupe, prétraitement, sélection supervisée, doublons, temps et cible.
- **État de traçabilité au 10 décembre 2026 :** les sources méthodologiques manquantes ont été ajoutées à Wiki Knowledge et reliées à la fiche canonique : Kaufman et al. (2012), utilisé au niveau des métadonnées et du résumé uniquement (le texte intégral n'est pas archivé), et la documentation scikit-learn 1.8.0, §§11.1–11.2.2. La fiche distingue désormais temps de l'événement, temps d'enregistrement et temps de disponibilité. Les workflows du dépôt privé n'ont toutefois pas démarré de runner ; la parité complète du registre et wk-validate restent donc à confirmer avant de considérer le dossier documentaire comme validé.

---

# Jour 16 — Le score parfait qui cache une fuite

## 1. Promesse et question

**Question directrice :** comment un modèle peut-il sembler prédire une cible alors qu'une partie des informations utilisées n'existera pas au moment où la prédiction devra être produite ?

**Objectif observable :** auditer une variable et un pipeline en reconstruisant la chronologie de disponibilité de l'information, puis expliquer pourquoi le score obtenu ne mesure pas la performance attendue en production.

**Thèse :** une fuite n'est pas nécessairement une erreur visible dans le code ou une copie explicite de la cible. Elle apparaît dès que l'évaluation bénéficie d'une information qui ne serait pas légitimement disponible dans le scénario de prédiction.

## 2. Scène d'ouverture : prédire après avoir déjà observé le résultat

Une équipe veut prédire si un dossier nécessitera une intervention. Parmi les variables figure le « statut de clôture », renseigné après l'intervention. Cette variable sépare presque parfaitement les classes dans le jeu d'évaluation.

La question n'est pas d'abord de savoir quel algorithme a produit ce score. Il faut demander : à quel instant la prédiction est-elle censée être faite, et à quel instant chaque variable devient-elle réellement disponible ?

Ne pas donner de score spectaculaire non calculé. La tension vient de l'incohérence temporelle, pas d'un chiffre sensationnel.

## 3. Le contrat temporel d'une prédiction

Introduire une chronologie simple :

- \\(t_0\\) : instant où la prédiction doit être émise ;
- \\(t_y\\) : période ou événement auquel se rapporte la cible ;
- \\(t_x\\) : instant auquel une variable est observée, calculée ou mise à disposition.

Une variable n'est utilisable que si sa valeur est disponible à \\(t_0\\), selon le processus réel de production. Une date de mesure antérieure ne suffit pas toujours : une variable peut être corrigée, agrégée ou publiée après coup.

Distinguer soigneusement :
- **temps de l'événement** : quand le fait s'est produit ;
- **temps d'enregistrement** : quand il a été saisi ;
- **temps de disponibilité** : quand le système prédictif pouvait effectivement l'utiliser.

Cette distinction doit être expliquée par un exemple concret, pas seulement donnée sous forme de vocabulaire.

## 4. Quatre mécanismes de fuite à distinguer

Présenter une typologie courte, chaque mécanisme étant illustré par une chaîne causale :

1. **Fuite de cible ou variable postérieure.** Une variable est une conséquence de la cible, ou est renseignée après l'événement à prédire. Le modèle exploite une information qui arrive trop tard.
2. **Fuite par prétraitement.** Une transformation apprise (imputation, normalisation, PCA, encodage, sélection) est ajustée avant la séparation ou en utilisant le fold de validation/test. Les statistiques de l'évaluation influencent alors la représentation utilisée à l'entraînement.
3. **Fuite par groupe ou quasi-doublon.** Des observations d'une même entité, d'un même document ou d'une même acquisition traversent les partitions alors que la cible de généralisation porte sur de nouvelles entités ou sources. Ce mécanisme rejoint le choix du split de J15, mais ici l'accent porte sur l'information partagée qui rend le test artificiellement familier.
4. **Fuite dans une chaîne de calcul ou une agrégation.** Une caractéristique calculée sur une fenêtre qui dépasse l'instant de prédiction, ou à partir de la table complète avant séparation, incorpore indirectement le futur ou la cible.

Ne pas transformer cette liste en catalogue encyclopédique. L'article doit approfondir deux mécanismes, puis montrer comment les autres se détectent dans un audit.

## 5. Démonstration centrale : la variable qui arrive après la décision

La première rédaction retient une scène opérationnelle illustrative (statut de clôture renseigné après l'intervention) et un tableau chronologique conceptuel distinguant les informations disponibles avant et après \\(t_0\\). Elle n'ajoute pas de jeu de données ni de score artificiel : la démonstration porte sur l'incompatibilité entre l'instant de disponibilité d'une variable et l'instant de prédiction.

Le point démontré n'est pas qu'un modèle réel obtiendrait nécessairement un score parfait. C'est que l'évaluation avec une variable postérieure répond à une question impossible en production. Si une simulation chiffrée est ajoutée dans une version ultérieure, documenter le générateur, la graine, les effectifs, le modèle, la métrique et le protocole ; séparer le résultat construit de toute affirmation empirique.

Le tableau chronologique doit distinguer les variables disponibles avant \\(t_0\\), celles disponibles après \\(t_0\\) et la cible future. Le texte alternatif doit transmettre la même distinction.

## 6. Pourquoi le pipeline compte autant que le modèle

Expliquer le cas classique d'une normalisation ou d'une imputation ajustée sur tout le jeu avant le split. Même sans utiliser explicitement les étiquettes du test, les statistiques de l'évaluation ont influencé la transformation.

Règle opérationnelle : séparer d'abord les données selon le protocole choisi ; ajuster chaque transformation apprise uniquement sur le train de chaque fold ; appliquer ensuite la transformation apprise à la validation ou au test. Les opérations de sélection supervisée et de réglage doivent également rester à l'intérieur de la boucle d'entraînement pertinente.

Un pipeline logiciel aide à appliquer cette discipline, mais son existence ne prouve pas l'absence de fuite : il faut vérifier les étapes réellement exécutées et leur ordre.

## 7. Procédure d'audit réutilisable

Présenter une procédure en cinq questions, dans cet ordre :

1. **Quelle décision et quel horizon ?** À quel instant la prédiction est-elle émise, pour quel événement ou horizon ?
2. **Quand chaque information existe-t-elle ?** Distinguer occurrence, enregistrement et disponibilité.
3. **Comment chaque variable est-elle construite ?** Remonter les jointures, agrégations, fenêtres temporelles, corrections et dépendances à la cible.
4. **Où les opérations apprises sont-elles ajustées ?** Vérifier split, folds, prétraitement, sélection et réglage.
5. **Quelle expérience indépendante reste possible ?** Refaire l'évaluation avec des variables disponibles à temps et un protocole cohérent avec la cible de généralisation.

Ne pas présenter cette checklist comme une preuve formelle : c'est un outil de diagnostic qui doit être adapté au système de données.

## 8. Distinguer J16 de J15 et des problèmes voisins

- **J15 :** choisir le protocole qui représente la population et le scénario de déploiement.
- **J16 :** vérifier qu'aucune information interdite par ce scénario ne traverse les variables ou le pipeline.
- **Surapprentissage :** le modèle s'adapte trop aux particularités des données d'entraînement ; ce n'est pas synonyme de fuite.
- **Biais de sélection :** choisir le meilleur parmi de nombreuses configurations sur des scores bruités peut rendre l'estimation optimiste ; ce risque subsiste même avec des partitions correctement construites.

Un split pertinent ne corrige pas un prétraitement fuyant ; un pipeline propre ne corrige pas un split qui ne représente pas la cible. Les contrôles sont complémentaires.

## 9. Transfert : données opérationnelles et agrégations temporelles

Prendre un cas principal, pas une succession d'applications. La première rédaction retient un dossier opérationnel : statut de clôture renseigné après l'intervention, puis distingue les variables disponibles à l'instant de décision de celles qui ne le deviennent qu'ensuite.

En contrepoint bref, mentionner les agrégats temporels : une moyenne calculée sur toute la série ne peut pas servir à prédire un point situé au milieu de cette série si elle incorpore les observations futures. Ne pas introduire un cas médical sans source spécialisée supplémentaire.

## 10. Vérification des acquis — atelier séparé

Créer une page d'atelier hors calendrier avec des variables horodatées et un pipeline simplifié. Pour chaque variable, demander si elle est disponible à l'instant de prédiction et justifier la réponse. Inclure au moins un cas ambigu où temps de l'événement et temps de disponibilité diffèrent. La correction doit reconstruire la chronologie, pas se contenter de classer les variables.

## 11. Sources et traçabilité

**État documentaire après ingestion Wiki Knowledge #607 :** les notes brutes sont maintenant reliées à deux fiches sources canoniques. Kaufman et al. (2012), `src-kaufman-et-al-2012-data-leakage`, fournit l'ancrage général sur l'information cible non légitimement disponible ; la fiche précise que seule la notice et le résumé ont été vérifiés, pas le texte intégral. La documentation scikit-learn 1.8.0, `src-scikit-learn-common-pitfalls-data-leakage`, couvre les pièges de prétraitement et de sélection de variables ainsi que les pipelines (§§11.1–11.2.2). Les deux sources sont désormais liées à `experimental-validation-and-data-leakage`.

**Sources déjà liées au concept :** Cawley & Talbot (2010), pour le biais de sélection ; Kaufman et al. (2012), pour la formulation générale de la fuite ; scikit-learn 1.8.0, pour les protections opérationnelles liées au prétraitement et aux pipelines. Le concept formalise également le triplet temps de l'événement / temps d'enregistrement / temps de disponibilité.

**Limites à conserver :** le texte intégral de Kaufman et al. n'est pas archivé ; ne pas lui attribuer une taxonomie détaillée au-delà des éléments visibles dans le résumé. La documentation scikit-learn ne couvre pas à elle seule les fuites par groupe, doublon ou toutes les formes de fuite temporelle. Le cas retenu dans J16 est un dossier opérationnel, pas un cas clinique : aucune source médicale spécialisée n'est donc requise à ce stade.

**Validation encore attendue :** les jobs GitHub Actions du dépôt privé échouent avant le démarrage du runner, sans étapes ni logs. La parité du registre et l'exécution de `wk-validate` ne sont pas confirmées. Ne pas considérer le dossier documentaire comme clos avant cette vérification.

## 12. Critères de passage à l'article

- [x] L'instant de prédiction et l'horizon de la cible sont définis.
- [x] Temps de l'événement, d'enregistrement et de disponibilité sont distingués.
- [x] Les mécanismes de fuite sont expliqués causalement, pas seulement énumérés.
- [x] La démonstration conceptuelle est explicitement construite ; aucun résultat empirique ou score n'est inventé.
- [x] Le pipeline est audité indépendamment du choix de l'algorithme.
- [x] La distinction avec J15, le surapprentissage et le biais de sélection est nette.
- [x] Les sources spécifiques aux mécanismes de fuite sont ingérées et localisées dans Wiki Knowledge.
- [ ] La parité complète du registre et l'exécution de wk-validate sont confirmées.
- [x] Les exercices sont réservés à un atelier séparé.
- [ ] L'article est autonome, accessible et tient en 10–15 minutes environ : durée réelle, rendu, accessibilité et relecture restent à vérifier.


## 13. Première rédaction

Un premier article autonome est proposé dans [PR #529](https://github.com/JM-Brun/knowledge-stories/pull/529). Il suit le contrat éditorial : instant de prédiction, disponibilité de l'information, quatre mécanismes de fuite, pipeline, audit et distinctions avec les problèmes voisins. Le tableau temporel est conceptuel ; aucun score ou résultat empirique n'est avancé. Le brouillon reste `draft: true` et le manifeste conserve `outline`.
