---
title: "Peut-on découvrir des groupes sans connaître les réponses ?"
day: 22
calendar: "2026"
status: "skeleton"
readingTimeTarget: "10–15 min"
canonicalConcept: "cluster-analysis-and-k-means — intégré dans Wiki Knowledge main par PR #624 ; statut draft"
---

# Squelette éditorial — calendrier 2026

Ce document est un **dossier de conception évolutif**, pas un article destiné à être publié tel quel. Il sera progressivement enrichi, puis converti en article autonome dans `calendar/days/jour-XX.qmd`. Le récit et les concepts doivent avancer ensemble : l'histoire ouvre une enquête, l'explication construit une connaissance réutilisable.

## Contrat de rédaction

- Cible : 10 à 15 minutes de lecture réelle ; plage acceptable de 7 à 20 minutes. Enrichir par un raisonnement ou fusionner si le noyau reste inférieur à 7 minutes, hiérarchiser ou scinder au-delà de 20 minutes sans perte d'information.
- Le concept canonique est la source de vérité ; ne pas recopier sa page. Les liens internes ci-dessous sont des repères de travail, jamais une dépendance du futur article public.
- Knowledge Stories reste généraliste. Les exemples principaux sont non-LLM ; tokenisation, embeddings, attention/QKV, Transformers et génération autorégressive restent dans LLM Lab.
- Ne pas inventer de source, de chiffre, de statut de concept ou de résultat. Les références listées sont des pistes à vérifier avant rédaction.
- La progression du calendrier est éditoriale : les connexions ne sont pas automatiquement des prérequis.
- Chaque article doit rester autonome et expliquer les hypothèses, notations, unités, limites et implications pratiques.

## État

