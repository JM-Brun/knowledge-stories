---
title: "Qu'est-ce qui a vraiment amélioré le modèle ?"
day: 20
calendar: "2026"
status: "skeleton"
readingTimeTarget: "10–15 min"
canonicalConcept: "experimental-design-and-effect-attribution — page canonique reviewed"
---

# Squelette éditorial — calendrier 2026

Ce document est un **dossier de conception évolutif**, pas un article destiné à être publié tel quel. Il sera progressivement enrichi, puis converti en article autonome dans `calendar/days/jour-XX.qmd`. Le récit et les concepts doivent avancer ensemble : l'histoire ouvre une enquête, l'explication construit une connaissance réutilisable.

## Contrat de rédaction

- Cible : 7 à 20 minutes de lecture réelle ; enrichir par un raisonnement ou fusionner si le noyau reste inférieur à 7 minutes, hiérarchiser ou scinder au-delà de 20 minutes sans perte d'information.
- Le concept canonique est la source de vérité ; ne pas recopier sa page. Les liens internes ci-dessous sont des repères de travail, jamais une dépendance du futur article public.
- Knowledge Stories reste généraliste. Les exemples principaux sont non-LLM ; tokenisation, embeddings, attention/QKV, Transformers et génération autorégressive restent dans LLM Lab.
- Ne pas inventer de source, de chiffre, de statut de concept ou de résultat. Vérifier chaque claim final contre les fiches canoniques et la matrice affirmation → source → localisateur ; ne pas dépasser la portée documentée des sources.
- La progression du calendrier est éditoriale : les connexions ne sont pas automatiquement des prérequis.
- Chaque article doit rester autonome et expliquer les hypothèses, notations, unités, limites et implications pratiques.

## État

- [x] Concept canonique `experimental-design-and-effect-attribution` et statut `reviewed` vérifiés dans Wiki Knowledge.
- [x] Les cinq sources canoniques sont présentes dans Wiki Knowledge, au statut `reviewed`, et reliées au concept ; leurs limites de preuve sont consignées.
- [x] Exemple factoriel 2×2 construit ; effets conditionnels et interaction calculés et vérifiés.
- [x] Angle distinctif formulé : une ablation mesure un effet conditionnel et peut masquer une interaction.
- [x] Premier brouillon autonome rédigé dans `calendar/days/jour-20.qmd` avec `draft: true`.
- [ ] Durée réelle, liens, rendu visuel et accessibilité vérifiés.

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

**Concept pivot :** `experimental-design-and-effect-attribution` — page canonique `reviewed` dans Wiki Knowledge, `wiki/concepts/conception-experimentale-et-attribution-des-effets.md`. La fiche générale couvre les facteurs, unités expérimentales, randomisation, réplication, blocage, effets principaux, interactions, ablations conditionnelles, budget, sélection et reproductibilité. Elle complète `experimental-validation-and-data-leakage` et `statistical-inference-and-uncertainty` sans les remplacer. `experimental-design-and-llm-evaluation` reste la spécialisation LLM ; J20 conserve le cadre généraliste.

**Notions à couvrir :** baseline, ablation, variable contrôlée, protocole, réplication, comparaison appariée, budget expérimental, interaction.

À compléter lors de la revue canonique :
- **Prérequis à rappeler :** identifier ceux qui sont réellement indispensables et les expliquer brièvement dans l'article.
- **Distinctions à rendre explicites :** préciser les confusions voisines qui changeraient le raisonnement.
- **Approfondissements à signaler seulement :** éviter de transformer l'article en chapitre encyclopédique.
- **Statut de la connaissance :** vérifier le contenu et le statut du concept dans Wiki Knowledge ; un concept draft n'est pas une référence validée.

Le futur article devra définir chaque notion centrale, expliquer son mécanisme, préciser ses hypothèses et limites, puis la faire travailler dans un exemple. Il ne doit pas simplement énumérer les concepts.

## 4. Expérience, démonstration ou preuve

