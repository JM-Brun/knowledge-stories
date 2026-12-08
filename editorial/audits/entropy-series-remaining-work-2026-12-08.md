# Série Entropie — travail restant et conditions de passage

> Date de référence : 2026-12-08  
> Statut : préparation conceptuelle consolidée ; validation globale non acquise.  
> Suivi opérationnel unique : [issue #365](https://github.com/JM-Brun/knowledge-stories/issues/365).  
> Cette synthèse de reprise ne constitue pas un backlog parallèle.

## 1. État fiable au 8 décembre

### Acquis intégrés dans main

- Le parcours est maintenu à cinq fiches : Boltzmann, Shannon, Gibbs, Agrégation, comparaison Physique/LLM.
- Les cinq StoryBlueprints, la carte de dépendances et la matrice de couverture existent.
- La revue scientifique claim par claim, les calculs des exemples, les localisateurs bibliographiques et les frontières anti-duplication sont documentés.
- La revue pédagogique préparatoire et les spécifications des cinq figures/alt texts sont présentes.
- La vue de révision noindex et sa synthèse ont été synchronisées par la PR #419 (fusionnée le 7 décembre).
- Les affinements ultérieurs sont intégrés : #426 (agrégation/comparaison), #427 (monotonie Shannon), #428 (ensembles et notations Gibbs). Les trois PR sont fusionnées.
- La revue conceptuelle transversale est documentée dans [le rapport du 8 décembre](entropy-series-conceptual-review-2026-12-08.md).

### Non validé

- Acceptation humaine du parcours complet (question directrice, public, promesse, durée et ordre).
- Acceptation globale des cinq StoryBlueprints et de leurs transitions.
- Cohérence de la vue de révision après #426–#428 : les données et vues n'ont pas encore été resynchronisées avec ces dernières modifications.
- Figures finales et leur rendu accessible/responsive.
- Durée et charge cognitive réelles, impossibles à établir à partir des seuls blueprints.
- Décision de publier la vue de révision.
- Rédaction ultérieure des articles, toujours bloquée.

## 2. Séquence de travail restante

Les étapes sont ordonnées par dépendance. Ne pas les lancer en parallèle.

### A — Décision éditoriale globale

**Suivi :** issue #365. **Entrées :** cinq StoryBlueprints, README de série, rapport de revue conceptuelle, audit anti-duplication.

- [ ] Valider le fil rouge : une entropie caractérise une description probabiliste/statistique déterminée ; son interprétation dépend des objets, de la distribution, des contraintes et du niveau de description.
- [ ] Confirmer public, promesse, prérequis et durées cibles.
- [ ] Confirmer les cinq fiches et les deux entrées indépendantes Boltzmann/Shannon.
- [ ] Valider les transitions et la nature des relations : pédagogique, mathématique, application physique ou renvoi.
- [ ] Confirmer les frontières avec J05 (#157), J13 et LLM Lab.
- [ ] Consigner une décision explicite d'acceptation ou les réserves restantes dans #365.

**Sortie attendue :** périmètre et cinq StoryBlueprints acceptés ensemble. Une PR fusionnée ou une revue scientifique claim par claim ne remplace pas cette décision.

### B — Synchronisation de la vue de révision

À commencer seulement après A.

- [ ] Répercuter dans `src/data/entropy-series.ts` les corrections intégrées aux blueprints :
  - remplacer *surprisal* par la terminologie française retenue (« surprise ») ;
  - corriger la monotonie : \\(\\log p\\) croît avec \\(p\\), tandis que \\(-\\log p\\) décroît ;
  - qualifier les entropies avec \\(S_G[p]\\), \\(S_B\\), \\(S_{\\mathrm{th}}\\) ;
  - expliciter les grandeurs fixées et fluctuantes des ensembles microcanonique et canonique ;
  - présenter \\(H(W\\mid Y)\\) comme l'incertitude conditionnelle moyenne résiduelle sur l'état fin, non comme un nombre de distinctions ;
  - présenter la règle de chaîne comme décomposition de l'entropie jointe, sans parler d'« information conservée ».
- [ ] Aligner formules et libellés de `src/pages/atelier/entropie.astro`.
- [ ] Aligner `src/pages/atelier/entropie-synthese.astro`, notamment la base du logarithme dans le cas uniforme et la notation \\(S_{\\mathrm{th}}\\).
- [ ] Vérifier qu'il n'existe qu'une source de données éditoriales et que les vues ne recodent pas les contenus canoniques.
- [ ] Contrôler ancres, liens internes, navigation entre les fiches et cohérence des titres.

**Sortie attendue :** donnée, synthèse et cinq fiches représentent le même modèle accepté, sans divergences de notation ni de contenu.

### C — Figures et représentation

- [ ] Boltzmann : modèle fini et multiplicités, avec hypothèse d'équiprobabilité.
- [ ] Shannon : comparer uniforme, biaisée et déterministe ; distinguer surprise, contribution et entropie moyenne sans surcharger la figure.
- [ ] Gibbs : comparer à échelle identique les probabilités des deux niveaux à \\(T_0\\) et \\(2T_0\\).
- [ ] Agrégation : représenter loi jointe, marginales et projection \\(W=(X,Y)\\mapsto Y\\), sans flèche temporelle ni métaphore de dissipation.
- [ ] Physique/LLM : matrice des objets, scores, distributions, paramètres, unités, interprétations et limites ; ne pas suggérer une identité entre les domaines.
- [ ] Pour chaque figure : légende autonome, hypothèses, unités, valeurs numériques, alt text informatif, distinction non fondée uniquement sur la couleur et lisibilité mobile.

**Sortie attendue :** chaque figure clarifie un point précis du blueprint ; aucune n'est décorative ou scientifiquement ambiguë.

### D — Validation technique et éditoriale du rendu

- [ ] Exécuter les contrôles du dépôt après synchronisation : tests, vérification Astro/TypeScript et build.
- [ ] Corriger les erreurs de rendu, formules, ancres, liens et navigation.
- [ ] Examiner mobile et desktop : largeur des figures, débordements, contrastes et hiérarchie visuelle.
- [ ] Vérifier navigation clavier, textes alternatifs et structure sémantique.
- [ ] Évaluer la charge cognitive et mesurer la durée sur les fiches réellement rendues, pas sur les estimations de blueprint.
- [ ] Relecture croisée : aucun objectif sans démonstration/test de réussite, aucune contradiction entre fiches, aucune duplication avec J05/J13/LLM Lab.

**Sortie attendue :** contrôles techniques documentés sur un commit précis et revue humaine du parcours rendu terminée. Une CI verte ne constitue pas à elle seule une validation éditoriale.

### E — Décision de publication de la vue de révision

- [ ] Accepter explicitement la synthèse et les cinq fiches comme ressource publique autonome.
- [ ] Vérifier sources, liens et réserves scientifiques visibles.
- [ ] Publier la vue uniquement après décision explicite ; conserver les routes Atelier de relecture en noindex.
- [ ] Enregistrer commit publié et preuves de validation dans #365.

**Sortie attendue :** vue de révision publiée comme livrable autonome ; cela ne déclenche pas automatiquement la rédaction des articles.

### F — Articles développés, dans un second temps

Cette étape reste bloquée tant que la modélisation et la vue de révision n'ont pas franchi leurs portes de validation.

- [ ] Rédiger un article à la fois, dans l'ordre accepté, en commençant par les fondations.
- [ ] Développer démonstrations, exemples, figures et explications sans modifier implicitement les objectifs ou le modèle accepté.
- [ ] Relier les claims centraux à des sources publiques et à des localisateurs vérifiables.
- [ ] Contrôler indépendamment dérivations, calculs, unités, conventions logarithmiques, ensembles et hypothèses.
- [ ] Réaliser séparément les revues scientifique, pédagogique et éditoriale.
- [ ] Vérifier navigation, liens, accessibilité, formules, figures, rendu mobile/desktop et temps de lecture réel.
- [ ] Si un article impose une modification conceptuelle, réviser d'abord le blueprint et réévaluer les fiches/transitions affectées ; ne pas créer une source de vérité concurrente.

**Sortie attendue :** chaque article est autonome, sourcé, accessible et validé sur un commit identifié, sans divergence avec la modélisation canonique.

### G — Ressources pédagogiques dérivées (facultatif)

Après stabilisation des articles seulement :

- [ ] Décider si exercices, corrigés, flashcards ou approfondissements apportent un objectif distinct.
- [ ] Créer uniquement les ressources justifiées, avec provenance et lien de version vers le contenu source.
- [ ] Différer explicitement ce qui n'apporte pas de valeur pédagogique suffisante.

## 3. Dépendances et responsabilités

- **Wiki Knowledge #321** reste propriétaire des sources, captures/extractions si nécessaires, claims canoniques, preuves et résolution conceptuelle. Une lacune de preuve doit être traitée là-bas, sans recopier une checklist d'ingestion ici.
- **Knowledge Stories #365** reste l'unique suivi éditorial : arbitrage, validation globale, synchronisation des vues, qualité du rendu et publication.
- **J05 #157** conserve son périmètre et sa validation ; cette série ne réouvre pas sa checklist.
- **J13** conserve les arbres de décision et l'impureté.
- **LLM Lab** conserve les détails techniques tokens, logits, softmax, NLL, cross-entropy, perplexité et décodage.

Aucun nouveau registre, workflow ou backlog parallèle n'est requis.

## 4. Invariants de séquencement

1. Ne pas rédiger les articles avant acceptation globale de la modélisation.
2. Ne pas synchroniser la vue de révision avant acceptation des corrections des cinq StoryBlueprints.
3. Ne pas confondre fusion de PR, succès CI et validation humaine.
4. Ne pas élargir le parcours au-delà des cinq fiches sans arbitrage explicite fondé sur une lacune démontrée.
5. Toute modification conceptuelle après validation déclenche une revue de l'ensemble affecté et peut rebloquer la rédaction.
6. Les workflows définissent les procédures, les skills orchestrent les responsabilités, les registries portent les données canoniques et les validators contrôlent les invariants.

## 5. Liens de suivi

- [Issue éditoriale unique #365](https://github.com/JM-Brun/knowledge-stories/issues/365)
- [Carte et cinq blueprints](../blueprints/entropy/README.md)
- [Revue conceptuelle transversale du 8 décembre](entropy-series-conceptual-review-2026-12-08.md)
- [Wiki Knowledge #321 — traçabilité scientifique](https://github.com/JM-Brun/wiki-knowledge/issues/321)
- [PR #419 — synchronisation initiale](https://github.com/JM-Brun/knowledge-stories/pull/419)
- [PR #426 — agrégation et comparaison](https://github.com/JM-Brun/knowledge-stories/pull/426)
- [PR #427 — correction Shannon](https://github.com/JM-Brun/knowledge-stories/pull/427)
- [PR #428 — clarification Gibbs](https://github.com/JM-Brun/knowledge-stories/pull/428)
