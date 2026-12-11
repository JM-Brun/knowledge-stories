---
title: "Qu'est-ce qui a vraiment amélioré le modèle ?"
day: 20
calendar: "2026"
status: "skeleton"
readingTimeTarget: "10–15 min"
canonicalConcept: "À déterminer après revue de couverture documentaire ; ne pas créer de doublon avec les concepts de validation et d’inférence existants"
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
- [x] Références identifiées et notes brutes présentes dans Wiki Knowledge ; ingestion et audit encore en attente.
- [ ] Exemple, calcul ou expérience spécifiés et contrôlés.
- [ ] Angle distinctif et contribution pédagogique formulés.
- [ ] Article rédigé, durée mesurée, liens et accessibilité vérifiés.

---

# Jour 20 — Qu'est-ce qui a vraiment amélioré le modèle ?

## 1. Promesse et question

**Question directrice :** Comment attribuer un gain à une modification précise lorsque plusieurs éléments du pipeline changent ?

**Objectif observable :** Concevoir une comparaison qui isole l'effet d'une modification et identifier les limites d'une ablation.

**Durée cible :** 10–15 minutes.

À la fin, le lecteur doit être capable de distinguer une comparaison descriptive d'une expérience contrôlée, de proposer un plan minimal pour isoler un effet et d'expliquer pourquoi une ablation isolée ne suffit pas toujours à attribuer un gain. La vérification opérationnelle de ces acquis relève d'un atelier séparé.

## 2. Situation d'entrée et fil narratif

**Scène d'ouverture :** Une nouvelle version gagne deux points après cinq changements simultanés. Lequel a produit le gain ?

**Tension à maintenir :** faire évoluer une question concrète vers une explication conceptuelle. Ne pas commencer par une définition encyclopédique. Le récit doit apporter une situation, une décision ou une surprise ; il ne remplace pas l'explication.

**Déroulé narratif provisoire :** constater un gain après plusieurs changements ; formuler les explications concurrentes ; définir une baseline et une métrique primaire ; isoler les modifications ; examiner les interactions ; comparer les coûts et la robustesse avant de conclure.

**Question de relance :** quelle observation ou quel calcul pourrait faire changer l'intuition initiale du lecteur ?

## 3. Carte de couverture conceptuelle

**Concept pivot :** à déterminer après revue de couverture dans Wiki Knowledge. Les concepts actifs `experimental-validation-and-data-leakage` et `statistical-inference-and-uncertainty` couvrent déjà le protocole de validation, le biais de sélection et l'incertitude après sélection. Le concept `experimental-design-and-llm-evaluation` est spécifique aux LLM : il ne doit pas être recyclé comme concept canonique d'un article généraliste. J20 ne justifiera une nouvelle fiche que si la conception expérimentale générale et l'attribution des effets constituent un noyau de connaissance distinct, insuffisamment couvert par les fiches existantes.

**Notions à couvrir :** baseline, ablation, variable contrôlée, protocole, réplication, comparaison appariée, budget expérimental, interaction.

À compléter lors de la revue canonique :
- **Prérequis à rappeler :** identifier ceux qui sont réellement indispensables et les expliquer brièvement dans l'article.
- **Distinctions à rendre explicites :** préciser les confusions voisines qui changeraient le raisonnement.
- **Approfondissements à signaler seulement :** éviter de transformer l'article en chapitre encyclopédique.
- **Statut de la connaissance :** vérifier le contenu et le statut du concept dans Wiki Knowledge ; un concept draft n'est pas une référence validée.

Le futur article devra définir chaque notion centrale, expliquer son mécanisme, préciser ses hypothèses et limites, puis la faire travailler dans un exemple. Il ne doit pas simplement énumérer les concepts.

## 4. Expérience, démonstration ou preuve

**Dispositif proposé :** prendre un pipeline tabulaire non-LLM avec une baseline figée et trois modifications candidates (par exemple une transformation, une famille de variables et une étape de régularisation). Définir avant les essais la métrique primaire, les contraintes, le protocole de validation et le budget de calcul. Comparer les modifications isolées, puis un plan factoriel réduit permettant d'observer au moins une interaction plausible.

**Table minimale à produire :** configuration exacte ; différence par rapport à la baseline ; métrique et incertitude ; coût (temps ou ressources) ; protocole et graines ; conclusion autorisée.

**Contrôles :** mêmes partitions et même unité d'évaluation ; mêmes règles de prétraitement ; budget et nombre d'essais documentés ; graines multiples si la stochasticité est une source de variation pertinente. Le test final reste intact jusqu'au gel des choix. Si la sélection utilise les résultats de validation, ne pas présenter cette validation comme une estimation indépendante finale.