**Dispositif pédagogique retenu :** un plan factoriel \(2\times2\) sur un pipeline tabulaire non-LLM. Le facteur A indique si un bloc de variables est retiré ou conservé ; le facteur B indique une régularisation faible ou forte. La métrique primaire est la log-loss de validation (plus faible = meilleure). Ce choix permet de montrer qu'un effet d'ablation dépend de la configuration dans laquelle il est mesuré.

**Tableau numérique construit pour expliquer l'interaction — ce ne sont pas des résultats empiriques :**

| Bloc de variables | Régularisation faible | Régularisation forte |
|---|---:|---:|
| Retiré | 0,42 | 0,40 |
| Conservé | 0,38 | 0,30 |

En log-loss, l'effet du bloc lorsqu'on utilise une régularisation faible vaut \(0,38-0,42=-0,04\). Avec une régularisation forte, il vaut \(0,30-0,40=-0,10\). L'interaction vaut donc \(-0,10-(-0,04)=-0,06\) : le gain associé au bloc n'est pas constant, il dépend du niveau de régularisation. Une ablation à facteur B fixé ne mesure que l'effet conditionnel à ce niveau ; elle ne permet pas de conclure à une contribution indépendante et universelle du bloc.

**Formule à introduire :** pour une réponse \(L_{ab}\) où \(a\) indique l'état du bloc et \(b\) le niveau de régularisation, l'interaction est
\[
I_{AB}=(L_{11}-L_{01})-(L_{10}-L_{00}).
\]
Préciser l'ordre des indices et le sens de la métrique avant tout calcul. Dans cet exemple construit, \(I_{AB}=-0,06\).

**Protocole réel à préparer séparément :** définir avant les essais la baseline, la métrique primaire, les contraintes, le protocole de validation et le budget de calcul. Utiliser les mêmes partitions et la même unité d'évaluation dans les quatre cellules ; conserver le même pipeline hors facteurs étudiés ; ajuster les prétraitements dans chaque fold ; documenter les graines, le nombre d'essais et le coût de calcul. Répéter les graines pour mesurer la variabilité algorithmique, sans les confondre avec des échantillons indépendants de la population. Le test final reste intact jusqu'au gel des choix.

**Table minimale à produire pour une expérience réelle :** configuration exacte ; différence par rapport à la baseline ; métrique et incertitude ; coût (temps ou ressources) ; protocole et graines ; conclusion autorisée. Si les résultats de validation servent à sélectionner les configurations, cette validation ne constitue pas une estimation indépendante finale.

**Matériel à préparer :**
- données ou paramètres explicitement documentés ;
- calculs reproductibles et vérifiés indépendamment ;
- représentation visuelle seulement si elle rend l'interaction plus intelligible ;
- légende, unités, texte alternatif et équivalent textuel pour toute figure.

**Résultat attendu :** le tableau construit illustre uniquement la logique d'interaction. Aucun résultat empirique n'est annoncé ; une expérience réelle reste à exécuter avant de tirer une conclusion sur un pipeline.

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

## 9. Sources canoniques intégrées et traçabilité

