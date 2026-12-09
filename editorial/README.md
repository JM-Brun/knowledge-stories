# Editorial — index et statut documentaire

Dernière revue de l'inventaire : 2026-12-02.

Ce répertoire contient à la fois les règles éditoriales, les contrats techniques de publication, les dossiers de production et les traces d'audits. Ces objets n'ont pas le même cycle de vie. Cet index indique leur rôle et évite de traiter toute note ancienne comme une règle encore applicable.

## Pilotage des chantiers

La [feuille de route opérationnelle](operational-roadmap-2026-12-09.md) donne la vue consolidée des parcours, du calendrier, des articles indépendants, des dépendances et des critères de terminaison. Elle est une **vue de pilotage**, pas un registre canonique ni un backlog parallèle : les issues GitHub et les documents propriétaires restent les références détaillées. Vérifier les états des issues/PR avant toute reprise ; la feuille de route est datée et doit être actualisée lorsque les décisions ou dépendances changent.

## Référentiels actifs

Ces documents font autorité pour leur périmètre. En cas de divergence, ne pas recopier les règles dans un autre document : corriger le document propriétaire et référencer sa décision.

| Document | Responsabilité | Statut |
|---|---|---|
| [editorial-charter.md](editorial-charter.md) | Principes de qualité : rigueur, progression, preuves, contribution distinctive, accessibilité et confidentialité | Référentiel normatif |
| [knowledge-story-preparation.md](knowledge-story-preparation.md) | Transformation d'un dossier documentaire validé en squelette pédagogique ; frontière de responsabilité avec Wiki Knowledge | Référentiel de préparation |
| [publication-workflow.md](publication-workflow.md) | Gates de revue, validation humaine, traçabilité et passage vers la publication | Référentiel de publication |
| [atelier-editorial-model.md](atelier-editorial-model.md) | Modèle des articles/séries, statuts de génération du site, Atelier et temps de lecture | Référentiel du site éditorial |
| [story-blueprint-template.md](story-blueprint-template.md) | Gabarit détaillé d'un blueprint de story | Modèle actif |
| [article-template.md](article-template.md) | Gabarit de rédaction d'un article autonome | Modèle actif |

### Frontières à préserver

- La charte définit **ce qu'est un contenu de qualité** ; elle ne décrit pas les étapes opérationnelles.
- La préparation définit **comment passer de la documentation au plan pédagogique** ; elle s'arrête au squelette validable.
- Le workflow de publication définit **comment valider, publier et maintenir** un contenu ; il ne remplace pas la préparation.
- Le modèle de l'Atelier définit **les objets éditoriaux et leur représentation dans le site** ; il ne constitue pas un second workflow de publication.
- Les templates matérialisent les contrats ci-dessus sans devenir des référentiels concurrents.
- Wiki Knowledge reste propriétaire de la modélisation documentaire et de la provenance des sources ; Knowledge Stories reste propriétaire du blueprint, de la progression pédagogique et du contenu publié.

## Dossiers de production

Ces documents sont des artefacts de travail. Leur statut doit être évalué selon l'avancement du contenu correspondant, pas selon leur date de modification.

