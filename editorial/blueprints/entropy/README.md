# Série Entropie — carte pédagogique et couverture des blueprints

> Statut : carte provisoire associée aux StoryBlueprints de la PR #368. Les liens sont pédagogiques et ne représentent pas des relations scientifiques canoniques.

## 1. Identifiants éditoriaux et carte de dépendances

Les numéros d’ordre sont des métadonnées internes ; les titres, slugs, ancres et noms de fichiers sont sémantiques. Les articles et ancres utilisent des noms sémantiques :

- [`configurations-entropie-boltzmann.md`](configurations-entropie-boltzmann.md) — Des configurations à l’entropie de Boltzmann
- [`incertitude-entropie-shannon.md`](incertitude-entropie-shannon.md) — Quantifier l’incertitude : l’entropie de Shannon
- [`probabilites-temperature-entropie-gibbs.md`](probabilites-temperature-entropie-gibbs.md) — De la probabilité à la température : l’entropie de Gibbs
- [`changement-echelle-agregation-information.md`](changement-echelle-agregation-information.md) — Changer d’échelle : agréger les états et l’information
- [`entropie-physique-llm-temperature.md`](entropie-physique-llm-temperature.md) — De la physique aux LLMs : comparer sans confondre

- Des configurations à l’entropie de Boltzmann → De la probabilité à la température : la multiplicité fournit le cas équiprobable de l’entropie de Gibbs.
- Entropie de Shannon → Changer d’échelle : les identités conditionnelles et l'information mutuelle s'appuient sur les notions de surprise et d'entropie.
- Entropie de Gibbs → Changer d’échelle : contexte physique pour discuter des descriptions fines et agrégées.
- Shannon + Gibbs + changement d’échelle → Comparaison physique/LLM : la synthèse exige de distinguer objets probabilisés, conventions et interprétations.
- J05 → De la physique aux LLMs : ressource connexe, non-prérequis ; ne pas réexpliquer l'entropie prédictive de classes et l'information mutuelle entre modèle et prédiction.
- J13 → Quantifier l’incertitude : renvoi applicatif seulement ; J13 conserve l'impureté des arbres.
- LLM Lab → De la physique aux LLMs : approfondissement technique ; les pages LLM restent propriétaires des distributions de tokens, logits, softmax, NLL, cross-entropy, perplexité et décodage.

## 2. Matrice de couverture

| Notion / objectif | Boltzmann | Shannon | Gibbs | Agrégation | Physique / LLM | Source de validation / frontière |
|---|---:|---:|---:|---:|---:|---|
| Micro-état / macro-état | Principal | — | Réemploi | Réemploi | Rappel | Wiki #321 |
| Multiplicité / dénombrement | Principal | — | Réemploi | — | Rappel | Wiki #321 |
| Relation de Boltzmann | Principal, sous hypothèses | — | Dérivation du cas équiprobable | — | Synthèse | Wiki #321 |
| Surprise d'une issue | — | Principal | — | Rappel | Rappel | Shannon / Wiki #321 |
| Entropie discrète de Shannon | — | Principal | Comparaison | Utilisée | Comparaison | Shannon / Wiki #321 |
| Bits / nats | — | Principal | Comparaison d'unités | Contrôle des calculs | Comparaison | Wiki #321 |
| Entropie statistique de Gibbs | — | — | Principal | Contexte | Comparaison | Jaynes / Wiki #321 |
| Ensembles et contraintes | — | — | Principal | Contexte | Rappel | Wiki #321 |
| Conditionnement / marginalisation | — | Rappel | — | Principal | Rappel | Wiki #321 |
| Information mutuelle | — | Renvoi J05 | — | Principal | Rappel | Wiki #321 ; J05 #157 |
| Coarse-graining | Intuition de partition | — | Contexte | Principal | Rappel | Wiki #321 |
| Deuxième principe / irréversibilité | Hors objectif | Hors objectif | Mention limitée, non démontrée | Hors objectif | Limites | Recherche supplémentaire nécessaire |
| Entropie prédictive des classes | — | Pas de duplication | — | Renvoi | Réutilisation J05 | J05 #157 |
| Entropie prédictive des tokens | — | Hors périmètre | — | Hors périmètre | Comparaison minimale | LLM Lab |
| Température thermodynamique / ensemble canonique | — | — | Principal | — | Comparaison | Wiki #321 / source de mécanique statistique |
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
| Comprendre l'effet d'un changement de description | Agrégation | Construire marginale, conditionnelle et agrégation |
| Situer l'entropie prédictive LLM sans confusion | Physique / LLM | Identifier la variable token et la condition sur le contexte |
| Détecter les analogies abusives | Physique / LLM | Justifier au moins trois rejets ou restrictions d'analogie |

## 4. Points non couverts intentionnellement

- Démonstration du deuxième principe, irréversibilité microscopique/macroscopique et systèmes hors équilibre : non couverts par ce parcours court ; ne pas les laisser apparaître comme acquis.
- Dérivation complète des ensembles microcanonique, canonique et grand canonique : hors périmètre du blueprint 03 provisoire.
- Cross-entropy, NLL, perplexité et stratégies de décodage : propriété LLM Lab. La température de sampling est introduite uniquement dans la comparaison finale, sans refaire le cours technique de décodage.
- Impureté des arbres et Random Forest : propriété J13.
- Exercices et flashcards : P3, après stabilisation des articles.

## 5. Règles de validation

1. Une cellule « Principal » indique où le sujet est enseigné ; « Rappel » ou « Renvoi » ne compte pas comme enseignement.
2. Chaque objectif global doit avoir au moins une page qui l'enseigne explicitement et un test de réussite.
3. Une mention d'un claim bloqué par Wiki Knowledge #321 ne peut pas être présentée comme résultat établi.
4. Les dépendances éditoriales ne doivent pas être recopiées dans le graphe scientifique canonique.
5. Le parcours et la carte restent provisoires jusqu'à arbitrage éditorial et revue des preuves.


## 6. Garde-fou sur la température et le passage à l’échelle

La page « De la probabilité à la température : l’entropie de Gibbs » doit expliquer la température thermodynamique dans l’ensemble canonique : `pᵢ = exp(−Eᵢ/(k_B T))/Z` et `1/T = (∂S/∂U)ᵥ,ₙ` à l’équilibre. La page « De la physique aux LLMs : comparer sans confondre » peut rapprocher cette pondération de `softmax(logits/T)` dans un LLM, en précisant que la température de sampling est algorithmique, sans unité kelvin, et que les logits ne sont pas des énergies physiques. Ne pas présenter la température comme une explication des lois de scaling des LLMs ni confondre limite thermodynamique et scaling des modèles.
