---
title: "Complément d'audit — composants et couverture des idées fausses"
date: 2026-12-09
status: editorial-audit-draft
scope: "Composants Astro et correspondance M01–M22 avec le parcours R0"
---

# Complément d'audit — composants et couverture des idées fausses

> **Statut : audit de code et de contenu, pas validation de publication.** Lecture des sources du dépôt `main` au 9 décembre 2026. Aucun test navigateur, clavier réel, lecteur d'écran, responsive ou rendu de production n'a été exécuté.

## 1. Registre M01–M22 : correspondance avec le parcours cible

L'audit `editorial/twin-paradox-misconceptions-audit-2026-11-25.md`, §3, reste la source canonique des formulations exactes, corrections attendues et statuts de couverture. Cette table n'en duplique pas le contenu : elle relie chaque identifiant à la destination R0 proposée. Les statuts ne sont pas recalculés ici.

| ID | Destination R0 proposée | Contrôle de migration |
|---|---|---|
| M01 | Fondations temps propre + application | Référentiel, événements, datation et mesure locale toujours explicités |
| M02 | Simultanéité + asymétrie | Réciprocité limitée aux descriptions inertielles locales |
| M03 | Fondations temps propre + asymétrie | Temps propre intégré sur la trajectoire ; aucune pénalité additive d'accélération |
| M04 | Entrée + asymétrie | Suffisance de la relativité restreinte dans Minkowski affirmée |
| M05 | Application simultanéité | 1,8/8,2 désignent des événements terrestres différents ; horloge continue |
| M06 | Complément Doppler/signaux | Signal reçu séparé de simultanéité et lecture locale |
| M07 | Fondations temps propre | Invariance du temps propre justifiée indépendamment du référentiel de calcul |
| M08 | Fondations temps propre | Métrique de Minkowski et maximalité, non longueur euclidienne |
| M09 | Entrée Simon–Kara | Référentiel de Simon comme choix de calcul, jamais repos absolu |
| M10 | Application temps propre | Lignes d'univers complètes comparées entre mêmes événements |
| M11 | Entrée + asymétrie | Paradoxe comme tension avec l'intuition classique, non contradiction interne |
| M12 | Asymétrie + extension trois voyageurs | Pas de loi universelle « accéléré = plus jeune » |
| M13 | Temps propre + asymétrie | Accélération propre seule insuffisante ; trajectoire complète requise |
| M14 | Complément Doppler/signaux | Cadence reçue distincte des âges propres aux retrouvailles |
| M15 | Synthèse post-parcours | Lectures locales physiques et comparaison finale directe |
| M16 | Entrée + asymétrie | Demi-tour instantané explicitement idéalisé ; manœuvre réelle intégrée |
| M17 | Entrée + extension trois voyageurs | Station inertielle idéalisée distinguée de la Terre réelle |
| M18 | Fondations temps propre | Tests expérimentaux conservés avec limites ; aucune expérience présentée comme jumeaux littéraux |
| M19 | Fondations, transformations de Lorentz | Conventions de référentiel et borne c conservées |
| M20 | Fondations simultanéité + application | Synchronisation opérationnelle et statut des dates attribuées expliqués |
| M21 | Renvoi Wiki Knowledge / approfondissement | Hors cœur du parcours ; aucun détour non nécessaire |
| M22 | Entrée + approfondissement Mach | Mach et gravitation explicitement non nécessaires au cas standard |

La couverture doit être évaluée sur les passages réels et les activités, pas sur la présence d'un lien. La matrice M01–M22 ne crée ni 22 articles ni un second backlog : les validations restent pilotées par l'issue transversale #121 et les issues individuelles #180–#186.

## 2. Inspection des composants existants

### 2.1 `TwinsExplorer.astro`

Chemin : `src/components/TwinsExplorer.astro` (157 lignes).

**Fonction implémentée :**
- Modèle fixé à un demi-tour après 5 ans à 4 années-lumière, soit 0,8c.
- Trois choix par boutons radio natifs : référentiel terrestre, référentiel inertiel de l'aller, référentiel inertiel du retour.
- Calcul `earthTime = 5 - v × 4`, donnant 5, 1,8 et 8,2 ans.
- Diagramme SVG des deux lignes d'univers, des événements et du plan de simultanéité sélectionné.
- Titre et description SVG ; fieldset/legend ; labels associés aux radios ; focus-visible sur les labels ; mise en page responsive à partir de 42rem.

