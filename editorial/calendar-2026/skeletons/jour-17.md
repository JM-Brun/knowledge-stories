---
title: "99 % d'accuracy : bon modèle ou mauvais problème ?"
day: 17
calendar: "2026"
status: "skeleton"
readingTimeTarget: "10–15 min"
canonicalConcept: "classification-metrics-and-probability-calibration"
---

# Squelette éditorial — calendrier 2026

Ce document est un dossier de conception, pas un article publiable. Il sera converti en article autonome dans `calendar/days/jour-17.qmd` après validation. La connaissance canonique, son statut et ses sources restent dans Wiki Knowledge.

## Contrat éditorial

- Cible : 10–15 minutes ; plage acceptable : 7–20 minutes sans remplissage.
- J17 traite de la **performance de classification et du déséquilibre de classes** : matrice de confusion, accuracy, précision, rappel, spécificité et seuil.
- J18 traite de la **qualité des probabilités** : calibration. Ne pas transformer J17 en introduction complète à la calibration.
- Le récit principal reste sans exercices ; questions et corrections détaillées iront dans un atelier séparé.
- Ne pas présenter F1, AP ou une autre métrique comme une mesure universelle de qualité. Définir la question à laquelle chaque métrique répond.
- Les exemples numériques doivent être calculés et vérifiés ; distinguer explicitement données synthétiques et résultats empiriques.

## État documentaire

- Concept canonique : `classification-metrics-and-probability-calibration`.
- Page Wiki : `wiki/concepts/calibration-probabiliste-et-metriques.md`.
- Statut de la fiche : `active`.
- La fiche couvre à la fois métriques de classification et calibration ; J17 n'en mobilise que les sections nécessaires aux métriques de décision et au déséquilibre.
- Source explicitement liée dans la fiche : Guo et al. (2017), référence primaire sur la calibration des réseaux neuronaux. Elle ne suffit pas à documenter à elle seule les métriques classiques de classification. Ajouter des références localisées pour les définitions et conventions retenues, notamment celles de la documentation scikit-learn et, si AP est conservée, sa convention de calcul.

---

# Jour 17 — 99 % d'accuracy : bon modèle ou mauvais problème ?

## 1. Promesse et question

**Question directrice :** comment un classifieur peut-il afficher 99 % d'accuracy tout en ne détectant aucun cas positif ?

**Objectif observable :** construire et lire une matrice de confusion, calculer les principales métriques, puis expliquer ce que le choix du seuil change.

**Thèse :** une métrique n'a de sens qu'en regard de la classe recherchée, de la prévalence, du seuil et de l'usage de la prédiction. L'accuracy seule peut masquer l'échec sur la classe rare.

## 2. Scène d'ouverture : la baseline qui ne détecte rien

Considérer 10 000 observations dont 1 % sont positives : 100 positifs et 9 900 négatifs. Un classifieur qui prédit systématiquement « négatif » obtient 9 900 bonnes réponses, donc 99 % d'accuracy, mais son rappel sur la classe positive est nul.

Préciser que cette baseline n'est pas nécessairement inutile : elle peut être pertinente pour mesurer la difficulté apparente de la tâche, mais elle ne remplit pas un objectif de détection des positifs.

La surprise vient de la coexistence d'une accuracy élevée et d'une absence totale de détection, non d'une prétendue anomalie mathématique.

## 3. Construire la matrice de confusion

Définir explicitement la classe positive et les quatre cases :

- **TP** : positifs correctement détectés ;
- **FP** : négatifs signalés à tort ;
- **FN** : positifs manqués ;
- **TN** : négatifs correctement rejetés.

Présenter la matrice avec les lignes correspondant à la réalité et les colonnes à la prédiction, et conserver cette convention dans tout l'article.

Formules à établir à partir des cases :

- Accuracy = (TP + TN) / (TP + FP + FN + TN).
- Précision = TP / (TP + FP) : parmi les alertes positives, quelle fraction est correcte ?
- Rappel / sensibilité = TP / (TP + FN) : parmi les positifs réels, quelle fraction est détectée ?
- Spécificité = TN / (TN + FP) : parmi les négatifs réels, quelle fraction est correctement rejetée.
- F1 = 2 × précision × rappel / (précision + rappel), si ces quantités sont définies.

Préciser les cas de dénominateur nul : pour la baseline sans aucune prédiction positive, la précision n'est pas définie mathématiquement ; certaines bibliothèques adoptent une convention configurable (souvent zéro). Ne pas confondre convention logicielle et définition.

