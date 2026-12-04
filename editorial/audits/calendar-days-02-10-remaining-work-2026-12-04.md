# Audit éditorial et plan de travail — calendrier 2026, jours 2 à 10

Date : 4 décembre 2026  
Périmètre : articles publiés J02–J05 et dossiers de conception J06–J10.  
Nature : synthèse de l'état documentaire, des revues antérieures et des priorités éditoriales. Ce document ne vaut ni validation de publication, ni audit de rendu.

## Décision générale

Ne pas reprendre uniformément les neuf journées. Les audits antérieurs des J02–J05 et J08–J10 ont déjà documenté une partie des contrôles mathématiques. Le travail restant doit maintenant porter sur les écarts entre ces contrôles et les articles réellement lisibles : démonstration narrative, transfert vers une décision de data scientist, sources localisées, rendu et accessibilité.

Ordre de traitement retenu :

1. **J06 — paradoxe de Simpson** : relire indépendamment la première version en PR #405, vérifier les citations et contrôler le rendu avant toute promotion.
2. **J09 — fonctions de perte** : réconcilier le nouvel exemple numérique avec l'audit historique, puis rédiger autour du mauvais objectif optimisé.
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
| J06 — paradoxe de Simpson | Première version autonome dans [PR #405](https://github.com/JM-Brun/knowledge-stories/pull/405), en brouillon ; manifeste toujours au statut `outline` | Inversion construite à deux strates, calcul explicite des poids, distinction entre standardisation et effet causal | Relecture scientifique indépendante ; contrôler la pertinence des citations dans les sources intégrales ; relecture novice et durée réelle ; atelier séparé ; build, rendu et accessibilité. Ne pas promouvoir le statut avant validation humaine. |
| J07 — multicolinéarité | Squelette détaillé ; pas d'article dans `calendar/days/` | Démonstration exacte : même espace de prédiction, coefficients individuels instables | Reproduire les chiffres dans un script/version contrôlée ; documenter les données synthétiques ; vérifier les références et localisateurs ; rédiger sans dériver vers un cours de régression ou de régularisation ; distinguer explicitement prédiction, interprétation et causalité. |
| J08 — 7/10 contre 70/100 | Squelette détaillé ; audit de profondeur du 25/11 | Même estimation ponctuelle, mais force d'évidence différente | Vérifier les références et localisateurs ; rédiger en maintenant distincts vraisemblance, rapport de vraisemblance, p-value et probabilité du paramètre ; conserver la convention bilatérale du test exact ; valider calculs et rendu. |
| J09 — choix de la perte | Squelette détaillé ; audit de profondeur du 25/11, exemple depuis modifié | Le choix de la perte définit la quantité statistique ciblée | Réconcilier l'ancien exemple `(0,0,0,0,10)` de l'audit avec le nouvel exemple `(0,0,0,10,10)` du squelette. Les deux sont valides mais ne doivent pas être mélangés : le squelette actuel donne moyenne 4, somme des carrés 120, médiane 0, somme absolue 20 et quantile empirique 0,8 égal à 10. Mettre à jour la traçabilité, vérifier les sources et rédiger autour d'une décision dont la perte optimisée ne correspond pas au besoin métier. |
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

La première version de l'article est ouverte dans [PR #405](https://github.com/JM-Brun/knowledge-stories/pull/405), en brouillon. Elle cite Simpson (1951) pour la portée historique des tableaux de contingence et Hernán & Robins (*What If*) pour la standardisation et les hypothèses d'identification. Les localisateurs sont repris du dossier documentaire, mais chaque citation doit encore être contrôlée dans le texte intégral et reliée à l'affirmation qu'elle soutient. La cohérence arithmétique ne vaut ni validation scientifique indépendante ni validation du rendu.

## Contrôle ciblé du J07

Les résultats du jeu synthétique ont été recalculés indépendamment :

| `δ` | Corrélation | Coefficient de `x1` | Coefficient de `x2` | RSS |
|---:|---:|---:|---:|---:|
| 0,05 | 0,9999884 | 9,3442 | −4,3478 | 0,130072 |
| 0,005 | 0,9999999 | 48,4746 | −43,4783 | 0,130072 |

Les résultats du squelette sont cohérents aux arrondis près. L'explication par le sous-espace engendré est également le bon cœur pédagogique : pour tout δ non nul, les colonnes `(1, x1, x2)` engendrent le même espace que `(1, x1, z)`. Les valeurs ajustées restent donc identiques en arithmétique exacte, tandis que les coordonnées (coefficients) deviennent extrêmes lorsque δ diminue.

À conserver impérativement : la quasi-colinéarité n'implique pas automatiquement une mauvaise prédiction ; elle rend l'attribution individuelle des coefficients fragile. Le squelette ne doit pas présenter ce jeu synthétique comme un résultat empirique.

## Contrôle ciblé du J09

Le squelette actuel utilise `y = (0,0,0,10,10)` :

- moyenne et minimiseur quadratique : 4 ;
- somme des carrés au minimum : 120 ;
- médiane et minimiseur absolu : 0 ;
- somme des erreurs absolues au minimum : 20 ;
- quantile empirique d'ordre 0,8, avec la convention inverse de la fonction de répartition : 10.

Ces valeurs sont cohérentes. L'ancien audit J08–J10 documente un autre jeu, `(0,0,0,0,10)`, avec moyenne 2, somme des carrés 80, médiane 0 et somme absolue 10. Il faut conserver l'un des deux exemples dans la future page et mettre à jour l'autre document au moment de la rédaction. Recommandation : conserver le jeu actuel à deux valeurs hautes, qui rend plus visible la différence entre moyenne, médiane et quantile 80 %.

L'enjeu éditorial ne doit pas rester « L1 contre L2 ». Il faut montrer une décision où une prédiction centrale, une prévision haute ou un coût asymétrique répondent à des questions différentes. Distinguer la cible statistique, la fonction optimisée, la généralisation hors échantillon et la règle de décision.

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