**Décision :** conserver et déplacer vers l'article de simultanéité, après la démonstration des dates. Le composant est une visualisation ciblée de la simultanéité, pas un explorateur générique du paradoxe.

**Contrôles avant validation :**
- Vérifier le comportement réel du focus avec les radios visuellement masquées.
- Vérifier l'annonce du résultat mis à jour avec lecteur d'écran : le readout n'est pas déclaré `aria-live`.
- Tester les largeurs 320/375/768/1280 px et zoom 200 %.
- Vérifier libellés, couleurs sans perception chromatique et SVG en lecteur d'écran.
- Confirmer qu'une seule instance est utilisée par page (noms et identifiants radio statiques).

### 2.2 `TwinsConceptDiagrams.astro`

Chemin : `src/components/TwinsConceptDiagrams.astro` (105 lignes). Trois figures SVG autonomes avec `title`, `desc` et légendes.

| Figure | Contenu | Destination proposée | Décision |
|---|---|---|---|
| 1 | Addition galiléenne de deux vitesses de 0,8c (1,6c) comparée à la composition relativiste (environ 0,976c) | Fondations, article sur transformations de Lorentz / composition | Déplacer ; ne pas conserver dans l'entrée des jumeaux comme prérequis obligatoire |
| 2 | Horloge lumineuse au repos/en mouvement, trajet vertical/diagonal et relation de dilatation temporelle | Fondations, article qui construit la dilatation du temps à partir de l'invariance de c | Déplacer après vérification de la cohérence avec les explications et figures déjà présentes |
| 3 | Lignes d'univers de Simon et Kara entre les mêmes événements | Application temps propre ou synthèse du parcours jumeaux | Conserver dans le parcours jumeaux ; harmoniser avec le diagramme quantitatif déjà présent |

**Point d'attention scientifique :** les figures sont explicitement schématiques. La troisième légende formule la maximalité inertielle ; elle doit rester accompagnée des hypothèses de Minkowski standard et des événements fixés. Le composant ne doit pas être déplacé en bloc : ses trois figures ont des fonctions et destinations différentes.

### 2.3 `ThreeTravellersExplorer.astro`

Chemin : `src/components/ThreeTravellersExplorer.astro` (203 lignes).

**Fonction implémentée :**
- Diagramme SVG des lignes d'univers Simon, Odile et Kara entre Terre et Zartha.
- Sélecteur de vitesse 0,6c / 0,8c / 0,9c et curseur temporel de 0 à 3 unités T.
- Calcul dynamique de gamma et des trois temps propres cumulés.
- Repères de rencontres aux instants T, 2T et 3T ; textes d'état rappelant à quelles rencontres une comparaison directe est possible.
- Zone de lecture dynamique déclarée `aria-live="polite"` ; labels explicites pour le sélecteur et le curseur ; titre et description SVG.
- Modèle par phases avec départs/arrivées/demi-tours instantanés, déclaré dans la légende.

**Décision :** conserver dans l'article d'extension trois voyageurs. Ne pas déplacer vers l'entrée ni confondre avec l'explorateur Simon–Kara.

**Contrôles avant validation :**
- Tester le curseur au clavier et la granularité des annonces live.
- Tester le changement de vitesse à chaque phase et aux quatre événements.
- Vérifier le calcul et les positions intermédiaires, pas seulement les rencontres.
- Vérifier les contrastes et la distinction des trois trajectoires sans couleur.
- Vérifier le rendu mobile et l'absence de débordement du SVG.
- Confirmer l'absence de conflit d'identifiants si plusieurs exemplaires sont rendus sur une page.

### 2.4 `PersonName.astro`

Chemin : `src/components/PersonName.astro` (24 lignes).

- Propriété `name` limitée à Simon, Kara ou Odile.
- Applique une couleur sémantique par personnage.
- En mode `forced-colors`, ajoute un soulignement pointillé.

