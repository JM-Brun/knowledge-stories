# Série Entropie — carte pédagogique et couverture des blueprints

> Statut au 2026-12-09 : cinq StoryBlueprints et revue scientifique claim par claim documentés ; PR #426, #427, #428 et #429 fusionnées. Les compléments transversaux des §§24–25 du dossier Wiki Knowledge sont intégrés dans la branche de révision des blueprints ; les localisateurs Cover–Thomas/Kraft sont intégrés dans Shannon et les localisateurs Tong sur la composition thermodynamique dans Boltzmann et Gibbs (PR #450) ; les identités algébriques de Gibbs et la caractérisation logarithmique sont démontrées dans les blueprints avec leurs hypothèses. Validation pédagogique globale et éditoriale toujours ouvertes. Le travail restant est synthétisé dans [le document de reprise](../../audits/entropy-series-remaining-work-2026-12-08.md). Les liens sont pédagogiques et ne représentent pas des relations scientifiques canoniques.

## 1. Identifiants éditoriaux et carte de dépendances

Les numéros d’ordre sont des métadonnées internes ; les titres, slugs, ancres et noms de fichiers sont sémantiques. Les fichiers de conception correspondants sont :

- [`configurations-entropie-boltzmann.md`](configurations-entropie-boltzmann.md) — Des configurations à l’entropie de Boltzmann
- [`incertitude-entropie-shannon.md`](incertitude-entropie-shannon.md) — Quantifier l’incertitude : l’entropie de Shannon
- [`probabilites-temperature-entropie-gibbs.md`](probabilites-temperature-entropie-gibbs.md) — De la probabilité à la température : l’entropie de Gibbs
- [`changement-echelle-agregation-information.md`](changement-echelle-agregation-information.md) — Changer d’échelle : agréger les états et l’information
- [`entropie-physique-llm-temperature.md`](entropie-physique-llm-temperature.md) — De la physique aux LLMs : comparer sans confondre

- **Deux entrées complémentaires** : Boltzmann part du comptage des micro-états ; Shannon part d'une distribution de probabilités et de la surprise. Ces deux portes d'entrée ne sont pas l'une la conséquence de l'autre.
- **Boltzmann → Gibbs** : le cas équiprobable relie multiplicité et entropie d'une distribution ; le cadre canonique introduit des probabilités non uniformes.
- **Shannon + Gibbs → Agrégation** : les identités probabilistes sont communes, mais les objets et interprétations doivent rester distincts.
- **Boltzmann + Shannon + Gibbs + Agrégation → Comparaison** : la synthèse confronte les objets probabilisés, conventions, unités et interprétations.
- De la physique aux LLMs → J05 : ressource connexe, non-prérequis ; ne pas réexpliquer l'entropie prédictive de classes et l'information mutuelle entre modèle et prédiction.
- Quantifier l’incertitude → J13 : renvoi applicatif seulement ; J13 conserve l'impureté des arbres.
- De la physique aux LLMs → LLM Lab : approfondissement technique ; les pages LLM restent propriétaires des distributions de tokens, logits, softmax, NLL, cross-entropy, perplexité et décodage.

## 2. Matrice de couverture