Les cinq sources sont des fiches canoniques au statut `reviewed`, reliées à `experimental-design-and-effect-attribution` dans Wiki Knowledge. Elles ont été intégrées par [PR #611](https://github.com/JM-Brun/wiki-knowledge/pull/611), fusionnée dans `main` (commit `2f0d88c`). Une matrice affirmation → source → localisateur est proposée dans [Wiki Knowledge PR #638](https://github.com/JM-Brun/wiki-knowledge/pull/638), actuellement en brouillon ; elle distingue notamment les ablations post-entraînement, la récupération après dommage et les sources de variation. Tant que cette PR n'est pas fusionnée, ne pas présenter cette matrice comme un document canonique de `main`. Utiliser les identifiants du registre. La PR #614 a ensuite proposé un doublon de concept sous un autre identifiant, fusionné uniquement dans une branche temporaire ; il est explicitement exclu du modèle J20. La PR #615 concerne l'ACP et n'est pas une source alternative de J20.

- **Montgomery (2021), *Design and Analysis of Experiments*, EMEA Edition, 10e éd.** Socle général : randomisation, réplication, blocs, plans factoriels et interactions. Ne fournit pas à lui seul un protocole propre aux pipelines ML.
- **Meyes et al. (2019), *Ablation Studies in Artificial Neural Networks*.** Exemple d'ablation d'unités et de filtres dans des réseaux déjà entraînés, puis de *recovery training* du réseau endommagé. Prépublication ; ne compare pas directement toutes les procédures possibles d'entraînement avec ou sans composant et ne constitue pas une règle universelle.
- **Lipton & Steinhardt (2018), *Troubling Trends in Machine Learning Scholarship*.** Critique l'attribution erronée des gains à la nouveauté architecturale lorsque les différences proviennent notamment du réglage des hyperparamètres. Essai méthodologique, pas démonstration expérimentale causale.
- **Bouthillier et al. (2021), *Accounting for Variance in Machine Learning Benchmarks*.** Analyse plusieurs sources de variance (échantillonnage, initialisation, augmentation, hyperparamètres) et les compromis de coût. Ses conclusions dépendent des protocoles et tâches étudiés.
- **Fostiropoulos & Itti (2023), *ABLATOR*.** Étudie l'exécution et l'analyse reproductibles d'essais d'ablation à grande échelle. Le cas d'étude ne définit pas un budget minimal universel.

**Articulation avec J15–J19 :** J15 fixe le protocole d'évaluation ; J16 contrôle les fuites ; J17–J18 caractérisent la performance et la qualité probabiliste ; J19 distingue les estimands de comparaison. J20 porte sur la construction du plan expérimental qui permet d'attribuer prudemment les différences observées aux modifications testées.

**Couverture du biais de sélection :** la fiche active `experimental-validation-and-data-leakage` traite déjà la sélection parmi plusieurs configurations et ses garde-fous ; `statistical-inference-and-uncertainty` distingue l'incertitude conditionnelle après sélection de l'évaluation de la procédure de sélection. Les références J19 sont maintenant intégrées à Wiki Knowledge. J20 expliquera seulement comment la réutilisation adaptative de la validation affecte l'interprétation d'une série d'ablations, sans redévelopper ces mécanismes.

**Décision de modélisation — intégration confirmée par Wiki Knowledge #611 :** la fiche générale a été créée sous l'identifiant canonique `experimental-design-and-effect-attribution` et son statut dans le registre est `reviewed`. Ne pas créer de second concept sous `experimental-design-and-model-improvement-attribution`. Le périmètre est la conception d'expériences comparatives sur des pipelines ML, l'identification des facteurs, la randomisation/blocage/réplication, les interactions, l'interprétation des ablations et l'attribution prudente des gains. Il ne s'agit pas d'un concept général de causalité ni d'un doublon de validation ou d'inférence.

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
| **Montgomery (2021), 10e éd.** | Fondement général de la stratégie expérimentale, des comparaisons contrôlées, randomisation, blocs, réplication, plans factoriels, interactions et confusion. La page éditeur confirme l'édition EMEA 10e, juillet 2021, ISBN 978-1-119-81695-9 ; le sommaire éditeur localise notamment les chapitres 2, 4–8 et 14. | Manuel général de plans d'expérience, pas protocole ML. La consultation du sommaire ne vaut pas lecture des chapitres : la fiche source est `reviewed`, mais son périmètre probant reste limité aux métadonnées éditeur et à la couverture générale identifiée ; ne pas lui attribuer des affirmations page par page sans consulter l'édition. |
| **Meyes et al. (2019)** | Études d'ablation d'unités simples et par paires dans deux réseaux ; les effets conjoints peuvent différer de la somme des effets isolés ; la récupération par réentraînement est étudiée. | Prépublication et étude ciblée sur les représentations/robustesse de réseaux ; ne définit pas un protocole universel de comparaison de pipelines. |
| **Lipton & Steinhardt (2018)** | Alerte méthodologique sur l'attribution des gains : des améliorations attribuées à l'architecture peuvent provenir du réglage d'hyperparamètres ou d'autres changements concomitants. | Essai critique, pas étude contrôlée mesurant la fréquence de ces erreurs ni théorème d'identification causale. |
| **Bouthillier et al. (2021)** | Modélise plusieurs sources de variation d'un benchmark ML : échantillonnage, augmentation, initialisation et choix d'hyperparamètres ; analyse les compromis entre qualité d'estimation et budget de calcul. | Résultats dépendants des protocoles et tâches étudiés. Le résultat de réduction de coût annoncé dans l'article ne constitue pas un facteur universel. |
| **Fostiropoulos & Itti (2023), ABLATOR** | Étudie l'exécution horizontale de nombreuses expériences, la persistance des configurations et artefacts, les erreurs de pipeline et la production d'analyses reproductibles ; étude de cas sur plusieurs facteurs et jeux tabulaires. | Outil et étude de cas, pas norme méthodologique universelle ni budget minimal requis. |

**Sources primaires consultées :** [Montgomery / Wiley](https://www.wiley.com/en-gb/Design%2Band%2BAnalysis%2Bof%2BExperiments%2C%2BEMEA%2BEdition%2C%2B10th%2BEdition-p-9781119816959), [Meyes et al.](https://arxiv.org/abs/1901.08644), [Lipton & Steinhardt](https://arxiv.org/abs/1807.03341), [Bouthillier et al. — MLSys](https://proceedings.mlsys.org/paper_files/paper/2021/hash/0184b0cd3cfb185989f858a1d9f5c1eb-Abstract.html), [Fostiropoulos & Itti — PMLR](https://proceedings.mlr.press/v224/fostiropoulos23a.html).

### Conséquence pour la rédaction

J20 doit faire découvrir qu'un gain après plusieurs changements ne permet pas d'identifier le facteur responsable. L'article expliquera comment passer d'une comparaison descriptive à un plan qui isole les facteurs, pourquoi les interactions rendent l'ablation un-facteur-à-la-fois insuffisante, et comment le budget expérimental contraint les conclusions. Il distinguera explicitement :

- **Ablation après entraînement** (neutraliser/retirer une partie d'un système déjà ajusté), **recovery training** (réentraîner le système endommagé) et **entraînement d'une variante sans composant** (comparer une autre procédure d'apprentissage) : trois opérations distinctes.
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



## 12. État documentaire et conditions de validation

- **Intégration canonique :** le concept `experimental-design-and-effect-attribution` et les cinq fiches sources sont intégrés dans Wiki Knowledge `main` depuis la PR #611 ; leur statut est `reviewed`.
- **Traçabilité :** la matrice J20 est intégrée dans Wiki Knowledge `main` par [PR #638](https://github.com/JM-Brun/wiki-knowledge/pull/638), fusionnée le 15 décembre 2026 (merge commit `7ab02991eb9e8c675010e7a02aaadd09e350d32`). Son frontmatter reste `status: draft` : la fusion garantit sa présence et sa traçabilité, pas sa promotion documentaire.
- **Article et aperçu :** l'article autonome existe dans `calendar/days/jour-20.qmd`, conserve `draft: true`, et le manifeste reste `outline`. La PR #600 a produit un aperçu isolé dont le HTML a été inspecté : 2 034 mots, 5 blocs display, 14 expressions inline, tableau structuré, ancres internes résolues et structure de page présente.
- **Contrôle mathématique :** le plan factoriel 2×2 et son interaction ont été recalculés indépendamment ; les signes et valeurs sont cohérents. Les limites des conclusions sont consignées dans l'issue #174.
- **Limites non levées :** pas de capture visuelle concluante desktop/mobile, pas de contrôle clavier/lecteur d'écran/contraste, pas de mesure chronométrée sur lecture humaine et pas de validation humaine finale.
- **Contrôle technique :** les échecs de jobs privés observés sur Wiki #634/#635 étaient antérieurs à l'intégration de la matrice #638 et n'ont pas exécuté les étapes. Ne pas les présenter comme validation de #638 ni comme échec de son contenu.

Les localisateurs détaillés restent dans Wiki Knowledge ; ce squelette ne duplique pas la matrice. L'article demeure non publiable jusqu'à la campagne finale #651.