**Décision :** conserver dans l'extension trois voyageurs et là où les noms colorés améliorent le suivi du scénario. Ne pas dépendre de la couleur seule : le nom reste écrit en texte et le code couleur doit être cohérent avec les diagrammes.

## 3. Écarts observés entre l'architecture R0 et les articles actuels

La lecture des fichiers `main` révèle des écarts encore présents. Ils ne doivent pas être corrigés avant validation R0 ; ils doivent figurer dans le plan de migration.

| ID | Fichier / emplacement actuel | Écart avec la cible R0 | Action après validation R0 |
|---|---|---|---|
| GAP-01 | `paradoxe-des-jumeaux.mdx`, « Le scénario de référence » | Révèle déjà 10 ans / 6 ans avant le chapitre d'application | Garder paramètres et événements ; reporter le résultat après la démonstration du temps propre |
| GAP-02 | Même fichier, « Pourquoi la réciprocité… » | Explique déjà le pivot du demi-tour et 1,8/8,2 avant le chapitre de simultanéité | Transformer cette partie en question/annonce ; déplacer la démonstration dans l'article de simultanéité |
| GAP-03 | Même fichier, « Explorer le demi-tour » | `TwinsExplorer` précède la construction de la simultanéité | Déplacer l'explorateur après la démonstration 1,8/8,2 |
| GAP-04 | Même fichier, « Préparation recommandée » | La composition des vitesses est encore présentée comme préparation interne des jumeaux | Déplacer le contenu dans les fondations ; conserver une référence facultative si utile |
| GAP-05 | Même fichier, « Le résultat en bref » | La synthèse révèle la résolution dans l'entrée | Déplacer la synthèse après le parcours essentiel ou la reformuler comme question |
| GAP-06 | Même fichier, `<TwinsConceptDiagrams />` | Le composant mélange composition, dilatation du temps et lignes d'univers dans l'entrée | Scinder les trois figures et les redistribuer selon leur fonction |
| GAP-07 | `temps-propre-paradoxe-jumeaux.mdx`, §§1–2 et 4 | Définitions et preuve générales encore dans l'article d'application | Déplacer le socle vers fondations, article 4 ; conserver l'application Simon/Kara |
| GAP-08 | `temps-propre-paradoxe-jumeaux.mdx`, §§5–6 et `asymetrie-paradoxe-jumeaux.mdx`, §§4–5 | Accélération et expérience de symétrie présentes dans les deux articles | Consolider après comparaison phrase par phrase ; préserver tout argument non redondant |
| GAP-09 | `simultaneite-relativite-restreinte.mdx`, §§1–2 | Synchronisation et construction générale encore dans l'article d'application | Déplacer vers fondations, article 3 ; conserver l'application 1,8/8,2 |
| GAP-10 | `twins-series.ts` et frontmatters | Entrée, composition et ordre des modules restent alignés sur l'ancienne architecture | Ne modifier qu'après R0 et selon le contrat canonique déjà documenté |

## 4. Responsabilités et suite

- L'issue #121 reste propriétaire de l'audit scientifique et pédagogique transversal, notamment de la validation des M01–M22.
- L'issue #367 reste propriétaire de la réconciliation entre fondations de relativité et parcours des jumeaux.
- L'issue #246 reste propriétaire de la cohérence des métadonnées des séries.
- Les issues #180–#186 restent propriétaires des validations article par article.
- Wiki Knowledge #167 reste propriétaire du corpus documentaire et de la provenance des claims.

Ce document est un complément de constat et de destination ; il ne crée pas de nouvelles unités de travail. Les écarts GAP-01 à GAP-10 sont des actions post-R0. Aucun n'est appliqué dans ce travail documentaire.

## 5. Contrôles encore nécessaires

- Comparer les diffs complets des PR #97–#100 aux articles actuels pour repérer les apports éventuellement perdus ou transformés.
- Relire les sources et localisateurs dans Wiki Knowledge pour chaque démonstration déplacée.
- Refaire les calculs des trois scénarios et vérifier leurs unités, conventions et événements communs.
- Tester les quatre composants dans le rendu publié après migration.
- Valider les 22 idées fausses avec une preuve ou activité et une localisation réelle dans le parcours.
- Faire valider R0 avant toute modification des articles et métadonnées.


## 6. Relevé des diffs historiques #97–#100