| Notion / objectif | Boltzmann | Shannon | Gibbs | Agrégation | Physique / LLM | Source de validation / frontière |
|---|---:|---:|---:|---:|---:|---|
| Micro-état / macro-état | Principal | — | Réemploi | Réemploi | Rappel | références universitaires secondaires |
| Multiplicité / dénombrement | Principal | — | Réemploi | — | Rappel | références secondaires |
| Relation de Boltzmann | Principal, sous hypothèses | — | Dérivation du cas équiprobable | — | Synthèse | Tong / Bain |
| Surprise d'une issue | — | Principal | — | — | Rappel | MIT OCW, chap. 1 et 5 / Bain, §3 |
| Entropie discrète de Shannon | — | Principal | Comparaison | Utilisée | Comparaison | MIT OCW, chap. 1, 5 et 6 / Bain, §3 |
| Bits / nats | — | Principal | Comparaison d'unités | Contrôle des calculs | Comparaison | MIT OCW, chap. 1 |
| Entropie statistique de Gibbs | — | — | Principal | Contexte | Comparaison | Tong / ETH Zürich / Bain |
| Ensembles et contraintes | — | — | Principal | Contexte | Rappel | Tong / ETH Zürich |
| Maximum d'entropie sous contrainte | — | — | Contrepoint bref | — | Comparaison | MIT OCW, chap. 8–9 |
| Conditionnement / marginalisation | — | Rappel | — | Principal | Rappel | MIT OCW, chap. 5–6 |
| Information mutuelle | — | Renvoi J05 | — | Principal | Rappel | MIT OCW, chap. 6 ; J05 #157 |
| Coarse-graining | Intuition de partition | — | Contexte | Principal | Rappel | Bain / Tong |
| Deuxième principe / irréversibilité | Hors objectif | Hors objectif | Mention de frontière uniquement | Hors objectif | Limites | Tong, §1.2.1 ; ne pas prétendre le démontrer dans cette série |
| Entropie prédictive des classes | — | Pas de duplication | — | Renvoi | Réutilisation J05 | J05 #157 |
| Entropie prédictive des tokens | — | Hors périmètre | — | Hors périmètre | Comparaison minimale | LLM Lab |
| Température thermodynamique / ensemble canonique | — | — | Principal | — | Comparaison | Tong / ETH Zürich |
| Température de sampling | — | — | Renvoi | — | Comparaison centrale | LLM Lab |
| Cross-entropy / NLL / perplexité | — | Hors périmètre | — | Hors périmètre | Renvoi | LLM Lab |
| Décodage / top-k / top-p | — | Hors périmètre | Hors périmètre | Hors périmètre | Renvoi | LLM Lab |

## 3. Couverture des objectifs de sortie

| Objectif global | Fiches contributrices | Test de réussite |
|---|---|---|
| Distinguer multiplicité et incertitude probabiliste | Boltzmann, Shannon, Physique / LLM | Expliquer pourquoi le comptage et l'espérance de surprise ne sont pas la même opération |
| Calculer Shannon sur une variable discrète | Shannon, Agrégation | Refaire un calcul de H et d'information mutuelle |
| Expliquer Boltzmann et le rôle des micro-états | Boltzmann, Gibbs, Physique / LLM | Identifier les hypothèses et le cas équiprobable |
| Lire Gibbs comme une distribution sur des états physiques | Gibbs, Physique / LLM | Identifier p_i, l'ensemble et les contraintes |
| Distinguer description statistique et thermodynamique | Gibbs, Physique / LLM | Nommer les limites des claims physiques présentés |
| Comprendre l'effet d'un changement de description | Agrégation | Distinguer marginalisation, conditionnement et projection déterministe ; calculer l'incertitude résiduelle après agrégation |
| Situer l'entropie prédictive des tokens sans duplication | Physique / LLM | Identifier la variable token et la condition sur le contexte ; renvoi vers LLM Lab pour les détails techniques |
| Détecter les analogies abusives | Physique / LLM | Justifier au moins trois rejets ou restrictions d'analogie |

## 4. Points non couverts intentionnellement

- Démonstration du deuxième principe, irréversibilité microscopique/macroscopique et systèmes hors équilibre : non couverts par ce parcours court ; ne pas les laisser apparaître comme acquis.
- Dérivation complète des ensembles microcanonique, canonique et grand canonique : hors périmètre de la fiche Gibbs provisoire.
- Cross-entropy, NLL, perplexité et stratégies de décodage : propriété LLM Lab. La température de sampling est introduite uniquement dans la comparaison finale, sans refaire le cours technique de décodage.
- Impureté des arbres et Random Forest : propriété J13.
- Exercices et flashcards : P3, après stabilisation des articles.

## 5. Règles de validation

1. Une cellule « Principal » indique où le sujet est enseigné ; « Rappel » ou « Renvoi » ne compte pas comme enseignement.
2. Chaque objectif global doit avoir au moins une page qui l'enseigne explicitement et un test de réussite.
3. Un claim dont les hypothèses ou la source de contrôle ne sont pas établies doit rester qualifié ; une référence bibliographique seule ne vaut pas vérification.
4. Les dépendances éditoriales ne doivent pas être recopiées dans le graphe scientifique canonique.
5. Le parcours et la carte restent provisoires jusqu'à validation pédagogique et éditoriale globale ; la revue scientifique claim par claim est documentée dans les PR #416 et #417.

## 6. Garde-fou sur l’analogie des températures