- [x] Présence du concept canonique et de ses quatre fiches sources vérifiée sur `main` après Wiki Knowledge #624 ; concept et sources toujours draft.
- [x] Matrice affirmation → source → localisateur créée dans Wiki Knowledge via [PR #634](https://github.com/JM-Brun/wiki-knowledge/pull/634), fusionnée le 14 décembre ; elle couvre Jain, Arthur & Vassilvitskii, Lloyd et scikit-learn 1.9.1.
- [ ] Validation globale du concept et des fiches sources ; les localisateurs du futur article devront être contrôlés contre les affirmations effectivement rédigées.
- [x] Exemple 1D, affectations, centroïdes et inertie spécifiés et vérifiés algébriquement.
- [x] Angle distinctif et contribution pédagogique formulés ; la distinction partition calculée / groupes naturels est explicite.
- [ ] Article rédigé, durée mesurée, liens et accessibilité vérifiés.

---

# Jour 22 — Peut-on découvrir des groupes sans connaître les réponses ?

## 1. Promesse et question

**Question directrice :** Comment identifier des groupes lorsque aucune étiquette n'est disponible ?

**Objectif observable :** Dérouler k-means et expliquer la dépendance du résultat à la représentation, la distance et l'initialisation.

**Durée cible :** 10–15 minutes.

À la fin, le lecteur doit être capable de calculer une affectation et une mise à jour de centroïdes, d'expliquer l'objectif minimisé par k-means et d'identifier pourquoi un partitionnement obtenu n'est pas nécessairement une structure naturelle.

## 2. Situation d'entrée et fil narratif

**Scène d'ouverture :** Un ensemble de clients ou de mesures n'a pas de catégories connues. Plusieurs regroupements semblent pourtant plausibles : lequel retenir ?

**Tension à maintenir :** faire évoluer une question concrète vers une explication conceptuelle. Ne pas commencer par une définition encyclopédique. Le récit doit apporter une situation, une décision ou une surprise ; il ne remplace pas l'explication.

**Déroulé narratif provisoire :** Absence de cible ; choisir représentation et échelle ; définir proximité ; affecter ; recalculer centroïdes ; évaluer et interpréter.

**Question de relance :** quelle observation ou quel calcul pourrait faire changer l'intuition initiale du lecteur ?

## 3. Carte de couverture conceptuelle

**Concept pivot :** `cluster-analysis-and-k-means`. Le concept et ses quatre fiches sources sont présents dans `main` depuis la fusion de [Wiki Knowledge PR #624](https://github.com/JM-Brun/wiki-knowledge/pull/624). Les cinq documents (un concept, quatre sources) restent `draft` ; leur présence ne vaut pas validation détaillée des claims et localisateurs. Les concepts `cart` et `decision-trees` restent des concepts de partitionnement supervisé et ne sont pas des équivalents.

**Notions à couvrir :** apprentissage non supervisé, partition, représentation des observations, distance euclidienne, mise à l'échelle, centroïde, fonction objectif (somme des carrés intra-cluster), affectation, mise à jour, initialisation, convergence vers un optimum local, choix de k et validation.

**Distinctions structurantes :** k-means n'apprend pas une cible et n'identifie pas des catégories vraies ; il construit une partition qui minimise une fonction objectif sous des choix de représentation, de distance et de k. Les numéros de clusters sont arbitraires. La qualité de l'optimisation ne démontre ni l'existence naturelle des groupes ni leur utilité métier.

À compléter lors de la revue canonique :
- **Prérequis à rappeler :** identifier ceux qui sont réellement indispensables et les expliquer brièvement dans l'article.
- **Distinctions à rendre explicites :** préciser les confusions voisines qui changeraient le raisonnement.
- **Approfondissements à signaler seulement :** éviter de transformer l'article en chapitre encyclopédique.
- **Statut de la connaissance :** vérifier le contenu et le statut du concept dans Wiki Knowledge ; un concept draft n'est pas une référence validée.

Le futur article devra définir chaque notion centrale, expliquer son mécanisme, préciser ses hypothèses et limites, puis la faire travailler dans un exemple. Il ne doit pas simplement énumérer les concepts.

## 4. Expérience, démonstration ou preuve

**Dispositif proposé :** effectuer à la main une itération d'affectation puis de mise à jour des centroïdes sur un petit jeu 1D, puis visualiser la partition dans un plan. Faire varier k ou l'échelle d'une variable pour montrer que le résultat dépend des choix de modélisation. Ne pas fabriquer un résultat de comparaison entre initialisations sans exécuter le calcul.

**Exemple calculable proposé (données construites) :** observations unidimensionnelles \(x=(0,1,2,8,9,10)\), avec \(k=2\) et centres initiaux \(\mu_1=0\), \(\mu_2=8\). L'affectation la plus proche donne \(C_1=\{0,1,2\}\), \(C_2=\{8,9,10\}\). La mise à jour donne \(\mu_1=1\), \(\mu_2=9\). La somme des carrés intra-cluster vaut \((1+0+1)+(1+0+1)=4\). Cette partition est un exemple lisible, pas une preuve que les données possèdent deux catégories naturelles.

**Formalisation à expliciter :** \(J(C,\mu)=\sum_{j=1}^{k}\sum_{x_i\in C_j}\|x_i-\mu_j\|_2^2\). L'étape d'affectation minimise les distances pour des centres fixés ; l'étape de mise à jour minimise la somme des carrés pour des affectations fixées. Chaque étape ne fait pas augmenter l'objectif. Cela n'implique pas un optimum global : l'algorithme dépend de l'initialisation.

**Matériel à préparer :**
- données ou paramètres explicitement documentés ;
- calculs reproductibles et vérifiés indépendamment ;
- représentation visuelle seulement si elle rend un mécanisme ou un contraste plus intelligible ;
- légende, unités, texte alternatif et équivalent textuel pour toute figure.

**Résultat attendu :** à préciser après exécution. Ne pas annoncer un résultat avant de l'avoir calculé ou observé.

## 5. Angle distinctif — contribution de cette journée

**Piège central à désamorcer :** un algorithme produit toujours une partition, même si les données ne contiennent pas de groupes séparés ; un cluster n'est pas automatiquement une catégorie réelle.

**Limites à rendre explicites :** k-means suppose une représentation vectorielle et optimise une dispersion quadratique euclidienne autour de moyennes ; il est sensible aux échelles, aux valeurs aberrantes et à l'initialisation. Il représente mal des groupes non convexes, de densités ou de tailles très différentes. Le choix de k n'est pas donné par l'algorithme. Une silhouette ou une inertie plus faible ne suffit pas à valider une interprétation métier ; comparer plusieurs initialisations, examiner la stabilité, la géométrie et l'utilité externe.

**Question éditoriale à résoudre avant rédaction :**
1. Comment les ressources de référence expliquent-elles généralement le sujet ?
2. Quelle hypothèse implicite, confusion, limite ou conséquence reste peu visible ?
3. Qu'apporte précisément cette enquête au lecteur ?
4. Quel exemple ou dispositif lui permet de découvrir cet apport ?
5. Quelle question de transfert permet de vérifier qu'il l'a compris ?

L'apport peut être une reconstruction pédagogique, une démonstration, un contre-exemple ou une connexion rigoureuse. Ne pas fabriquer une originalité scientifique.

## 6. Transfert vers la pratique

Segmentation exploratoire, regroupement de mesures, profils et corpus non étiquetés sans aborder les représentations LLM.

Le texte final devra expliciter une situation de travail, l'erreur plausible, la méthode ou le diagnostic pertinent, la conséquence sur l'analyse ou la décision, puis une limite de validité. Le transfert ne doit pas être une simple liste d'applications.

## 7. Vérification des acquis — atelier séparé

L'article du calendrier ne contient pas d'exercices. Un atelier distinct pourra faire calculer une affectation, mettre à jour les centroïdes, comparer deux choix de k ou deux échelles, puis interpréter une mesure interne sans la confondre avec une validation métier. La correction doit détailler le raisonnement et les hypothèses.

## 8. Connexions

J03 (distributions), J04 (covariance), J13 (partitions supervisées).

Ces renvois servent à comparer ou prolonger des idées. Ils ne doivent pas devenir des prérequis cachés ; l'article reste compréhensible sans ouvrir les autres journées.

## 9. Sources canonisées — statut draft, audit détaillé en attente

Les quatre notes de sources ont été ajoutées aux sources brutes par la PR [#593](https://github.com/JM-Brun/wiki-knowledge/pull/593), puis canonisées dans Wiki Knowledge `main` par la fusion de [PR #624](https://github.com/JM-Brun/wiki-knowledge/pull/624). Les fiches canoniques restent `draft` ; l'audit détaillé des claims et localisateurs et la validation scientifique restent à faire.

- **Jain (2010), « Data clustering: 50 years beyond K-means »**, *Pattern Recognition Letters*, 31(8), 651–666, DOI [10.1016/j.patrec.2009.09.011](https://doi.org/10.1016/j.patrec.2009.09.011). Revue de cadrage sur les hypothèses des méthodes, la représentation, la similarité et la validation.
- **Lloyd (1982), « Least squares quantization in PCM »**, *IEEE Transactions on Information Theory*, 28(2), 129–137, DOI [10.1109/TIT.1982.1056489](https://doi.org/10.1109/TIT.1982.1056489). Référence algorithmique pour l'alternance affectation/mise à jour et l'objectif quadratique.
- **Arthur & Vassilvitskii (2007), « k-means++: The advantages of careful seeding »**, Proceedings of the 18th Annual ACM-SIAM Symposium on Discrete Algorithms (SODA 2007), pp. 1027–1035 ([notice bibliographique Google Research](https://research.google/pubs/k-means-the-advantages-of-careful-seeding/), [PDF auteur](https://theory.stanford.edu/~sergei/papers/kMeansPP-soda.pdf)). Pas de DOI répertorié dans DBLP ; ne pas utiliser l'identifiant 10.5555 comme DOI. Référence sur l'initialisation ; sa garantie ne doit pas être présentée comme une garantie d'optimum global.
- **Documentation scikit-learn — Clustering**, [guide utilisateur](https://scikit-learn.org/stable/modules/clustering.html), consulté le 9 décembre 2026. Référence d'implémentation et de comparaison des méthodes ; ne remplace pas les sources théoriques.

Les sources ne justifient pas de présenter k-means comme une méthode universelle. Les mesures internes évaluent une géométrie définie, pas la réalité ni l'utilité intrinsèque des groupes.

## 10. Plan d'article pressenti

1. Question concrète et enjeu.
2. Intuition construite à partir de la situation.
3. Définitions et distinctions nécessaires.
4. Mécanisme ou formalisation, avec notation explicitée.
5. Exemple calculé, expérience ou démonstration.
6. Limite ou contre-exemple.
7. Application à une situation de Data Science.
8. Synthèse et références.

Les titres définitifs pourront varier pour servir la narration. Ne pas forcer du code si un calcul, un schéma ou un raisonnement est plus pertinent.

## 11. Critères de passage à l'article

- [ ] L'angle narratif est concret et ne masque pas la question scientifique.
- [ ] Le concept pivot est vérifié et les concepts centraux sont réellement expliqués.
- [ ] Les calculs, exemples et affirmations quantitatives sont vérifiés.
- [ ] Le piège conceptuel est désamorcé avec un contre-exemple ou une explication.
- [ ] Le transfert change effectivement une pratique ou une interprétation.
- [ ] L'atelier séparé, s'il est créé, teste l'objectif annoncé sans interrompre le récit.
- [ ] La durée est comprise entre 7 et 20 minutes sans remplissage.
- [ ] Le contenu est autonome, sourcé, accessible et sans dépendance à un dépôt privé.


## 12. État de la branche documentaire — 11 décembre 2026

Le concept `cluster-analysis-and-k-means` et les quatre fiches sources ont été fusionnés dans la PR #616, mais uniquement vers la branche temporaire `ingest/j19-bootstrap-inference-sources`, pas vers `main`. La PR #612 qui portait cette branche a été fermée sans fusion ; la pile ne constitue donc pas une intégration canonique. [Wiki Knowledge PR #624](https://github.com/JM-Brun/wiki-knowledge/pull/624) reprend proprement les seuls changements J21/J22 contre `main`. Elle reste ouverte et non validée. Le corpus comprend Jain (2010), Lloyd (1982), Arthur & Vassilvitskii (2007) et la documentation scikit-learn clustering (version observée 1.9.1). Le DOI retenu pour Arthur & Vassilvitskii est `10.1145/1283383.1283494`, distinct de l'identifiant de catalogue `10.5555`. Les quatre sources et le concept restent `draft` ; aucun article J22 n'est rédigé et le manifeste reste `outline`.


## Mise à jour de suivi — 11 décembre 2026

Le concept `cluster-analysis-and-k-means` et ses fiches sources sont proposés dans Wiki Knowledge PR #624, non fusionnée dans `main`. Les workflows privés associés à cette PR ont échoué avant toute étape (`runner_id=0`, sans logs exploitables) ; la cause reste indéterminée et aucune validation automatisée n'est revendiquée. Le calcul construit sur `x=(0,1,2,8,9,10)` a été vérifié : affectations `{0,1,2}` et `{8,9,10}`, centroïdes 1 et 9, inertie intra-cluster 4. Cette vérification algébrique ne remplace pas l'audit des sources ni la validation du concept. Le dossier reste un squelette ; aucun article n'est rédigé.


## Rectification de statut — 12 décembre 2026

Cette mise à jour **remplace les états de suivi antérieurs du 11 décembre** qui indiquaient que la PR #624 était encore ouverte.

La PR [Wiki Knowledge #624](https://github.com/JM-Brun/wiki-knowledge/pull/624) a été fusionnée dans `main` le 11 décembre 2026. Le concept `cluster-analysis-and-k-means` et ses quatre fiches sources canoniques sont présents dans `main`. Les cinq documents restent `draft` ; leur intégration n'établit pas encore la validation détaillée des claims et localisateurs. Le job transversal `Document ID reference audit` a échoué après la fusion sur l'inventaire des identifiants legacy ; le job matriciel a été ignoré. Ce résultat ne constitue ni une validation ni une réfutation scientifique du corpus clustering.

Le dossier reste un squelette, l'article n'est pas rédigé et le manifeste demeure `outline`. Le calcul construit sur `x=(0,1,2,8,9,10)` a été vérifié : affectations `{0,1,2}` et `{8,9,10}`, centroïdes 1 et 9, inertie intra-cluster 4.

## Audit documentaire — 14 décembre 2026

La présence du concept et des quatre fiches sources dans Wiki Knowledge `main` est confirmée. La matrice canonique de traçabilité [J22 — audit des affirmations et des localisateurs](https://github.com/JM-Brun/wiki-knowledge/blob/main/docs/research/j22-claim-source-audit-2026-12-14.md) a été créée et fusionnée par [Wiki Knowledge PR #634](https://github.com/JM-Brun/wiki-knowledge/pull/634). Elle relie les affirmations structurantes aux passages de Jain (2010), Arthur & Vassilvitskii (2007), Lloyd (1982) et de la documentation scikit-learn 1.9.1. Le concept et les sources restent toutefois `draft` ; l'existence de cette matrice ne vaut pas validation globale.

**Rectification de portée — Lloyd (1982).** La PR [Wiki Knowledge #630](https://github.com/JM-Brun/wiki-knowledge/pull/630) qualifie correctement le papier comme une étude de quantification scalaire sur un axe réel, dans le contexte du PCM. Les sections IV–VI (équations 14–20, pp. 131–133) établissent les représentants par moyenne conditionnelle, les cellules de plus proche représentant avec frontières aux milieux, puis une procédure alternée. Cette source constitue un contexte historique et mathématique unidimensionnel ; elle ne dérive pas directement le K-means multidimensionnel.

Les références multidimensionnelles sont Jain §2.3 et Arthur & Vassilvitskii §§1–2.1 ; la garantie k-means++ doit rester décrite comme une borne en espérance sur le potentiel après seeding, non comme une garantie d'optimalité globale pour chaque exécution. La documentation scikit-learn a été épinglée sur l'URL versionnée [1.9](https://scikit-learn.org/1.9/modules/clustering.html), qui identifie la version 1.9.1.

Le calcul didactique de l'itération reste correct ; il ne valide ni le choix de `k`, ni l'existence de groupes naturels. Aucun article n'est rédigé ; le manifeste reste `outline`.


### Localisateurs désormais vérifiés

La référence de Jain (2010) suffit à soutenir directement le K-means multidimensionnel ; l'ajout d'une nouvelle source vectorielle n'est donc pas nécessaire pour le noyau de J22 :
- §2, pp. 652–653 : cadrage du clustering, rôle de la représentation et de la similarité, diversité des formes/densités et caractère exploratoire ;
- §2.3, pp. 654–655 : objectif de somme des carrés en dimension $d$, difficulté NP-hard, étapes d'affectation au centre le plus proche et de recalcul des centres ;
- §2.4, p. 655 : dépendance au nombre $K$, à l'initialisation et à la métrique ; minima locaux et géométrie induite par la distance euclidienne ;
- §3.4, p. 658, Fig. 8 : un algorithme peut produire trois partitions sur des données sans regroupement naturel.

Arthur & Vassilvitskii (2007) : §1 et §2.1 pour la formulation multidimensionnelle, l'algorithme itératif et la décroissance de l'objectif ; §2.2 pour l'échantillonnage (D^2) ; §3, théorème 3.1, pour la garantie $E[\phi] \leq 8(\ln k+2)\phi_{OPT}$ sur le potentiel après initialisation. La garantie porte sur l'espérance de la phase de seeding, pas sur l'optimalité globale de chaque exécution.

Lloyd (1982) reste un appui historique de portée scalaire uniquement ; Jain §2.3 et Arthur & Vassilvitskii §1–§2.1 portent les affirmations multidimensionnelles.
