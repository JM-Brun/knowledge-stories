---
title: "Un gain de 0,3 point est-il réel ?"
day: 19
calendar: "2026"
status: "skeleton"
readingTimeTarget: "10–15 min"
canonicalConcept: "Inférence statistique et incertitude (`statistical-inference-and-uncertainty`) — concept canonique actif"
---

# Squelette éditorial — calendrier 2026

Ce document est un **dossier de conception évolutif**, pas un article destiné à être publié tel quel. Il sera progressivement enrichi, puis converti en article autonome dans `calendar/days/jour-XX.qmd`. Le récit et les concepts doivent avancer ensemble : l'histoire ouvre une enquête, l'explication construit une connaissance réutilisable.

## Contrat de rédaction

- Cible : 7 à 20 minutes de lecture réelle ; enrichir par un raisonnement ou fusionner si le noyau reste inférieur à 7 minutes, hiérarchiser ou scinder au-delà de 20 minutes sans perte d'information.
- Le concept canonique est la source de vérité ; ne pas recopier sa page. Les liens internes ci-dessous sont des repères de travail, jamais une dépendance du futur article public.
- Knowledge Stories reste généraliste. Les exemples principaux sont non-LLM ; tokenisation, embeddings, attention/QKV, Transformers et génération autorégressive restent dans LLM Lab.
- Ne pas inventer de source, de chiffre, de statut de concept ou de résultat. Les références listées sont des pistes à vérifier avant rédaction.
- La progression du calendrier est éditoriale : les connexions ne sont pas automatiquement des prérequis.
- Chaque article doit rester autonome et expliquer les hypothèses, notations, unités, limites et implications pratiques.

## État

- [ ] Concept canonique et statut vérifiés dans Wiki Knowledge.
- [ ] Sources primaires et références vérifiées et ingérées dans Wiki Knowledge.
- [ ] Exemple, calcul ou expérience spécifiés et contrôlés.
- [ ] Angle distinctif et contribution pédagogique formulés.
- [ ] Article rédigé, durée mesurée, liens et accessibilité vérifiés.

---

# Jour 19 — Un gain de 0,3 point est-il réel ?

## 1. Promesse et question

**Question directrice :** Une différence de score observée suffit-elle à conclure qu'un modèle est meilleur ?

**Objectif observable :** Quantifier l'incertitude sur une différence et distinguer significativité, ampleur et utilité pratique.

**Durée cible :** 10–15 minutes.

À la fin, le lecteur doit être capable de reformuler le problème, d'expliquer le raisonnement de comparaison, d'en reconnaître les hypothèses et d'identifier au moins une limite. La vérification opérationnelle de ces acquis relève d'un atelier séparé, pas de l'article du calendrier.

## 2. Situation d'entrée et fil narratif

**Scène d'ouverture :** Deux modèles évalués sur les mêmes cas diffèrent de 0,3 point. Est-ce un progrès, du bruit d'échantillonnage ou une différence sans intérêt pratique ?

**Tension à maintenir :** faire évoluer une question concrète vers une explication conceptuelle. Ne pas commencer par une définition encyclopédique. Le récit doit apporter une situation, une décision ou une surprise ; il ne remplace pas l'explication.

**Déroulé narratif provisoire :** définir la quantité comparée ; exploiter le fait que les deux modèles ont été évalués sur les mêmes unités ; construire une incertitude appariée ; séparer incertitude statistique et utilité pratique ; préciser ce que l'analyse ne couvre pas.

**Question de relance :** quelle observation ou quel calcul pourrait faire changer l'intuition initiale du lecteur ?

## 3. Carte de couverture conceptuelle

**Concept pivot :** Inférence statistique et incertitude (`statistical-inference-and-uncertainty`) — concept canonique actif. Vérifié dans le registre Wiki Knowledge le 9 décembre 2026.

**Notions à couvrir :** différence appariée, variabilité d'échantillonnage, intervalle de confiance, test, taille d'effet.