La page « De la probabilité à la température : l’entropie de Gibbs » doit expliquer la température thermodynamique dans l’ensemble canonique : `pᵢ = exp(−Eᵢ/(k_B T))/Z` et `1/T = (∂S/∂U)ᵥ,ₙ` à l’équilibre. La page « De la physique aux LLMs : comparer sans confondre » peut rapprocher cette pondération de `softmax(logits/τ)` dans un LLM, en précisant que la température de sampling est algorithmique, sans unité kelvin, et que les logits ne sont pas des énergies physiques. Dans la série, noter `T` la température thermodynamique et `τ` la température de sampling afin d'éviter une collision de symboles. LLM Lab emploie actuellement `T` dans sa formule de sampling ; la correspondance est conventionnelle. Ne pas présenter la température comme une explication des lois de scaling des LLMs.

## 7. Références de contrôle scientifique

La validation du noyau physique repose prioritairement sur des références secondaires universitaires, pas sur la collation des textes fondateurs :

- David Tong, *Statistical Physics*, §§1.2.1–1.2.2, §§1.3.1–1.3.3 — entropie microcanonique, température, ensemble canonique et entropie de Gibbs : https://www.damtp.cam.ac.uk/user/tong/statphys/statmechhtml/S1.html
- Manfred Sigrist, ETH Zürich, *Statistical Physics* (2014), §§2.1–2.5 — ensembles classiques et fluctuations : https://edu.itp.phys.ethz.ch/hs14/StatPhys/Lecture-Notes.pdf
- MIT OpenCourseWare, *Information and Entropy*, chap. 1 « Bits », chap. 5 « Probability », chap. 6 « Communications », chap. 8 « Inference » et chap. 9 « Principle of Maximum Entropy » : https://ocw.mit.edu/courses/6-050j-information-and-entropy-spring-2008/resources/readings/
- Jonathan Bain, *Notes on Entropy*, §§1–3 — comparaison thermodynamique, Boltzmann, Gibbs et Shannon : https://research.engineering.nyu.edu/~jbain/tcs_seminar/Notes_Entropy.pdf

Les sources primaires restent facultatives, utiles pour l'attribution historique ou la résolution d'une ambiguïté scientifique spécifique. Aucune collation du texte allemand de Boltzmann ou du fac-similé original de Gibbs n'est exigée.

## 8. Logique de progression retenue

Le parcours est composé de deux entrées complémentaires puis de trois étapes de mise en relation :

1. **Compter (Boltzmann)** : un macro-état regroupe des micro-états ; la multiplicité est un cardinal, pas encore une probabilité.
2. **Pondérer (Shannon)** : une distribution attribue des probabilités ; l'entropie est l'espérance de la surprise, pas la surprise d'une issue.
3. **Physique statistique (Gibbs)** : une distribution sur les états physiques permet de passer du cas équiprobable à des poids non uniformes ; l'ensemble canonique relie ces poids à un réservoir thermique. Le principe de Jaynes fournit un contrepoint inférentiel sous contraintes, sans se substituer à la justification physique.
4. **Changer de description (agrégation)** : marginaliser somme sur une variable, conditionner décrit la loi sachant une valeur, et le coarse-graining regroupe des états fins. L'information mutuelle quantifie la dépendance dans la loi jointe ; l'incertitude conditionnelle caractérise ce qui reste indéterminé après projection. Ces opérations changent la description, sans impliquer par elles-mêmes une dissipation physique.
5. **Comparer sans confondre** : les expressions mathématiques apparentées ne rendent pas identiques les objets, unités, mécanismes ou interprétations.

Le parcours ne raconte pas une histoire linéaire où Shannon « découlerait » de Boltzmann. La page Shannon est une entrée autonome dans la théorie de l'information ; elle devient ensuite un outil de comparaison et d'analyse des transformations de description.

## 9. Revue pédagogique préparatoire et spécifications visuelles — 2026-12-07

La revue scientifique claim par claim est terminée ; cette section prépare la revue pédagogique globale. Les durées ci-dessous sont des cibles estimées pour les futurs articles développés, pas pour les fiches de révision ni des mesures sur des textes déjà rédigés.

| Étape | Durée cible | Charge centrale | Prérequis / rôle dans le parcours |
|---|---:|---|---|
| Boltzmann | 8–12 min | Un modèle fini, un dénombrement, une hypothèse d'équiprobabilité | Aucun ; première entrée par le comptage |
| Shannon | 8–12 min | Surprise, espérance, trois distributions, bits/nats | Probabilités discrètes ; entrée autonome |
| Gibbs | 10–15 min | Entropie de Gibbs, ensemble canonique, réservoir, exemple à deux niveaux ; MaxEnt en contrepoint bref | Boltzmann recommandé, Shannon utile |
| Agrégation | 9–13 min | Une table jointe, marginales/conditionnelles, information mutuelle, projection déterministe | Shannon et Gibbs recommandés |
| Physique / LLM | 8–12 min | Une comparaison formelle, une matrice d'objets et de paramètres, limites | Les quatre fiches précédentes |

