---
title: "Quand 80 % veut-il vraiment dire 80 % ?"
day: 18
calendar: "2026"
status: "skeleton"
readingTimeTarget: "10–15 min"
canonicalConcept: "classification-metrics-and-probability-calibration"
---

# Squelette éditorial — calendrier 2026

Ce document est un dossier de conception, pas un article publiable. Il sera converti en article autonome dans `calendar/days/jour-18.qmd` après validation. La connaissance canonique, son statut et ses sources restent dans Wiki Knowledge.

## Contrat éditorial

- Cible : 10–15 minutes ; plage acceptable : 7–20 minutes sans remplissage.
- J18 porte sur la **fiabilité des probabilités prédites** : calibration, diagramme de fiabilité, limites de l'estimation empirique et scores probabilistes.
- J17 porte sur les métriques de classification à un seuil et le déséquilibre de classes. Ne pas répéter son développement sur la matrice de confusion.
- Le récit principal reste sans exercices ; questions et corrections détaillées iront dans un atelier séparé.
- Ne pas confondre calibration, discrimination, qualité globale des probabilités et utilité décisionnelle.
- Tout résultat numérique doit être construit explicitement ou provenir d'une expérience reproductible.

## État documentaire

- Concept canonique : `classification-metrics-and-probability-calibration`.
- Page Wiki : `wiki/concepts/calibration-probabiliste-et-metriques.md`.
- Statut de la fiche : `active`.
- Source primaire déjà liée : Guo, Pleiss, Sun & Weinberger (2017), *On Calibration of Modern Neural Networks*, ICML.
- La fiche canonique traite aussi du Brier score, de l'ECE, de la calibration par sous-groupes et des protocoles sans fuite. J18 doit sélectionner les notions nécessaires plutôt que reprendre toute la fiche.

---

# Jour 18 — Quand 80 % veut-il vraiment dire 80 % ?

## 1. Promesse et question

**Question directrice :** parmi les cas auxquels un modèle attribue une probabilité de 80 %, observe-t-on effectivement l'événement dans environ 80 % des cas ?

**Objectif observable :** expliquer la calibration, construire et lire un diagramme de fiabilité, et distinguer ce qu'il permet d'établir de ce qu'il ne permet pas de conclure.

**Thèse :** une probabilité prédite n'est pas seulement un score de classement. Si elle doit être interprétée comme un risque ou une fréquence attendue, sa calibration compte ; mais une calibration correcte ne garantit ni un bon classement ni une bonne décision.

## 2. Scène d'ouverture : deux échelles, un même classement

Deux modèles classent les mêmes individus dans le même ordre. Le premier annonce des probabilités modérées ; le second des probabilités proches de 100 %. Le classement seul ne permet pas de savoir lequel décrit correctement la fréquence des événements.

Construire l'intuition avec une transformation strictement croissante des scores : elle peut préserver l'ordre des observations tout en changeant leur échelle numérique. La discrimination par classement peut donc rester identique alors que la calibration change.

Ne pas prétendre qu'une transformation donnée améliore ou dégrade toujours la calibration sans examiner les observations.

## 3. Définir la calibration

Pour un événement binaire (Y\in\{0,1\}) et une probabilité prédite (P\), la calibration parfaite signifie :

\[
\Pr(Y=1\mid P=p)=p.
\]

Interprétation : parmi les cas auxquels le modèle attribue une probabilité (p), la fréquence de l'événement devrait être (p), dans la population considérée.

Distinguer :
- **calibration marginale** : relation globale entre probabilités annoncées et fréquences observées ;
- **calibration par sous-groupe** : même relation dans des groupes pertinents ;
- **calibration conditionnelle** : relation conditionnée par des covariables ; notion plus exigeante, à signaler sans la développer complètement.

En pratique, une probabilité exacte est rarement répétée un grand nombre de fois. On regroupe donc les prédictions en intervalles : le diagramme de fiabilité est une approximation empirique, dépendante des bins et de l'échantillon.

## 4. Construire et lire un diagramme de fiabilité

Pour chaque bin :
1. calculer la probabilité moyenne prédite ;
2. calculer la fréquence empirique des événements ;
3. représenter la fréquence observée en fonction de la probabilité moyenne prédite ;
4. comparer les points à la diagonale (y=x).

Interprétation :
- point au-dessus de la diagonale : fréquence observée supérieure à la probabilité moyenne annoncée, donc sous-estimation du risque dans ce bin ;
- point sous la diagonale : fréquence observée inférieure à la probabilité annoncée, donc surestimation du risque ;
- proximité de la diagonale : accord empirique dans ce bin, sans preuve de calibration parfaite.

**Exemple synthétique minimal :** sur 100 cas auxquels le modèle attribue chacun 0,80, 79 événements sont observés. La fréquence observée vaut 0,79 : l'écart empirique à la valeur annoncée est de 1 point de pourcentage. Ne pas conclure que le modèle est parfaitement calibré : l'échantillon est fini et l'incertitude sur la fréquence doit être prise en compte.