À compléter lors de la revue canonique :
- **Prérequis à rappeler :** identifier ceux qui sont réellement indispensables et les expliquer brièvement dans l'article.
- **Distinctions à rendre explicites :** préciser les confusions voisines qui changeraient le raisonnement.
- **Approfondissements à signaler seulement :** éviter de transformer l'article en chapitre encyclopédique.
- **Statut de la connaissance :** vérifier le contenu et le statut du concept dans Wiki Knowledge ; un concept draft n'est pas une référence validée.

Le futur article devra définir chaque notion centrale, expliquer son mécanisme, préciser ses hypothèses et limites, puis la faire travailler dans un exemple. Il ne doit pas simplement énumérer les concepts.

## 4. Expérience, démonstration ou preuve

**Dispositif proposé :** comparer deux modèles figés évalués sur exactement les mêmes unités d'un jeu de test indépendant. Pour une métrique M, définir explicitement Δ = M(A) − M(B). Estimer l'incertitude de Δ par rééchantillonnage apparié : à chaque réplication, tirer les mêmes unités avec remise pour A et B, recalculer les deux métriques, puis conserver leur différence. L'appariement préserve la covariance induite par les cas communs.

**Hypothèses à rendre visibles :**
- L'unité rééchantillonnée doit être indépendante et correspondre à la population cible.
- En présence de plusieurs mesures par patient, client, site ou document, rééchantillonner les groupes pertinents plutôt que les lignes.
- Le protocole doit être fixé avant de consulter les résultats du test ; si le test a servi à choisir le modèle, le bootstrap des prédictions du gagnant ne supprime pas ce biais de sélection.
- Cette procédure conditionne sur les deux modèles et leurs prédictions observées. Elle ne capture pas à elle seule la variabilité liée au réentraînement, aux graines, aux hyperparamètres ou à la procédure de sélection. Pour estimer cette autre quantité, il faut réexécuter la procédure d'apprentissage et de sélection dans un protocole externe adapté.

**Comparaison à éviter :** calculer séparément un intervalle pour A et un intervalle pour B, puis conclure à partir de leur chevauchement. La question porte sur l'incertitude de la différence appariée, pas sur deux intervalles marginaux examinés séparément.

**Résultat attendu :** à préciser après exécution. Aucun gain chiffré ni intervalle ne sera annoncé avant calcul reproductible.

## 5. Angle distinctif — contribution de cette journée

**Piège central à désamorcer :** les prédictions des deux modèles sur les mêmes unités sont appariées ; traiter les deux séries comme indépendantes gaspille cette information. Mais un intervalle qui exclut zéro ne prouve ni que le gain est important pour l'usage, ni qu'il se reproduira après réentraînement, ni que le modèle a été sélectionné sans biais.

Un gain de **0,3 point de pourcentage** correspond à Δ = 0,003 si la métrique est une proportion exprimée entre 0 et 1. Sa pertinence dépend de l'estimand, de l'incertitude, des coûts d'erreur et d'un seuil d'amélioration minimale défini avant l'analyse. Ce seuil ne doit pas être inventé après observation des résultats.

**Distinctions structurantes :**
- **Incertitude sur un test indépendant** : variabilité liée aux unités échantillonnées, conditionnellement aux modèles figés.
- **Variabilité d'entraînement** : sensibilité aux données d'entraînement, aux graines et aux choix de procédure.
- **Biais de sélection** : optimisme créé lorsque le même jeu sert à choisir le gagnant puis à annoncer sa performance.
- **Importance pratique** : conséquence réelle du gain compte tenu des coûts, contraintes et seuils métier.

L'article doit annoncer laquelle de ces questions il traite à chaque étape ; un seul intervalle ne les résout pas toutes.

## 6. Transfert vers la pratique

Benchmarks, tests A/B, comparaison de systèmes et reproductibilité.