Durée cumulée estimée : 43–64 minutes. Cette somme ne doit pas être présentée comme une durée de lecture mesurée ; chaque page reste autonome et consultable séparément.

### Intention des cinq figures

Ces briefs visuels concernent d'abord les futurs articles. Une version simplifiée ne sera reprise dans la vue de révision que si elle apporte une aide réelle à la compréhension.

1. **Boltzmann** : seize configurations regroupées visuellement selon les cinq valeurs de \(k\), avec multiplicité et probabilité conditionnelle à l'équiprobabilité. Pas de flèche temporelle.
2. **Shannon** : comparaison équilibrée/biaisée, probabilités, valeurs de surprise et entropies moyennes sur une même échelle.
3. **Gibbs** : deux distributions à deux niveaux, \(T_0\) et \(2T_0\), avec les mêmes axes et les valeurs \(p_0,p_1\).
4. **Agrégation** : table jointe, marginalisation et conditionnement, puis projection déterministe \(W\mapsto Y\) ; annoter \(H(W\mid Y)\) comme incertitude résiduelle sur l'état fin, pas comme dissipation.
5. **Physique / LLM** : matrice parallèle des objets, scores, distributions, paramètres, unités et interprétations ; la forme commune ne doit pas devenir un signe d'équivalence.

Toutes les figures devront avoir un texte alternatif informatif, ne pas reposer uniquement sur la couleur et conserver les hypothèses dans la légende ou la note immédiatement associée.

### Contrôle de charge cognitive

- La fiche Gibbs est la plus dense : maintenir le calcul variationnel de Jaynes comme un contrepoint d'un paragraphe au maximum, sans dérivation détaillée.
- La fiche Agrégation ne doit pas ajouter un second exemple après la table jointe ; la projection \(W\mapsto Y\) réutilise la même loi.
- La fiche finale ne refait aucun calcul de logits ou de softmax : elle réutilise l'exemple LLM Lab et se concentre sur les différences d'objet et d'interprétation.
- La fiche Shannon peut conserver une capsule de codage strictement courte et sourcée (condition de Kraft distincte de la borne de longueur moyenne), sans preuve ni développement de la théorie des codes. Si la contrainte de 8–12 minutes ne tient pas à la relecture, cette capsule est le premier élément à retirer ou à reléguer en encadré facultatif.
- La durée effective, les transitions et la couverture réelle des objectifs ne pourront être validées qu'après rédaction des cinq fiches de révision et revue du rendu public.

## 10. Implémentation de la vue de révision — état du dépôt

Le dépôt possède déjà une vue de révision de travail dans l'Atelier :
- `src/data/entropy-series.ts` contient les données de révision des cinq fiches, leurs dépendances et leurs ressources ;
- `src/components/atelier/SeriesRevision.astro` assure le rendu générique ;
- `src/pages/atelier/entropie.astro` rend le parcours et les cinq fiches ;
- `src/pages/atelier/entropie-synthese.astro` rend la synthèse transversale.

Ces deux routes Atelier restent explicitement `noindex` : ce sont des surfaces de revue, pas la publication publique finale. La donnée `entropy-series.ts` est la source de contenu de cette vue ; ne pas créer un second YAML/JSON ou un autre registre parallèle. Les StoryBlueprints restent les spécifications de conception et de preuve ; les données de révision en sont la transposition pédagogique.

Après validation globale, la route publique dédiée devra réutiliser cette donnée et le composant existant autant que possible. Ne pas indexer ni publier la vue finale avant l'acceptation explicite du parcours.