Les quatre diffs ont été récupérés depuis GitHub et leurs fichiers/hunks inventoriés. Ce contrôle confirme les séquences de provenance ci-dessous, mais ne constitue pas encore une comparaison ligne à ligne de chaque formulation historique avec les articles actuels.

| PR | Fichiers et volume du diff | Apport confirmé dans le diff | Conséquence pour la conservation |
|---|---|---|---|
| #97 | `paradoxe-des-jumeaux.mdx`, +76 lignes | Ajout du développement Clara–Noé : référentiel conservé par Clara, référentiels aller/retour de Noé, accélération propre, calcul 1,8/8,2 et 6,4 ans, continuité de la montre terrestre, question de compréhension | C'est une contribution substantielle, pas un simple changement de noms. Comparer les arguments et formulations au texte Simon–Kara actuel avant de décider si l'archive peut être seulement historique |
| #98 | `paradoxe-des-jumeaux.mdx`, +109 / −1 lignes | Ajout de l'expérience Simon–Odile–Kara et de la comparaison aux trois rencontres, avec hypothèses, tableau des durées et interprétation | La variante trois voyageurs a été ajoutée en complément au scénario initial ; elle ne remplaçait pas Clara–Noé |
| #99 | `ThreeTravellersExplorer.astro`, +202 lignes ; article, +39 / −45 lignes | Création de l'explorateur interactif et intégration dans l'article après les hypothèses, avant le tableau des rencontres | Conserver le composant et vérifier son emplacement actuel ; le passage à un article séparé doit préserver le texte et l'interaction |
| #100 | `PersonName.astro`, `TwinsCover.astro`, `TwinsExplorer.astro`, article ; modifications importantes (+152 / −95 lignes pour l'article) | Renommage du scénario principal Clara–Noé en Simon–Kara, introduction classique/relativiste des vitesses, code couleur des personnages, réparation des équations du cas à trois voyageurs et conservation de l'explorateur | La migration de noms a concerné le scénario principal ; elle n'autorise pas à considérer l'expérience trois voyageurs comme un simple renommage. Vérifier les couleurs, équations et contenu séparé actuels |

### Ce que ces diffs établissent — et ce qu'ils n'établissent pas

- PR #97 a bien introduit une explication complète de l'asymétrie dans le scénario Clara–Noé.
- PR #98 a ajouté une expérience distincte à trois voyageurs ; elle n'a pas remplacé le récit Clara–Noé.
- PR #99 a ajouté une interaction spécifique au scénario à trois voyageurs.
- PR #100 a renommé le scénario principal en Simon–Kara et a introduit des composants/repères sémantiques ; le scénario à trois voyageurs est resté présent.
- La comparaison avec les fichiers `main` actuels montre que l'article principal est maintenant Simon–Kara et que trois voyageurs dispose de son propre article et composant. Cela ne prouve pas que chaque nuance historique de Clara–Noé est conservée ailleurs.

**Action restante :** comparer le texte ajouté par #97 avec les sections actuelles de simultanéité et d'asymétrie, puis décider explicitement quels éléments sont déjà couverts, lesquels sont spécifiques à Clara–Noé et lesquels méritent une archive de provenance. Ne pas recopier le scénario entier dans le récit principal.


## 7. Comparaison ciblée de l'apport Clara–Noé de la PR #97 et de sa reprise dans #100

Les PR #97 et #100 sont toutes deux **fusionnées** (le 24 novembre 2026). La PR #100 reprend le scénario principal sous les noms Simon–Kara et conserve explicitement le raisonnement chiffré ajouté par #97.

**Apports de #97 repris dans #100 :**
- Clara/Simon conserve un seul référentiel inertiel pour toute l'histoire.
- Noé/Kara utilise deux référentiels inertiels successifs, avec accélération propre au demi-tour.
- Le passage de 1,8 à 8,2 ans est une réattribution de simultanéité, non un saut physique de l'horloge terrestre.
- L'accélération de coordonnées et l'accélération propre sont distinguées.
- La décomposition des dix années terrestres est explicitement conservée : **1,8 an pendant l'aller + 6,4 ans de changement de simultanéité + 1,8 an pendant le retour = 10 ans**.

