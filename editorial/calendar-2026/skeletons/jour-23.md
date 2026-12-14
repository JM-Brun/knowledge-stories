---
title: "Pourquoi prévoir une série temporelle n'est pas prédire des lignes au hasard ?"
day: 23
calendar: "2026"
status: "skeleton"
readingTimeTarget: "10–15 min"
canonicalConcept: "time-series-forecasting-and-chronological-validation — page canonique draft"
---

# Squelette éditorial — calendrier 2026

Ce document est un **dossier de conception évolutif**, pas un article destiné à être publié tel quel. Il sera progressivement enrichi, puis converti en article autonome dans `calendar/days/jour-XX.qmd`. Le récit et les concepts doivent avancer ensemble : l'histoire ouvre une enquête, l'explication construit une connaissance réutilisable.

## Contrat de rédaction

- Cible : 10 à 15 minutes de lecture réelle ; plage acceptable de 7 à 20 minutes. Enrichir par un raisonnement ou fusionner si le noyau reste inférieur à 7 minutes, hiérarchiser ou scinder au-delà de 20 minutes sans perte d'information.
- Le concept canonique est la source de vérité ; ne pas recopier sa page. Les liens internes ci-dessous sont des repères de travail, jamais une dépendance du futur article public.
- Knowledge Stories reste généraliste. Les exemples principaux sont non-LLM ; tokenisation, embeddings, attention/QKV, Transformers et génération autorégressive restent dans LLM Lab.
- Ne pas inventer de source, de chiffre, de statut de concept ou de résultat. La matrice affirmation → source → localisateur est intégrée dans Wiki Knowledge ; vérifier chaque claim final contre cette matrice et ne pas dépasser les hypothèses documentées.
- La progression du calendrier est éditoriale : les connexions ne sont pas automatiquement des prérequis.
- Chaque article doit rester autonome et expliquer les hypothèses, notations, unités, limites et implications pratiques.

## État