**État au 2026-12-08 :** `entropy-series.ts` et la synthèse de travail ont été synchronisées le 7 décembre avec l'état antérieur des blueprints. Les changements éditoriaux ultérieurs de l'agrégation/comparaison (PR #426 fusionnée), ainsi que les corrections Shannon (#427) et Gibbs (#428) fusionnées, ne sont pas encore répercutés dans cette donnée. Ne pas la resynchroniser avant validation globale des cinq StoryBlueprints ; les contrôles Astro, ancres, liens, accessibilité mobile et figures restent à effectuer avant toute publication.

## 11. Frontière avec les fondements de la mesure et des probabilités — 2026-12-08

Les cinq fiches supposent une familiarité minimale avec les probabilités discrètes ; elles ne constituent pas une introduction à la théorie de la mesure. La distinction doit rester visible dans le parcours :

- Boltzmann utilise un ensemble fini de micro-états et peut rappeler que la loi uniforme correspond à la mesure de comptage normalisée. Le dénombrement seul ne définit pas la probabilité.
- Shannon part d'une loi discrète déjà spécifiée. Il enseigne surprise et espérance de surprise, sans prétendre fonder les probabilités.
- Gibbs travaille avec des distributions physiques, éventuellement non uniformes, et leurs contraintes.
- Agrégation manipule lois jointes, marginales et conditionnelles.
- La comparaison finale ne généralise pas ces résultats au-delà de leurs hypothèses.

Une première version de l'article transversal existe désormais dans Wiki Knowledge : [Fondements mesurés des probabilités](https://github.com/JM-Brun/wiki-knowledge/blob/main/wiki/concepts/fondements-mesures-des-probabilites.md). Elle couvre espace mesurable, tribu, mesure, mesure de probabilité, mesure de comptage normalisée, variable aléatoire et loi induite. Elle reste au statut de brouillon jusqu'à sa revue mathématique et sa validation documentaire. Elle est transversale aux séries et ne devient pas une sixième fiche Entropie.

Le graphe contient déjà des pages sur les distributions, les probabilités catégorielles, Shannon, compression et MDL. Il faut donc vérifier les concepts canoniques et les alias avant toute création. L'article candidat ne sera rédigé qu'après validation de cette absence de doublon et contrôle de sources avec localisateurs.

**Conséquence éditoriale :** ne pas alourdir les cinq fiches avec une digression sur les tribus ou l'intégration de Lebesgue. Ajouter au besoin un renvoi de prérequis vers l'article transversal une fois celui-ci validé. La revue scientifique et la validation pédagogique des cinq fiches restent distinctes de ce chantier.

## 12. Travail restant et portes de validation — 2026-12-08

Les PR #426, #427 et #428 sont fusionnées. Elles stabilisent les corrections ciblées des blueprints ; elles ne valident pas globalement la série.

Le travail restant est ordonné : arbitrage éditorial global dans #365 → synchronisation de la vue de révision avec les corrections des cinq blueprints → réalisation et contrôle des figures → validation technique, accessibilité et charge cognitive du rendu → décision de publication de la vue de révision → rédaction séquentielle des articles. La rédaction reste bloquée jusqu'à l'acceptation explicite de la modélisation.

Le détail des critères d'acceptation, tâches et responsabilités est maintenu dans [le document de reprise du 8 décembre](../../audits/entropy-series-remaining-work-2026-12-08.md). L'issue #365 reste le suivi opérationnel unique ; ce README est la carte de la série, pas un second backlog.


## 13. Compléments transversaux à intégrer — 2026-12-08

Les §§24–25 du dossier Wiki Knowledge ajoutent des exigences de conception qui ne doivent pas être confondues avec des claims déjà validés :

- **Boltzmann :** expliciter \(P(A)=\Omega(A)/N\) sous équiprobabilité et \(P(A)=\sum_{m_i\in A}p_i\) en général ; motiver l'additivité par la composition de sous-systèmes indépendants ou faiblement couplés ; qualifier l'unicité du logarithme par une hypothèse de régularité.
- **Shannon :** garder une capsule courte sur le lien entre entropie et longueur moyenne de code ; réutiliser les localisateurs de Shannon (1948) sur les séquences typiques sans généraliser au-delà des sources étudiées ; ne pas développer Kraft sans localisateurs Cover–Thomas.
- **Gibbs :** démontrer brièvement l'additivité pour les lois discrètes indépendantes et la correction par information mutuelle pour les lois dépendantes ; renvoyer l'interprétation à Agrégation. Cette identité algébrique ne prouve pas l'additivité thermodynamique.
- **Prérequis transversal :** la mesure et les fondements probabilistes restent un article distinct en brouillon Wiki Knowledge, jamais une sixième fiche Entropie.

Les localisateurs source-scoped sur l'additivité/extensivité et le codage/Kraft sont maintenant intégrés dans la branche PR #450. Les identités algébriques démontrées dans les blueprints sont qualifiées comme telles, sans être confondues avec des résultats thermodynamiques. La validation globale des cinq fiches demeure séparée de la revue scientifique claim par claim. La validation globale des cinq fiches demeure séparée de la revue scientifique claim par claim.
