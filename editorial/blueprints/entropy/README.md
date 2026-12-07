# Série Entropie — carte pédagogique et couverture des blueprints

> Statut : carte provisoire associée aux StoryBlueprints de la PR #368. Les liens sont pédagogiques et ne représentent pas des relations scientifiques canoniques.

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
- J05 → De la physique aux LLMs : ressource connexe, non-prérequis ; ne pas réexpliquer l'entropie prédictive de classes et l'information mutuelle entre modèle et prédiction.
- J13 → Quantifier l’incertitude : renvoi applicatif seulement ; J13 conserve l'impureté des arbres.
- LLM Lab → De la physique aux LLMs : approfondissement technique ; les pages LLM restent propriétaires des distributions de tokens, logits, softmax, NLL, cross-entropy, perplexité et décodage.

## 2. Matrice de couverture

| Notion / objectif | Boltzmann | Shannon | Gibbs | Agrégation | Physique / LLM | Source de validation / frontière |
|---|---:|---:|---:|---:|---:|---|
| Micro-état / macro-état | Principal | — | Réemploi | Réemploi | Rappel | références universitaires secondaires |
| Multiplicité / dénombrement | Principal | — | Réemploi | — | Rappel | références secondaires |
| Relation de Boltzmann | Principal, sous hypothèses | — | Dérivation du cas équiprobable | — | Synthèse | Tong / Bain |
| Surprise d'une issue | — | Principal | — | Rappel | Rappel | MIT OCW / Cover–Thomas |
| Entropie discrète de Shannon | — | Principal | Comparaison | Utilisée | Comparaison | MIT OCW / Cover–Thomas |
| Bits / nats | — | Principal | Comparaison d'unités | Contrôle des calculs | Comparaison | MIT OCW, chap. 1 |
| Entropie statistique de Gibbs | — | — | Principal | Contexte | Comparaison | Tong / ETH Zürich / Bain |
| Ensembles et contraintes | — | — | Principal | Contexte | Rappel | Tong / ETH Zürich |
| Maximum d'entropie sous contrainte | — | — | Contrepoint bref | — | Comparaison | MIT OCW, chap. 8–9 |
| Conditionnement / marginalisation | — | Rappel | — | Principal | Rappel | MIT OCW / Cover–Thomas |
| Information mutuelle | — | Renvoi J05 | — | Principal | Rappel | MIT OCW / Cover–Thomas ; J05 #157 |
| Coarse-graining | Intuition de partition | — | Contexte | Principal | Rappel | Bain / Tong |
| Deuxième principe / irréversibilité | Hors objectif | Hors objectif | Mention de frontière uniquement | Hors objectif | Limites | Tong, §1.2.1 ; ne pas prétendre le démontrer dans cette série |
| Entropie prédictive des classes | — | Pas de duplication | — | Renvoi | Réutilisation J05 | J05 #157 |
| Entropie prédictive des tokens | — | Hors périmètre | — | Hors périmètre | Comparaison minimale | LLM Lab |
| Température thermodynamique / ensemble canonique | — | — | Principal | — | Comparaison | Tong / ETH Zürich / Styer |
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
- Dérivation complète des ensembles microcanonique, canonique et grand canonique : hors périmètre de la fiche Gibbs provisoire.
- Cross-entropy, NLL, perplexité et stratégies de décodage : propriété LLM Lab. La température de sampling est introduite uniquement dans la comparaison finale, sans refaire le cours technique de décodage.
- Impureté des arbres et Random Forest : propriété J13.
- Exercices et flashcards : P3, après stabilisation des articles.

## 5. Règles de validation

1. Une cellule « Principal » indique où le sujet est enseigné ; « Rappel » ou « Renvoi » ne compte pas comme enseignement.
2. Chaque objectif global doit avoir au moins une page qui l'enseigne explicitement et un test de réussite.
3. Un claim dont les hypothèses ou la source de contrôle ne sont pas établies doit rester qualifié ; une référence bibliographique seule ne vaut pas vérification.
4. Les dépendances éditoriales ne doivent pas être recopiées dans le graphe scientifique canonique.
5. Le parcours et la carte restent provisoires jusqu'à arbitrage éditorial et revue des preuves.


