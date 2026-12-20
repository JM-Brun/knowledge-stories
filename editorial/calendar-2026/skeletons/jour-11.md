---
title: "Payer pour un modèle plus simple"
day: 11
calendar: "2026"
status: "skeleton"
readingTimeTarget: "10–15 min"
---

# Squelette éditorial — calendrier 2026

Ce document est un **dossier de conception évolutif**, pas un article destiné à être publié tel quel. Il sera progressivement enrichi, puis converti en article autonome dans `calendar/days/jour-XX.qmd`. Le récit et les concepts doivent avancer ensemble : l'histoire ouvre une enquête, l'explication construit une connaissance réutilisable.

## Contrat de rédaction

- Cible : 7 à 20 minutes de lecture réelle ; enrichir par un raisonnement ou fusionner si le noyau reste inférieur à 7 minutes, hiérarchiser ou scinder au-delà de 20 minutes sans perte d'information.
- Le concept canonique est la source de vérité ; ne pas recopier sa page. Les liens internes ci-dessous sont des repères de travail, jamais une dépendance du futur article public.
- Knowledge Stories reste généraliste. Les exemples principaux sont non-LLM ; tokenisation, embeddings, attention/QKV, Transformers et génération autorégressive restent dans LLM Lab.
- Ne pas inventer de source, de chiffre, de statut de concept ou de résultat. Distinguer les références vérifiées des résultats expérimentaux encore à reproduire.
- La progression du calendrier est éditoriale : les connexions ne sont pas automatiquement des prérequis.
- Chaque article doit rester autonome et expliquer les hypothèses, notations, unités, limites et implications pratiques.

## État

- [ ] Concept canonique existant identifié, ou absence explicitement maintenue dans le registre Wiki Knowledge.
- [ ] Sources primaires et références vérifiées.
- [ ] Exemple, calcul ou expérience spécifiés et contrôlés.
- [ ] Angle distinctif et contribution pédagogique formulés.
- [ ] Article rédigé, durée mesurée, liens et accessibilité vérifiés.

---

# Jour 11 — Payer pour un modèle plus simple

## 1. Promesse et question

**Question directrice :** Pourquoi accepter une erreur d'entraînement supérieure peut-il améliorer les prédictions futures ?

**Objectif observable :** Interpréter un terme de pénalité et expliquer le compromis entre ajustement aux données et complexité.

**Durée cible :** 10–15 minutes.

À la fin, le lecteur doit être capable de reformuler le problème, de suivre le raisonnement annoncé, d'en reconnaître les hypothèses et d'identifier au moins une limite. La vérification formelle de ces acquis relève d'un atelier séparé, pas de l'article du calendrier.

## 2. Situation d'entrée et fil narratif

**Scène d'ouverture :** Une courbe très flexible passe presque par tous les points, mais change fortement quand quelques observations bougent. Une courbe plus simple laisse davantage d'erreurs.


**Précision terminologique à conserver dans l'article :** « plus simple » désigne ici une flexibilité effective davantage contrainte par la pénalité. Ridge ne réduit généralement ni le nombre de variables ni le nombre de paramètres et n'effectue pas de sélection automatique ; il réduit la norme globale des coefficients. Ne pas laisser le titre suggérer le contraire.

**Tension à maintenir :** faire évoluer une question concrète vers une explication conceptuelle. Ne pas commencer par une définition encyclopédique. Le récit doit apporter une situation, une décision ou une surprise ; il ne remplace pas l'explication.

**Déroulé narratif provisoire :** Comparer modèles flexibles et contraints ; ajouter une pénalité à l'objectif ; faire varier λ ; examiner coefficients et erreurs ; relier au protocole de validation.

**Question de relance :** quelle observation ou quel calcul pourrait faire changer l'intuition initiale du lecteur ?

## 3. Carte de couverture conceptuelle

**Concept pivot proposé :** régularisation par pénalisation et compromis biais–variance. Le concept général regularization-and-model-complexity n'est pas encore présent dans le registre Wiki Knowledge. Les fiches bias-variance-and-generalization, model-capacity-and-dataset-size et cost-complexity-pruning-of-decision-trees couvrent des notions voisines, mais restent draft ; elles ne sont pas des connaissances validées.

