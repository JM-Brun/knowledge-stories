# Feuille de route opérationnelle — Knowledge Stories

> **État de référence initial : 9 décembre 2026 ; actualisation calendrier et statuts documentaires : 14 décembre 2026.** Cette feuille de route est une vue de pilotage des chantiers actifs, pas un registre canonique supplémentaire. Les issues GitHub restent les unités de travail et les documents propriétaires restent les références détaillées. Les états ci-dessous sont des photographies datées, pas des preuves permanentes ; vérifier les issues et le manifeste avant toute décision.

## 1. Règles de pilotage

- **Une seule responsabilité par issue propriétaire.** Les issues transversales coordonnent ; les issues individuelles valident leur article ; Wiki Knowledge conserve sources, claims, localisateurs, concepts et synthèses.
- **Ne pas recopier les checklists.** Cette feuille de route donne l'ordre, les dépendances, les sorties attendues et les liens vers les suivis propriétaires.
- **Séparer les états** : idée non qualifiée, squelette, blueprint à arbitrer, rédaction, revue, publié. Un fichier présent ou une CI verte ne signifie pas « validé ».
- **Ne pas lancer une rédaction dépendante avant validation du modèle pédagogique et des preuves.**
- **Pas de backlog concurrent, de registre bis ni de workflow par article/concept.**
- **Architecture à préserver :** workflows = procédures ; skills = orchestration des responsabilités ; registries = données canoniques ; validators = invariants. `wk-workspace` coordonne les interfaces locales.

## 2. Vue synthétique

