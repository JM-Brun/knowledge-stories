# Audit éditorial et plan de travail — calendrier 2026, jours 2 à 10

Date : 4 décembre 2026  
Périmètre : articles publiés J02–J05 et dossiers de conception J06–J10.  
Nature : synthèse de l'état documentaire, des revues antérieures et des priorités éditoriales. Ce document ne vaut ni validation de publication, ni audit de rendu.

## Décision générale

Ne pas reprendre uniformément les neuf journées. Les audits antérieurs des J02–J05 et J08–J10 ont déjà documenté une partie des contrôles mathématiques. Le travail restant doit maintenant porter sur les écarts entre ces contrôles et les articles réellement lisibles : démonstration narrative, transfert vers une décision de data scientist, sources localisées, rendu et accessibilité.

Ordre de traitement retenu :

1. **J06 — paradoxe de Simpson** : relire indépendamment la première version en PR #405, vérifier les citations et contrôler le rendu avant toute promotion.
2. **J09 — fonctions de perte** : relire la première version autonome de la [PR #406](https://github.com/JM-Brun/knowledge-stories/pull/406), vérifier les localisateurs et contrôler le transfert vers la décision de capacité.
3. **J07 — multicolinéarité** : vérifier les chiffres et les sources, puis rédiger l'expérience sur l'instabilité des coefficients.
4. **J05 — incertitude prédictive** : reprendre le récit et rendre la conséquence décisionnelle concrète.
5. **J02–J04** : corrections ciblées et validation éditoriale, sans réécriture générale.
6. **J08 et J10** : finaliser les sources, rédiger, puis valider le rendu ; les démonstrations de conception sont déjà détaillées.

## État par journée

| Jour | État observé | Point fort à préserver | Travail restant prioritaire |
|---|---|---|---|
| J02 — échantillonnage et sélection | Article existant ; revue mathématique/documentaire du 30/11 | Distinguer population cible, sélection et changement de distribution ; exemple stratifié et collisionneur | Relecture novice ; vérifier atelier/corrections, durée HTML, figures, équations, navigation clavier et lecteur d'écran. Ne pas confondre biais de sélection et biais de collisionneur. |
| J03 — quartette d'Anscombe | Article existant ; revue statistique du 30/11 | Démontrer que les mêmes résumés et coefficients peuvent masquer des structures différentes | Relecture novice ; contrôler la place de « statistique suffisante » ; atelier, durée HTML, responsive et accessibilité. Préserver les arrondis et la précision ajoutés à l'audit. |
| J04 — covariance et dépendance | Article existant ; revue algébrique du 30/11 | Faire voir le coût de l'hypothèse d'indépendance et le rôle de la covariance | Vérifier l'alignement article/atelier ; rendre explicite la conséquence opérationnelle d'une incertitude sous-estimée ; contrôles HTML et accessibilité. Ne pas présenter l'effectif équivalent comme un nombre universel d'observations indépendantes. |
| J05 — entropie et incertitude prédictive | Article existant ; revue de cohérence avec l'atelier du 30/11 | Distinguer les sources d'incertitude plutôt que réduire toute incertitude à un score unique | Recentrer le récit sur une mauvaise décision concrète : collecter davantage de données alors que la cible est intrinsèquement ambiguë, ou traiter une instabilité de modèle comme une incertitude irréductible. Séparer incertitude épistémique, variabilité/ambiguïté irréductible et erreur de spécification. |
| J06 — paradoxe de Simpson | Première version autonome dans [PR #405](https://github.com/JM-Brun/knowledge-stories/pull/405), en brouillon ; manifeste toujours au statut `outline` | Inversion construite à deux strates, calcul explicite des poids, distinction entre standardisation et effet causal | Relecture scientifique et causale indépendante ; relecture novice et durée réelle ; atelier séparé ; revue visuelle desktop/mobile et accessibilité. Sources et localisateurs vérifiés. Tests, contrôles et rendu Quarto du calendrier réussis sur le commit final de PR #405 ; déploiement Pages ignoré. |
| J07 — multicolinéarité | Squelette détaillé ; pas d'article dans `calendar/days/` ; issue #159 documente une dépendance Wiki Knowledge absente | Démonstration exacte : même espace de prédiction, coefficients individuels instables | Ingestion ciblée de sources et validation d'un concept canonique dans Wiki Knowledge ; reproduire les chiffres dans un script/version contrôlée et documenter les données ; ensuite rédiger sans dériver vers un cours de régression ou de régularisation ; distinguer explicitement prédiction, interprétation et causalité. |
| J08 — 7/10 contre 70/100 | Squelette détaillé ; audit de profondeur du 25/11 | Même estimation ponctuelle, mais force d'évidence différente | Vérifier les références et localisateurs ; rédiger en maintenant distincts vraisemblance, rapport de vraisemblance, p-value et probabilité du paramètre ; conserver la convention bilatérale du test exact ; valider calculs et rendu. |
| J09 — choix de la perte | Première version autonome dans [PR #406](https://github.com/JM-Brun/knowledge-stories/pull/406), en brouillon ; manifeste toujours au statut `skeleton` | Même série construite, trois pertes et trois cibles ; choix du quantile relié au coût relatif de sous-capacité et de surcapacité | Relecture scientifique indépendante des hypothèses et du transfert métier ; relecture novice et durée réelle ; atelier séparé ; revue desktop/mobile et accessibilité. Sources et localisateurs vérifiés. Tests, contrôles et rendu Quarto du calendrier réussis sur le commit final de la PR #406 ; déploiement Pages ignoré. |
| J10 — géométrie de la descente de gradient | Squelette détaillé ; audit de profondeur du 25/11 | Quadratique anisotrope, facteurs de contraction par direction et rôle du conditionnement | Vérifier sources et localisateurs ; rédiger sans transformer l'article en cours général d'optimisation ; maintenir les garanties dans le cadre quadratique/convexe annoncé ; valider figures et rendu. |

## Contrôles déjà documentés

Les audits suivants restent les références de contrôle existantes ; ce document les synthétise sans les remplacer :

- [J02 — échantillonnage et sélection](jour-02-sampling-selection-review-2026-11-30.md)
- [J03 — quartette d'Anscombe](jour-03-anscombe-statistical-review-2026-11-30.md)
- [J04 — covariance et effectif équivalent](jour-04-covariance-effective-sample-size-review-2026-11-30.md)
- [J05 — cohérence article/atelier](jour-05-workshop-alignment-2026-11-30.md)
- [J08–J10 — profondeur des démonstrations](calendar-days-08-10-content-depth-2026-11-25.md)

Les contrôles numériques de conception ne valident pas automatiquement leur transcription dans les articles finaux. Toute modification d'un exemple doit être répercutée dans l'audit, l'atelier et les tests concernés.

## Vérification ciblée du J06

L'exemple construit dans le squelette est arithmétiquement cohérent :

| Strate | A | B |
|---|---:|---:|
| Faible risque | 9/10 = 90 % | 80/100 = 80 % |
| Haut risque | 1/100 = 1 % | 0/10 = 0 % |
| Brut | 10/110 = 9,1 % | 80/110 = 72,7 % |

A est meilleur dans chacune des deux strates, mais B est meilleur dans la comparaison brute parce que les compositions diffèrent. Avec des poids communs de 50 % par strate, les taux standardisés sont 45,5 % pour A et 40 % pour B.

La démonstration soutient une conclusion descriptive sur l'effet de composition. Elle ne prouve pas l'efficacité causale de A. La rédaction doit maintenir cette séparation : l'ajustement neutralise la différence de composition mesurée, tandis qu'une interprétation causale requiert des hypothèses d'identification supplémentaires (notamment échangeabilité conditionnelle, positivité et cohérence).

La première version de l'article est ouverte dans [PR #405](https://github.com/JM-Brun/knowledge-stories/pull/405), en brouillon. Elle cite Simpson (1951) pour la portée historique des tableaux de contingence et Hernán & Robins (*What If*) pour la standardisation et les hypothèses d'identification. Les titres, métadonnées et localisateurs ont été contrôlés dans les textes consultés ; Simpson ne doit pas être présenté comme la source de l'exemple numérique construit. La cohérence arithmétique et bibliographique ne vaut ni validation scientifique indépendante ni validation du rendu.

## Contrôle ciblé du J07

Les résultats du jeu synthétique ont été recalculés indépendamment :

| `δ` | Corrélation | Coefficient de `x1` | Coefficient de `x2` | RSS |
|---:|---:|---:|---:|---:|
| 0,05 | 0,9999884 | 9,3442 | −4,3478 | 0,130072 |
| 0,005 | 0,9999999 | 48,4746 | −43,4783 | 0,130072 |

Les résultats du squelette sont cohérents aux arrondis près. L'explication par le sous-espace engendré est également le bon cœur pédagogique : pour tout δ non nul, les colonnes `(1, x1, x2)` engendrent le même espace que `(1, x1, z)`. Les valeurs ajustées restent donc identiques en arithmétique exacte, tandis que les coordonnées (coefficients) deviennent extrêmes lorsque δ diminue.

À conserver impérativement : la quasi-colinéarité n'implique pas automatiquement une mauvaise prédiction ; elle rend l'attribution individuelle des coefficients fragile. Le squelette ne doit pas présenter ce jeu synthétique comme un résultat empirique.

## Contrôle ciblé du J09

La première version autonome est ouverte dans [PR #406](https://github.com/JM-Brun/knowledge-stories/pull/406). Elle conserve le jeu actuel `y = (0,0,0,10,10)` et ne mélange pas l'ancien exemple `(0,0,0,0,10)`, qui reste dans l'audit de profondeur historique.

Les valeurs ont été recalculées indépendamment :

- moyenne et minimiseur quadratique : 4 ; somme des carrés minimale : 120 ; MSE : 24 ;
- médiane et minimiseur absolu : 0 ; somme des erreurs absolues minimale : 20 ; MAE : 4 ;
- quantile empirique d'ordre 0,8, défini par l'inverse de la fonction de répartition empirique : 10 ;
- perte pinball au minimum : somme 6, moyenne 1,2 ;
- avec un coût unitaire de sous-capacité quatre fois supérieur au coût de surcapacité, le quantile cible vaut 0,8 ; les deux décisions extrêmes illustrées donnent un coût empirique de 80 pour une capacité 0 et de 30 pour une capacité 10.

Le fil narratif traduit le choix de la perte en conséquence de décision : la moyenne, la médiane et le quantile ne sont pas trois estimations concurrentes d'une même quantité. Le choix du quantile découle ici d'une hypothèse de coûts explicite, pas d'une supériorité générale.

La relecture scientifique indépendante, la vérification finale des sources et localisateurs, le rendu, la durée réelle, l'accessibilité et l'atelier restent à effectuer. Le manifeste conserve J09 au statut `skeleton`.

## Contrat commun de passage en article

Chaque journée doit passer les contrôles suivants avant d'être annoncée comme prête :

1. **Question et conséquence** : une situation précise, un problème de décision ou une interprétation erronée plausible.
2. **Mécanisme démontré** : calcul, preuve, expérience ou comparaison reproductible ; pas seulement une affirmation.
3. **Portée** : hypothèses, population/estimand, conventions et limites explicites.
4. **Conséquence professionnelle** : ce que le data scientist ferait ou interpréterait différemment.
5. **Sources traçables** : références vérifiées, localisateurs précis, distinction entre résultat sourcé et exemple construit.
6. **Autonomie** : aucune dépendance à un dépôt privé, un squelette éditorial ou une autre journée non publiée.
7. **Pédagogie** : exercices détaillés dans l'atelier séparé, jamais ajoutés au calendrier ; les questions de fin d'article restent brèves.
8. **Qualité de lecture** : durée réelle de 7 à 20 minutes, hiérarchie claire, pas de remplissage ni de commentaires évidents.
9. **Qualité technique** : build Quarto, liens, ancres, formules, figures, responsive, clavier, textes alternatifs et lecteur d'écran vérifiés.

## Suivi opérationnel

Les tâches restent dans leurs issues propriétaires ; cet audit n'est pas un backlog parallèle :

- J02 : [#154](https://github.com/JM-Brun/knowledge-stories/issues/154)
- J03 : [#155](https://github.com/JM-Brun/knowledge-stories/issues/155)
- J04 : [#156](https://github.com/JM-Brun/knowledge-stories/issues/156)
- J05 : [#157](https://github.com/JM-Brun/knowledge-stories/issues/157)
- J06 : [#158](https://github.com/JM-Brun/knowledge-stories/issues/158)
- J07 : [#159](https://github.com/JM-Brun/knowledge-stories/issues/159)
- J08 : [#160](https://github.com/JM-Brun/knowledge-stories/issues/160)
- J09 : [#161](https://github.com/JM-Brun/knowledge-stories/issues/161)
- J10 : [#162](https://github.com/JM-Brun/knowledge-stories/issues/162)

L'ordre de traitement proposé dans cet audit est une recommandation éditoriale, pas un statut de tâche. Toute modification du périmètre ou de la priorité doit être enregistrée dans l'issue concernée. Les audits ciblés restent des preuves datées et ne se substituent pas aux issues.

## Ce que cet audit ne prétend pas avoir fait

- Il ne crée ni ne valide les articles J06–J10.
- Il ne valide pas les sources intégrales de J06–J10 ; il identifie les vérifications restantes.
- Il ne remplace pas les audits détaillés J02–J05 et J08–J10.
- Il ne valide aucun rendu navigateur, responsive, lecteur d'écran ou déploiement.
- Il ne demande pas de nouvelle infrastructure, de workflow ou de registre : le suivi reste dans les dossiers éditoriaux existants.


---

## Addendum — synchronisation des états GitHub (7 décembre 2026)

Cet addendum actualise les statuts opérationnels sans réécrire l'état historique consigné le 4 décembre. Les tableaux et priorités précédents décrivent la situation à leur date ; les informations ci-dessous les remplacent pour le pilotage courant.

### J06 — paradoxe de Simpson

- [PR #405](https://github.com/JM-Brun/knowledge-stories/pull/405) fusionnée dans `main` le 7 décembre, merge commit `aaad21aae1d048f1041c57409b307ce1ba72a198`.
- Source intégrée : `calendar/days/jour-06.qmd`, blob `bd1948e5ac9bb2e8be696fe76f3332af4f28d6d0`.
- Quality checks et workflow de publication réussis sur le merge commit ; le déploiement Pages est donc passé par le pipeline avec succès.
- Cela ne constitue pas une revue visuelle, une validation d'accessibilité ni une décision éditoriale.
- Le manifeste et la page calendrier doivent rester au statut non publié tant que la décision éditoriale n'a pas été prise.
- Reste : revue scientifique indépendante du raisonnement causal, relecture novice et durée réelle, inspection navigateur desktop/mobile, clavier et lecteur d'écran, atelier séparé, puis décision humaine.

### J07 — multicolinéarité

- La première version autonome est dans [PR #407](https://github.com/JM-Brun/knowledge-stories/pull/407), désormais ouverte en revue (non brouillon).
- Head observé : `cc0d5aab47fec855a4f50fa2954c7d0e4495527c`. GitHub signalait la PR non mergeable lors de la synchronisation.
- Les contrôles verts historiques ne couvrent pas ce head ; les runs postérieurs ont été ignorés ou annulés. Aucune CI verte ne doit être revendiquée pour la version courante.
- Le diagnostic VIF a été précisé : régression auxiliaire avec constante, distinction inflation de variance / écart-type, hypothèses usuelles et absence de seuil universel.
- Reste : diagnostiquer la non-mergeabilité, vérifier les dépendances documentaires Wiki Knowledge et les sources, relancer les contrôles sur le head final, puis revue scientifique, novice, visuelle et accessibilité.

### J09 — fonctions de perte

- La première version autonome est dans [PR #406](https://github.com/JM-Brun/knowledge-stories/pull/406), ouverte en revue et mergeable lors de la synchronisation.
- Head observé : `e8afd775eb5053deb8592d87f4d0c2a9b16bc69a`.
- Tests, `npm run check`, build applicatif, rendu Quarto et vérifications de publication réussis sur ce head ; le déploiement Pages est ignoré sur l'événement PR.
- Les calculs et les localisateurs Gneiting (2011) et Koenker–Bassett (1978) sont documentés.
- Reste : revue scientifique indépendante du lien entre coûts et quantile, relecture novice et durée réelle, revue visuelle desktop/mobile, accessibilité, atelier séparé et décision humaine.

### Ordre de travail révisé

1. **J06** : terminer la validation de la version intégrée ; ne pas confondre succès du pipeline et validation de contenu.
2. **J09** : effectuer la revue scientifique indépendante ; les contrôles techniques du head courant sont déjà disponibles.
3. **J07** : résoudre la non-mergeabilité et rétablir une validation CI sur le head courant avant toute fusion.
4. **J08** : reprendre le dossier existant seulement après clarification des sources et conventions statistiques ; ne pas créer un second squelette.
5. **J02–J05** : conserver les corrections ciblées et les validations encore ouvertes ; ne pas relancer une réécriture générale.

### Règles de synchronisation

- Les issues #158, #159 et #161 restent les suivis individuels des J06, J07 et J09.
- Le manifeste du calendrier ne change pas par simple fusion d'une PR article.
- Les ateliers restent des livrables séparés et ne bloquent pas la revue scientifique de l'article principal, sauf si leur contenu est déjà référencé comme prérequis.
- Les validations navigateur/lecteur d'écran ne sont pas revendiquées par les builds CI.


---

## Addendum — remplacement de la PR J07 (7 décembre 2026)

Le diagnostic de divergence de la [PR #407](https://github.com/JM-Brun/knowledge-stories/pull/407) a conduit à la fermer comme remplacée. Sa branche était en avance de 18 commits et en retard de 2 sur `main`, avec des modifications concurrentes du dossier d'audit. La rédaction de l'article a été reprise depuis le `main` courant dans [PR #410](https://github.com/JM-Brun/knowledge-stories/pull/410).

- Le diff de #410 est limité à `calendar/days/jour-07.qmd` (267 lignes) ; aucune modification d'audit n'y est dupliquée.
- Comparaison Git : branche en avance d'un commit, sans retard ; PR signalée mergeable.
- Head : `181d6d72de1a20aaf13372dd2884bf5725920211`.
- Aucun contrôle automatisé n'est encore revendiqué sur ce head. Les anciens contrôles #1612/#1614 ne couvrent pas cette reprise.
- La PR #407 est fermée ; l'issue de suivi reste #159 et pointe désormais vers #410.

La revue scientifique, le rendu Quarto et la revue visuelle/accessibilité restent à effectuer. La dépendance documentaire Wiki Knowledge #444 reste en brouillon ; aucune ingestion sémantique complète n'est revendiquée.


### Correction de statut J09 après fusion — 7 décembre 2026

La [PR #406](https://github.com/JM-Brun/knowledge-stories/pull/406) est fusionnée (merge commit `3d8c03281ab15328675db1308ea51c85fc3d75d1`) et `calendar/days/jour-09.qmd` est intégré à `main`. La Quality checks du merge commit est réussie ; le workflow Pages déclenché sur le push est annulé, donc aucun déploiement réussi n'est revendiqué à partir de ce run. Les validations scientifique indépendante, novice, durée réelle, rendu visuel, accessibilité, atelier et décision humaine restent ouvertes. Le manifeste ne doit pas être promu sur la seule base de la fusion.


### Contrôles de la reprise J07 — 7 décembre 2026

Sur le head `bc76d7e9c0a91a2fca03a4686177943400c47def` de la [PR #410](https://github.com/JM-Brun/knowledge-stories/pull/410), Quality checks (run #1634) et le build Quarto / publication sur événement PR (run #1636) sont réussis. Le run Pages est un build de pull request et ne constitue pas un déploiement public. La reproduction indépendante du jeu numérique confirme les coefficients, corrélations, RSS et l'égalité des prédictions à environ `1.6e-13` près.

La PR #410 est mergeable. Restent la revue scientifique indépendante, la relecture novice et la durée réelle, l'inspection visuelle desktop/mobile, la vérification des liens/ancres et l'accessibilité. Ne pas promouvoir le statut du manifeste sur la seule base des contrôles automatisés.


### Précision de rang et head courant J07 — 7 décembre 2026

Une précision a été ajoutée à la preuve de la [PR #410](https://github.com/JM-Brun/knowledge-stories/pull/410) : dans le jeu construit, la matrice `(1, x1, z)` est de rang 3 ; les coefficients sont donc uniques pour tout `delta != 0`. L'égalité des espaces de prédiction ne dépend pas de cette condition de rang.

Head courant : `40999817ae6ec74f70711fbb02796400507a05e0`. Les contrôles précédemment réussis sur `bc76d7e` ne couvrent pas ce head. Quality checks (run #1641) et build Quarto (run #1643) ont été relancés et restent en cours ; ne pas revendiquer leur réussite avant leur conclusion.


### Résultat intermédiaire des contrôles J07 — 7 décembre 2026, 10:52 UTC

Sur le head `40999817ae6ec74f70711fbb02796400507a05e0`, Quality checks run #1641 est réussi. Le build Quarto run #1643 est encore en cours, sur le rendu du calendrier. Les runs #1639, #1640 et #1642 annulés pendant la transition draft → ready ne sont pas retenus comme preuves. Mettre à jour ce statut après conclusion de #1643.


### Conclusion des contrôles J07 — 7 décembre 2026

Sur le head `40999817ae6ec74f70711fbb02796400507a05e0` de la [PR #410](https://github.com/JM-Brun/knowledge-stories/pull/410), les deux workflows PR sont réussis : Quality checks run #1641 et build Quarto / publication run #1643. Le rendu du calendrier et les vérifications de publication sont passés. Le job de déploiement est ignoré sur événement PR ; aucun déploiement public n'est revendiqué. La PR est mergeable.

La revue scientifique indépendante, la relecture novice, la durée réelle, l'inspection visuelle desktop/mobile, les liens/ancres et l'accessibilité restent ouvertes. La validation humaine et le statut du manifeste ne sont pas déduits de la CI.


### Vérification du manifeste après les intégrations — 7 décembre 2026

Lecture directe de `calendar/data/calendar-2026.json` : J01–J05 sont au statut `published` ; J06, J07, J08, J09 et J10 restent au statut `outline`. Les fichiers articles intégrés ou présents dans des PR ne modifient pas implicitement ce statut. Les issues individuelles #158, #159, #160 et #161 ont été synchronisées pour refléter cette distinction.


---

## Addendum — état consolidé après intégrations et déploiement (7 décembre 2026, 12:55 UTC)

Ce complément remplace les statuts opérationnels antérieurs qui décrivaient encore J07 comme une PR ouverte ou un déploiement en attente. Il conserve les validations éditoriales comme étapes distinctes.

### J07 — article intégré et site déployé

- [PR #410](https://github.com/JM-Brun/knowledge-stories/pull/410) fusionnée à 11:53:01 UTC, merge commit `0b99647ae681975bbcb7a37170fb3b1a42dec3e6`.
- Quality checks sur le merge commit : run #1647 réussi. Le workflow Pages #1649 sur ce commit intermédiaire a été annulé.
- Après fusion de la PR d'audit #411, le commit consolidé `79f8ffc78573d806c73cfddb50016298643a6b5f` a été déployé : Quality checks #1648 et Pages #1650 réussis, y compris le rendu Quarto, la vérification de publication et le déploiement.
- L'article J07 est donc présent dans le site déployé. Le manifeste `calendar/data/calendar-2026.json` conserve néanmoins J07 au statut `outline` : la journée n'est pas promue dans le calendrier.
- Restent la revue scientifique indépendante, la relecture novice et la durée réelle, l'inspection visuelle desktop/mobile, les liens/ancres, l'accessibilité et la décision éditoriale.

### Audit documentaire

- [PR #411](https://github.com/JM-Brun/knowledge-stories/pull/411) fusionnée ; ce document consolidé est désormais dans `main`.
- La PR #411 n'ajoute pas de workflow ni de nouveau mécanisme de validation. Le suivi individuel reste dans les issues #158–#161.

### J08 — préparation statistique

- L'ancienne [PR #409](https://github.com/JM-Brun/knowledge-stories/pull/409) est fermée comme remplacée.
- [PR #412](https://github.com/JM-Brun/knowledge-stories/pull/412) reprend le squelette depuis le `main` courant ; son diff est limité à `editorial/calendar-2026/skeletons/jour-08.md`, la branche est en avance de deux commits et sans retard.
- Vérification des localisateurs : Casella–Berger §7.2.2, §8.2.1, §8.3.4 et §8.5.2 ; Wasserman §9.3, §10.2, §10.6 et exercice 15 du chapitre 10 (p. 173). §8.5.2 de Casella–Berger concerne le rapport de vraisemblance comme évidence entre deux hypothèses simples ; ne pas lui faire porter une interprétation générale des hypothèses composites.
- La convention bilatérale R est désormais documentée à partir du code source officiel : `binom.test` expose en R-devel `two.sided.method = c("minlike", "central")`, avec `minlike` par défaut. Pour (p_0=0{,}5), les deux conventions coïncident dans 7/10 et 70/100 ; ce n'est pas général pour (p_0\ne0{,}5). La version et la méthode devront être indiquées dans l'article.
- Le squelette reste un dossier de préparation ; les sources intégrales et la correspondance claim → localisateur sont à finaliser avant rédaction. Le manifeste conserve J08 au statut `outline`.

### Statuts du manifeste vérifiés

J01–J05 : `published`. J06–J10 : `outline`. La fusion des articles et le déploiement technique ne modifient pas ces statuts.
