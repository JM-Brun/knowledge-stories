---
title: "Que demande-t-on à un modèle quand on choisit sa perte ?"
day: 9
calendar: "2026"
status: "skeleton"
readingTimeTarget: "10–12 min"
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

- [ ] Concept canonique existant identifié, ou absence explicitement maintenue dans le registre Wiki Knowledge.
- [ ] Sources primaires et références vérifiées.
- [ ] Exemple, calcul ou expérience spécifiés et contrôlés.
- [ ] Angle distinctif et contribution pédagogique formulés.
- [ ] Article rédigé, durée mesurée, liens et accessibilité vérifiés.

---

# Jour 09 — Que demande-t-on à un modèle quand on choisit sa perte ?

## 1. Promesse et question

**Question directrice :** Quelle quantité statistique un modèle apprend-il à prédire lorsque l'on choisit une fonction de perte ?

**Objectif observable :** Expliquer pourquoi l'erreur quadratique cible une moyenne conditionnelle, l'erreur absolue une médiane conditionnelle et la perte quantile un quantile conditionnel ; distinguer ces cibles du risque empirique et de la décision finale.

**Durée cible :** 12–18 minutes.

À la fin, le lecteur doit être capable de reformuler le problème, de suivre le raisonnement annoncé, d'en reconnaître les hypothèses et d'identifier au moins une limite. La vérification formelle de ces acquis relève d'un atelier séparé, pas de l'article du calendrier.

## 2. Situation d'entrée et fil narratif

**Scène d'ouverture :** Pour les mêmes observations, trois fonctions de perte conduisent à trois prédictions optimales très différentes. Laquelle est la bonne ?

**Tension à maintenir :** faire évoluer une question concrète vers une explication conceptuelle. Ne pas commencer par une définition encyclopédique. Le récit doit apporter une situation, une décision ou une surprise ; il ne remplace pas l'explication.

**Déroulé narratif provisoire :** Un jeu de données asymétrique ; minimisation de la perte quadratique ; minimisation de la perte absolue ; perte quantile ; passage du risque empirique au risque populationnel ; distinction avec la règle de décision.

**Question de relance :** quelle observation ou quel calcul pourrait faire changer l'intuition initiale du lecteur ?

## 3. Carte de couverture conceptuelle

**État canonique :** aucun concept général `empirical-risk-and-loss-functions` n'est identifié dans le registre Wiki Knowledge. Ne pas présenter cet identifiant comme canonique. Le sujet peut être documenté par la mise en relation des concepts existants et des sources primaires ; toute création d'une fiche générale doit être décidée dans Wiki Knowledge.

**Notions à couvrir :** perte individuelle, risque empirique, risque populationnel, agrégation, pondération, coût métier, L1 et L2.

À compléter lors de la revue canonique :
- **Prérequis à rappeler :** identifier ceux qui sont réellement indispensables et les expliquer brièvement dans l'article.
- **Distinctions à rendre explicites :** préciser les confusions voisines qui changeraient le raisonnement.
- **Approfondissements à signaler seulement :** éviter de transformer l'article en chapitre encyclopédique.
- **Statut de la connaissance :** vérifier le contenu et le statut du concept dans Wiki Knowledge ; un concept draft n'est pas une référence validée.

Le futur article devra définir chaque notion centrale, expliquer son mécanisme, préciser ses hypothèses et limites, puis la faire travailler dans un exemple. Il ne doit pas simplement énumérer les concepts.

## 4. Expérience, démonstration ou preuve

**Dispositif proposé :** Sur un petit jeu contenant une valeur extrême, calculer les pertes absolues et quadratiques de deux prédicteurs constants et comparer leurs minimisateurs.

### Exemple numérique à intégrer

Considérer les cinq valeurs ordonnées :

$$
y=(0,0,0,10,10).
$$

Un modèle constant prédit une valeur $a$ pour toutes les observations. Les données ne changent pas ; seul le critère d'optimisation change.

**Perte quadratique.** Le risque empirique est :

$$
R_2(a)=\frac15\sum_{i=1}^{5}(y_i-a)^2.
$$

Son minimiseur est la moyenne empirique :

$$
\widehat a_2=\bar y=4.
$$

La somme des carrés vaut $120$ et la perte moyenne vaut $24$.

**Perte absolue.** Le risque empirique devient :

$$
R_1(a)=\frac15\sum_{i=1}^{5}|y_i-a|.
$$

Un minimiseur est la médiane empirique :

$$
\widehat a_1=0.
$$

La somme des erreurs absolues vaut $20$ et la perte moyenne vaut $4$.

**Perte quantile.** Pour viser le quantile $\tau$, utiliser la perte pinball :