**Notions centrales :** fonction de perte, pénalité L2, paramètre de régularisation λ (appelé alpha dans scikit-learn), rétrécissement des coefficients, erreur d'entraînement et erreur hors échantillon.

**Notions secondaires :** L1/Lasso et parcimonie, uniquement comme contraste bref ; validation croisée et sélection d'hyperparamètre, sans en faire un cours général.

**Distinctions obligatoires :**
- Ridge pénalise la norme L2 du vecteur de coefficients ; les coefficients individuels ne suivent pas nécessairement une décroissance monotone, surtout en présence de prédicteurs corrélés. Ne pas assimiler shrinkage et sélection de variables.
- Une pénalité n'est pas une garantie d'amélioration : trop faible, elle ne corrige pas le surajustement ; trop forte, elle augmente le biais et peut sous-ajuster.
- La complexité du modèle, la norme des coefficients et le degré polynomial sont liés dans l'expérience, mais ne sont pas des synonymes.
- Le jeu de validation sert au choix de λ ; le jeu de test reste à l'écart jusqu'à l'évaluation finale.

La décision de créer un concept canonique général et d'en documenter les sources appartient à Wiki Knowledge. Ne pas créer de fiche redondante dans Knowledge Stories.

## 4. Expérience, démonstration ou preuve

**Question expérimentale :** peut-on accepter une erreur d'entraînement plus grande pour obtenir des prédictions plus fiables sur de nouvelles observations ?

### Dispositif reproductible

Construire un signal connu et bruité :

- fonction sous-jacente : \(f(x)=\sin(2\pi x)\) ;
- 18 observations d'entraînement tirées uniformément sur \([0,1]\) ;
- bruit gaussien indépendant d'écart-type \(0,25\) ;
- deux échantillons indépendants de 2 000 observations chacun pour validation et test, issus du même mécanisme ;
- générateur pseudo-aléatoire NumPy initialisé avec la graine 42.

Comparer des polynômes de degré 12. La base est construite par PolynomialFeatures(degree=12, include_bias=False), puis chaque colonne est standardisée dans un Pipeline avant l'ajustement. La standardisation est ajustée uniquement sur l'entraînement : aucune statistique des jeux de validation ou de test ne doit entrer dans le prétraitement.

Le modèle de référence est une régression polynomiale sans pénalité (moindres carrés). Le modèle régularisé est Ridge :

\[
\widehat\beta_\lambda
=\arg\min_\beta
\left\{
\sum_{i=1}^{n}(y_i-\widehat y_i(\beta))^2
+\lambda\sum_{j=1}^{p}\beta_j^2
\right\}.
\]

L'intercept n'est pas pénalisé. Dans scikit-learn, le paramètre correspondant est alpha et l'objectif documenté est une somme de carrés résiduels plus alpha fois la norme L2 au carré. Ne pas mélanger cette convention avec une version où le risque est divisé par \(n\) : la valeur numérique de λ dépend de la normalisation choisie.

### Résultats de référence à reproduire

Avec le protocole ci-dessus et la grille de valeurs :

\[
\lambda\in\{0,10^{-8},10^{-7},10^{-6},10^{-5},10^{-4},
10^{-3},10^{-2},10^{-1},1,10,100\},
\]

les reproductions indépendantes documentées les 10 et 15 décembre 2026 avec NumPy 2.3.5 et scikit-learn 1.8.0 retrouvent une sélection de \(\lambda=10^{-4}\) et les MSE du tableau à l'arrondi affiché. Le script ci-dessous fixe l'ordre des tirages et permet au lecteur de refaire l'expérience. La revue statique des 19–20 décembre n'a pas réexécuté le script ; elle ne remet pas en cause les reproductions antérieures documentées :