**Trajectoire de cette démonstration dans l'historique :**
- Au commit de fusion de #100 (`033e2a7`), la décomposition figure encore dans `paradoxe-des-jumeaux.mdx`.
- Au commit de fusion de #127 (`dd6c9c2`), elle n'est plus dans l'article d'entrée. La PR #127 réorganise l'entrée autour du scénario, du demi-tour et des trois notions temporelles ; elle conserve 1,8 → 8,2 et 6,4 ans comme réattribution de simultanéité, mais ne reprend pas la somme des trois contributions.
- La recherche exacte dans les quatre articles actuels (`paradoxe-des-jumeaux.mdx`, `asymetrie-paradoxe-jumeaux.mdx`, `simultaneite-relativite-restreinte.mdx`, `temps-propre-paradoxe-jumeaux.mdx`) ne retrouve plus cette décomposition. Elle n'a donc pas été re-localisée dans les chapitres spécialisés après la réorganisation.

**Décision proposée :** réintroduire ce calcul dans l'article d'asymétrie ou dans une synthèse post-parcours, après la construction de la simultanéité. Il complète les deux dates 1,8/8,2 en montrant leur rôle dans la reconstitution de la durée terrestre. Ne pas le replacer dans l'entrée, qui doit rester sans résolution prématurée.

**Statut :** perte de présence explicite confirmée entre les versions fusionnées #100 et #127 ; destination éditoriale à arbitrer.

### Lecture physique à préserver si le calcul est réintroduit

La somme ne doit pas être présentée comme une addition de temps propres ni comme un vieillissement physique instantané de Simon. C'est une **décomposition de la date terrestre attribuée successivement par Kara** :
- sur le référentiel inertiel aller, l'événement terrestre simultané au demi-tour est daté de 1,8 an ;
- le changement de référentiel réattribue le même événement du vaisseau à l'événement terrestre daté de 8,2 ans, soit un écart de 6,4 ans entre les deux attributions ;
- sur le référentiel inertiel retour, la date terrestre progresse de 8,2 à 10 ans, soit 1,8 an.

L'addition reconstruit donc une progression de datations distantes dans deux conventions de simultanéité successives. Elle ne décrit pas une accélération de l'horloge de Simon, et les 6,4 ans ne sont pas un intervalle propre accumulé au demi-tour. Le passage doit être rapproché de la dérivation opérationnelle des dates 1,8/8,2 dans l'article de simultanéité.


## 8. État de validation du corpus Wiki Knowledge associé

Contrôle effectué le 9 décembre dans `wiki/concepts/paradoxe-des-jumeaux.md` et les fiches sources référencées par son champ `sources` :

- Le concept canonique référence **20 identifiants de source**.
- Les 20 fiches correspondantes existent sous `wiki/sources/` ; leur champ `lifecycle` est actuellement `draft`.
- Le package `docs/research/story-packages/twin-paradox.yml` contient **9 approches de sources** et une matrice comparative ; **8 évaluations** portent explicitement le statut `unreviewed`, tandis que l'approche primaire Minkowski n'a pas de champ `review_status` explicite.
- L'existence d'une fiche, d'une empreinte, d'un claim ou d'un localisateur ne vaut donc pas validation documentaire finale.
- Wiki Knowledge #167 reste ouvert et demande encore l'audit du corpus, la vérification des localisateurs, la revue des sources prioritaires et la résolution appariée du dossier Vavryčuk–Křížek / Lambare.

**Conséquence éditoriale :** les références présentes dans les frontmatters Knowledge Stories sont des pistes bibliographiques et une base de traçabilité, pas la preuve que les affirmations associées ont été validées. Avant de finaliser M01–M22 ou de déplacer des démonstrations, la chaîne doit être vérifiée pour chaque claim utilisé : fiche source → passage/localisateur → claim évalué → concept/synthèse → objectif et article.

**Dépendance propriétaire :** ne pas recopier les 20 fiches ni leur matrice dans Knowledge Stories. Le suivi du corpus reste exclusivement dans [Wiki Knowledge #167](https://github.com/JM-Brun/wiki-knowledge/issues/167) ; ce constat indique seulement le gate documentaire bloquant pour la validation éditoriale.