$$
\rho_\tau(u)=u\left(\tau-\mathbb{1}_{u<0}\right),
\qquad u=y-a.
$$

Avec $\tau=0{,}8$, le minimiseur est le quantile empirique d'ordre 0,8. En définissant explicitement $Q_n(\tau)=\inf\{y:F_n(y)\geq\tau\}$, on obtient ici :

$$
\widehat a_{0{,}8}=10.
$$

| Critère | Prédiction minimisant la perte | Quantité ciblée |
|---|---:|---|
| Erreur quadratique | 4 | Moyenne |
| Erreur absolue | 0 | Médiane |
| Perte quantile, $\tau=0{,}8$ | 10 | Quantile 80 % |

Une même série conduit donc à trois prédictions optimales : 4, 0 et 10. Aucune n'est « la bonne » sans préciser la question. La moyenne est pertinente si l'on cherche le centre au sens quadratique ; la médiane si l'on veut minimiser l'erreur absolue ; le quantile 80 % si l'on veut une prévision située au niveau correspondant de la distribution.

### Pourquoi ces trois critères donnent-ils ces trois cibles ?

Le futur article ne doit pas seulement énoncer les résultats : il doit faire apparaître les conditions de minimisation.

- Pour la perte quadratique, dériver $R_2(a)$ donne $R_2'(a)=2(a-\bar y)$. Le minimum est donc atteint en $a=\bar y=4$.
- Pour la perte absolue, la dérivée n'existe pas aux observations. La condition de sous-gradient indique qu'un minimiseur doit avoir au plus la moitié des observations strictement en dessous et au plus la moitié strictement au-dessus : c'est la définition d'une médiane. Ici, la médiane vaut 0.
- Pour la perte quantile, la condition de minimisation s'écrit $F_n(a-)\leq\tau\leq F_n(a)$, où $F_n(a-)$ est la limite à gauche de la fonction de répartition empirique. Avec $\tau=0{,}8$, on a $F_n(10-)=0{,}6$ et $F_n(10)=1$ : le minimiseur est donc 10.

Cette dernière condition permet aussi d'expliquer pourquoi un quantile peut ne pas être unique lorsque la distribution empirique comporte des plateaux ou des masses particulières. Il faut distinguer la définition du quantile retenue et l'ensemble des minimiseurs de la perte.

Les valeurs sont construites pour rendre le mécanisme visible. Le quantile empirique est défini ici par l'inverse de la fonction de répartition empirique ; d'autres conventions d'interpolation existent pour les quantiles d'échantillon et doivent être précisées dans les logiciels.

**Point central à démontrer :** le choix de la perte ne change pas seulement la manière de noter un modèle. Il change la quantité que l'optimisation cherche à estimer.

### À l'échelle de la population

Pour une entrée $X=x$, la même logique s'applique au risque conditionnel :

$$
a_2^*(x)=\mathbb E[Y\mid X=x],
\qquad
a_1^*(x)\in\operatorname{Med}(Y\mid X=x),
\qquad
a_\tau^*(x)=Q_\tau(Y\mid X=x).
$$

Autrement dit, sous les conditions usuelles d'existence, minimiser l'espérance de la perte quadratique cible la moyenne conditionnelle ; minimiser l'espérance de la perte absolue cible une médiane conditionnelle ; minimiser la perte pinball cible le quantile conditionnel d'ordre $\tau$.

Le passage de l'échantillon à la population est essentiel : l'optimisation empirique fournit une approximation calculée sur les données disponibles. Elle n'égale le risque conditionnel populationnel que sous des conditions de généralisation appropriées.

### De l'objectif observé à la décision

Faire expliciter quatre niveaux qui sont souvent confondus :

1. **Résidu / erreur** : écart entre une observation et une prédiction.
2. **Perte** : transformation de cet écart en coût, selon une convention choisie.
3. **Risque empirique** : moyenne (éventuellement pondérée) des pertes sur l'échantillon d'entraînement.
4. **Risque populationnel** : espérance de la perte sur la population ou le processus futur visé.

Le minimum du risque empirique n'assure pas le minimum du risque futur. Le choix de la perte encode une préférence, mais la généralisation dépend aussi de l'échantillonnage, de la capacité du modèle, de la procédure d'entraînement et du décalage entre entraînement et déploiement.