```python
import numpy as np
from sklearn.linear_model import LinearRegression, Ridge
from sklearn.metrics import mean_squared_error
from sklearn.pipeline import make_pipeline
from sklearn.preprocessing import PolynomialFeatures, StandardScaler

rng = np.random.default_rng(42)
x_train = np.sort(rng.uniform(0, 1, 18))[:, None]
y_train = np.sin(2 * np.pi * x_train[:, 0]) + rng.normal(0, 0.25, 18)
x_val = rng.uniform(0, 1, 2000)[:, None]
y_val = np.sin(2 * np.pi * x_val[:, 0]) + rng.normal(0, 0.25, 2000)
x_test = rng.uniform(0, 1, 2000)[:, None]
y_test = np.sin(2 * np.pi * x_test[:, 0]) + rng.normal(0, 0.25, 2000)

alphas = [0, 1e-8, 1e-7, 1e-6, 1e-5, 1e-4, 1e-3, 1e-2, 0.1, 1, 10, 100]
models = {}
for alpha in alphas:
    estimator = LinearRegression() if alpha == 0 else Ridge(alpha=alpha)
    model = make_pipeline(PolynomialFeatures(12, include_bias=False), StandardScaler(), estimator)
    model.fit(x_train, y_train)
    models[alpha] = model

# Sélection de alpha uniquement sur la validation.
selected_alpha = min(alphas, key=lambda a: mean_squared_error(y_val, models[a].predict(x_val)))

# Le jeu de test n'est consulté qu'après cette sélection.
for alpha in [0, selected_alpha, 1]:
    model = models[alpha]
    print(alpha,
          mean_squared_error(y_train, model.predict(x_train)),
          mean_squared_error(y_val, model.predict(x_val)),
          mean_squared_error(y_test, model.predict(x_test)))
```

Les erreurs quadratiques moyennes obtenues sont :

| Modèle | MSE entraînement | MSE validation | MSE test |
|---|---:|---:|---:|
| Polynôme degré 12, sans pénalité | 0,0109 | 15,6877 | 18,5262 |
| Ridge, \(\lambda=10^{-4}\) | 0,0280 | 0,0761 | 0,0802 |
| Ridge, \(\lambda=1\) | 0,0552 | 0,1525 | 0,1695 |

Ces nombres sont les résultats d'une simulation déterministe reproduite indépendamment, pas une loi générale. Ils dépendent du signal, du bruit, de la taille de l'échantillon et de la procédure de sélection. Le protocole n'utilise pas le test dans la sélection de λ ; il ne le consulte qu'après cette sélection pour rapporter l'évaluation finale.

**Lecture attendue :** la pénalité augmente ici l'erreur d'entraînement, mais réduit fortement l'erreur hors échantillon. Une pénalité beaucoup trop forte dégrade à nouveau les performances : le compromis n'est pas « plus de régularisation = mieux ».

### Ce que l'expérience permet d'isoler

- La base polynomiale flexible peut suivre les fluctuations propres au petit échantillon.
- La pénalité L2 réduit l'amplitude des coefficients et stabilise la prédiction.
- La régularisation introduit un biais supplémentaire ; elle peut réduire la variance et améliorer la prédiction future.
- Le degré du polynôme reste fixé : l'expérience montre le shrinkage dans une famille donnée, pas une sélection automatique du nombre de variables.

### Visualisations utiles

1. Courbe de la fonction sous-jacente, observations d'entraînement et prédictions pour λ nul, λ sélectionné et λ trop élevé.
2. Erreur d'entraînement et de validation en fonction de \(\log_{10}(\lambda)\) ; afficher le minimum de validation, sans utiliser le test pour choisir le modèle.
3. Norme des coefficients en fonction de λ, pour matérialiser le shrinkage.

Chaque figure devra préciser la graine, le protocole, les unités, la légende et un texte alternatif décrivant le contraste. Ne pas ajouter de visualisation si elle répète simplement le tableau.

**Contrepoint L1 :** une phrase ou un petit encadré peut signaler que Lasso peut annuler exactement certains coefficients, contrairement à Ridge en général. Ne pas développer une deuxième expérience ni laisser croire que Lasso identifie toujours les variables causales ou pertinentes.

## 5. Angle distinctif — contribution de cette journée

**Piège central à désamorcer :** une erreur d'entraînement plus faible n'implique pas une meilleure prédiction future ; la pénalité achète de la stabilité au prix d'un biais supplémentaire, et son intensité doit être choisie sans regarder le jeu de test.

**Question éditoriale à résoudre avant rédaction :**
1. Comment les ressources de référence expliquent-elles généralement le sujet ?
2. Quelle hypothèse implicite, confusion, limite ou conséquence reste peu visible ?
3. Qu'apporte précisément cette enquête au lecteur ?
4. Quel exemple ou dispositif lui permet de découvrir cet apport ?
5. Quelle question de transfert permet de vérifier qu'il l'a compris ?