Le texte final devra expliciter une situation de travail, l'erreur plausible, la méthode ou le diagnostic pertinent, la conséquence sur l'analyse ou la décision, puis une limite de validité. Le transfert ne doit pas être une simple liste d'applications.

## 7. Vérification des acquis — atelier séparé

L'article du calendrier reste narratif et explicatif ; il ne contient pas d'exercices. Un atelier séparé pourra proposer plusieurs sorties d'une comparaison appariée (différence estimée, intervalle, métrique et population cible) et demander au lecteur de rédiger une conclusion qui distingue incertitude statistique et intérêt pratique.

La correction devra expliciter l'estimand, l'unité de rééchantillonnage, le caractère apparié et les limites. Elle ne devra pas transformer une p-value en probabilité que le modèle A soit meilleur.

## 8. Connexions

J12 (variabilité), J15 (protocole), J20 (expérimentation).

Ces renvois servent à comparer ou prolonger des idées. Ils ne doivent pas devenir des prérequis cachés ; l'article reste compréhensible sans ouvrir les autres journées.

## 9. Sources à vérifier

### État documentaire — 10 décembre 2026

Les fiches canoniques Efron & Tibshirani (1993), `src-efron-tibshirani-1993-bootstrap`, et Nadeau & Bengio (2003), `src-nadeau-bengio-2003-generalization-error`, sont déjà présentes dans `main` de Wiki Knowledge et au statut `active`, reliées à `statistical-inference-and-uncertainty`. Efron & Tibshirani est documenté à partir des métadonnées bibliographiques et d'un extrait des chapitres 1–2 ; le livre complet n'a pas été revu. Nadeau & Bengio est documenté à partir du texte intégral et des sections 1–5. Wiki Knowledge PR #612 a été fermée comme redondante/supersédée : elle proposait des identifiants et chemins dupliqués ainsi que des changements hors périmètre ; elle n'a pas été fusionnée. Dror et al. (2018) dispose déjà d'une fiche `active` reliée au concept ; Dietterich (1998) reste `draft` et n'est pas mobilisé dans le brouillon actuel. La présence des fiches dans `main` ne remplace pas les contrôles de registre ; la parité automatisée et `wk-validate` doivent être distingués de l'état documentaire des fiches.


### Références et rôle dans l'article

- **Efron & Tibshirani (1993), *An Introduction to the Bootstrap*.** Fondement général du rééchantillonnage. La règle « tirer les mêmes unités pour A et B à chaque réplication » découle de l'estimand de différence appariée ; elle ne dispense pas de choisir l'unité indépendante ni un bootstrap par groupes/blocs si les observations sont dépendantes.
- **Dietterich (1998), “Approximate Statistical Tests for Comparing Supervised Classification Learning Algorithms”.** §§3.1–3.5, pp. 6–12, présentent McNemar, les tests t sur holdout répété ou folds et le test 5×2 CV ; §§5–8, pp. 16–22, discutent leurs performances et limites. À utiliser pour expliquer pourquoi les folds ne sont pas automatiquement des répétitions indépendantes. Ne pas transposer mécaniquement ses conclusions à l'AUC, au log-loss, à la régression ou aux données groupées/temporelles. DOI : https://doi.org/10.1162/089976698300017197
- **Nadeau & Bengio (2003), “Inference for the Generalization Error”.** Référence pour la variabilité liée au réentraînement et aux plans de validation croisée. À distinguer de l'incertitude conditionnelle sur un test indépendant avec deux modèles figés. DOI : https://doi.org/10.1023/A:1024068626366
- **Dror et al. (2018), “The Hitchhiker’s Guide to Testing Statistical Significance in Natural Language Processing”.** Guide de choix des tests selon la tâche et la métrique ; domaine NLP. https://aclanthology.org/P18-1128/

Avant rédaction, fixer l'estimand : différence conditionnelle entre deux modèles figés sur un test intact, variabilité liée au réentraînement, ou performance de la procédure de sélection. Le bootstrap apparié sur prédictions figées répond à la première question sous ses hypothèses ; il ne capture pas à lui seul les deux autres.

