---
title: "Un modèle stable vaut parfois mieux qu'un modèle précis"
day: 12
calendar: "2026"
status: "skeleton"
readingTimeTarget: "10–15 min"
canonicalConcept: "Biais, variance et généralisation (`bias-variance-and-generalization`) — page canonique draft"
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
- [ ] Sources primaires et références vérifiées.
- [ ] Exemple, calcul ou expérience spécifiés et contrôlés.
- [ ] Angle distinctif et contribution pédagogique formulés.
- [ ] Article rédigé, durée mesurée, liens et accessibilité vérifiés.

---

# Jour 12 — Un modèle stable vaut parfois mieux qu'un modèle précis

## 1. Promesse et question

**Question directrice :** Que se passe-t-il lorsque le même algorithme est réentraîné sur des échantillons différents ?

**Objectif observable :** Distinguer erreur moyenne et variabilité d'un estimateur ; expliquer le compromis biais-variance dans son cadre de validité.

**Durée cible :** 10–15 minutes.

À la fin, le lecteur doit être capable de reformuler le problème, de suivre le raisonnement annoncé, d'en reconnaître les hypothèses et d'identifier au moins une limite. La vérification formelle de ces acquis relève d'un atelier séparé, pas de l'article du calendrier.

## 2. Situation d'entrée et fil narratif

**Scène d'ouverture :** Deux modèles affichent un score moyen proche, mais leurs prédictions changent différemment quand on rééchantillonne les données.

**Tension à maintenir :** faire évoluer une question concrète vers une explication conceptuelle. Ne pas commencer par une définition encyclopédique. Le récit doit apporter une situation, une décision ou une surprise ; il ne remplace pas l'explication.

**Déroulé narratif provisoire :** Rééchantillonner ; réentraîner ; comparer les prédictions ; introduire biais et variance ; préciser dépendance à la perte et au cadre.

**Question de relance :** quelle observation ou quel calcul pourrait faire changer l'intuition initiale du lecteur ?

## 3. Carte de couverture conceptuelle

**Concept pivot :** Biais, variance et généralisation (`bias-variance-and-generalization`) — page canonique draft. Le registre Wiki Knowledge confirme cet identifiant sémantique et le statut `draft` ; le slug français du fichier et l’ancien identifiant numérique ne sont pas des identifiants canoniques.

**Notions à couvrir :** erreur irréductible, biais, variance, stabilité, distribution d'entraînement, généralisation.

À compléter lors de la revue canonique :
- **Prérequis à rappeler :** identifier ceux qui sont réellement indispensables et les expliquer brièvement dans l'article.
- **Distinctions à rendre explicites :** préciser les confusions voisines qui changeraient le raisonnement.
- **Approfondissements à signaler seulement :** éviter de transformer l'article en chapitre encyclopédique.
- **Statut de la connaissance :** vérifier le contenu et le statut du concept dans Wiki Knowledge ; un concept draft n'est pas une référence validée.

Le futur article devra définir chaque notion centrale, expliquer son mécanisme, préciser ses hypothèses et limites, puis la faire travailler dans un exemple. Il ne doit pas simplement énumérer les concepts.

## 4. Expérience, démonstration ou preuve

**Dispositif exécuté :** expérience de Monte-Carlo contrôlée, plutôt qu'un bootstrap du seul jeu observé. Des jeux d'entraînement indépendants sont générés à partir d'une fonction cible connue ; deux arbres de régression de profondeurs différentes sont ajustés sur les mêmes jeux à chaque répétition.

**Protocole reproductible :**
- (x\sim\mathcal U(0,1)), (f(x)=\sin(2\pi x)), (y=f(x)+\varepsilon), avec (\varepsilon\sim\mathcal N(0,0.8^2)) ;
- (n=40) observations par jeu, 1 000 jeux indépendants, graine NumPy `20261210` ;
- arbres `DecisionTreeRegressor`, profondeurs maximales 1 et 8, `min_samples_leaf=1`, `random_state=0` ;
- grille régulière de 201 points sur ([0,1]) ; les deux profondeurs sont ajustées sur le même échantillon à chaque répétition ;
- biais² et variance des prédictions estimés à chaque point à partir des 1 000 réentraînements ; intégration sur ([0,1]) par la règle des trapèzes ; bruit irréductible intégré égal à (\sigma^2=0,64).

**Résultats sur cette expérience synthétique** (erreur quadratique attendue intégrée sur la distribution uniforme de (x)) :

| Profondeur maximale | Biais² | Variance | Bruit | MSE |
|---:|---:|---:|---:|---:|
| 1 | 0,0637 | 0,1070 | 0,6400 | 0,8107 |
| 8 | 0,0011 | 0,6334 | 0,6400 | 1,2745 |