L'apport peut être une reconstruction pédagogique, une démonstration, un contre-exemple ou une connexion rigoureuse. Ne pas fabriquer une originalité scientifique.

## 6. Transfert vers la pratique

Dans une régression prédictive, expliquer pourquoi standardiser les variables avant Ridge rend la pénalité comparable entre coefficients. Préciser que le prétraitement doit être appris sur le seul ensemble d'entraînement et intégré au pipeline. Distinguer réduction de variance, sélection de variables et interprétation causale.

Le texte final devra expliciter une situation de travail, l'erreur plausible, la méthode ou le diagnostic pertinent, la conséquence sur l'analyse ou la décision, puis une limite de validité. Le transfert ne doit pas être une simple liste d'applications.

## 7. Vérification des acquis — atelier séparé

L'article du calendrier reste narratif et explicatif ; il ne contient pas d'exercices ni de correction. Un atelier distinct pourra faire lire une courbe d'erreur d'entraînement et de validation en fonction de λ, identifier sous-régularisation, compromis utile et sur-régularisation, puis expliquer pourquoi le test ne doit pas servir au réglage. La correction devra distinguer pénalité, shrinkage, sélection de variables et complexité.

## 8. Connexions

J09 (la fonction de perte définit la quantité ciblée), J10 (l'optimisation trouve un minimum sans garantir la généralisation), J12 (biais-variance et stabilité).

Ces renvois servent à comparer ou prolonger des idées. Ils ne doivent pas devenir des prérequis cachés ; l'article reste compréhensible sans ouvrir les autres journées.

## 9. Sources retenues et vérifications restantes

- Hastie, Tibshirani & Friedman, *The Elements of Statistical Learning*, 2e éd. (2009), §3.4.3, p. 59, pour la formulation Ridge, la pénalisation des coefficients et l'exclusion de l'intercept ; chapitres 5 et 7 pour régularisation et évaluation. [Référence bibliographique](https://doi.org/10.1007/978-0-387-84858-7).
- James, Witten, Hastie & Tibshirani, *An Introduction to Statistical Learning*, 2e éd. (2021), §6.2.2, figure 6.4, p. 238 : certains coefficients individuels (dont Rating et Income dans l'exemple) peuvent augmenter sur une partie du chemin Ridge, malgré la décroissance de la norme globale. [Référence Springer](https://doi.org/10.1007/978-1-0716-1418-1).
- Documentation scikit-learn 1.8.0, [Ridge](https://scikit-learn.org/1.8/modules/generated/sklearn.linear_model.Ridge.html) et [composition / pipelines](https://scikit-learn.org/1.8/modules/compose.html) : objectif logiciel, hyperparamètre `alpha` et prétraitement sans fuite.
- Cawley & Talbot (2010), « On Over-fitting in Model Selection and Subsequent Selection Bias in Performance Evaluation », *JMLR*, 11, 2079–2107 : surajustement du critère de sélection et biais d'évaluation. [Article intégral](https://www.jmlr.org/papers/volume11/cawley10a/cawley10a.pdf).

À terminer : vérifier la formulation exacte de chaque claim dans les ouvrages et contrôler que le script versionné reste aligné sur le protocole décrit. La reproduction indépendante des résultats est déjà documentée ; ne pas la présenter comme une exécution réalisée pendant la revue statique des 19–20 décembre. Distinguer résultats théoriques, documentation logicielle et simulation. Ne pas publier de lien vers un espace privé.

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
- [ ] Le concept pivot et les concepts voisins sont vérifiés dans Wiki Knowledge ; les statuts draft sont signalés et aucun contenu non validé n'est présenté comme canonique.
- [ ] Le script, les graines, le split, les métriques et les résultats de la simulation sont reproduits indépendamment.
- [ ] Le piège conceptuel est désamorcé avec un contre-exemple ou une explication.
- [ ] Le transfert change effectivement une pratique ou une interprétation.
- [ ] L'atelier séparé, s'il est créé, teste l'objectif annoncé sans interrompre le récit.
- [ ] La durée est comprise entre 7 et 20 minutes sans remplissage.
- [ ] Le contenu est autonome, sourcé, accessible et sans dépendance à un dépôt privé.