| Emplacement | Contenu | Traitement |
|---|---|---|
| [blueprints/](blueprints/) | Plans pédagogiques et décisions de conception, avec des statuts distincts : [J01 — limites des données](blueprints/jour-01-limits-of-data.md) est la référence éditoriale de la page publiée ; [J01 — réarchitecture](blueprints/jour-01-rearchitecture.md) est une proposition alternative non adoptée ; une copie historique très proche est conservée dans l’archive de l’ancien J01 (`archive/calendar-2026/jour-01/jour-01-rearchitecture.md`) ; [J05](blueprints/jour-05-predictive-uncertainty.md) et son [draft associé](drafts/calendar-2026/jour-05-predictive-uncertainty.qmd) forment une proposition alternative non adoptée, distincte de la page J05 actuellement déclarée `published` dans `calendar/data/calendar-2026.json` et rédigée dans `calendar/days/jour-05.qmd` ; [paradoxe des jumeaux](blueprints/twin-paradox.md) est un plan de progression à réconcilier avec la série existante et #121 ; [vitesse de la lumière](blueprints/vitesse-de-la-lumiere.md) est une proposition de recherche non validée | Conserver la distinction entre référence éditoriale publiée, proposition alternative non adoptée, plan de progression à arbitrer et proposition de recherche ; ne pas assimiler un blueprint à une autorisation de publication |
| [calendar-2026/skeletons/](calendar-2026/skeletons/) | Squelettes des journées futures du calendrier | Actifs ; vérifier leur correspondance avec le manifeste et les articles réels |
| [drafts/](drafts/) | Textes en cours de rédaction, dont [J05 — entropie prédictive, désaccord et calibration](drafts/calendar-2026/jour-05-predictive-uncertainty.qmd), associé à son blueprint | Brouillons internes non publiés ; la page publique existante reste la référence tant qu'une intégration n'a pas été revue et décidée |
| [backlog/future-calendar-ideas.md](backlog/future-calendar-ideas.md) | Réservoir de pistes extraites du calendrier 2026 | Idées non qualifiées ; aucune tâche ni priorité opérationnelle |
| [pitch-backlog.md](pitch-backlog.md) | Réservoir général de questions, angles et expériences candidates | Idées non qualifiées ; à rapprocher du réservoir calendrier, sans suivi de tâches |
| [notes/](notes/) | Notes de recherche, notamment [du plan complexe à la géométrie de Minkowski](notes/complex-numbers-and-minkowski-geometry.md), qui documente une analogie mathématique et des pistes d'intégration locales dans les articles FFT et temps propre | Matériau technique de recherche ; les décisions locales ne valent pas validation d'une story transversale ; ne pas présenter comme règle éditoriale |
| [paradoxe-des-jumeaux.md](paradoxe-des-jumeaux.md) | Ancien dossier de préparation avec matrice concise d'affirmations, sources et périmètres | Dossier historique complémentaire ; préserver les éléments de provenance non repris avant tout archivage, sans le traiter comme plan courant de la série |
| [benchmark-karatsuba.md](benchmark-karatsuba.md) | Référentiel comparatif de conception éditoriale autour de Karatsuba : qualités à préserver, non-régressions et critères de comparaison | Référentiel de recherche/conception ; à distinguer des audits de contenu et des tâches de réalisation, qui restent dans leurs issues propriétaires |

## Audits et décisions

Les audits sont des **preuves de revue datées**, pas des spécifications vivantes. Une case cochée décrit un constat à la date et sur la version examinées ; elle ne prouve pas l'état courant du site. Une case ouverte ne doit pas être convertie automatiquement en tâche : vérifier d'abord si elle a été traitée depuis et, si un travail reste nécessaire, utiliser son issue propriétaire.