- [x] Concept canonique `time-series-forecasting-and-chronological-validation` présent dans Wiki Knowledge `main` ; statut `draft`.
- [x] Quatre fiches sources canoniques présentes dans Wiki Knowledge `main` ; statuts `draft`. L'audit de traçabilité et la révision du périmètre conceptuel ont été intégrés dans Wiki Knowledge main par les PR #625, #626 et #627 ; le concept et les quatre sources restent draft.
- [x] Exemple naïf à un pas et calcul de MAE spécifiés puis vérifiés indépendamment.
- [x] Angle distinctif formulé et comparé aux rôles et limites des quatre références retenues.
- [x] Premier brouillon rendu en aperçu Quarto isolé dans [Knowledge Stories PR #626](https://github.com/JM-Brun/knowledge-stories/pull/626) ; le build Quarto et les contrôles qualité CI ont réussi, le déploiement a été ignoré. Le contrôle automatisé confirme 4 blocs mathématiques, 5 expressions intégrées, un titre principal, aucune ancre dupliquée et aucune image sans texte alternatif. La revue claim par claim, les liens, l'accessibilité approfondie et la revue visuelle restent à effectuer.

---

# Jour 23 — Pourquoi prévoir une série temporelle n'est pas prédire des lignes au hasard ?

## 1. Promesse et question

**Question directrice :** Quelles informations sont disponibles à la date de prévision, et pourquoi l'ordre temporel change-t-il le protocole d'analyse ?

**Objectif observable :** Construire une baseline naïve, définir origine et horizon, puis choisir un protocole d'évaluation qui respecte l'information disponible à chaque date de prévision.

**Durée cible :** 10–15 minutes.

À la fin, le lecteur doit pouvoir établir une baseline naïve, construire une évaluation chronologique adaptée à un horizon donné et expliquer ce qui est — ou non — disponible à chaque origine de prévision.

## 2. Situation d'entrée et fil narratif

**Scène d'ouverture :** Prévoir la demande de demain à partir d'observations quotidiennes semble être une régression ordinaire. Pourquoi un split aléatoire peut-il évaluer autre chose que la prévision du lendemain ?

**Tension à maintenir :** faire évoluer une question concrète vers une explication conceptuelle. Ne pas commencer par une définition encyclopédique. Le récit doit apporter une situation, une décision ou une surprise ; il ne remplace pas l'explication.

**Déroulé narratif provisoire :** Visualiser la série ; identifier motifs ; établir baseline ; construire retards ; découper chronologiquement ; évaluer par horizon.

**Question de relance :** quelle observation ou quel calcul pourrait faire changer l'intuition initiale du lecteur ?

## 3. Carte de couverture conceptuelle

**Concept pivot :** `time-series-forecasting-and-chronological-validation`, présent dans Wiki Knowledge `main` au statut `draft`. Il formalise l'origine, l'horizon, la disponibilité des covariables, les fenêtres d'entraînement et la politique de mise à jour. Il complète `experimental-validation-and-data-leakage` et `statistical-inference-and-uncertainty` sans les remplacer.

**Notions à couvrir :** index temporel et fréquence, origine de prévision, horizon \\(h\\), baseline naïve et saisonnière naïve, origine fixe ou glissante, fenêtre d'entraînement croissante ou glissante, politique de mise à jour, disponibilité des variables et évaluation à origine glissante. La tendance, la saisonnalité et l'autocorrélation ne sont pas développées dans cet article : elles relèvent d'une journée dédiée à l'analyse des séries.

**Distinctions structurantes :** prédire une valeur future à une origine donnée n'est pas interpoler une valeur manquante au milieu d'une série ; un split chronologique n'est pas un protocole complet sans horizon, politique de mise à jour et disponibilité des covariables ; la stationnarité et ses tests sont hors du périmètre de cet article : ils nécessitent une fiche dédiée et ne doivent pas être réduits à une lecture visuelle de la tendance.

À compléter lors de la revue scientifique finale (la matrice de traçabilité est intégrée, mais la validation globale du concept et des fiches reste ouverte) :
- **Prérequis à rappeler :** identifier ceux qui sont réellement indispensables et les expliquer brièvement dans l'article.
- **Distinctions à rendre explicites :** préciser les confusions voisines qui changeraient le raisonnement.
- **Approfondissements à signaler seulement :** éviter de transformer l'article en chapitre encyclopédique.
- **Statut de la connaissance :** vérifier le contenu et le statut du concept dans Wiki Knowledge ; un concept draft n'est pas une référence validée.

Le futur article devra définir chaque notion centrale, expliquer son mécanisme, préciser ses hypothèses et limites, puis la faire travailler dans un exemple. Il ne doit pas simplement énumérer les concepts.

## 4. Expérience, démonstration ou preuve

**Dispositif proposé :** partir d'une série synthétique courte, construire une baseline naïve à un pas, puis comparer une origine fixe et des origines glissantes. Pour chaque prévision, écrire explicitement l'information disponible à l'origine. Un split aléatoire peut mélanger passé et futur ; l'analyse doit expliquer ce que cette évaluation mesure et dans quelles hypothèses elle peut néanmoins être valide.

**Exemple calculable proposé (données construites) :** série \(y=(10,12,11,13,14,16,15,17,18,20,19,21)\). Après les huit premières observations, produire des prévisions naïves à un pas : \(\hat y_{t+1|t}=y_t\). En avançant l'origine après chaque nouvelle observation, les prévisions des quatre dernières valeurs sont \((17,18,20,19)\), pour des observations \((18,20,19,21)\). Les erreurs absolues sont \((1,2,1,2)\), donc la MAE vaut \(1,5\). Ce résultat décrit cette baseline et cette séquence seulement ; il ne démontre pas qu'elle surpasse un autre modèle.

**Distinction de protocole à illustrer :** en prévision à origine fixe, les observations du bloc test ne deviennent pas disponibles pour réviser les prévisions suivantes ; en évaluation rolling-origin à un pas, la dernière observation réelle peut être intégrée avant l'émission de la prévision suivante, si c'est bien le fonctionnement opérationnel visé.

**Matériel à préparer :**
- données ou paramètres explicitement documentés ;
- calculs reproductibles et vérifiés indépendamment ;
- représentation visuelle seulement si elle rend un mécanisme ou un contraste plus intelligible ;
- légende, unités, texte alternatif et équivalent textuel pour toute figure.

**Résultat attendu :** à préciser après exécution. Ne pas annoncer un résultat avant de l'avoir calculé ou observé.

## 5. Angle distinctif — contribution de cette journée

**Piège central à désamorcer :** Un split aléatoire ne reproduit généralement pas le scénario de prévision à origine temporelle croissante. En présence de dépendance ou de variables construites avec le futur, il peut conduire à une estimation qui ne correspond pas à la performance recherchée. Il n'est toutefois pas universellement invalide : sa pertinence dépend de la cible d'évaluation et des hypothèses sur le processus générateur.

**Angle retenu : partir du scénario de prévision, pas d'une règle dogmatique sur le découpage.** La question n'est pas « faut-il toujours interdire K-fold ? », mais « quelle performance cherche-t-on à estimer, et quelles informations seront réellement disponibles au moment de prévoir ? ». L'article doit faire définir l'origine, l'horizon, la disponibilité des covariables et la politique de mise à jour avant de choisir le protocole d'évaluation.

La comparaison des références donne une progression précise :
- Hyndman & Athanasopoulos exposent les baselines et l'évaluation à origine glissante comme cadre pédagogique de prévision ;
- Tashman montre que le protocole dépend de plusieurs choix distincts : origine fixe ou glissante, fenêtre fixe ou mobile, mise à jour ou recalibrage, une ou plusieurs périodes de test ;
- Bergmeir, Hyndman & Koo établissent une exception théorique strictement conditionnelle : modèle autorégressif pur AR(p) sur un processus stationnaire et ergodique, estimateur cohérent et erreurs satisfaisant les hypothèses A1–A3, notamment une structure de différences de martingale. La seule absence d'autocorrélation observée ne valide pas K-fold pour un pipeline arbitraire ;
- `TimeSeriesSplit` fournit par défaut des fenêtres d'entraînement chronologiques croissantes ; `max_train_size` permet d'en borner la taille pour ne conserver qu'un historique récent. `test_size` et `gap` règlent aussi la séparation, mais l'outil ne définit ni l'horizon métier, ni les covariables disponibles, ni la politique de réestimation du système.

**Contribution pédagogique :** faire découvrir que le découpage n'est pas une recette indépendante du problème. Le protocole doit reproduire l'estimand et le scénario de déploiement ; le split chronologique est généralement le choix prudent lorsque l'on prédit le futur à partir du passé, mais il ne dispense pas de spécifier le reste du protocole. L'exception de Bergmeir et al. doit rester liée à ses hypothèses théoriques : ne pas la résumer à « les résidus ne sont pas autocorrélés » ni l'étendre aux pipelines comportant des covariables futures, des prétraitements ou des dépendances non modélisées. Ne pas fabriquer une originalité scientifique : l'apport est la mise en cohérence de résultats méthodologiques souvent présentés séparément.

## 6. Transfert vers la pratique

Demande énergétique, météorologie, trafic, suivi industriel et indicateurs économiques.

Le texte final devra expliciter une situation de travail, l'erreur plausible, la méthode ou le diagnostic pertinent, la conséquence sur l'analyse ou la décision, puis une limite de validité. Le transfert ne doit pas être une simple liste d'applications.

## 7. Vérification des acquis — atelier séparé

L'article du calendrier ne contient pas d'exercices. Un atelier distinct pourra faire calculer une baseline naïve ou saisonnière, construire une validation à origine glissante et diagnostiquer une fuite dans les variables retardées ou les covariables externes. La correction doit distinguer origine fixe, mise à jour à chaque pas et horizon multi-pas.

## 8. Connexions

J02 (échantillonnage), J03 (distribution), J15–J16 (validation/fuite), J19 (incertitude).

Ces renvois servent à comparer ou prolonger des idées. Ils ne doivent pas devenir des prérequis cachés ; l'article reste compréhensible sans ouvrir les autres journées.

## 9. Sources canoniques présentes dans main — statut draft

Les quatre notes brutes ont été reliées à des fiches sources canoniques et au concept `time-series-forecasting-and-chronological-validation` par [Wiki Knowledge PR #617](https://github.com/JM-Brun/wiki-knowledge/pull/617), fusionnée dans `main` (merge commit `22b168fe3fefff0c6149030c60ce37380b5ccefd`). Les quatre fiches et le concept sont présents dans le registre principal, mais restent au statut `draft` ; la matrice détaillée des claims et localisateurs a été intégrée par [Wiki Knowledge PR #626](https://github.com/JM-Brun/wiki-knowledge/pull/626). Cette matrice ne vaut pas validation globale ni promotion des statuts. La revue bibliographique a confirmé les métadonnées principales et identifié un défaut de traçabilité dans les fiches : leurs paragraphes de pertinence étaient génériques et interchangeables. [Wiki Knowledge PR #625](https://github.com/JM-Brun/wiki-knowledge/pull/625) propose des descriptions propres à chaque source. [La note d'audit #626](https://github.com/JM-Brun/wiki-knowledge/pull/626) fournit une matrice affirmation–source–localisateur et identifie les affirmations à retirer ou à sourcer séparément. [La PR #627](https://github.com/JM-Brun/wiki-knowledge/pull/627) resserre en conséquence le concept, notamment sur les hypothèses du résultat de Bergmeir et al. et sur la portée de TimeSeriesSplit. Ces trois PR sont fusionnées dans main. Elles améliorent la traçabilité et resserrent le périmètre, sans valoir validation finale des sources ni promotion des statuts.

- **Hyndman & Athanasopoulos (2021), *Forecasting: Principles and Practice*, 3e édition**, [édition en ligne](https://otexts.com/fpp3/), mise à jour en ligne le 28 septembre 2026. Référence pédagogique pour les motifs, les baselines naïves et l'évaluation à origine glissante.
- **Tashman (2000), « Out-of-sample tests of forecasting accuracy: an analysis and review »**, *International Journal of Forecasting*, 16(4), 437–450, DOI [10.1016/S0169-2070(00)00065-0](https://doi.org/10.1016/S0169-2070(00)00065-0). Cadre les choix de fenêtre, d'origine, de recalibrage et de périodes de test.
- **Bergmeir, Hyndman & Koo (2018), « A note on the validity of cross-validation for evaluating autoregressive time series prediction »**, *Computational Statistics & Data Analysis*, 120, 70–83, DOI [10.1016/j.csda.2017.11.003](https://doi.org/10.1016/j.csda.2017.11.003). Référence essentielle pour éviter l'affirmation fausse selon laquelle K-fold aléatoire serait toujours invalide en série temporelle ; le résultat est conditionnel à la classe de modèles et aux propriétés des erreurs.
- **Documentation scikit-learn — TimeSeriesSplit**, [API versionnée 1.9](https://scikit-learn.org/1.9/modules/generated/sklearn.model_selection.TimeSeriesSplit.html), documentation 1.9.1 observée le 9 décembre 2026. La page `stable` affichait 1.10.0 le 11 décembre ; cette observation est historique et ne remplace pas la référence versionnée utilisée pour les claims. Référence d'implémentation pour les fenêtres croissantes par défaut, la borne `max_train_size`, la taille du test et le `gap` ; ce n'est pas un protocole de prévision complet.

Le message central n'est pas « jamais de K-fold », mais « définir l'estimand et reproduire le scénario de disponibilité des données ». Les variables externes doivent être disponibles à l'origine de prévision ; les prétraitements appris doivent être ajustés sans utiliser le futur.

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


## Mise à jour documentaire — 11 décembre 2026

Wiki Knowledge PR #617 a été fusionnée dans `main` ; le concept et les quatre fiches sources sont donc présents au registre, tous au statut `draft`. Les workflows associés ont été signalés sans étapes ni logs exploitables : la fusion ne vaut pas validation automatisée ni audit complet des sources. Les identifiants canoniques à utiliser sont `src-hyndman-athanasopoulos-forecasting-principles-practice-2021`, `src-tashman-out-of-sample-forecasting-accuracy-2000`, `src-bergmeir-hyndman-koo-time-series-cross-validation-2018` et `src-scikit-learn-timeseriessplit-api-1-9`. Le contenu conceptuel distingue l'origine, l'horizon, la disponibilité, la fenêtre et la politique de mise à jour ; il reprend la nuance de Bergmeir, Hyndman & Koo (2018) : K-fold n'est pas universellement invalide pour toute série temporelle. Un premier brouillon autonome est désormais ouvert dans Knowledge Stories [PR #626](https://github.com/JM-Brun/knowledge-stories/pull/626), maintenu `draft: true` ; l'aperçu Quarto isolé a été généré avec succès. La revue claim par claim, les liens, l'accessibilité approfondie et la revue visuelle restent à effectuer.


## Mise à jour de suivi — 11 décembre 2026

Le calcul construit du dossier a été revérifié : après les huit premières observations, les quatre prévisions naïves à un pas sont (17, 18, 20, 19), pour des observations (18, 20, 19, 21), soit des erreurs absolues (1, 2, 1, 2) et une MAE de 1,5. Cette vérification valide uniquement l'arithmétique de l'exemple, pas la performance prédictive de la baseline. La distinction entre origine fixe et origine glissante est formulée. L'angle retenu part de l'estimand et du scénario de déploiement : les références sont complémentaires, et aucune ne justifie une règle universelle interdisant K-fold. Les PR Wiki Knowledge #625–#627 sont fusionnées ; les fiches et le concept demeurent `draft`. Le premier article est ouvert dans Knowledge Stories PR #626 et reste en brouillon ; l'aperçu Quarto isolé a été généré avec succès, sans revue visuelle encore.


## Rectification de statut documentaire — 12 décembre 2026

Cette mise à jour remplace le suivi antérieur qui indiquait que les PR Wiki Knowledge #625–#627 étaient encore ouvertes. Les trois PR ont été fusionnées dans `main` le 11 décembre 2026. La matrice de traçabilité de #626 précise notamment les localisateurs pour Tashman (2000), Hyndman & Athanasopoulos (2021), Bergmeir et al. (2018) et la documentation scikit-learn. La PR #627 a resserré les formulations relatives aux hypothèses de validité du K-fold et aux limites de `TimeSeriesSplit`.

Cette intégration ne valide pas automatiquement chaque affirmation et ne change aucun statut documentaire : le concept et les quatre fiches sources restent `draft`. Les localisateurs réduisent les ambiguïtés, mais le contrôle final de chaque claim, la cohérence du squelette et la revue scientifique restent à effectuer. Le brouillon J23 est ouvert dans la PR #626 ; son aperçu Quarto isolé a été généré, mais le manifeste demeure `outline` jusqu'à validation des revues éditoriales.


## Audit claim → source → localisateur — 14 décembre 2026

La matrice détaillée est conservée dans Wiki Knowledge : `docs/research/j23-claim-source-audit-2026-12-11.md`. Les localisateurs directement vérifiés à retenir pour la rédaction sont :

| Claim utilisable | Source et localisateur | Limite à conserver |
|---|---|---|
| Séparer ajustement et test ; éviter de consulter le test pendant la sélection | Tashman (2000), §2, pp. 438–439 | Ne couvre pas à lui seul toutes les formes de fuite d'un pipeline moderne. |
| Définir origine et horizon | Tashman (2000), §3, p. 439 | L'origine est la date d'émission ; l'horizon relie l'origine à la cible. |
| Distinguer origines fixes et glissantes, fenêtres et mise à jour des paramètres | Tashman (2000), §§3.1–3.3, pp. 439–440 ; §4.2, pp. 440–441 | Ces choix modifient l'ensemble des prévisions évaluées ; ils ne sont pas interchangeables. |
| Baselines naïve et saisonnière naïve | Hyndman & Athanasopoulos (2021), FPP3 §5.2 | Benchmarks, pas modèles toujours adéquats. |
| Évaluation à origine glissante et agrégation sur plusieurs origines | Hyndman & Athanasopoulos (2021), FPP3 §5.10 | À adapter à l'horizon opérationnel. |
| K-fold peut être valide dans certaines conditions autorégressives | Bergmeir, Hyndman & Koo (2018), §2 p. 2 ; §3 pp. 4–6 ; hypothèses A1–A3 et théorème 1 p. 6 | Résultat conditionnel : AR(p) stationnaire et ergodique, cohérence et hypothèses sur les erreurs. Aucune généralisation aux séries ou pipelines arbitraires. |
| Comportement et paramètres de TimeSeriesSplit | Documentation API, section paramètres et Notes | Utilitaire de découpage uniquement ; URL stable mutable, version à dater. |

**Claims à retirer ou à sourcer séparément :**
- les règles détaillées de prétraitement, de construction de variables retardées et de disponibilité des covariables ne sont pas entièrement démontrées par les quatre sources J23 ; les relier au concept dédié sur la fuite de données ;
- la définition probabiliste de la stationnarité n'est pas nécessaire au raisonnement de J23 ;
- les généralisations sur séries irrégulières, panels ou données hiérarchiques ne sont pas couvertes par ce corpus ;
- l'idée qu'un score prédictif ne suffit pas à établir l'utilité opérationnelle doit rester une remarque brève ou recevoir une source dédiée si elle devient un argument.

La documentation scikit-learn versionnée 1.9.1 observée le 9 décembre 2026 est la référence retenue pour les claims de cette matrice ; la page stable affichait 1.10.0 le 11 décembre. Le squelette conserve donc le lien versionné 1.9 et rapporte séparément l'observation ultérieure. Le concept et les quatre sources restent `draft` ; cet audit ne vaut pas promotion documentaire.

**Exemple :** les prévisions naïves `(17,18,20,19)`, les observations `(18,20,19,21)`, les erreurs absolues `(1,2,1,2)` et la MAE `1,5` sont cohérentes. Elles décrivent une baseline à un pas sur cette séquence, et ne démontrent aucune supériorité prédictive.