## 6. Garde-fou sur l’analogie des températures

La page « De la probabilité à la température : l’entropie de Gibbs » doit expliquer la température thermodynamique dans l’ensemble canonique : `pᵢ = exp(−Eᵢ/(k_B T))/Z` et `1/T = (∂S/∂U)ᵥ,ₙ` à l’équilibre. La page « De la physique aux LLMs : comparer sans confondre » peut rapprocher cette pondération de `softmax(logits/τ)` dans un LLM, en précisant que la température de sampling est algorithmique, sans unité kelvin, et que les logits ne sont pas des énergies physiques. Dans la série, noter (T) la température thermodynamique et τ la température de sampling afin d'éviter une collision de symboles. LLM Lab emploie actuellement (T) dans sa formule de sampling ; la correspondance est conventionnelle. Ne pas présenter la température comme une explication des lois de scaling des LLMs.


## 7. Références de contrôle scientifique

La validation du noyau physique repose prioritairement sur des références secondaires universitaires, pas sur la collation des textes fondateurs :

- David Tong, *Statistical Physics*, §§1.2.1–1.2.2, §§1.3.1–1.3.3 et §1.4.3 — entropie microcanonique, température, ensemble canonique, entropie de Gibbs, grandeurs extensives/intensives : https://www.damtp.cam.ac.uk/user/tong/statphys/statmechhtml/S1.html
- Manfred Sigrist, ETH Zürich, *Statistical Physics* (2014), §§2.1–2.5 — ensembles classiques et fluctuations : https://edu.itp.phys.ethz.ch/hs14/StatPhys/Lecture-Notes.pdf
- Daniel F. Styer, *Statistical Mechanics*, §§4.3–4.4 — entropie canonique et microcanonique : https://www2.oberlin.edu/physics/dstyer/StatMech/book.pdf
- MIT OpenCourseWare, *Information and Entropy*, chap. 1 « Bits », chap. 5 « Probability », chap. 6 « Communications », chap. 8 « Inference » et chap. 9 « Principle of Maximum Entropy » : https://ocw.mit.edu/courses/6-050j-information-and-entropy-spring-2008/resources/readings/
- Jonathan Bain, *Notes on Entropy*, §§1–3 — comparaison thermodynamique, Boltzmann, Gibbs et Shannon : https://research.engineering.nyu.edu/~jbain/tcs_seminar/Notes_Entropy.pdf

Les sources primaires restent facultatives, utiles pour l'attribution historique ou la résolution d'une ambiguïté scientifique spécifique. Aucune collation du texte allemand de Boltzmann ou du fac-similé original de Gibbs n'est exigée.


## 8. Logique de progression retenue

Le parcours est composé de deux entrées complémentaires puis de trois étapes de mise en relation :

1. **Compter (Boltzmann)** : un macro-état regroupe des micro-états ; la multiplicité est un cardinal, pas encore une probabilité.
2. **Pondérer (Shannon)** : une distribution attribue des probabilités ; l'entropie est l'espérance de la surprise, pas la surprise d'une issue.
3. **Physique statistique (Gibbs)** : une distribution sur les états physiques permet de passer du cas équiprobable à des poids non uniformes ; l'ensemble canonique relie ces poids à un réservoir thermique. Le principe de Jaynes fournit un contrepoint inférentiel sous contraintes, sans se substituer à la justification physique.
4. **Changer de description (agrégation)** : marginaliser ou fusionner des états modifie l'information disponible ; cette perte descriptive ne doit pas être confondue avec une dissipation physique.
5. **Comparer sans confondre** : les expressions mathématiques apparentées ne rendent pas identiques les objets, unités, mécanismes ou interprétations.

Le parcours ne raconte pas une histoire linéaire où Shannon « découlerait » de Boltzmann. La page Shannon est une entrée autonome dans la théorie de l'information ; elle devient ensuite un outil de comparaison et d'analyse des transformations de description.
