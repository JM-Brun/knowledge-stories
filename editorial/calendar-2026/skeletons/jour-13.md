---
title: "Apprendre en posant des questions"
day: 13
calendar: "2026"
status: "skeleton"
readingTimeTarget: "10–15 min"
canonicalConcept: "decision-trees — page canonique draft"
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

# Jour 13 — Apprendre en posant des questions

## 1. Promesse et question

**Question directrice :** Comment choisir un test qui sépare utilement les observations — et pourquoi le meilleur choix local ne garantit-il pas le meilleur arbre ?

Ici, « poser une question » désigne un test sur les variables d'une observation dans un arbre de décision. Il ne s'agit pas d'apprentissage actif, où l'algorithme sélectionne les observations dont il souhaite obtenir l'annotation.

**Objectif observable :** calculer le gain de Gini de deux séparations candidates, expliquer le choix glouton d’un arbre de classification et identifier ce que ce calcul ne garantit pas.

**Durée cible :** 10–15 minutes.

À la fin, le lecteur doit être capable de reformuler le problème, de suivre le raisonnement annoncé, d'en reconnaître les hypothèses et d'identifier au moins une limite. La vérification formelle de ces acquis relève d'un atelier séparé, pas de l'article du calendrier.

## 2. Situation d'entrée et fil narratif

**Scène d'ouverture :** Pour classer quelques observations, quelle première question sépare le mieux les groupes ?

**Tension à maintenir :** le choix d’une séparation paraît évident quand on regarde un seul nœud ; le calcul pondéré révèle pourquoi une feuille parfaitement pure ne suffit pas à juger une partition. Le récit doit conduire à ce calcul, puis à la limite du choix local.

**Déroulé narratif provisoire :** présenter un petit jeu binaire ; calculer l’impureté du nœud parent ; comparer deux splits en pondérant les enfants par leurs effectifs ; choisir le meilleur gain ; montrer que la procédure est gloutonne ; relier profondeur et surapprentissage sans développer tout le chapitre sur l’élagage.

**Question de relance :** pourquoi la présence d'un enfant pur ne suffit-elle pas à juger une partition ? Faire comparer le gain pondéré d'une branche pure très petite avec celui d'une séparation dont les deux enfants conservent davantage d'observations.

## 3. Carte de couverture conceptuelle

**Concept pivot :** arbres de décision (`decision-trees`) — page canonique draft. Le registre Wiki Knowledge confirme cet identifiant sémantique ; `arbres-de-decision` est le nom de fichier, pas l’identifiant canonique. Les concepts liés `gini-impurity-and-information-gain`, `cart-classification-and-regression-trees` et `binary-splits-and-binary-trees` sont également draft.

**Notions à couvrir :** partition récursive, nœud, feuille, impureté de Gini, entropie, profondeur, élagage.

À compléter lors de la revue canonique :
- **Prérequis à rappeler :** identifier ceux qui sont réellement indispensables et les expliquer brièvement dans l'article.
- **Distinctions à rendre explicites :** préciser les confusions voisines qui changeraient le raisonnement.
- **Approfondissements à signaler seulement :** éviter de transformer l'article en chapitre encyclopédique.
- **Statut de la connaissance :** vérifier le contenu et le statut du concept dans Wiki Knowledge ; un concept draft n'est pas une référence validée.

Le futur article devra définir chaque notion centrale, expliquer son mécanisme, préciser ses hypothèses et limites, puis la faire travailler dans un exemple. Il ne doit pas simplement énumérer les concepts.

## 4. Expérience, démonstration ou preuve

**Question expérimentale :** parmi deux séparations candidates, laquelle réduit le plus l'impureté du nœud parent ?

### Exemple calculé, entièrement vérifiable

Le nœud parent contient 10 observations : 6 de classe A et 4 de classe B. Son impureté de Gini est :

\[
G(P)=1-(0.6^2+0.4^2)=0.48.
\]

Comparer deux questions candidates.

**Split A :**
- enfant gauche : 4 A et 1 B, soit 5 observations ;
- enfant droit : 2 A et 3 B, soit 5 observations.

\[
G(L)=1-(0.8^2+0.2^2)=0.32,\qquad
G(R)=1-(0.4^2+0.6^2)=0.48.
\]