Le modèle profond réduit fortement le biais d'approximation, mais sa variance entre réentraînements est environ six fois plus élevée ; dans ce dispositif bruité et de petite taille, son MSE intégré est donc supérieur. La décomposition (\mathrm{MSE}=\mathrm{biais}^2+\mathrm{variance}+\mathrm{bruit}) est vérifiée numériquement à partir des prédictions simulées. Les résultats sont propres à ces paramètres : ils ne démontrent pas une supériorité générale des arbres peu profonds.

Le script et le tableau récapitulatif sont conservés dans `editorial/calendar-2026/experiments/`. Le script précise les versions des bibliothèques et régénère le CSV. Cette expérience isole la variabilité due à l'échantillon d'entraînement dans un monde synthétique connu ; elle ne constitue pas une estimation directe de la performance sur des données réelles. Un bootstrap du jeu observé répondrait à une autre question, conditionnelle aux données observées.

## 5. Angle distinctif — contribution de cette journée

**Piège central à désamorcer :** Stabilité n'est pas exactitude ; la décomposition biais-variance dépend du cadre statistique et de la perte considérés.

**Question éditoriale à résoudre avant rédaction :**
1. Comment les ressources de référence expliquent-elles généralement le sujet ?
2. Quelle hypothèse implicite, confusion, limite ou conséquence reste peu visible ?
3. Qu'apporte précisément cette enquête au lecteur ?
4. Quel exemple ou dispositif lui permet de découvrir cet apport ?
5. Quelle question de transfert permet de vérifier qu'il l'a compris ?

L'apport peut être une reconstruction pédagogique, une démonstration, un contre-exemple ou une connexion rigoureuse. Ne pas fabriquer une originalité scientifique.

## 6. Transfert vers la pratique

Robustesse, sensibilité aux données, reproductibilité et choix entre modèles.

Le texte final devra expliciter une situation de travail, l'erreur plausible, la méthode ou le diagnostic pertinent, la conséquence sur l'analyse ou la décision, puis une limite de validité. Le transfert ne doit pas être une simple liste d'applications.

## 7. Vérification des acquis — atelier séparé

L'article du calendrier reste narratif et explicatif ; il ne contient pas d'exercices ni de correction. Un atelier distinct pourra faire interpréter deux distributions de prédictions issues de réentraînements, calculer une moyenne et une dispersion, puis distinguer biais systématique et variabilité. La correction devra rappeler que la décomposition exacte présentée dans l'article concerne la perte quadratique et les hypothèses du modèle génératif.

## 8. Connexions

J11 (régularisation : exemple d’un mécanisme qui modifie le compromis), J15 (protocole), J19 (incertitude). L'article doit isoler la variabilité entre échantillons et la décomposition biais–variance ; ne pas refaire le tutoriel Ridge/Lasso de J11.

Ces renvois servent à comparer ou prolonger des idées. Ils ne doivent pas devenir des prérequis cachés ; l'article reste compréhensible sans ouvrir les autres journées.

## 9. Sources à vérifier

Réutiliser les références déjà présentes dans la fiche canonique `bias-variance-and-generalization` : Domingos (2000), *A Unified Bias-Variance Decomposition for Zero-One and Squared Loss*, pour les extensions et les limites de la décomposition selon la perte ; Hastie, Tibshirani & Friedman, *The Elements of Statistical Learning*, chap. 2 et 7, pour le cadre statistique et les exemples ; Breiman (2001), *Random Forests*, comme étude complémentaire sur la variabilité des arbres et l'agrégation, sans lui attribuer la décomposition générale. Vérifier les localisateurs exacts dans les éditions utilisées avant rédaction.

Pour chaque référence retenue, relever l'édition/version, le chapitre ou passage utile, le type de source et les affirmations qu'elle soutient. Vérifier les sources primaires quand elles existent. Ne pas publier de lien vers un espace privé.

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

- [ ] L'angle narratif est concret et ne masque pas la question scientifique.
- [ ] Le concept pivot est vérifié et les concepts centraux sont réellement expliqués.
- [ ] Les calculs, exemples et affirmations quantitatives sont vérifiés.
- [ ] Le piège conceptuel est désamorcé avec un contre-exemple ou une explication.
- [ ] Le transfert change effectivement une pratique ou une interprétation.
- [ ] La correction des exercices teste l'objectif annoncé.
- [ ] La durée est comprise entre 7 et 20 minutes sans remplissage.
- [ ] Le contenu est autonome, sourcé, accessible et sans dépendance à un dépôt privé.
