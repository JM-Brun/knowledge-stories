---
title: "Pourquoi prévoir une série temporelle n'est pas prédire des lignes au hasard ?"
day: 23
calendar: "2026"
status: "skeleton"
readingTimeTarget: "10–15 min"
canonicalConcept: "À définir après audit ; concepts candidats : dépendance temporelle, prévision et validation chronologique"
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

- [ ] Concept canonique et statut vérifiés dans Wiki Knowledge.
- [ ] Sources primaires et références vérifiées.
- [ ] Exemple, calcul ou expérience spécifiés et contrôlés.
- [ ] Angle distinctif et contribution pédagogique formulés.
- [ ] Article rédigé, durée mesurée, liens et accessibilité vérifiés.

---

# Jour 23 — Pourquoi prévoir une série temporelle n'est pas prédire des lignes au hasard ?

## 1. Promesse et question

**Question directrice :** Quelles informations sont disponibles à la date de prévision, et pourquoi l'ordre temporel change-t-il le protocole d'analyse ?

**Objectif observable :** Distinguer tendance et saisonnalité, construire une baseline naïve et choisir une séparation chronologique sans fuite du futur.

**Durée cible :** 10–15 minutes.

À la fin, le lecteur doit pouvoir établir une baseline naïve, construire une évaluation chronologique adaptée à un horizon donné et expliquer ce qui est — ou non — disponible à chaque origine de prévision.

## 2. Situation d'entrée et fil narratif

**Scène d'ouverture :** Prévoir la demande de demain à partir d'observations quotidiennes semble être une régression ordinaire. Pourquoi un split aléatoire peut-il évaluer autre chose que la prévision du lendemain ?

**Tension à maintenir :** faire évoluer une question concrète vers une explication conceptuelle. Ne pas commencer par une définition encyclopédique. Le récit doit apporter une situation, une décision ou une surprise ; il ne remplace pas l'explication.

**Déroulé narratif provisoire :** Visualiser la série ; identifier motifs ; établir baseline ; construire retards ; découper chronologiquement ; évaluer par horizon.

**Question de relance :** quelle observation ou quel calcul pourrait faire changer l'intuition initiale du lecteur ?

## 3. Carte de couverture conceptuelle

**Concept pivot :** non arrêté. Le registre ne contient pas encore de concept canonique général dédié aux séries temporelles ou à la validation chronologique. Les concepts existants `experimental-validation-and-data-leakage` et `statistical-inference-and-uncertainty` peuvent couvrir des mécanismes transversaux, mais ne remplacent pas une modélisation de la dépendance temporelle et des protocoles de prévision.

**Notions à couvrir :** index temporel et fréquence, origine de prévision, horizon \(h\), tendance, saisonnalité, dépendance/autocorrélation, retards (lags), baseline naïve et saisonnière naïve, fenêtre d'entraînement croissante ou glissante, évaluation à origine glissante.

**Distinctions structurantes :** prédire une valeur future à une origine donnée n'est pas interpoler une valeur manquante au milieu d'une série ; un split chronologique n'est pas un protocole complet sans horizon, politique de mise à jour et disponibilité des covariables ; stationnarité n'est pas synonyme d'absence de tendance visuellement évidente.

À compléter lors de la revue canonique :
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

**Piège central à désamorcer :** Un split aléatoire ne reproduit généralement pas le scénario de prévision à origine temporelle croissante. En présence de dépendance, de tendance, de dérive ou de variables construites avec le futur, il peut conduire à une estimation optimiste. Il n'est toutefois pas universellement invalide : sa pertinence dépend de la cible d'évaluation et des hypothèses sur le processus générateur. Stationnaire ne signifie pas simplement « sans tendance visible ».

**Question éditoriale à résoudre avant rédaction :**
1. Comment les ressources de référence expliquent-elles généralement le sujet ?
2. Quelle hypothèse implicite, confusion, limite ou conséquence reste peu visible ?
3. Qu'apporte précisément cette enquête au lecteur ?
4. Quel exemple ou dispositif lui permet de découvrir cet apport ?
5. Quelle question de transfert permet de vérifier qu'il l'a compris ?

L'apport peut être une reconstruction pédagogique, une démonstration, un contre-exemple ou une connexion rigoureuse. Ne pas fabriquer une originalité scientifique.