Le futur visuel doit montrer les effectifs par bin ou une représentation de leur incertitude. Éviter les bins vides, trop petits ou très inégaux sans les signaler. Le choix du nombre de bins peut modifier l'apparence du diagramme.

## 5. Calibration et discrimination répondent à deux questions différentes

- **Discrimination / ranking :** les positifs reçoivent-ils en général des scores supérieurs aux négatifs ? ROC-AUC et AP répondent à des questions de classement, avec des propriétés différentes.
- **Calibration :** les probabilités annoncées correspondent-elles aux fréquences observées ?
- **Décision :** quelle action prendre à partir de ces prédictions, compte tenu des coûts et contraintes ? C'est le sujet de J24.

Un modèle peut bien classer les observations tout en étant trop confiant. Inversement, un modèle qui prédit partout la prévalence peut être marginalement calibré tout en étant incapable de distinguer les individus. Cet exemple est essentiel pour montrer que calibration et discrimination ne se remplacent pas.

Ne pas confondre une probabilité calibrée avec une probabilité individuellement « vraie » : la calibration est une propriété statistique de groupes de prédictions, pas une garantie sur chaque cas particulier.

## 6. Les scores probabilistes : utiles, mais pas des mesures pures de calibration

Présenter le Brier score pour le cas binaire :

\[
\mathrm{BS}=\frac{1}{n}\sum_{i=1}^{n}(p_i-y_i)^2.
\]

Plus il est faible, meilleures sont les prédictions selon cette perte quadratique, sur la population et la cible évaluées. Mais le Brier score combine plusieurs aspects de la qualité probabiliste ; il ne mesure pas uniquement la calibration.

Le log-loss pénalise fortement les probabilités qui attribuent une très faible probabilité à un événement observé. Il s'agit également d'un score probabiliste global, pas d'un diagnostic isolé de calibration.

L'ECE peut être présenté brièvement comme un résumé pondéré des écarts entre confiance moyenne et fréquence observée par bin. Sa valeur dépend du binning et de la convention ; elle peut masquer des écarts locaux et être instable avec peu d'observations. Ne pas en faire un seuil universel de qualité.

## 7. Calibration par sous-groupes et incertitude

Une calibration globale correcte peut masquer des écarts importants entre groupes. Illustrer par deux sous-populations dont les erreurs de calibration se compensent dans l'ensemble.

Préciser que :
- les effectifs par groupe et par bin conditionnent la précision des fréquences estimées ;
- multiplier les découpages augmente le risque de lire du bruit comme un signal ;
- les groupes doivent être définis pour des raisons scientifiques ou opérationnelles explicites ;
- une calibration mesurée sur un échantillon ne garantit pas sa stabilité après changement de population, de prévalence ou de processus de collecte.

Le graphique doit donc présenter les effectifs et, si possible, des intervalles d'incertitude adaptés. Ne pas traiter les points d'un diagramme comme des mesures exactes.

## 8. Peut-on corriger la calibration ?

Présenter brièvement deux familles de méthodes :
- **Platt scaling :** ajuster une transformation logistique des scores ;
- **régression isotone :** apprendre une transformation monotone plus flexible.

Le calibrateur est lui-même appris sur des données. Il doit être ajusté sur un jeu de calibration ou des prédictions out-of-fold construites sans entraîner le modèle de base sur les observations correspondantes. Le test final reste intact jusqu'à l'évaluation du système complet.

La calibration peut se dégrader après un changement de distribution. Une correction post-hoc n'est ni permanente ni une garantie de validité en production. Le protocole sans fuite est à relier à J16, sans refaire son article.

## 9. Transfert : communiquer un risque

Prendre un cas principal de prévision d'un dépassement environnemental ou de risque médical. Une probabilité de 0,80 peut être comprise comme une fréquence attendue sur un ensemble de cas comparables ; expliquer pourquoi cette lecture exige une calibration dans la population d'usage.

Distinguer la communication d'une probabilité et la décision d'agir. Une probabilité calibrée ne dit pas, à elle seule, quel seuil choisir ni si une intervention est justifiée.

## 10. Distinguer J18 de J17, J19 et J24

- **J17 :** mesurer les erreurs de classification et les compromis au seuil choisi.
- **J18 :** vérifier si l'échelle probabiliste annoncée correspond aux fréquences observées.
- **J19 :** quantifier l'incertitude d'une comparaison ou d'une différence de performance ; l'incertitude sur un diagramme de fiabilité en est une application locale.
- **J24 :** transformer les prédictions en actions en tenant compte des coûts, bénéfices et contraintes.

## 11. Vérification des acquis — atelier séparé

Créer une page d'atelier hors article avec un petit tableau de bins : effectif, probabilité moyenne et fréquence observée. Demander d'identifier sur/sous-estimation, de calculer un Brier score simple et d'expliquer pourquoi un diagramme proche de la diagonale ne prouve pas une calibration parfaite. Ajouter un cas où la calibration globale masque un écart entre deux sous-groupes.