## 4. Une comparaison numérique contrôlée

Sur la même population synthétique de 10 000 observations (100 positifs, 9 900 négatifs), comparer :

| Mesure | Baseline « toujours négatif » | Détecteur illustratif |
|---|---:|---:|
| TP | 0 | 60 |
| FP | 0 | 40 |
| FN | 100 | 40 |
| TN | 9 900 | 9 860 |
| Accuracy | 99,0 % | 99,2 % |
| Précision | non définie (aucune alerte) | 60,0 % |
| Rappel | 0 % | 60,0 % |
| Spécificité | 100 % | 99,596 % |
| F1 | 0 % (formule directe) | 60,0 % |

Vérification des calculs du détecteur : 60 + 9 860 = 9 920 prédictions correctes sur 10 000 ; précision 60/(60+40) = 0,60 ; rappel 60/(60+40) = 0,60 ; spécificité 9 860/(9 860+40) ≈ 0,99596 ; F1 = 0,60.

Ces nombres définissent un exemple construit, pas un résultat observé ni une performance typique. Le détecteur améliore ici l'accuracy de 0,2 point tout en détectant 60 % des positifs, au prix de 40 fausses alertes. L'article doit insister sur le fait que la valeur de cet échange dépend du contexte.

## 5. Le seuil transforme un score en décision

Expliquer qu'un classifieur probabiliste ou produisant un score ne fournit pas nécessairement une décision binaire directement : un seuil transforme le score en prédiction positive ou négative.

Faire varier conceptuellement le seuil :
- seuil plus bas : davantage d'alertes, généralement plus de positifs détectés, mais potentiellement plus de faux positifs ;
- seuil plus haut : moins d'alertes, généralement moins de faux positifs, mais potentiellement davantage de positifs manqués.

Ne pas présenter ces évolutions comme strictement monotones pour toutes les métriques sur chaque échantillon, ni supposer que le score est une probabilité bien calibrée. La sélection du seuil doit se faire sur les données de développement en fonction de l'objectif, puis être gelée avant l'évaluation finale.

## 6. Pourquoi le déséquilibre change la lecture

La prévalence est la proportion de positifs dans la population évaluée. Quand les positifs sont rares, les vrais négatifs nombreux peuvent dominer l'accuracy.

Introduire la courbe précision-rappel et l'Average Precision seulement comme prolongement utile :
- la précision répond à la question « parmi les alertes, combien sont correctes ? » ;
- le rappel répond à « quelle part des positifs est retrouvée ? » ;
- AP résume la courbe précision-rappel selon une convention de calcul donnée et dépend de la prévalence ;
- une AP doit être accompagnée de la prévalence et du protocole d'évaluation.

La ROC-AUC peut compléter l'analyse du classement sur plusieurs seuils, mais ne donne pas directement la précision des alertes au seuil opérationnel. Ne pas faire une encyclopédie des métriques : conserver le fil autour de la matrice de confusion et du choix d'une mesure adaptée.

## 7. Le coût des erreurs n'est pas contenu dans l'accuracy

Faire comparer deux erreurs :
- faux négatif : un cas positif n'est pas détecté ;
- faux positif : une alerte est émise à tort.

Leur gravité dépend du contexte et des actions déclenchées. Un dépistage, une alerte de maintenance et une détection de fraude n'ont pas les mêmes coûts, capacités de traitement ni conséquences.

Préciser que F1 ne représente pas un coût métier : il combine précision et rappel selon une règle mathématique, sans intégrer directement les coûts des erreurs, les contraintes de capacité ou les bénéfices d'une intervention. La décision opérationnelle complète sera approfondie en J24.

## 8. Distinguer J17 de J16, J18 et J24

- **J16 — validité de l'évaluation :** le score est-il obtenu sans fuite d'information et avec un protocole cohérent ?
- **J17 — métriques de classification :** quelles erreurs le modèle commet-il et comment les résumer à un seuil donné ou sur plusieurs seuils ?
- **J18 — calibration :** les probabilités annoncées correspondent-elles aux fréquences observées ? Une bonne discrimination n'implique pas une bonne calibration.
- **J24 — décision :** comment combiner prédictions, coûts, bénéfices et contraintes pour choisir une action ?

J17 peut employer des scores ou des probabilités pour illustrer le seuil, mais ne doit pas anticiper l'explication complète des reliability diagrams, du Brier score ou de l'ECE.