Pour le transfert, prendre un exemple de coûts asymétriques (détection d'une panne, tri de défauts) et demander quelle erreur coûte le plus cher. Distinguer alors la perte d'entraînement, le seuil de décision et la métrique d'évaluation : modifier l'un ne revient pas automatiquement à modifier les deux autres.

**Matériel à préparer :**
- données ou paramètres explicitement documentés ;
- calculs reproductibles et vérifiés indépendamment ;
- représentation visuelle seulement si elle rend un mécanisme ou un contraste plus intelligible ;
- légende, unités, texte alternatif et équivalent textuel pour toute figure.

**Résultat attendu :** à préciser après exécution. Ne pas annoncer un résultat avant de l'avoir calculé ou observé.

## 5. Angle distinctif — contribution de cette journée

**Piège central à désamorcer :** Optimiser une métrique ne garantit pas d'optimiser la décision utile ; minimiser le risque empirique ne garantit pas le risque futur.

**Question éditoriale à résoudre avant rédaction :**
1. Comment les ressources de référence expliquent-elles généralement le sujet ?
2. Quelle hypothèse implicite, confusion, limite ou conséquence reste peu visible ?
3. Qu'apporte précisément cette enquête au lecteur ?
4. Quel exemple ou dispositif lui permet de découvrir cet apport ?
5. Quelle question de transfert permet de vérifier qu'il l'a compris ?

L'apport peut être une reconstruction pédagogique, une démonstration, un contre-exemple ou une connexion rigoureuse. Ne pas fabriquer une originalité scientifique.

## 6. Transfert vers la pratique

Prévision de demande, de latence ou de délai : moyenne pour une cible quadratique, médiane pour une erreur absolue, quantile élevé pour dimensionner une capacité ou un SLA. Les coûts asymétriques en classification ne doivent être qu'un bref contrepoint, afin de ne pas transformer J09 en J24.

Le texte final devra expliciter une situation de travail, l'erreur plausible, la méthode ou le diagnostic pertinent, la conséquence sur l'analyse ou la décision, puis une limite de validité. Le transfert ne doit pas être une simple liste d'applications.

## 7. Vérification des acquis — atelier séparé

L'article du calendrier reste narratif et explicatif ; il ne contient pas d'exercices ni de correction. Un atelier distinct pourra demander de retrouver les minimisateurs sur \\( (0,0,0,10,10) \\), de dériver la relation entre coûts asymétriques et quantile, puis de distinguer cible statistique, perte d'entraînement, métrique de suivi et décision. La correction devra expliciter la convention de quantile et les hypothèses sur les coûts.

## 8. Connexions

J07 (moindres carrés), J08 (log-vraisemblance), J10 (optimisation), J17 (métriques).

Ces renvois servent à comparer ou prolonger des idées. Ils ne doivent pas devenir des prérequis cachés ; l'article reste compréhensible sans ouvrir les autres journées.

## 9. Sources à vérifier

### Références effectivement mobilisées dans l'article

- **Gneiting (2011), “Making and Evaluating Point Forecasts”** : §3.1, équation (18), pour la moyenne sous score quadratique ; §3.3, équations (24)–(25), pour les quantiles sous score linéaire asymétrique et le cas médian \(\alpha=1/2\). L'introduction et §1.3 soutiennent la nécessité d'accorder le score à la fonction statistique visée. DOI : https://doi.org/10.1198/jasa.2011.r10138.
- **Koenker & Bassett (1978), “Regression Quantiles”** : §3, p. 38, définit le quantile empirique par minimisation d'écarts absolus pondérés asymétriquement et étend la construction à la régression. Le cas \(\theta=1/2\) correspond à la médiane. DOI : https://doi.org/10.2307/1913643.

Ces deux références sont citées dans l'article public, mais aucune fiche source dédiée n'a été retrouvée dans le registre `wiki/sources` de Wiki Knowledge. Les localisateurs ci-dessus ont été contrôlés dans les versions consultables des textes ; l'ingestion et la création éventuelle de fiches sources canoniques restent une action distincte dans Wiki Knowledge. Le concept général `empirical-risk-and-loss-functions` reste absent du registre et ne doit pas être revendiqué.

Pour chaque claim, associer une source et un localisateur exacts. Distinguer résultats théoriques, documentation logicielle et résultats de la simulation. Ne pas publier de lien vers un espace privé.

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
- [ ] L'absence de concept canonique général est explicitement documentée ; les concepts existants et les sources sont correctement reliés.
- [ ] Les calculs, exemples et affirmations quantitatives sont vérifiés.
- [ ] Le piège conceptuel est désamorcé avec un contre-exemple ou une explication.
- [ ] Le transfert change effectivement une pratique ou une interprétation.
- [ ] L'atelier séparé, s'il est créé, teste l'objectif annoncé sans interrompre le récit.
- [ ] La durée est comprise entre 7 et 20 minutes sans remplissage.
- [ ] Le contenu est autonome, sourcé, accessible et sans dépendance à un dépôt privé.
