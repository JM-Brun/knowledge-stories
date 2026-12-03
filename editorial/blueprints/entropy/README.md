# Série Entropie — carte pédagogique et couverture des blueprints

> Statut : carte provisoire associée aux StoryBlueprints de la PR #368. Les liens sont pédagogiques et ne représentent pas des relations scientifiques canoniques.

## 1. Carte de dépendances

- 01 Micro/macro-états → 03 Gibbs et ensembles : le comptage est un point d'appui pour décrire des distributions d'états.
- 02 Shannon → 04 Changement d'échelle : les identités conditionnelles et l'information mutuelle s'appuient sur les notions de surprise et d'entropie.
- 03 Gibbs → 04 Changement d'échelle : contexte physique pour discuter des descriptions fines et agrégées.
- 02 + 03 + 04 → 05 Comparaison : la synthèse exige de distinguer objets probabilisés, conventions et interprétations.
- J05 → 05 : ressource connexe, non-prérequis ; ne pas réexpliquer l'entropie prédictive de classes et l'information mutuelle entre modèle et prédiction.
- J13 → 02 : renvoi applicatif seulement ; J13 conserve l'impureté des arbres.
- LLM Lab → 05 : approfondissement technique ; les pages LLM restent propriétaires des distributions de tokens, logits, softmax, NLL, cross-entropy, perplexité et décodage.

## 2. Matrice de couverture

| Notion / objectif | 01 | 02 | 03 | 04 | 05 | Source de validation / frontière |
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
| Cross-entropy / NLL / perplexité | — | Hors périmètre | — | Hors périmètre | Renvoi | LLM Lab |
| Décodage / température / top-k / top-p | — | Hors périmètre | Hors périmètre | Hors périmètre | Anti-sujet | LLM Lab |

## 3. Couverture des objectifs de sortie

| Objectif global | Pages contributrices | Test de réussite |
|---|---|---|
| Distinguer multiplicité et incertitude probabiliste | 01, 02, 05 | Expliquer pourquoi le comptage et l'espérance de surprise ne sont pas la même opération |
| Calculer Shannon sur une variable discrète | 02, 04 | Refaire un calcul de H et d'information mutuelle |
| Expliquer Boltzmann et le rôle des micro-états | 01, 03, 05 | Identifier les hypothèses et le cas équiprobable |
| Lire Gibbs comme une distribution sur des états physiques | 03, 05 | Identifier p_i, l'ensemble et les contraintes |
| Distinguer description statistique et thermodynamique | 03, 05 | Nommer les limites des claims physiques présentés |
| Comprendre l'effet d'un changement de description | 04 | Construire marginale, conditionnelle et agrégation |
| Situer l'entropie prédictive LLM sans confusion | 05 | Identifier la variable token et la condition sur le contexte |
| Détecter les analogies abusives | 05 | Justifier au moins trois rejets ou restrictions d'analogie |

## 4. Points non couverts intentionnellement

- Démonstration du deuxième principe, irréversibilité microscopique/macroscopique et systèmes hors équilibre : non couverts par ce parcours court ; ne pas les laisser apparaître comme acquis.
- Dérivation complète des ensembles microcanonique, canonique et grand canonique : hors périmètre du blueprint 03 provisoire.
- Cross-entropy, NLL, perplexité, température de sampling et stratégies de décodage : propriété LLM Lab.
- Impureté des arbres et Random Forest : propriété J13.
- Exercices et flashcards : P3, après stabilisation des articles.

## 5. Règles de validation

1. Une cellule « Principal » indique où le sujet est enseigné ; « Rappel » ou « Renvoi » ne compte pas comme enseignement.
2. Chaque objectif global doit avoir au moins une page qui l'enseigne explicitement et un test de réussite.
3. Une mention d'un claim bloqué par Wiki Knowledge #321 ne peut pas être présentée comme résultat établi.
4. Les dépendances éditoriales ne doivent pas être recopiées dans le graphe scientifique canonique.
5. Le parcours et la carte restent provisoires jusqu'à arbitrage éditorial et revue des preuves.