## 6. Transfert vers la pratique

Demande énergétique, météorologie, trafic, suivi industriel et indicateurs économiques.

Le texte final devra expliciter une situation de travail, l'erreur plausible, la méthode ou le diagnostic pertinent, la conséquence sur l'analyse ou la décision, puis une limite de validité. Le transfert ne doit pas être une simple liste d'applications.

## 7. Vérification des acquis — atelier séparé

L'article du calendrier ne contient pas d'exercices. Un atelier distinct pourra faire calculer une baseline naïve ou saisonnière, construire une validation à origine glissante et diagnostiquer une fuite dans les variables retardées ou les covariables externes. La correction doit distinguer origine fixe, mise à jour à chaque pas et horizon multi-pas.

## 8. Connexions

J02 (échantillonnage), J03 (distribution), J15–J16 (validation/fuite), J19 (incertitude).

Ces renvois servent à comparer ou prolonger des idées. Ils ne doivent pas devenir des prérequis cachés ; l'article reste compréhensible sans ouvrir les autres journées.

## 9. Sources identifiées — ingestion en attente

Quatre notes de sources ont été ajoutées aux sources brutes de Wiki Knowledge dans la PR [PR Wiki Knowledge #595](https://github.com/JM-Brun/wiki-knowledge/pull/595), fusionnée dans `main` le 10 décembre 2026. Les fiches canoniques et le concept `time-series-forecasting-and-chronological-validation` sont maintenant proposés dans [PR Wiki Knowledge #617](https://github.com/JM-Brun/wiki-knowledge/pull/617), sur une branche indépendante de la pile J19–J22. Les quatre sources et le concept restent au statut draft ; l'audit détaillé des claims, des localisateurs et la validation du registre restent à faire.

- **Hyndman & Athanasopoulos (2021), *Forecasting: Principles and Practice*, 3e édition**, [édition en ligne](https://otexts.com/fpp3/), mise à jour en ligne le 28 septembre 2026. Référence pédagogique pour les motifs, les baselines naïves et l'évaluation à origine glissante.
- **Tashman (2000), « Out-of-sample tests of forecasting accuracy: an analysis and review »**, *International Journal of Forecasting*, 16(4), 437–450, DOI [10.1016/S0169-2070(00)00065-0](https://doi.org/10.1016/S0169-2070(00)00065-0). Cadre les choix de fenêtre, d'origine, de recalibrage et de périodes de test.
- **Bergmeir, Hyndman & Koo (2018), « A note on the validity of cross-validation for evaluating autoregressive time series prediction »**, *Computational Statistics & Data Analysis*, 120, 70–83, DOI [10.1016/j.csda.2017.11.003](https://doi.org/10.1016/j.csda.2017.11.003). Référence essentielle pour éviter l'affirmation fausse selon laquelle K-fold aléatoire serait toujours invalide en série temporelle ; le résultat est conditionnel à la classe de modèles et aux propriétés des erreurs.
- **Documentation scikit-learn — TimeSeriesSplit**, [API stable](https://scikit-learn.org/stable/modules/generated/sklearn.model_selection.TimeSeriesSplit.html), version observée 1.9.1, consultée le 9 décembre 2026. Référence d'implémentation pour les fenêtres croissantes, la taille du test et le gap ; ce n'est pas un protocole de prévision complet.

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

Les quatre notes brutes sont maintenant reliées à des fiches canoniques sémantiques et à un concept général dédié dans [Wiki Knowledge PR #617](https://github.com/JM-Brun/wiki-knowledge/pull/617). La fiche distingue explicitement le protocole de prévision (origine, horizon, disponibilité, fenêtre et politique de mise à jour) de la validation croisée générale. Elle reprend la nuance essentielle de Bergmeir, Hyndman & Koo (2018) : le K-fold n'est pas universellement invalide pour toute série temporelle ; le résultat est conditionnel à certaines configurations autorégressives et hypothèses.

Les quatre sources et le concept restent draft. Les trois workflows de #617 échouent sans étapes ni logs de job exploitables (`steps: null`, `logs_url: null`), comme ceux des PR #612–#616. L'ingestion canonique est donc proposée, mais non validée. Aucun article J23 n'est rédigé.