## 9. Transfert : un système d'alerte sur événements rares

Choisir un cas principal, par exemple la détection de dépassements rares sur des mesures environnementales. Définir :
- ce qui constitue un positif ;
- l'unité d'observation et la période ;
- la prévalence ;
- le sens concret d'une fausse alerte et d'un dépassement manqué ;
- la capacité de traitement des alertes.

Faire expliquer pourquoi le choix d'une métrique dépend de ces éléments. Ne pas affirmer qu'une métrique est « la bonne » sans expliciter l'objectif.

## 10. Vérification des acquis — atelier séparé

Créer une page d'atelier hors article avec une matrice de confusion à compléter, un cas de classe rare et deux seuils. Demander de calculer accuracy, précision, rappel et spécificité, puis d'identifier ce que ces chiffres ne permettent pas de conclure. La correction doit expliciter la classe positive, les dénominateurs et les conventions en cas de zéro.

## 11. Sources et traçabilité

**État documentaire — 10 décembre 2026 :** les références ont été vérifiées directement. La documentation scikit-learn 1.8.0, §3.4.4 et les API associées, établit les définitions et conventions logicielles ; Saito & Rehmsmeier (2015), texte intégral en accès ouvert, fournit des localisateurs précis pour la matrice de confusion (Table 1), la comparaison précision/accuracy sous déséquilibre (Table 2) et la ligne de base PR dépendante de la prévalence. Les deux fiches sources canoniques et leur rattachement à `classification-metrics-and-probability-calibration` ont été intégrés par [Wiki Knowledge PR #611](https://github.com/JM-Brun/wiki-knowledge/pull/611), fusionnée dans `main` (commit `2f0d88c`). Les jobs privés échouent toutefois avant le démarrage du runner, sans étapes ni logs exploitables : la parité complète du registre et `wk-validate` ne sont donc pas confirmés. Distinguer l'intégration des fichiers de leur validation automatisée.

**Source canonique :** Guo, C., Pleiss, G., Sun, Y. & Weinberger, K. Q. (2017), *On Calibration of Modern Neural Networks*, ICML 2017, https://proceedings.mlr.press/v70/guo17a.html. À réserver principalement à J18 ; ne pas lui attribuer les définitions de toutes les métriques de J17.

**Références à vérifier et localiser avant rédaction :**
- documentation scikit-learn, *Model evaluation: quantifying the quality of predictions*, pour les définitions, conventions et API des métriques ;
- documentation scikit-learn, *Precision-Recall* / *Precision-recall curve*, pour l'interprétation de la courbe et de l'Average Precision ;
- une source pédagogique ou méthodologique de référence sur la matrice de confusion et les conséquences du déséquilibre de classes.

Pour chaque source retenue, noter la version/date de consultation, le passage précis et les affirmations soutenues. La documentation technique peut établir les conventions d'une bibliothèque ; elle ne remplace pas l'explication des choix d'évaluation.

## 12. Critères de passage à l'article

- [x] La classe positive, la prévalence et l'unité d'observation sont définies.
- [x] La matrice de confusion est cohérente et sa convention d'axes est indiquée.
- [x] Les métriques sont calculées et leurs dénominateurs explicités.
- [x] La baseline à 99 % montre clairement son rappel nul.
- [x] L'exemple comparatif est vérifié indépendamment et annoncé comme construit.
- [x] Le rôle du seuil et les compromis sont expliqués sans prétendre qu'ils sont universels.
- [x] F1 et AP ne sont pas présentés comme des coûts métier ou des mesures de calibration.
- [x] Les frontières avec J16, J18 et J24 sont nettes.
- [x] Les références externes sont vérifiées et localisées ; leur ingestion canonique reste en attente de PR #611.
- [x] Les exercices sont réservés à un atelier séparé.
- [ ] L'article est autonome, accessible et tient en 10–15 minutes environ : durée réelle, rendu, accessibilité et relecture restent à vérifier.


## 13. Première rédaction

Un premier article autonome est proposé dans [PR #532](https://github.com/JM-Brun/knowledge-stories/pull/532). Les calculs de la matrice de confusion et des métriques ont été reproduits indépendamment. Le texte précise que l'accuracy n'est pas une métrique fausse : elle peut être mal alignée avec un objectif de détection de classe rare. La traçabilité locale des sources dépend encore de la validation de Wiki Knowledge PR #611. Le brouillon reste `draft: true` et le manifeste conserve `outline`.