**Matériel à préparer :**
- données ou paramètres explicitement documentés ;
- calculs reproductibles et vérifiés indépendamment ;
- représentation visuelle seulement si elle rend un mécanisme ou un contraste plus intelligible ;
- légende, unités, texte alternatif et équivalent textuel pour toute figure.

**Résultat attendu :** à préciser après exécution. Ne pas annoncer un résultat avant de l'avoir calculé ou observé.

## 5. Angle distinctif — contribution de cette journée

**Piège central à désamorcer :** retirer un composant et observer une baisse ne mesure pas nécessairement sa contribution indépendante. Le résultat dépend de la baseline, des composants restants, de l'ordre des modifications, du budget d'optimisation et des interactions. Une ablation est une comparaison conditionnelle à une configuration ; elle ne prouve pas automatiquement un effet causal généralisable.

**Distinctions structurantes :**
- **Ablation** : retirer ou neutraliser un composant dans une configuration donnée.
- **Comparaison contrôlée** : ne faire varier qu'un facteur tout en maintenant les autres conditions comparables.
- **Plan factoriel** : faire varier plusieurs facteurs selon un plan qui permet d'estimer leurs effets et certaines interactions.
- **Réplication** : répéter l'expérience pour caractériser la variabilité pertinente ; répéter les graines ne remplace pas plusieurs échantillons indépendants.
- **Attribution** : conclure seulement sur l'effet identifié par le plan expérimental et sa population cible.

**Question éditoriale à résoudre avant rédaction :**
1. Comment les ressources de référence expliquent-elles généralement le sujet ?
2. Quelle hypothèse implicite, confusion, limite ou conséquence reste peu visible ?
3. Qu'apporte précisément cette enquête au lecteur ?
4. Quel exemple ou dispositif lui permet de découvrir cet apport ?
5. Quelle question de transfert permet de vérifier qu'il l'a compris ?

L'apport peut être une reconstruction pédagogique, une démonstration, un contre-exemple ou une connexion rigoureuse. Ne pas fabriquer une originalité scientifique.

## 6. Transfert vers la pratique

Recherche appliquée, comparaison de traitements, optimisation de procédés et expérimentation produit.

Le texte final devra expliciter une situation de travail, l'erreur plausible, la méthode ou le diagnostic pertinent, la conséquence sur l'analyse ou la décision, puis une limite de validité. Le transfert ne doit pas être une simple liste d'applications.

## 7. Vérification des acquis — atelier séparé

L'article du calendrier ne contient pas d'exercices. Un atelier distinct pourra présenter un pipeline modifié en plusieurs endroits et demander au lecteur de construire un plan d'expériences qui distingue effets principaux, interactions et coût. La correction devra expliciter ce que le plan permet d'identifier et ce qu'il laisse indéterminé.

## 8. Connexions

J15–J16 (validité), J19 (incertitude), J21–J24 (analyse et décision).

Ces renvois servent à comparer ou prolonger des idées. Ils ne doivent pas devenir des prérequis cachés ; l'article reste compréhensible sans ouvrir les autres journées.

## 9. Sources identifiées — ingestion en attente