## 10. Plan d'article pressenti

1. Question concrète et enjeu.
2. Intuition construite à partir de la situation.
3. Définitions et distinctions nécessaires.
4. Mécanisme ou formalisation, avec notation explicitée.
5. Exemple calculé, expérience ou démonstration.
6. Limite ou contre-exemple.
7. Application à une situation de Data Science.
8. Synthèse.
9. Références.

Les titres définitifs pourront varier pour servir la narration. Ne pas forcer du code si un calcul, un schéma ou un raisonnement est plus pertinent.

## 11. Critères de passage à l'article

- [x] L'angle narratif est concret et ne masque pas la question scientifique.
- [x] Le concept pivot est vérifié et les concepts centraux sont réellement expliqués.
- [x] Les calculs, exemples et affirmations quantitatives sont vérifiés par reproduction indépendante.
- [x] Le piège conceptuel est désamorcé : appariement, intervalles séparés, significativité et utilité pratique sont distingués.
- [x] Le transfert change effectivement la pratique d'une comparaison de modèles.
- [x] Aucun exercice n'est ajouté à l'article ; l'atelier reste séparé.
- [ ] La durée est comprise entre 7 et 20 minutes sur le rendu final, sans remplissage.
- [ ] Le contenu rendu est autonome, accessible et sans dépendance à un dépôt privé.


## 12. Première rédaction

Le brouillon canonique est proposé dans [PR #536](https://github.com/JM-Brun/knowledge-stories/pull/536). L'exemple construit contient 1 000 unités, 40 cas gagnés par A seul et 37 par B seul, soit +0,3 point d'accuracy pour A. Un bootstrap apparié de 20 000 réplications (graine 20261210, NumPy 2.3.5) donne un intervalle percentile à 95 % d'environ [−1,4 ; +2,0] points. L'intervalle inclut zéro ; l'exemple reste conditionnel aux modèles figés et n'est pas une expérience réelle. Le brouillon conserve `draft: true` et le manifeste `outline`.

## 13. État documentaire et conditions de validation

- **Article :** le brouillon autonome est présent dans `calendar/days/jour-19.qmd` sur `main`, conserve `draft: true`, et le manifeste du calendrier reste `outline`. La référence initiale #536 est historique ; l'état courant du fichier et l'issue #173 font foi.
- **Sources canoniques :** Efron & Tibshirani (1993) et Nadeau & Bengio (2003) sont intégrés dans Wiki Knowledge `main` depuis la PR #611 et reliés au concept d'inférence statistique et d'incertitude. Dror et al. (2018) est actif ; Dietterich (1998) reste `draft` et n'est pas cité dans l'article courant.
- **Portée des sources :** la fiche Efron–Tibshirani repose sur les métadonnées et l'extrait consulté des chapitres 1–2, pas sur une revue intégrale. Nadeau–Bengio est documenté à partir du texte intégral et des sections 1–5. Dror et al. est un guide issu du NLP, non une justification universelle de chaque test.
- **Calculs et méthode :** les taux 85,0 % et 84,7 %, l'écart apparié de +0,3 point et le bootstrap percentile apparié à 20 000 réplications (graine 20261210) ont été reproduits indépendamment. L'intervalle [−1,4 ; +2,0] points est conditionnel aux modèles figés ; il ne mesure ni le réentraînement ni le biais de sélection et ne démontre pas l'équivalence.
- **Travail restant :** contrôler les localisateurs bibliographiques claim par claim dans l'article, puis le rendu HTML actuel, l'affichage desktop/mobile, l'accessibilité clavier/lecteur d'écran, les liens et la durée réelle. Ces contrôles ne sont pas remplacés par la reproduction numérique.
- **Validation :** la décision humaine finale reste différée vers l'issue globale #651, après achèvement des autres tâches du calendrier.

