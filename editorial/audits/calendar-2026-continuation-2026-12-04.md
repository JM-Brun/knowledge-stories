# Revue de continuité éditoriale — calendrier 2026

Date : 4 décembre 2026  
Périmètre : état des jours 1 à 10 après les révisions J01–J03, révision en cours de J04 et qualification du travail restant.  
Nature : photographie d'avancement et preuve de revue ; ce document n'est pas un backlog et ne remplace aucune issue.

## 1. Résultat des révisions J01–J03

Les trois révisions éditoriales sont intégrées dans `main` :

| Jour | PR | Résultat éditorial | CI de la PR |
|---|---|---|---|
| J01 | [#390](https://github.com/JM-Brun/knowledge-stories/pull/390) | Production des données, unités observées, sélection, transformations et traçabilité | Quality checks et publication/build : succès |
| J02 | [#392](https://github.com/JM-Brun/knowledge-stories/pull/392) | Échantillonnage, couverture de la population, pondération et limites de correction ; description Astro réalignée | Quality checks et publication/build : succès |
| J03 | [#394](https://github.com/JM-Brun/knowledge-stories/pull/394) | Démonstration d'Anscombe conservée ; répétitions supprimées et transfert ML resserré | Quality checks et publication/build : succès |

Les trois PR sont fusionnées. Les exécutions vérifiées sur les commits de PR sont :
- J01 : [Quality checks](https://github.com/JM-Brun/knowledge-stories/actions/runs/47360726436) et [publication/build](https://github.com/JM-Brun/knowledge-stories/actions/runs/47360726204).
- J02 : [Quality checks](https://github.com/JM-Brun/knowledge-stories/actions/runs/47365029779) et [publication/build](https://github.com/JM-Brun/knowledge-stories/actions/runs/47365030006).
- J03 : [Quality checks](https://github.com/JM-Brun/knowledge-stories/actions/runs/47364922774) et [publication/build](https://github.com/JM-Brun/knowledge-stories/actions/runs/47364922985).

Une CI verte valide les contrôles automatisés exécutés ; elle ne vaut pas validation éditoriale humaine, inspection du rendu ni audit d'accessibilité.

## 2. J04 — resserrement éditorial en cours

Page : `calendar/days/jour-04.qmd`  
PR de révision : [#401](https://github.com/JM-Brun/knowledge-stories/pull/401) (ouverte ; CI en cours au moment de la revue).  
Issue propriétaire : [#156](https://github.com/JM-Brun/knowledge-stories/issues/156)  
Audit scientifique antérieur : [revue covariance et effectif équivalent du 30 novembre](jour-04-covariance-effective-sample-size-review-2026-11-30.md).

La révision actuelle conserve le fil principal :
1. deux capteurs soumis à des fluctuations communes ;
2. dérivation de `Var(X+Y)` et rôle du terme de covariance ;
3. effet de la corrélation sur la variance d'une moyenne ;
4. modèle additif séparant bruit propre, perturbation commune et biais ;
5. transfert vers les erreurs de modèles et les benchmarks.

Modifications éditoriales réalisées dans la branche de révision :
- suppression d'une section « La question » qui répétait la question déjà posée par l'ouverture ;
- suppression d'une transition redondante entre capteurs et ensembles de modèles ;
- condensation du transfert ML/LLM pour que le benchmark corrélé porte directement l'argument ;
- conservation de l'effectif indépendant équivalent, de ses hypothèses restrictives et du contre-exemple covariance nulle / dépendance.

Aucun calcul ni résultat numérique n'a été changé dans cette passe. L'audit du 30 novembre vérifie déjà les calculs de l'exemple équiprobable, la formule de variance, le modèle additif, la formule matricielle et l'exemple `m_eff ≈ 4,8` sous corrélation paire-à-paire commune. L'atelier contient déjà un cinquième exercice calculant le facteur d'inflation et l'effectif équivalent : il n'est donc pas nécessaire de créer un exercice doublon.

Cette révision n'est pas encore une validation de J04. La référence mathématique/statistique soutenant précisément `Var(wᵀX)=wᵀΣw` et les localisateurs de sources restent à renforcer ; la relecture novice, la durée réelle, le rendu et l'accessibilité restent à effectuer.

## 3. État documentaire du calendrier

Au moment de cette revue, le dépôt contient cinq articles Quarto (`jour-01.qmd` à `jour-05.qmd`) et cinq ateliers correspondants. Le manifeste marque J01–J05 comme `published`. Les jours J06–J24 sont au statut `outline` et disposent de squelettes éditoriaux ; ils ne sont pas des articles rédigés ni validés.

Les prochains sujets du premier bloc de squelettes sont :
- J06 — paradoxe de Simpson et inversion des résultats entre groupes ;
- J07 — redondance des variables et interprétation des coefficients ;
- J08 — inférence à partir d'un petit nombre d'observations ;
- J09 — choix de la fonction de perte et cible optimisée ;
- J10 — anisotropie, conditionnement et stabilité du pas de gradient.

Leur rédaction doit rester conditionnée à une revue du concept canonique, des sources, de l'exemple vérifiable et de la contribution pédagogique propre à chaque journée. Il ne faut pas transformer mécaniquement chaque squelette en article.

## 4. Travail restant — issues propriétaires

Les actions ci-dessous sont déjà suivies par leurs issues ; cette synthèse n'en crée pas de nouvelles et ne duplique pas leurs checklists.

| Périmètre | Issue propriétaire | État au 4 décembre |
|---|---|---|
| Revue finale J01, fond, sources et rendu | [#286](https://github.com/JM-Brun/knowledge-stories/issues/286) | Ouverte |
| Inspection navigateur et accessibilité J01 | [#228](https://github.com/JM-Brun/knowledge-stories/issues/228) | Ouverte |
| Validation du calendrier FR/EN | [#145](https://github.com/JM-Brun/knowledge-stories/issues/145) | Ouverte |
| Validation finale J02 | [#154](https://github.com/JM-Brun/knowledge-stories/issues/154) | Ouverte |
| Validation finale J03, dont source primaire Anscombe et rendu | [#155](https://github.com/JM-Brun/knowledge-stories/issues/155) | Ouverte |
| Validation finale J04 | [#156](https://github.com/JM-Brun/knowledge-stories/issues/156) | Ouverte |
| Validation finale J05 et alignement article/atelier | [#157](https://github.com/JM-Brun/knowledge-stories/issues/157) | Ouverte |

Les issues #154–#157 restent ouvertes à juste titre : la fusion des révisions et le succès de la CI ne démontrent ni la qualité du rendu, ni l'accessibilité, ni la validité des références, ni la durée réelle. Les squelettes J06–J10 ne doivent pas être suivis comme des articles à valider avant leur passage effectif en rédaction ; leurs travaux préparatoires restent dans les artefacts et issues propriétaires déjà existants.

## 5. Ordre de poursuite recommandé

1. Terminer J04 : vérifier les références et localisateurs, relire l'article comme un novice, mesurer la durée HTML, contrôler figures/formules/mobile/accessibilité, puis enregistrer les preuves sur le commit final dans #156.
2. Achever les validations J01–J03 en traitant les contrôles visuels et d'accessibilité déjà suivis dans #228, #286, #154 et #155 ; ne pas assimiler fusion et validation.
3. Faire la revue finale J05 dans #157, en particulier la distinction entropie prédictive / entropie conditionnelle / information mutuelle, les références et la cohérence de l'atelier.
4. Contrôler le parcours FR/EN du calendrier dans #145.
5. Auditer les squelettes J06–J10 avant rédaction, dans l'ordre du calendrier ; ne développer que les sujets dont l'angle, les sources et l'expérience pédagogique sont suffisamment établis.
6. Étendre ensuite l'audit aux jours J11–J24, sans les promouvoir prématurément au statut d'articles.

## 6. Limites de cette revue

Cette photographie s'appuie sur les sources du dépôt, les statuts GitHub et les exécutions CI visibles le 4 décembre 2026. Elle ne constitue pas une inspection visuelle du site publié, une mesure chronométrée, un audit WCAG complet ni une nouvelle validation indépendante de tous les calculs. Les audits ciblés datés antérieurement restent les preuves détaillées de leur périmètre ; ce document les relie à l'état courant sans réécrire leurs conclusions historiques.