| Document | Périmètre | Traitement à appliquer |
|---|---|---|
| [audits/article-by-article-karatsuba-twins-2026-11-25.md](audits/article-by-article-karatsuba-twins-2026-11-25.md) | Revue article par article des deux séries | Audit de référence, complété le 2 décembre : les durées déclarées et le parcours des jumeaux sont réconciliés avec les métadonnées courantes ; ce ne sont pas des durées chronométrées. Suivis propriétaires : #121 (fond pédagogique/scientifique jumeaux), #222 (cohérence transversale Karatsuba), #246 (projection et métadonnées des deux séries) |
| [audits/accessibility-rigor-depth-existing-stories-2026-11-25.md](audits/accessibility-rigor-depth-existing-stories-2026-11-25.md) | Audit transversal des histoires existantes | Source de constats ; ne pas maintenir en parallèle une seconde checklist opérationnelle |
| [audits/twin-paradox-learning-audit-2026-11-25.md](audits/twin-paradox-learning-audit-2026-11-25.md) | Progression pédagogique du paradoxe des jumeaux | Audit historique complété le 2 décembre : les corrections déjà intégrées sont distinguées des constats initiaux supersédés ; le socle de Lorentz à dériver ou à annoncer comme prérequis reste à arbitrer dans #121. Le rendu et les durées réelles ne sont pas validés par cet audit |
| [audits/calendar-2026-editorial-audit-and-decisions-2026-11-26.md](audits/calendar-2026-editorial-audit-and-decisions-2026-11-26.md) | Cadrage transversal et décisions J01–J24, avec mises à jour ultérieures | Dossier de décision principal du calendrier ; extraire les actions courantes dans les issues, conserver la traçabilité |
| [audits/calendar-2026-article-quality-review-2026-11-25.md](audits/calendar-2026-article-quality-review-2026-11-25.md) | Diagnostic initial de qualité des articles J01–J05 et des dossiers J06–J10 | Photographie de départ du 25 novembre ; ses recommandations ne sont pas un suivi actif. Les constats sont à lire avec l'audit consolidé du 26 novembre et les revues ciblées ultérieures |
| [audits/calendar-days-01-05.md](audits/calendar-days-01-05.md) | Première revue éditoriale des jours 1 à 5, photographie source au 24 novembre | Baseline historique supersédée pour le diagnostic courant par l'audit consolidé du 26 novembre et les revues ciblées du 30 novembre ; conserver comme trace de l'évolution des décisions, sans checklist active |
| [audits/calendar-generalist-boundary-2026-11-24.md](audits/calendar-generalist-boundary-2026-11-24.md) | Frontière entre vulgarisation généraliste et profondeur attendue | Décisions à intégrer à la charte si elles restent normatives ; conserver l'audit comme provenance |
| [audits/atelier-reading-times-and-series-2026-11-24.md](audits/atelier-reading-times-and-series-2026-11-24.md) | Temps de lecture et modèle des séries | À réconcilier avec atelier-editorial-model.md |
| [audits/jour-01-critical-review-2026-11-26.md](audits/jour-01-critical-review-2026-11-26.md), [audits/jour-01-visual-proof-2026-11-26.md](audits/jour-01-visual-proof-2026-11-26.md), [audits/jour-01-source-and-page-metadata-review-2026-11-30.md](audits/jour-01-source-and-page-metadata-review-2026-11-30.md) | Revues J01 : critique initiale, preuve visuelle d'une itération antérieure, provenance/métadonnées de la page actuelle | Les deux premières traces ne décrivent pas nécessairement la version publiée actuelle ; les conserver comme historique de conception, pas comme preuve du rendu courant. La revue claim → source du 30 novembre est achevée au niveau des sources ; contrôles navigateur/accessibilité dans #228, validation éditoriale finale dans #286 |
| [audits/jour-02-sampling-selection-review-2026-11-30.md](audits/jour-02-sampling-selection-review-2026-11-30.md), [audits/jour-03-anscombe-statistical-review-2026-11-30.md](audits/jour-03-anscombe-statistical-review-2026-11-30.md), [audits/jour-04-covariance-effective-sample-size-review-2026-11-30.md](audits/jour-04-covariance-effective-sample-size-review-2026-11-30.md), [audits/jour-05-workshop-alignment-2026-11-30.md](audits/jour-05-workshop-alignment-2026-11-30.md), [audits/calendar-2026-continuation-2026-12-04.md](audits/calendar-2026-continuation-2026-12-04.md) | Revues ciblées J02–J05 et photographie de continuité du calendrier au 4 décembre | Preuves datées de contrôles et d'avancement ; la photographie relie les PR fusionnées, l'édition J04 en cours et les issues propriétaires sans créer de backlog parallèle. Ne vaut pas validation du rendu ou accessibilité |
| [audits/calendar-days-02-10-remaining-work-2026-12-04.md](audits/calendar-days-02-10-remaining-work-2026-12-04.md) | État consolidé J02–J10 après les revues ciblées et contrôles complémentaires J06/J07/J09 | Synthèse de constats et priorités éditoriales ; ne crée pas de backlog parallèle. Les tâches restent dans les issues propriétaires #154–#162 |
| [audits/calendar-days-08-10-content-depth-2026-11-25.md](audits/calendar-days-08-10-content-depth-2026-11-25.md), [audits/calendar-2026-pages-01-05-rewrite-2026-11-26.md](audits/calendar-2026-pages-01-05-rewrite-2026-11-26.md) | Audit J08–J10 et compte rendu de réécriture source J01–J05 (PR #150) | Pour J01–J05, la réécriture est intégrée aux pages courantes ; ce rapport est une trace d'implémentation, pas une validation finale ni une preuve de rendu. Les suites restent dans #154–#157, #228 et #286 |
| [review-dossier-2026-11-23.md](review-dossier-2026-11-23.md), [review-arbres-recursion-complexite-2026-11-24.md](review-arbres-recursion-complexite-2026-11-24.md), [roadmap-series-and-minkowski-connection-2026-11-25.md](roadmap-series-and-minkowski-connection-2026-11-25.md), [twin-paradox-misconceptions-audit-2026-11-25.md](twin-paradox-misconceptions-audit-2026-11-25.md) | Dossiers de revue et de réflexion ciblés | Traces historiques à réconcilier avec les décisions et contenus actuels avant déplacement |

## Archives existantes

[archive/](archive/) contient des versions remplacées ou des éléments de production retirés du flux courant. L'archive conserve la provenance ; elle n'est pas un espace de travail actif. Le dossier du jour 1 sur les capteurs est historique et ne doit pas être réintroduit comme version courante du jour 1.

## Suivi du travail restant

Le suivi opérationnel est centralisé dans [l'issue #335 — Rationaliser le corpus éditorial sans créer de backlog parallèle](https://github.com/JM-Brun/knowledge-stories/issues/335). Les autres actions déjà attribuées restent dans leurs issues propriétaires (notamment #121, #145, #154–#157, #222, #228, #246, #271 et #286). Cet index n'est pas une seconde checklist : il décrit les catégories documentaires et leurs règles de traitement.

L'issue #335 couvre les travaux transversaux encore nécessaires :
- réconciliation des référentiels et de leurs frontières ;
- comparaison des audits J01–J05 avec les pages et issues actuelles ;
- qualification des audits comme preuves encore utiles, traces historiques ou documents supersédés ;
- rapprochement des réservoirs d'idées et des dossiers de production ;
- vérification des références avant tout déplacement ou renommage.

Aucun document ne doit être déplacé ou supprimé sur le seul critère de son ancienneté. Les audits conservent leur valeur de preuve ; les décisions non transférables et leur provenance doivent rester accessibles.

## Gouvernance du suivi

**Une seule source de vérité pour les tâches : GitHub Issues.**

- Une tâche ouverte doit correspondre à une issue identifiable. Si elle existe déjà, on la met à jour au lieu d'en créer une autre.
- Le GitHub Project est une **vue de pilotage des issues**, pas un deuxième backlog. Toute carte de tâche du Project doit référencer une issue ; ne pas créer d'éléments de travail autonomes ou « draft » dans le Project.
- Les champs de statut, priorité et itération sont renseignés sur les éléments du Project associés aux issues. Ils ne sont pas recopiés dans les documents Markdown.
- Les fichiers de ce répertoire peuvent contenir des référentiels, décisions, preuves d'audit, notes de recherche et idées non qualifiées. Ils ne portent pas de statut opérationnel, échéance, assignation ni checklist de tâches.
- Une idée ne devient planifiée qu'après qualification et création/identification de son issue. Le Project affiche ensuite cette même issue.
- Les documents nommés historiquement « backlog » sont des **réservoirs d'idées**, pas des listes de travail ni des registres de statut. Leur contenu ne doit pas être trié ou piloté comme des tâches.

## Règles de maintenance

- Toute règle durable doit avoir un document propriétaire unique.
- Tout audit doit préciser son périmètre, sa date et la version examinée.
- Toute action non résolue doit avoir une issue propriétaire unique ; le Project ne fait qu'en exposer le statut.
- Un document historique conserve son statut historique ; ne pas réécrire rétrospectivement ses constats comme s'ils décrivaient la version courante.
- Un déplacement ou une suppression exige une vérification des références et la conservation des décisions non transférables.
- Ne pas créer de workflow CI par document ou par concept pour maintenir cet index.