## 12. Sources et traçabilité

**État documentaire vérifié le 17 décembre 2026 :** les fiches canoniques Brier (1950), Gneiting & Raftery (2007), Guo et al. (2017) et scikit-learn 1.8.0 — Probability calibration sont présentes dans Wiki Knowledge main et reliées au concept de calibration. Les limites de portée sont explicites :

- **Brier (1950)** : métadonnées bibliographiques vérifiées ; le texte intégral n'a pas été archivé ni revu section par section. La fiche ne suffit pas à soutenir une décomposition moderne du score.
- **Gneiting & Raftery (2007)** : copie auteur consultée ; fondement des scores propres et des scores quadratique/Brier et logarithmique. La note locale ne fournit pas encore de localisateurs précis par équation ou page pour chaque claim de l'article.
- **scikit-learn 1.8.0 — Probability calibration** : documentation versionnée ; diagrammes de fiabilité, sigmoid/isotone, calibration croisée et limites d'interprétation du Brier score et du log-loss. La fiche ne documente pas une formule universelle de l'ECE.
- **Guo et al. (2017)** : source primaire pour la calibration post-hoc des réseaux neuronaux modernes ; ne pas lui attribuer les fondements généraux des scores propres ni toutes les affirmations sur la calibration par sous-groupes.

**Résidu claim-level :** la revue statique du 17 décembre confirme les calculs et les distinctions conceptuelles. Il reste à relier explicitement, dans Wiki Knowledge, (1) l'intervalle de Wilson de l'exemple 79/100 à une référence méthodologique et à ses hypothèses, (2) la décomposition fiabilité–résolution–incertitude du Brier score à un localisateur précis, et (3) les limites de l'ECE à une source qui traite de sa dépendance au binning. Ne pas traiter la bibliographie générale comme une matrice de preuves complète. La parité du registre privé et l'exécution de wk-validate ne sont pas confirmées.

**Pistes de preuves identifiées, ingestion canonique encore nécessaire :**
- Intervalle de Wilson : NIST/SEMATECH e-Handbook, §7.2.4.1, présente la méthode comme inversion d'un test et donne les bornes du score interval. C'est un localisateur opérationnel direct pour l'intervalle de l'exemple ; la fiche source doit préciser l'hypothèse binomiale indépendante et l'usage de l'intervalle pour une proportion.
- Décomposition du Brier score : Murphy (1973), *A New Vector Partition of the Probability Score*, pp. 595–600, source primaire historique ; le localisateur secondaire vérifié est le manuel du Japan Meteorological Agency, annexe A.3.3, p. A-7, équations (A.3.4a)–(A.3.4d), qui expose fiabilité, résolution et incertitude. La décomposition doit être présentée comme dépendante du regroupement des prévisions en classes.
- Limites de l'ECE : Roelofs, Cain, Shlens & Mozer (2022), *Mitigating Bias in Calibration Error Estimation*, PMLR 151, pp. 4036–4054, résumé éditeur et étude des biais des estimateurs fondés sur le binning, notamment largeur égale versus masse égale. La source justifie de préciser la stratégie de binning et de ne pas traiter l'ECE empirique comme une mesure indépendante de sa construction.

Ces trois références restent à intégrer et à relier aux claims dans Wiki Knowledge ; leur présence ici ne les transforme pas en sources canoniques du wiki.

## 13. Critères de passage à l'article

- [x] La définition mathématique de la calibration est exacte et interprétée sans promesse individuelle.
- [x] Le diagramme de fiabilité, ses axes et la diagonale sont explicités.
- [x] L'exemple numérique 79/100 est vérifié indépendamment ; la taille d'échantillon et l'hypothèse binomiale sont visibles.
- [x] Les limites dues au binning et à l'incertitude d'échantillonnage sont montrées.
- [x] Calibration, discrimination et décision sont distinguées.
- [x] Brier score et log-loss sont présentés comme des scores probabilistes globaux, non comme des diagnostics purs de calibration ; les limites de l'ECE sont explicitées.
- [x] La calibration par sous-groupes est illustrée sans présenter les fréquences comme certaines ni encourager les découpages opportunistes.
- [x] Les méthodes de recalibration respectent une séparation sans fuite.
- [x] Les frontières avec J17, J19 et J24 sont explicitées dans le contrat éditorial et le contenu.
- [ ] Les claims sont reliés à des localisateurs précis dans Wiki Knowledge : intervalle de Wilson, décomposition du Brier score et limites de l'ECE.
- [x] Les références pertinentes sont intégrées dans Wiki Knowledge ; leurs limites d'accès et de portée sont documentées.
- [x] Les exercices sont réservés à un atelier séparé.
- [x] Un article autonome existe dans calendar/days/jour-18.qmd.
- [ ] La durée réelle, le rendu desktop/mobile, l'accessibilité et la relecture humaine sont vérifiés dans la campagne finale #651.