| Chantier | État au 09/12 | Prochaine sortie vérifiable | Suivi propriétaire |
|---|---|---|---|
| Entropie | Modélisation avancée ; arbitrage global et synchronisation encore ouverts | Décision humaine sur les cinq blueprints, puis vue Atelier synchronisée et figures accessibles | [#365](https://github.com/JM-Brun/knowledge-stories/issues/365) |
| Karatsuba / multiplication rapide | Cinq articles structurés ; audit transversal et validations individuelles à terminer | Revue transversale rendue + validations individuelles clôturées ou réserves acceptées | [#222](https://github.com/JM-Brun/knowledge-stories/issues/222), [#246](https://github.com/JM-Brun/knowledge-stories/issues/246) |
| Paradoxe des jumeaux | Parcours existant riche ; validation scientifique/pédagogique et articulation avec les fondations en cours | Arbitrage R0, migration sans perte, puis validations scientifiques et de rendu | [#121](https://github.com/JM-Brun/knowledge-stories/issues/121), [#367](https://github.com/JM-Brun/knowledge-stories/issues/367) |
| Fondations de la relativité | Blueprint et réconciliation documentaire intégrés par PR #433 ; architecture cible encore soumise à arbitrage humain | Décision R0 dans #367, puis migration des articles et métadonnées selon le partage retenu | [#367](https://github.com/JM-Brun/knowledge-stories/issues/367), [PR #433 fusionnée](https://github.com/JM-Brun/knowledge-stories/pull/433) |
| Énergie libre / inférence active | Un article socle ; pistes de suite non validées | Modèle de progression et exemple filé validés avant rédaction | [#382](https://github.com/JM-Brun/knowledge-stories/issues/382) |
| Calendrier 2026 | 5/24 journées au statut `published`, J06–J24 `outline` | Terminer les revues J01–J05 ; décider puis produire les journées suivantes dans l'ordre priorisé | [#145](https://github.com/JM-Brun/knowledge-stories/issues/145) |
| Articles indépendants | Plusieurs dossiers et issues existent ; priorisation transversale insuffisamment explicite | Inventaire des contenus réellement actifs et décision terminer / différer / abandonner | [#192](https://github.com/JM-Brun/knowledge-stories/issues/192), [#193](https://github.com/JM-Brun/knowledge-stories/issues/193), [#194](https://github.com/JM-Brun/knowledge-stories/issues/194) |
| Infrastructure éditoriale | Modèle, manifeste et vues de révision en place ; contrôles finaux à documenter | Validation de la projection, des métadonnées et des rendus, sans nouveau système de suivi | [#246](https://github.com/JM-Brun/knowledge-stories/issues/246), [#271](https://github.com/JM-Brun/knowledge-stories/issues/271), [#377](https://github.com/JM-Brun/knowledge-stories/issues/377) |

**Inventaire exact des séries :** le registre `src/data/series.ts` expose trois séries générales (Karatsuba, énergie libre, jumeaux). Entropie possède un modèle de révision dédié dans `src/data/entropy-series.ts`. Il faut donc piloter quatre parcours éditoriaux, sans prétendre qu'ils sont tous enregistrés de la même façon.

## 3. Chemins d'accomplissement par chantier

### 3.1 Entropie — priorité de stabilisation, rédaction bloquée

**Référence de travail :** `editorial/audits/entropy-series-remaining-work-2026-12-08.md`, `editorial/audits/entropy-series-conceptual-review-2026-12-08.md`, `editorial/blueprints/entropy/`.

1. Terminer les exigences transversales qui restent non sourcées (notamment localisateurs Cover–Thomas/Kraft) et distinguer claims prouvés algébriquement, claims sourcés et limites.
2. Faire valider ensemble la question directrice, le public, la promesse, les prérequis, l'ordre et les cinq blueprints dans [#365](https://github.com/JM-Brun/knowledge-stories/issues/365).
3. **Synchronisation partielle déjà intégrée** : la PR #419 a aligné `src/data/entropy-series.ts`, la vue Atelier noindex et la synthèse sur l'état des cinq blueprints au 7 décembre. Les PR #426, #427 et #428 ont ensuite modifié les blueprints ; leurs dernières corrections ne sont pas encore répercutées dans les données Atelier. Après l'arbitrage global, synchroniser ces seules différences dans les fichiers existants, sans créer un second registre.
4. Produire les cinq figures spécifiées, avec hypothèses, légendes autonomes, unités et textes alternatifs ; ne reprendre une figure dans la vue de révision que si elle aide réellement à réviser.
5. Exécuter les contrôles techniques sur le `main` courant (`npm test`, `npm run check`, `npm run build`) puis vérifier les routes, ancres, liens, clavier, lecteur d'écran, responsive, charge cognitive et durées. La PR #419 a été fusionnée sans preuve de réussite CI disponible ; ne pas lui attribuer de validation technique.
6. Faire la revue humaine globale des cinq fiches et de leur représentation ; décider explicitement du statut de publication de la vue Atelier.
7. Rédiger les articles développés uniquement après validation globale.

**Terminé quand :** les cinq blueprints et transitions sont acceptés, les exigences de preuve restantes sont résolues ou explicitement exclues, la vue et les figures correspondent au modèle accepté, et les contrôles humains/techniques sont consignés. La fusion d'une PR ou une CI verte ne suffit pas.

### 3.2 Karatsuba — terminer l'audit plutôt que restructurer

**Références :** [#222](https://github.com/JM-Brun/knowledge-stories/issues/222), [#246](https://github.com/JM-Brun/knowledge-stories/issues/246), [#140](https://github.com/JM-Brun/knowledge-stories/issues/140), [#188](https://github.com/JM-Brun/knowledge-stories/issues/188), [#189](https://github.com/JM-Brun/knowledge-stories/issues/189), [#190](https://github.com/JM-Brun/knowledge-stories/issues/190), [#191](https://github.com/JM-Brun/knowledge-stories/issues/191).

1. Achever les validations individuelles des cinq articles (#140 et #188–#191), ou documenter l'acceptation explicite de chaque réserve.
2. Vérifier sur le site publié la page de série, les cinq URL, l'ordre, les rôles et les transitions.
3. Vérifier que le cinquième article reste un approfondissement facultatif.
4. Contrôler rendu desktop/mobile, formules, figures, clavier, accessibilité, sources et durées déclarées.
5. Reporter les seuls constats transversaux dans #222 ; maintenir #246 propriétaire de la cohérence générique des métadonnées.

**Terminé quand :** cinq validations individuelles sont terminées ou leurs réserves acceptées, le parcours rendu est cohérent et accessible, et #222 ne contient plus de contrôle transversal bloquant. Ne pas réouvrir la structuration déjà livrée par la PR #219.

### 3.3 Jumeaux et fondations de la relativité — deux parcours liés, pas fusionnés

**Références :** [#121](https://github.com/JM-Brun/knowledge-stories/issues/121), [#367](https://github.com/JM-Brun/knowledge-stories/issues/367), [PR #433](https://github.com/JM-Brun/knowledge-stories/pull/433), audit `editorial/audits/relativity-learning-architecture-reconciliation-2026-12-09.md`.

1. Prendre acte de la fusion de la PR #433 (9 décembre) : la réconciliation documentaire et les squelettes restaurés sont intégrés dans `main`. Cette fusion ne vaut pas approbation humaine de R0 ni autorisation de migrer les articles.
2. Faire arbitrer R0 : fondations autonomes en série liée ; entrée des jumeaux autonome ; parcours essentiel jumeaux temps propre → simultanéité → asymétrie.
3. Décider le partage exact du temps propre : construction générale dans les fondations, application numérique Simon/Kara dans les jumeaux, sans dupliquer définition ni preuve.
4. Réconcilier les huit modules du blueprint lumière avec le format public compact proposé ; conserver les modules comme matrice de couverture, sans imposer huit articles.
5. Vérifier les sources, claims, hypothèses et localisateurs dans Wiki Knowledge (#197 pour les fondations, #167 pour le dossier jumeaux).
6. Après arbitrage, mettre à jour les blueprints, appartenances, rôles, ordres et liens ; #246 reste propriétaire des invariants de métadonnées.
7. Valider scientifiquement et pédagogiquement les articles existants (#180–#186), puis navigation, figures, signaux/Doppler, accessibilité et rendu.

**Terminé quand :** l'arbitrage humain est consigné, les deux parcours ont des prérequis explicites et aucune preuve/contribution utile n'est perdue ou dupliquée, les sources sont validées dans Wiki Knowledge, et les contrôles éditoriaux et techniques sont documentés.

### 3.4 Énergie libre / inférence active — ne pas convertir les pistes en articles par défaut

**Référence :** [#382](https://github.com/JM-Brun/knowledge-stories/issues/382), `editorial/audits/active-inference-series-source-audit-2026-12-03.md`.

1. Récupérer les sources canoniques et localisateurs depuis Wiki Knowledge.
2. Vérifier les décompositions de l'énergie libre attendue et les conventions de signe.
3. Séparer explicitement inférence sur états latents, apprentissage des paramètres et apprentissage de structure.
4. Construire un exemple filé qui distingue états latents, paramètres, préférences et politiques.
5. Identifier une comparaison empirique discriminante avec un modèle concurrent.
6. Valider objectifs, prérequis, transitions et frontières de chaque contribution.
7. Mettre à jour la vue de révision après arbitrage seulement ; décider ensuite si une ou plusieurs nouvelles contributions sont justifiées.

**Terminé quand :** la progression et le périmètre sont acceptés, les claims centraux ont une provenance suffisante et chaque proposition d'article a un objectif distinct. Aucun nombre d'articles n'est présupposé.

### 3.5 Calendrier Data Science & Machine Learning 2026 — publication pilotée par décision

**Source d'état :** `calendar/data/calendar-2026.json`, vérifiée le 14 décembre 2026. J01–J05 sont `published` ; J06–J24 restent `outline`. Le compteur est donc toujours 5/24. Ce statut ne décrit pas à lui seul la maturité des fichiers : plusieurs journées en `outline` ont un brouillon intégré dans `main`, tandis que d'autres n'ont qu'un squelette. Les issues individuelles font foi pour ce détail.

**Mise à jour des journées avancées — 14 décembre :**
- **J20** : brouillon autonome intégré et toujours `draft: true` ; manifeste `outline`. Le concept et les cinq sources sont dans Wiki Knowledge `main`, statut `reviewed`. La PR [#599](https://github.com/JM-Brun/knowledge-stories/pull/599) précise la portée de Meyes et al. et de Montgomery ; [#600](https://github.com/JM-Brun/knowledge-stories/pull/600) corrige les délimiteurs mathématiques Quarto (`$...# Feuille de route opérationnelle — Knowledge Stories

> **État de référence initial : 9 décembre 2026 ; actualisation calendrier et statuts documentaires : 14 décembre 2026.** Cette feuille de route est une vue de pilotage des chantiers actifs, pas un registre canonique supplémentaire. Les issues GitHub restent les unités de travail et les documents propriétaires restent les références détaillées. Les états ci-dessous sont des photographies datées, pas des preuves permanentes ; vérifier les issues et le manifeste avant toute décision.

## 1. Règles de pilotage

- **Une seule responsabilité par issue propriétaire.** Les issues transversales coordonnent ; les issues individuelles valident leur article ; Wiki Knowledge conserve sources, claims, localisateurs, concepts et synthèses.
- **Ne pas recopier les checklists.** Cette feuille de route donne l'ordre, les dépendances, les sorties attendues et les liens vers les suivis propriétaires.
- **Séparer les états** : idée non qualifiée, squelette, blueprint à arbitrer, rédaction, revue, publié. Un fichier présent ou une CI verte ne signifie pas « validé ».
- **Ne pas lancer une rédaction dépendante avant validation du modèle pédagogique et des preuves.**
- **Pas de backlog concurrent, de registre bis ni de workflow par article/concept.**
- **Architecture à préserver :** workflows = procédures ; skills = orchestration des responsabilités ; registries = données canoniques ; validators = invariants. `wk-workspace` coordonne les interfaces locales.

## 2. Vue synthétique

| Chantier | État au 09/12 | Prochaine sortie vérifiable | Suivi propriétaire |
|---|---|---|---|
| Entropie | Modélisation avancée ; arbitrage global et synchronisation encore ouverts | Décision humaine sur les cinq blueprints, puis vue Atelier synchronisée et figures accessibles | [#365](https://github.com/JM-Brun/knowledge-stories/issues/365) |
| Karatsuba / multiplication rapide | Cinq articles structurés ; audit transversal et validations individuelles à terminer | Revue transversale rendue + validations individuelles clôturées ou réserves acceptées | [#222](https://github.com/JM-Brun/knowledge-stories/issues/222), [#246](https://github.com/JM-Brun/knowledge-stories/issues/246) |
| Paradoxe des jumeaux | Parcours existant riche ; validation scientifique/pédagogique et articulation avec les fondations en cours | Arbitrage R0, migration sans perte, puis validations scientifiques et de rendu | [#121](https://github.com/JM-Brun/knowledge-stories/issues/121), [#367](https://github.com/JM-Brun/knowledge-stories/issues/367) |
| Fondations de la relativité | Blueprint et réconciliation documentaire intégrés par PR #433 ; architecture cible encore soumise à arbitrage humain | Décision R0 dans #367, puis migration des articles et métadonnées selon le partage retenu | [#367](https://github.com/JM-Brun/knowledge-stories/issues/367), [PR #433 fusionnée](https://github.com/JM-Brun/knowledge-stories/pull/433) |
| Énergie libre / inférence active | Un article socle ; pistes de suite non validées | Modèle de progression et exemple filé validés avant rédaction | [#382](https://github.com/JM-Brun/knowledge-stories/issues/382) |
| Calendrier 2026 | 5/24 journées au statut `published`, J06–J24 `outline` | Terminer les revues J01–J05 ; décider puis produire les journées suivantes dans l'ordre priorisé | [#145](https://github.com/JM-Brun/knowledge-stories/issues/145) |
| Articles indépendants | Plusieurs dossiers et issues existent ; priorisation transversale insuffisamment explicite | Inventaire des contenus réellement actifs et décision terminer / différer / abandonner | [#192](https://github.com/JM-Brun/knowledge-stories/issues/192), [#193](https://github.com/JM-Brun/knowledge-stories/issues/193), [#194](https://github.com/JM-Brun/knowledge-stories/issues/194) |
| Infrastructure éditoriale | Modèle, manifeste et vues de révision en place ; contrôles finaux à documenter | Validation de la projection, des métadonnées et des rendus, sans nouveau système de suivi | [#246](https://github.com/JM-Brun/knowledge-stories/issues/246), [#271](https://github.com/JM-Brun/knowledge-stories/issues/271), [#377](https://github.com/JM-Brun/knowledge-stories/issues/377) |

**Inventaire exact des séries :** le registre `src/data/series.ts` expose trois séries générales (Karatsuba, énergie libre, jumeaux). Entropie possède un modèle de révision dédié dans `src/data/entropy-series.ts`. Il faut donc piloter quatre parcours éditoriaux, sans prétendre qu'ils sont tous enregistrés de la même façon.

## 3. Chemins d'accomplissement par chantier

### 3.1 Entropie — priorité de stabilisation, rédaction bloquée

**Référence de travail :** `editorial/audits/entropy-series-remaining-work-2026-12-08.md`, `editorial/audits/entropy-series-conceptual-review-2026-12-08.md`, `editorial/blueprints/entropy/`.

1. Terminer les exigences transversales qui restent non sourcées (notamment localisateurs Cover–Thomas/Kraft) et distinguer claims prouvés algébriquement, claims sourcés et limites.
2. Faire valider ensemble la question directrice, le public, la promesse, les prérequis, l'ordre et les cinq blueprints dans [#365](https://github.com/JM-Brun/knowledge-stories/issues/365).
3. **Synchronisation partielle déjà intégrée** : la PR #419 a aligné `src/data/entropy-series.ts`, la vue Atelier noindex et la synthèse sur l'état des cinq blueprints au 7 décembre. Les PR #426, #427 et #428 ont ensuite modifié les blueprints ; leurs dernières corrections ne sont pas encore répercutées dans les données Atelier. Après l'arbitrage global, synchroniser ces seules différences dans les fichiers existants, sans créer un second registre.
4. Produire les cinq figures spécifiées, avec hypothèses, légendes autonomes, unités et textes alternatifs ; ne reprendre une figure dans la vue de révision que si elle aide réellement à réviser.
5. Exécuter les contrôles techniques sur le `main` courant (`npm test`, `npm run check`, `npm run build`) puis vérifier les routes, ancres, liens, clavier, lecteur d'écran, responsive, charge cognitive et durées. La PR #419 a été fusionnée sans preuve de réussite CI disponible ; ne pas lui attribuer de validation technique.
6. Faire la revue humaine globale des cinq fiches et de leur représentation ; décider explicitement du statut de publication de la vue Atelier.
7. Rédiger les articles développés uniquement après validation globale.

**Terminé quand :** les cinq blueprints et transitions sont acceptés, les exigences de preuve restantes sont résolues ou explicitement exclues, la vue et les figures correspondent au modèle accepté, et les contrôles humains/techniques sont consignés. La fusion d'une PR ou une CI verte ne suffit pas.

### 3.2 Karatsuba — terminer l'audit plutôt que restructurer

**Références :** [#222](https://github.com/JM-Brun/knowledge-stories/issues/222), [#246](https://github.com/JM-Brun/knowledge-stories/issues/246), [#140](https://github.com/JM-Brun/knowledge-stories/issues/140), [#188](https://github.com/JM-Brun/knowledge-stories/issues/188), [#189](https://github.com/JM-Brun/knowledge-stories/issues/189), [#190](https://github.com/JM-Brun/knowledge-stories/issues/190), [#191](https://github.com/JM-Brun/knowledge-stories/issues/191).

1. Achever les validations individuelles des cinq articles (#140 et #188–#191), ou documenter l'acceptation explicite de chaque réserve.
2. Vérifier sur le site publié la page de série, les cinq URL, l'ordre, les rôles et les transitions.
3. Vérifier que le cinquième article reste un approfondissement facultatif.
4. Contrôler rendu desktop/mobile, formules, figures, clavier, accessibilité, sources et durées déclarées.
5. Reporter les seuls constats transversaux dans #222 ; maintenir #246 propriétaire de la cohérence générique des métadonnées.

**Terminé quand :** cinq validations individuelles sont terminées ou leurs réserves acceptées, le parcours rendu est cohérent et accessible, et #222 ne contient plus de contrôle transversal bloquant. Ne pas réouvrir la structuration déjà livrée par la PR #219.

### 3.3 Jumeaux et fondations de la relativité — deux parcours liés, pas fusionnés

**Références :** [#121](https://github.com/JM-Brun/knowledge-stories/issues/121), [#367](https://github.com/JM-Brun/knowledge-stories/issues/367), [PR #433](https://github.com/JM-Brun/knowledge-stories/pull/433), audit `editorial/audits/relativity-learning-architecture-reconciliation-2026-12-09.md`.

1. Prendre acte de la fusion de la PR #433 (9 décembre) : la réconciliation documentaire et les squelettes restaurés sont intégrés dans `main`. Cette fusion ne vaut pas approbation humaine de R0 ni autorisation de migrer les articles.
2. Faire arbitrer R0 : fondations autonomes en série liée ; entrée des jumeaux autonome ; parcours essentiel jumeaux temps propre → simultanéité → asymétrie.
3. Décider le partage exact du temps propre : construction générale dans les fondations, application numérique Simon/Kara dans les jumeaux, sans dupliquer définition ni preuve.
4. Réconcilier les huit modules du blueprint lumière avec le format public compact proposé ; conserver les modules comme matrice de couverture, sans imposer huit articles.
5. Vérifier les sources, claims, hypothèses et localisateurs dans Wiki Knowledge (#197 pour les fondations, #167 pour le dossier jumeaux).
6. Après arbitrage, mettre à jour les blueprints, appartenances, rôles, ordres et liens ; #246 reste propriétaire des invariants de métadonnées.
7. Valider scientifiquement et pédagogiquement les articles existants (#180–#186), puis navigation, figures, signaux/Doppler, accessibilité et rendu.

**Terminé quand :** l'arbitrage humain est consigné, les deux parcours ont des prérequis explicites et aucune preuve/contribution utile n'est perdue ou dupliquée, les sources sont validées dans Wiki Knowledge, et les contrôles éditoriaux et techniques sont documentés.

### 3.4 Énergie libre / inférence active — ne pas convertir les pistes en articles par défaut

**Référence :** [#382](https://github.com/JM-Brun/knowledge-stories/issues/382), `editorial/audits/active-inference-series-source-audit-2026-12-03.md`.

1. Récupérer les sources canoniques et localisateurs depuis Wiki Knowledge.
2. Vérifier les décompositions de l'énergie libre attendue et les conventions de signe.
3. Séparer explicitement inférence sur états latents, apprentissage des paramètres et apprentissage de structure.
4. Construire un exemple filé qui distingue états latents, paramètres, préférences et politiques.
5. Identifier une comparaison empirique discriminante avec un modèle concurrent.
6. Valider objectifs, prérequis, transitions et frontières de chaque contribution.
7. Mettre à jour la vue de révision après arbitrage seulement ; décider ensuite si une ou plusieurs nouvelles contributions sont justifiées.

**Terminé quand :** la progression et le périmètre sont acceptés, les claims centraux ont une provenance suffisante et chaque proposition d'article a un objectif distinct. Aucun nombre d'articles n'est présupposé.

### 3.5 Calendrier Data Science & Machine Learning 2026 — publication pilotée par décision

**Source d'état :** `calendar/data/calendar-2026.json`, vérifiée le 14 décembre 2026. J01–J05 sont `published` ; J06–J24 restent `outline`. Le compteur est donc toujours 5/24. Ce statut ne décrit pas à lui seul la maturité des fichiers : plusieurs journées en `outline` ont un brouillon intégré dans `main`, tandis que d'autres n'ont qu'un squelette. Les issues individuelles font foi pour ce détail.

**Mise à jour des journées avancées — 14 décembre :**
- , `$...$`) et ajoute un garde-fou de rendu. Les contrôles qualité et preview ont réussi ; l'artefact inspecté contient 5 blocs display, 14 expressions inline et MathJax. Une matrice affirmation → source → localisateur est proposée dans [Wiki Knowledge #638](https://github.com/JM-Brun/wiki-knowledge/pull/638), encore draft et non canonique. Restent l'inspection visuelle desktop/mobile, l'accessibilité, la durée réelle et la validation humaine ([#174](https://github.com/JM-Brun/knowledge-stories/issues/174)).
- **J21–J22** : exemples numériques vérifiés ; concepts et sept sources intégrés dans Wiki Knowledge `main` par #624, portée de Lloyd corrigée par #630, matrices canoniques intégrées par #635 (J21) et #634 (J22). La PR Knowledge Stories [#598](https://github.com/JM-Brun/knowledge-stories/pull/598) réconcilie les deux squelettes avec ces audits : URLs scikit-learn versionnées, terminologie des *loadings* précisée, Lloyd limité à la quantification scalaire, historiques obsolètes condensés. Contrôles qualité et publication PR réussis. Concepts et sources restent `draft` ; aucun article n'est rédigé ([#175](https://github.com/JM-Brun/knowledge-stories/issues/175), [#176](https://github.com/JM-Brun/knowledge-stories/issues/176)). Les workflows privés Wiki observés sur #625–#627 et #634–#635 échouent avant allocation (`runner_id=0`, aucune étape) ; la cause de non-allocation reste inconnue et est suivie dans [Wiki Knowledge #251](https://github.com/JM-Brun/wiki-knowledge/issues/251).
- **J23** : concept et quatre sources intégrés dans Wiki Knowledge `main`, tous `draft` ; les PR #625–#627 (pertinence, matrice de localisateurs, limites) sont fusionnées. La revue directe de FPP3 §§5.2/5.10, Tashman §§2–4.2, Bergmeir et al. (hypothèses A1–A3) et de l'API scikit-learn 1.9 a conduit à [Knowledge Stories #601](https://github.com/JM-Brun/knowledge-stories/pull/601), fusionnée après succès des contrôles qualité et publication : hypothèses du K-fold précisées, lien versionné, exemple arithmétique corrigé. Le squelette est réconcilié ; aucun article n'est rédigé. La rédaction reste conditionnée à la validation globale du concept et des fiches, puis à la revue du rendu ([#177](https://github.com/JM-Brun/knowledge-stories/issues/177)). Les échecs CI Wiki des PR #625–#627 sont des jobs sans runner alloué (`runner_id=0`), non des erreurs de code ; suivi dans [Wiki Knowledge #251](https://github.com/JM-Brun/wiki-knowledge/issues/251).
- **J24** : premier brouillon intégré ; la source Elkan et l'extension du concept existant sont dans Wiki Knowledge `main`, mais la source reste `draft`. La relation inverse est intégrée par #623 ; les contrôles Actions de son commit échouent et la cohérence du registre/rendu reste à revalider. Le seuil de classification d'Elkan doit rester distinct du seuil de maintenance propre à l'exemple J24. Reste la revue du rendu, l'accessibilité, la durée et la validation humaine ([#179](https://github.com/JM-Brun/knowledge-stories/issues/179)).

**Frontière de suivi — sans doublon :** #145 reste propriétaire des seuls contrôles transversaux de l'interface publiée (FR/EN, desktop/mobile, 24 destinations, clavier/focus/lecteur d'écran et preuves de revue). Les issues #154–#179 portent les validations propres aux journées. Les PR et issues Wiki Knowledge portent les sources, concepts, claims, localisateurs et contrôles du registre. Ne pas recopier leurs checklists dans cette feuille de route.

**Décision éditoriale — publication différée :** le calendrier est conçu comme une édition de l'Avent, et non comme une série soumise à une échéance annuelle stricte. La publication peut intervenir après le mois de décembre, y compris l'année suivante ; les journées seront alors proposées comme une édition de l'Avent consultable dans son ensemble. Les dates du manifeste conservent leur fonction éditoriale (jour et ordre dans le parcours), sans constituer des dates limites. Ne pas les décaler pour simuler un rattrapage. La publication reste conditionnée par la qualité scientifique, documentaire, pédagogique et technique ; les statuts du manifeste ne changent qu'après validation effective.

Ordre de traitement issu des audits existants :

1. **J01–J05 :** clôturer les validations finales et les contrôles navigateur/accessibilité. Suivis : [#286](https://github.com/JM-Brun/knowledge-stories/issues/286), [#228](https://github.com/JM-Brun/knowledge-stories/issues/228), [#154](https://github.com/JM-Brun/knowledge-stories/issues/154), [#155](https://github.com/JM-Brun/knowledge-stories/issues/155), [#156](https://github.com/JM-Brun/knowledge-stories/issues/156), [#157](https://github.com/JM-Brun/knowledge-stories/issues/157).
2. **J06 et J09 :** les drafts ont été intégrés dans `main` par les PR [#405](https://github.com/JM-Brun/knowledge-stories/pull/405) (fusionnée le 7 décembre) et [#406](https://github.com/JM-Brun/knowledge-stories/pull/406) (fusionnée le 7 décembre). Les issues [#158](https://github.com/JM-Brun/knowledge-stories/issues/158) et [#161](https://github.com/JM-Brun/knowledge-stories/issues/161) restent ouvertes : revue scientifique/novice, contrôle du rendu et accessibilité, puis décision humaine. La fusion n'a pas promu les journées au statut `published`.
3. **J07 :** la PR [#407](https://github.com/JM-Brun/knowledge-stories/pull/407) a été fermée sans fusion, mais son contenu a été repris dans la PR [#410](https://github.com/JM-Brun/knowledge-stories/pull/410), fusionnée le 7 décembre ; `calendar/days/jour-07.qmd` est présent sur `main` et inclus dans le rendu Quarto. La correction de navigation [#414](https://github.com/JM-Brun/knowledge-stories/pull/414) est également fusionnée. Les notices ISLR et Belsley–Kuh–Welsch sont présentes dans Wiki Knowledge sous identifiants `src-*`, mais restent `draft`. La revue mathématique indépendante est effectuée et consignée dans [#159](https://github.com/JM-Brun/knowledge-stories/issues/159) : calculs reproduits, égalité des espaces de prédiction démontrée, aucune erreur mathématique bloquante repérée. Les précisions de provenance de l'appendice 3C sont fusionnées dans [Knowledge Stories #436](https://github.com/JM-Brun/knowledge-stories/pull/436) et [Wiki Knowledge #571](https://github.com/JM-Brun/wiki-knowledge/pull/571) ; les contrôles Wiki liés à #571 restent à diagnostiquer. Le garde-fou de cohérence de publication est fusionné dans [#440](https://github.com/JM-Brun/knowledge-stories/pull/440). L'artefact de prévisualisation HTML local est ajouté par [#443](https://github.com/JM-Brun/knowledge-stories/pull/443), et la correction des 12 équations affichées par [#444](https://github.com/JM-Brun/knowledge-stories/pull/444) : tests qualité et rendu Quarto réussis, HTML inspecté, 12 blocs `.math.display`, 32 formules inline, SVG correctement décrit et ressources locales présentes. **J07 reste `outline` et le manifeste pointe vers le squelette**, bien que le HTML Quarto soit rendu et déployé. Suite : diagnostiquer les échecs Wiki, revue navigateur fine de MathJax, relecture novice et mesure de durée ; après validation humaine explicite seulement, changer destination et statut. Ne pas confondre page HTML déployée et page reliée au calendrier ou éditorialement publiée.
4. **J05 :** arbitrer séparément le brouillon alternatif non adopté ; la page publiée reste la référence tant qu'une intégration n'est pas décidée.
5. **J08 et J10 :** renforcer les localisateurs, rédiger, puis valider les limites des démonstrations et le rendu.
6. **J11–J24 :** qualifier chaque squelette au moment de l'engager ; ne pas lancer les 14 articles en parallèle.

**Règle de publication :** appliquer la décision éditoriale ci-dessus. Il n'y a pas de tâche de replanification des dates : conserver les dates et l'ordre du manifeste, poursuivre les validations dans l'ordre de priorité et publier l'édition de l'Avent lorsqu'elle satisfait les critères de qualité. Un report de publication n'autorise ni à promouvoir un squelette au statut `published`, ni à présenter un brouillon comme validé.

**Terminé quand :** chaque journée a un état manifeste fidèle au contenu réellement publié, les journées retenues sont validées sur le fond et le rendu, et les reports/abandons sont explicites. #145 porte la validation transversale FR/EN et du manifeste ; les issues individuelles portent les articles.

### 3.6 Articles indépendants — qualification avant production

Les issues #192–#194 identifient notamment des sujets autour des arbres de récursion, de la mesure d'une variable en ML et du principe de Mach. Elles ne doivent pas être considérées automatiquement comme trois publications prioritaires.

1. Relever pour chaque issue l'état réel du dossier documentaire, du blueprint, du brouillon et des preuves.
2. Décider : terminer maintenant, différer dans le réservoir d'idées, ou fermer comme doublon/abandon motivé.
3. Pour les sujets conservés, appliquer le workflow normal de préparation puis publication.
4. Garder les dépendances inter-séries dans leurs issues propriétaires (par exemple Mach comme approfondissement du dossier relativité), sans créer de parcours parallèle.

**Terminé quand :** chaque issue a une décision explicite et un prochain résultat vérifiable, ou est clôturée avec motif.

### 3.7 Infrastructure éditoriale — stabiliser, ne pas étendre

**Suivis :** [#145](https://github.com/JM-Brun/knowledge-stories/issues/145), [#246](https://github.com/JM-Brun/knowledge-stories/issues/246), [#271](https://github.com/JM-Brun/knowledge-stories/issues/271), [#377](https://github.com/JM-Brun/knowledge-stories/issues/377).

1. Vérifier la projection des métadonnées séries vers Atelier et pages publiques, y compris ordre, rôles, durées et liens.
2. Vérifier que la vue de révision est une projection des données éditoriales propriétaires, pas un registre autonome.
3. Vérifier le manifeste calendrier FR/EN, les états, les dates, les liens et l'accessibilité.
4. Distinguer les contrôles automatisés de la revue humaine ; consigner le commit et les résultats réels.
5. Clôturer les issues d'infrastructure lorsque leurs critères sont satisfaits ; ne pas créer de mécanisme spécifique par série.

## 4. Ordre global recommandé

| Rang | Chantier | Pourquoi maintenant | Condition de passage |
|---|---|---|---|
| 1 | Arbitrage R0 dans #367 | La réconciliation documentaire de la PR #433 est intégrée ; les choix éditoriaux restent à valider avant migration | Décision humaine sur le parcours fondations/jumeaux et le partage des preuves |
| 2 | Terminer les validations Karatsuba | Parcours déjà structuré, risque de dispersion faible | Revues individuelles et transversales achevées |
| 3 | Décision Entropie puis synchronisation | Modélisation avancée, rédaction bloquée par quelques validations explicites | Acceptation globale des cinq blueprints |
| 4 | Clôturer J01–J05 et décider du calendrier | Contenus déjà publiés mais validations résiduelles ; dates dépassées | Manifeste fidèle et stratégie de rattrapage décidée |
| 5 | Produire J06–J10 par priorité | Deux versions de travail existent ; les autres demandent des dépendances documentaires | Validation indépendante de chaque article |
| 6 | Stabiliser Énergie libre | Modèle encore exploratoire | Progression validée avant rédaction |
| 7 | Qualifier articles indépendants et J11–J24 | Réduire le travail engagé simultanément | Décision explicite pour chaque sujet |

## 5. Règle de mise à jour

À chaque session de travail :

1. vérifier les états des issues et PR liées avant de reprendre une tâche ;
2. mettre à jour le document propriétaire ou l'issue propriétaire, pas seulement cette synthèse ;
3. modifier cette feuille de route uniquement si l'ordre, une dépendance, un état de chantier ou une décision de périmètre change ;
4. clôturer les issues devenues obsolètes comme doublons uniquement après vérification de leur contenu et transfert des éléments utiles ;
5. ne jamais considérer une issue ouverte comme preuve que tout son contenu reste à faire.

## 6. Sources de vérité et index

- [Index éditorial](README.md) : rôle des documents et statut documentaire.
- [Workflow de préparation](knowledge-story-preparation.md) : passage des connaissances au blueprint.
- [Workflow de publication](publication-workflow.md) : validations et publication.
- [Modèle de l'Atelier](atelier-editorial-model.md) : projection des séries et articles.
- [Registre des séries](../src/data/series.ts) et [modèle Entropie](../src/data/entropy-series.ts).
- [Manifeste calendrier 2026](../calendar/data/calendar-2026.json).
- [Réservoir général d'idées](pitch-backlog.md) et [pistes calendrier](backlog/future-calendar-ideas.md) : idées non qualifiées, pas tâches actives.