Impureté pondérée des enfants : \(0.5(0.32)+0.5(0.48)=0.40\). Gain : \(0.48-0.40=0.08\).

**Split B :**
- enfant gauche : 5 A et 0 B ;
- enfant droit : 1 A et 4 B.

\[
G(L)=0,\qquad G(R)=1-(0.2^2+0.8^2)=0.32.
\]

Impureté pondérée : \(0.5(0)+0.5(0.32)=0.16\). Gain : \(0.48-0.16=0.32\).

Sur cet échantillon et selon le critère Gini, le split B est préférable. Le poids des enfants est essentiel : on ne compare pas seulement la pureté maximale obtenue dans une branche.

**Split C — enfant pur mais gain plus faible :** un enfant contient 1 A et 0 B ; l'autre 5 A et 4 B. Le premier est pur, mais le second contient neuf observations et son impureté vaut \(40/81\). L'impureté pondérée est \((1/10)\times0+(9/10)\times(40/81)=4/9\approx0.4444\), soit un gain de \(0.48-0.4444\approx0.0356\), inférieur au gain du split A (0.08). Le point pédagogique est donc la pondération de toute la partition, pas une prétendue supériorité générale des partitions qui amélioreraient chaque enfant.

### Formalisation générale

Pour un parent \(P\) et ses enfants \(C_j\), le gain d'impureté est :

\[
\Delta I=I(P)-\sum_j\frac{n_j}{n_P}I(C_j).
\]

En classification, Gini et entropie de Shannon sont deux critères possibles. Ils ne sont ni des métriques de performance sur test, ni des probabilités que le modèle soit faux. Le futur article peut privilégier Gini pour garder un calcul central ; l'entropie sera un contraste bref, sans refaire le cours de Shannon.

### Ce que le calcul ne prouve pas

- Il compare les candidats au nœud courant, sur les observations disponibles.
- Un algorithme glouton choisit le meilleur split local puis poursuit dans les enfants ; il ne recherche pas l'arbre globalement optimal.
- Un gain d'impureté élevé sur l'entraînement ne garantit pas une meilleure performance hors échantillon.
- La profondeur, le nombre de feuilles et les contraintes de croissance contrôlent la complexité ; les détails du post-élagage restent un renvoi vers la fiche dédiée.

**Reproductibilité :** les valeurs ci-dessus sont des calculs exacts à partir des effectifs indiqués. Pas de simulation ni de dépendance logicielle nécessaire. Une implémentation scikit-learn peut illustrer le vocabulaire, mais ne doit pas remplacer le calcul manuel ni servir de preuve de la propriété générale.

### Visuel utile

Un schéma unique montrant le parent et les deux partitions candidates, avec effectifs et impuretés pondérées. Il doit rendre visible pourquoi la pondération par effectif compte. Éviter un diagramme d'arbre décoratif qui n'ajoute rien au calcul.

## 5. Angle distinctif — contribution de cette journée

**Piège central à désamorcer :** Un split localement optimal ne garantit pas un arbre globalement optimal ; importance de variable n'est pas causalité.

**Question éditoriale à résoudre avant rédaction :**
1. Comment les ressources de référence expliquent-elles généralement le sujet ?
2. Quelle hypothèse implicite, confusion, limite ou conséquence reste peu visible ?
3. Qu'apporte précisément cette enquête au lecteur ?
4. Quel exemple ou dispositif lui permet de découvrir cet apport ?
5. Quelle question de transfert permet de vérifier qu'il l'a compris ?

L'apport peut être une reconstruction pédagogique, une démonstration, un contre-exemple ou une connexion rigoureuse. Ne pas fabriquer une originalité scientifique.

## 6. Transfert vers la pratique

Règles interprétables, systèmes de décision et ensembles d'arbres.

Le texte final devra expliciter une situation de travail, l'erreur plausible, la méthode ou le diagnostic pertinent, la conséquence sur l'analyse ou la décision, puis une limite de validité. Le transfert ne doit pas être une simple liste d'applications.

## 7. Vérification des acquis — atelier séparé