Les cinq références suivantes ont été documentées sous forme de notes brutes dans la PR Wiki Knowledge [#593](https://github.com/JM-Brun/wiki-knowledge/pull/593), fusionnée dans `main` le 9 décembre 2026. Elles sont présentes dans le dépôt, mais ne sont pas encore ingérées ni auditées ; elles ne constituent donc pas encore des sources canoniques validées.

- **Montgomery (2021), *Design and Analysis of Experiments*, 10e éd.** Socle général : randomisation, réplication, blocs, plans factoriels et interactions. Ne fournit pas à lui seul un protocole propre aux pipelines ML.
- **Meyes et al. (2019), *Ablation Studies in Artificial Neural Networks*.** Exemple d'ablation comme sonde de représentations et de robustesse des réseaux. Prépublication ; ne constitue pas une règle universelle de comparaison équitable.
- **Lipton & Steinhardt (2018), *Troubling Trends in Machine Learning Scholarship*.** Critique l'attribution erronée des gains à la nouveauté architecturale lorsque les différences proviennent notamment du réglage des hyperparamètres. Essai méthodologique, pas démonstration expérimentale causale.
- **Bouthillier et al. (2021), *Accounting for Variance in Machine Learning Benchmarks*.** Analyse plusieurs sources de variance (échantillonnage, initialisation, augmentation, hyperparamètres) et les compromis de coût. Ses conclusions dépendent des protocoles et tâches étudiés.
- **Fostiropoulos & Itti (2023), *ABLATOR*.** Étudie l'exécution et l'analyse reproductibles d'essais d'ablation à grande échelle. Le cas d'étude ne définit pas un budget minimal universel.

**Articulation avec J15–J19 :** J15 fixe le protocole d'évaluation ; J16 contrôle les fuites ; J17–J18 caractérisent la performance et la qualité probabiliste ; J19 distingue les estimands de comparaison. J20 porte sur la construction du plan expérimental qui permet d'attribuer prudemment les différences observées aux modifications testées.

**Couverture du biais de sélection :** pas de nouvelle source dédiée à ajouter à ce stade. La fiche active `experimental-validation-and-data-leakage` traite déjà la sélection parmi plusieurs configurations et les garde-fous (validation imbriquée, test indépendant) ; `statistical-inference-and-uncertainty` distingue l'incertitude conditionnelle après sélection de l'évaluation de la procédure de sélection. Ces fiches devront être vérifiées à nouveau après l'ingestion des références de J19. J20 expliquera seulement comment la réutilisation adaptative de la validation affecte l'interprétation d'une série d'ablations, sans redévelopper ces mécanismes. 

**Décision de modélisation après revue de couverture — 10 décembre 2026 :** créer une fiche générale distincte, proposée sous l'identifiant sémantique `experimental-design-and-model-improvement-attribution`, au statut initial `draft`. Le périmètre est la conception d'expériences comparatives sur des pipelines ML, l'identification des facteurs, la randomisation/blocage/réplication, les interactions, l'interprétation des ablations et l'attribution prudente des gains. Il ne s'agit pas de créer un concept général de causalité ni de dupliquer la validation ou l'inférence. La création effective de la fiche et des sources canoniques reste conditionnée à leur ingestion et à la validation du registre.

### Matrice de couverture

| Fiche existante | Ce qu'elle couvre déjà | Ce qu'elle ne couvre pas pour J20 |
|---|---|---|
| `experimental-validation-and-data-leakage` (active) | Rôles train/validation/test, choix du split selon l'unité et le déploiement, fuites, sélection d'hyperparamètres, validation imbriquée et test verrouillé. | Concevoir une intervention comparative, organiser les facteurs, contrôler les conditions, estimer des effets principaux et interactions, ou interpréter une ablation. |
| `statistical-inference-and-uncertainty` (active) | Estimand, unité indépendante, incertitude d'échantillonnage, comparaison appariée, bootstrap, variabilité d'entraînement et biais de sélection. | Définir le plan qui rend les facteurs identifiables, organiser randomisation/blocage/réplication, et distinguer ablation simple et plan factoriel. |
| `conception-experimentale-et-evaluation-llm` (active) | Baselines, ablations, métriques, reproductibilité et traçabilité dans l'évaluation des LLM. | Généralisation au ML tabulaire, aux pipelines de données et aux systèmes non-LLM ; le périmètre est explicitement LLM. |

**Conclusion :** les deux fiches générales existantes sont des prérequis complémentaires (validité du protocole et inférence), pas une couverture du design expérimental. La fiche LLM ne doit pas être recyclée comme source de vérité généraliste. Le noyau propre à J20 — plan de facteurs, contrôles, interactions, ablations et attribution — justifie une fiche générale dédiée.

### Revue des cinq sources et rôle retenu

| Source | Apport exploitable | Limite à conserver |
|---|---|---|
| **Montgomery (2021), 10e éd.** | Fondement général de la stratégie expérimentale, des comparaisons contrôlées, randomisation, blocs, réplication, plans factoriels, interactions et confusion. La page éditeur confirme l'édition EMEA 10e, juillet 2021, ISBN 978-1-119-81695-9 ; le sommaire éditeur localise notamment les chapitres 2, 4–8 et 14. | Manuel général de plans d'expérience, pas protocole ML. La consultation du sommaire ne vaut pas lecture des chapitres : la fiche source restera draft jusqu'à vérification des localisateurs dans le livre. |
| **Meyes et al. (2019)** | Études d'ablation d'unités simples et par paires dans deux réseaux ; les effets conjoints peuvent différer de la somme des effets isolés ; la récupération par réentraînement est étudiée. | Prépublication et étude ciblée sur les représentations/robustesse de réseaux ; ne définit pas un protocole universel de comparaison de pipelines. |
| **Lipton & Steinhardt (2018)** | Alerte méthodologique sur l'attribution des gains : des améliorations attribuées à l'architecture peuvent provenir du réglage d'hyperparamètres ou d'autres changements concomitants. | Essai critique, pas étude contrôlée mesurant la fréquence de ces erreurs ni théorème d'identification causale. |
| **Bouthillier et al. (2021)** | Modélise plusieurs sources de variation d'un benchmark ML : échantillonnage, augmentation, initialisation et choix d'hyperparamètres ; analyse les compromis entre qualité d'estimation et budget de calcul. | Résultats dépendants des protocoles et tâches étudiés. Le résultat de réduction de coût annoncé dans l'article ne constitue pas un facteur universel. |
| **Fostiropoulos & Itti (2023), ABLATOR** | Étudie l'exécution horizontale de nombreuses expériences, la persistance des configurations et artefacts, les erreurs de pipeline et la production d'analyses reproductibles ; étude de cas sur plusieurs facteurs et jeux tabulaires. | Outil et étude de cas, pas norme méthodologique universelle ni budget minimal requis. |

**Sources primaires consultées :** [Montgomery / Wiley](https://www.wiley.com/en-gb/Design%2Band%2BAnalysis%2Bof%2BExperiments%2C%2BEMEA%2BEdition%2C%2B10th%2BEdition-p-9781119816959), [Meyes et al.](https://arxiv.org/abs/1901.08644), [Lipton & Steinhardt](https://arxiv.org/abs/1807.03341), [Bouthillier et al. — MLSys](https://proceedings.mlsys.org/paper_files/paper/2021/hash/0184b0cd3cfb185989f858a1d9f5c1eb-Abstract.html), [Fostiropoulos & Itti — PMLR](https://proceedings.mlr.press/v224/fostiropoulos23a.html).

### Conséquence pour la rédaction

J20 doit faire découvrir qu'un gain après plusieurs changements ne permet pas d'identifier le facteur responsable. L'article expliquera comment passer d'une comparaison descriptive à un plan qui isole les facteurs, pourquoi les interactions rendent l'ablation un-facteur-à-la-fois insuffisante, et comment le budget expérimental contraint les conclusions. Il distinguera explicitement :

- **Ablation après entraînement** (neutraliser/retirer une partie d'un système déjà ajusté) et **retrait avant réentraînement** (modifier la procédure d'apprentissage) : les questions ne sont pas les mêmes.
- **Effet principal** et **interaction** : l'effet d'un composant peut dépendre des autres composants présents.
- **Réplication d'entraînement** et **rééchantillonnage du test** : les sources de variation et les estimands diffèrent.
- **Attribution descriptive** et **interprétation causale** : une différence n'identifie un effet que sous un plan et des hypothèses explicités.
- **Budget de calcul** et **force de la conclusion** : une expérience plus petite peut être utile, mais elle ne doit pas masquer les facteurs non explorés.

Aucun chiffre de performance ni résultat d'ablation ne sera inventé. L'expérience illustratrice devra être un plan construit et reproductible, ou un résultat extrait précisément d'une étude source ; elle ne devra pas simuler une étude empirique réelle.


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
- [ ] L'atelier séparé, s'il est créé, teste l'objectif annoncé.
- [ ] La durée est comprise entre 7 et 20 minutes sans remplissage.
- [ ] Le contenu est autonome, sourcé, accessible et sans dépendance à un dépôt privé.


## 12. Canonisation documentaire proposée — 11 décembre 2026

La création du concept général `experimental-design-and-model-improvement-attribution` et les cinq fiches canoniques associées sont proposées dans [Wiki Knowledge PR #614](https://github.com/JM-Brun/wiki-knowledge/pull/614), empilée sur [PR #612](https://github.com/JM-Brun/wiki-knowledge/pull/612) pour les sources J19. Les cinq notes brutes reçoivent des identités sémantiques `src-*` afin que la synchronisation ne crée pas de doublons. Le registre projeté passe à 291 documents, 72 concepts et 164 sources sur la branche empilée.

Les fiches et le concept restent au statut `draft`. Les métadonnées et les périmètres ont été confrontés aux pages Wiley, arXiv, MLSys et PMLR ; les localisateurs précis, l'audit des claims et la validation de la parité du registre restent à faire. PR #614 ne doit pas être fusionnée avant #612, puis validation combinée par `wk-sync --registry-only` et `wk-validate`. Aucun article J20 n'est encore rédigé.
