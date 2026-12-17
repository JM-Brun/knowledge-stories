---
title: "Peut-on simplifier des données sans perdre leur structure ?"
day: 21
calendar: "2026"
status: "skeleton"
readingTimeTarget: "10–15 min"
canonicalConcept: "principal-component-analysis — intégré dans Wiki Knowledge main par PR #624 ; statut draft"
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

- [x] Références méthodologiques principales identifiées ; le concept PCA et ses trois fiches sources sont intégrés dans Wiki Knowledge main par PR #624 ; ils restent draft.
- [x] Présence du concept canonique et de ses trois fiches sources vérifiée sur `main` après Wiki Knowledge #624 ; ne pas réutiliser le concept covariance existant comme concept pivot.
- [x] Matrice affirmation → source → localisateur créée dans Wiki Knowledge par [PR #635](https://github.com/JM-Brun/wiki-knowledge/pull/635), fusionnée le 14 décembre ; elle couvre les claims mathématiques de base et les détails d'implémentation scikit-learn 1.9.1.
- [ ] Validation globale du concept et des fiches sources ; les localisateurs du futur article devront être contrôlés contre les affirmations effectivement rédigées.
- [x] Exemple numérique de projection spécifié et calculs vérifiés algébriquement.
- [ ] Angle distinctif et contribution pédagogique validés.
- [x] Premier brouillon rendu en aperçu Quarto isolé dans [Knowledge Stories PR #609](https://github.com/JM-Brun/knowledge-stories/pull/609) ; le build Quarto et les contrôles qualité CI ont réussi, le déploiement a été ignoré. Le contrôle automatisé confirme 11 blocs mathématiques, 20 expressions intégrées, un titre principal, aucune ancre dupliquée et aucune image sans texte alternatif. La revue claim par claim, les liens, l'accessibilité approfondie et la revue visuelle restent à effectuer.

---

# Jour 21 — Peut-on simplifier des données sans perdre leur structure ?

## 1. Promesse et question

**Question directrice :** Comment réduire le nombre de dimensions tout en conservant une part importante de la structure informative d'un jeu de données ?

**Objectif observable :** Expliquer la projection sur des axes de variance maximale et interpréter ce qu'elle conserve ou perd.

**Durée cible :** 10–15 minutes.

À la fin, le lecteur doit être capable de reformuler le problème, d'expliquer la projection sur un axe principal, d'interpréter la variance conservée et d'identifier au moins une limite.

## 2. Situation d'entrée et fil narratif

**Scène d'ouverture :** Un jeu de données décrit chaque individu par des dizaines de variables corrélées. Comment le représenter sur une feuille sans prétendre tout conserver ?

**Tension à maintenir :** faire évoluer une question concrète vers une explication conceptuelle. Ne pas commencer par une définition encyclopédique. Le récit doit apporter une situation, une décision ou une surprise ; il ne remplace pas l'explication.

**Déroulé narratif provisoire :** Repérer redondance ; construire covariance ; expliquer axes propres ; projeter ; calculer variance expliquée ; discuter information perdue.

**Question de relance :** quelle observation ou quel calcul pourrait faire changer l'intuition initiale du lecteur ?

## 3. Carte de couverture conceptuelle

**Concept pivot :** `principal-component-analysis`. Le concept et ses trois fiches sources sont présents dans `main` depuis la fusion de [Wiki Knowledge PR #624](https://github.com/JM-Brun/wiki-knowledge/pull/624). Les quatre documents (un concept, trois sources) restent `draft` ; leur présence ne vaut pas validation détaillée des claims et localisateurs. `expectation-variance-and-covariance` demeure distinct et n'est pas promu.

**Notions candidates à couvrir :** matrice de données centrée, covariance, combinaison linéaire, optimisation sous contrainte, valeurs/vecteurs propres, SVD, scores, loadings, projection et variance expliquée.

**Distinction structurante :** l'ACP standard construit des combinaisons linéaires orthogonales qui maximisent successivement la variance ; elle ne sélectionne pas nécessairement les variables d'origine et ne cherche pas directement à maximiser la performance prédictive.

À compléter lors de la revue canonique :
- **Prérequis à rappeler :** identifier ceux qui sont réellement indispensables et les expliquer brièvement dans l'article.
- **Distinctions à rendre explicites :** préciser les confusions voisines qui changeraient le raisonnement.
- **Approfondissements à signaler seulement :** éviter de transformer l'article en chapitre encyclopédique.
- **Statut de la connaissance :** vérifier le contenu et le statut du concept dans Wiki Knowledge ; un concept draft n'est pas une référence validée.

Le futur article devra définir chaque notion centrale, expliquer son mécanisme, préciser ses hypothèses et limites, puis la faire travailler dans un exemple. Il ne doit pas simplement énumérer les concepts.

## 4. Expérience, démonstration ou preuve

**Dispositif proposé :** construire un nuage 2D centré, calculer sa matrice de covariance, déterminer ses deux axes propres, puis projeter les observations sur le premier axe. Comparer la variance totale initiale à la variance conservée et interpréter la reconstruction.

**Exemple calculable proposé (à présenter comme exemple construit, non comme donnée empirique) :** quatre observations centrées : \((-2,-1),(-1,-2),(1,2),(2,1)\). Avec la covariance d'échantillon (diviseur \(n-1=3\)), la matrice vaut \(S=\begin{pmatrix}10/3&8/3\\8/3&10/3\end{pmatrix}\). Ses valeurs propres sont \(6\) et \(2/3\), associées aux directions \((1,1)/\sqrt2\) et \((1,-1)/\sqrt2\). Le premier axe explique \(6/(6+2/3)=90\%\) de la variance totale. La projection sur un axe réduit donc ici la dimension de 2 à 1 en conservant 90 % de la variance empirique selon ce critère.

**Points à expliciter :** le signe d'un vecteur propre est arbitraire ; les scores sont les coordonnées projetées des observations ; les directions sont les vecteurs propres. Le terme *loadings* dépend de la convention : Jolliffe & Cadima l'emploient pour les coefficients des vecteurs propres dans la terminologie standard, tandis que les corrélations variable-composante relèvent de la normalisation explicitée en ACP sur corrélation. Annoncer la convention retenue. L'ACP sur covariance et l'ACP sur corrélation peuvent différer lorsque les échelles diffèrent.

**Matériel à préparer :**
- données ou paramètres explicitement documentés ;
- calculs reproductibles et vérifiés indépendamment ;
- représentation visuelle seulement si elle rend un mécanisme ou un contraste plus intelligible ;
- légende, unités, texte alternatif et équivalent textuel pour toute figure.

**Résultat attendu :** à préciser après exécution. Ne pas annoncer un résultat avant de l'avoir calculé ou observé.

## 5. Angle distinctif — contribution de cette journée

**Piège central à désamorcer :** variance expliquée n'est pas pertinence métier ni pouvoir prédictif. Une direction de faible variance peut porter un signal déterminant pour une cible ; une direction de forte variance peut refléter une échelle, un facteur parasite ou des valeurs extrêmes.

**Autres limites à rendre visibles :** l'ACP classique est linéaire et sensible aux valeurs aberrantes ; les composantes dépendent de l'échantillon ; standardiser n'est pas une opération neutre ; le choix du nombre d'axes n'obéit pas à un seuil universel. Dans un pipeline prédictif, centrage, standardisation et ACP doivent être ajustés sur les seules données d'entraînement, puis appliqués aux données de validation/test sans réajustement.

**Question éditoriale à résoudre avant rédaction :**
1. Comment les ressources de référence expliquent-elles généralement le sujet ?
2. Quelle hypothèse implicite, confusion, limite ou conséquence reste peu visible ?
3. Qu'apporte précisément cette enquête au lecteur ?
4. Quel exemple ou dispositif lui permet de découvrir cet apport ?
5. Quelle question de transfert permet de vérifier qu'il l'a compris ?

L'apport peut être une reconstruction pédagogique, une démonstration, un contre-exemple ou une connexion rigoureuse. Ne pas fabriquer une originalité scientifique.

## 6. Transfert vers la pratique

Visualisation exploratoire, compression de variables, redondance et prétraitement tabulaire.

Le texte final devra expliciter une situation de travail, l'erreur plausible, la méthode ou le diagnostic pertinent, la conséquence sur l'analyse ou la décision, puis une limite de validité. Le transfert ne doit pas être une simple liste d'applications.

## 7. Vérification des acquis — atelier séparé

L'article du calendrier ne contient pas d'exercices. Un atelier distinct pourra demander au lecteur de calculer ou lire une projection, d'interpréter scores et loadings, puis de choisir entre ACP sur covariance et ACP sur corrélation selon les unités des variables. La correction devra distinguer conservation de variance, reconstruction et utilité pour une tâche, et expliciter l'effet du prétraitement.

## 8. Connexions

J03–J04 (distribution/covariance), J11 (complexité), J12 (stabilité).

Ces renvois servent à comparer ou prolonger des idées. Ils ne doivent pas devenir des prérequis cachés ; l'article reste compréhensible sans ouvrir les autres journées.

## 9. Sources canonisées et traçabilité documentaire

Les trois fiches sources et le concept sont intégrés dans Wiki Knowledge `main` par [PR #624](https://github.com/JM-Brun/wiki-knowledge/pull/624). La matrice canonique affirmation → source → localisateur est disponible dans [l'audit J21](https://github.com/JM-Brun/wiki-knowledge/blob/main/docs/research/j21-claim-source-audit-2026-12-14.md), ajouté par [PR #635](https://github.com/JM-Brun/wiki-knowledge/pull/635). Le concept et les trois sources restent `draft` ; l'audit localise les claims structurants, mais ne vaut pas validation globale.

- **Jolliffe & Cadima (2016), « Principal component analysis: a review and recent developments »**, *Philosophical Transactions of the Royal Society A*, 374(2065), 20150202, DOI [10.1098/rsta.2015.0202](https://doi.org/10.1098/rsta.2015.0202). Référence principale : optimisation de variance, formulation par valeurs propres et SVD, covariance vs corrélation, interprétation et limites.
- **Abdi & Williams (2010), « Principal component analysis »**, *WIREs Computational Statistics*, 2(4), 433–459, DOI [10.1002/wics.101](https://doi.org/10.1002/wics.101). Complément pédagogique sur scores, loadings, décomposition et validation de la représentation.
- **Documentation scikit-learn — `PCA`**, [API versionnée 1.9](https://scikit-learn.org/1.9/modules/generated/sklearn.decomposition.PCA.html), documentation 1.9.1 observée, consultée le 9 décembre 2026. Référence d'implémentation : centrage sans standardisation automatique, solveurs et blanchiment.

La revue de Jolliffe & Cadima rappelle que l'ACP est principalement descriptive et que le seuil de variance expliquée n'est pas une règle universelle. La documentation technique ne doit pas servir de preuve mathématique. Les sources primaires historiques ne sont pas nécessaires pour l'angle retenu, centré sur l'ACP moderne et son usage en science des données.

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

- [x] L'angle narratif est concret et ne masque pas la question scientifique.
- [x] Le concept pivot et les concepts centraux sont expliqués dans le brouillon.
- [x] Les calculs, exemples et claims centraux ont été vérifiés statiquement ; la revue claim par claim est consignée dans l'issue #175 contre la matrice Wiki Knowledge #635.
- [x] Le piège conceptuel est désamorcé : variance expliquée, reconstruction, covariance/corrélation et utilité prédictive sont distinguées.
- [x] Le transfert méthodologique est explicité, notamment le choix du prétraitement et de la représentation.
- [ ] L'atelier séparé, s'il est créé, teste l'objectif annoncé sans interrompre le récit.
- [ ] La durée est comprise entre 7 et 20 minutes par mesure réelle sur le rendu final.
- [ ] Le rendu final est autonome, accessible et sans dépendance à un dépôt privé.



## 12. État documentaire et conditions de validation

- **Intégration canonique :** le concept `principal-component-analysis` et ses trois fiches sources sont présents dans Wiki Knowledge `main` depuis la PR #624.
- **Traçabilité :** la matrice J21 est intégrée dans Wiki Knowledge par [PR #635](https://github.com/JM-Brun/wiki-knowledge/pull/635). La confrontation claim par claim avec l'article est consignée dans l'issue Knowledge Stories #175 ; les claims mathématiques centraux sont alignés avec Jolliffe & Cadima (2016), §§2(a) et 2(c)(i), équations (2.1)–(2.8).
- **Statut documentaire :** le concept et les trois fiches sources restent `draft`. Les corrections de notation du concept ont été intégrées par Wiki Knowledge PR #660 ; la correction locale de formule `\\qquad` de l'article a été intégrée par Knowledge Stories [PR #659](https://github.com/JM-Brun/knowledge-stories/pull/659), fusionnée le 17 décembre 2026.
- **Rédaction :** l'article autonome est présent dans `calendar/days/jour-21.qmd` depuis la PR #609 et conserve `draft: true`. Le manifeste reste `outline`.
- **Contrôle restant :** l'alignement claim/source est documenté, mais les statuts canoniques restent draft. La revue visuelle, l'accessibilité approfondie, la durée réelle et la validation humaine finale restent à effectuer dans #651.

Les localisateurs détaillés restent dans la note canonique Wiki Knowledge ; ne pas recopier une seconde matrice ici.