L'article du calendrier reste narratif et explicatif ; il ne contient pas d'exercices ni de correction. Un atelier distinct pourra demander de calculer le gain de Gini de deux partitions, de justifier le choix local, puis d'expliquer pourquoi ce choix ne suffit pas à conclure que l'arbre obtenu est optimal ou généralisera. La correction devra détailler la pondération par effectif et distinguer critère local, optimum global et performance hors échantillon.

## 8. Connexions

J11–J12 (régularisation, complexité et généralisation), J14 (boosting : réutilisation d’arbres comme apprenants de base), J06 (causalité : une règle prédictive n’est pas un effet causal). J05 et la série Entropie fournissent les notions informationnelles ; ne pas y recopier leurs développements.

Ces renvois servent à comparer ou prolonger des idées. Ils ne doivent pas devenir des prérequis cachés ; l'article reste compréhensible sans ouvrir les autres journées.

## 9. Sources à vérifier

### État documentaire vérifié — 10 décembre 2026

Le concept canonique `decision-trees` et les concepts liés Gini et CART sont toujours au statut `draft`. La fiche source `src-breiman-classification-regression-trees` est également `draft` et précise que la monographie de 1984 n'a pas été consultée en texte intégral : ses pages et sections sont des localisateurs bibliographiques tirés de la table des matières, non une vérification directe des arguments du livre.

La page canonique `gini-impurity-and-information-gain` contient déjà une vérification de la formule et du gain pondéré contre la documentation officielle scikit-learn, §1.10.7.1 (« Classification criteria ») et §1.10.7 (« Mathematical formulation »). Cette documentation a été directement consultée et constitue la source technique directement vérifiée pour les formules mobilisées ici.

### Références et portée

- **Breiman, Friedman, Olshen & Stone (1984), *Classification and Regression Trees*.** Référence fondatrice pour CART. La fiche source indique les localisateurs bibliographiques : construction du classifieur, §2.3 p. 23 et §2.4 p. 27 ; règles de split, chapitre 4 p. 93. Ces localisateurs viennent de la table des matières : ne pas les présenter comme une lecture directe du texte intégral. DOI de l'édition électronique : https://doi.org/10.1201/9781315139470.
- **Documentation officielle [scikit-learn — Decision Trees](https://scikit-learn.org/stable/modules/tree.html).** Source technique directement consultée pour les critères de classification (§1.10.7.1), la formulation mathématique du split (§1.10.7), la pondération par effectif et les limites de l'implémentation. Elle décrit scikit-learn ; elle ne doit pas être présentée comme une définition universelle de toutes les variantes d'arbres.
- **Wiki Knowledge — [Impureté de Gini et gain d'information](https://github.com/JM-Brun/wiki-knowledge/blob/main/wiki/concepts/impurete-gini-et-gain-d-information.md).** Fiche canonique `draft`, utilisée pour vérifier les calculs de l'exemple (parent 6/4 ; gains 0,08 et 0,32) et distinguer impureté, erreur de classification et accuracy. Elle n'est pas une source indépendante : ses preuves doivent rester reliées à la documentation et aux références qu'elle cite.

Distinguer arbre de décision (famille de modèles), CART (procédure particulière de partitionnement binaire), Gini/entropie (critères), et élagage (contrôle de complexité). Le gain local calculé dans l'exemple ne démontre ni l'optimalité globale de l'arbre ni sa généralisation.

Ne pas prétendre avoir vérifié directement le texte intégral de Breiman et al. (1984). Ne pas publier de lien vers un espace privé.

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
- [ ] L’identifiant canonique `decision-trees` et le statut `draft` sont vérifiés ; les concepts voisins draft sont signalés sans être présentés comme validés.
- [ ] Les deux gains de Gini et leur pondération sont recalculés indépendamment ; les affirmations sur la recherche gloutonne et la généralisation sont sourcées.
- [ ] Le piège conceptuel est désamorcé avec un contre-exemple ou une explication.
- [ ] Le transfert distingue lisibilité des règles, stabilité de l’arbre et validité prédictive ; aucune interprétation causale n’est inférée.
- [ ] La correction des exercices teste l'objectif annoncé.
- [ ] La durée est comprise entre 7 et 20 minutes sans remplissage.
- [ ] Le contenu est autonome, sourcé, accessible et sans dépendance à un dépôt privé.
