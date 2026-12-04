# StoryBlueprint — De la physique aux LLMs : comparer sans confondre

> Statut : provisoire ; synthèse comparative, non validée scientifiquement ni éditorialement.

## Rôle
- **Question :** quand deux domaines utilisent-ils une expression mathématique apparentée, et pourquoi cela ne signifie-t-il pas qu'ils mesurent la même chose ?
- **Promesse :** comparer les entropies de Shannon, Boltzmann et Gibbs, puis comprendre le parallèle limité entre température thermodynamique et température de sampling τ des LLMs.
- **Public :** fiches « Quantifier l’incertitude : l’entropie de Shannon » et « De la probabilité à la température : l’entropie de Gibbs » recommandées ; définitions rappelées brièvement.
- **Durée :** 8–12 min.

## Objectifs observables
Le lecteur peut identifier l'objet de chaque entropie, expliquer le lien formel Shannon/Gibbs, retrouver Boltzmann sous hypothèses d'équiprobabilité, expliquer que l'entropie prédictive LLM porte sur une distribution conditionnelle de tokens, et repérer trois analogies abusives.

## Progression
1. Construire une matrice objets/distributions/unités/interprétations.
2. Montrer la structure formelle Shannon/Gibbs et le facteur \(k_B\).
3. Rappeler le cas équiprobable de Boltzmann.
4. Présenter un exemple minimal de distribution de tokens, sans refaire les calculs LLM.
5. Comparer `pᵢ ∝ exp(−Eᵢ/(k_B T))` et `softmax(logits/τ)` : dans les deux cas, le paramètre de température règle la concentration de la distribution correspondante, mais les grandeurs sous-jacentes sont différentes.
6. Rappeler que, dans le cadre thermodynamique usuel, T est intensive alors que U et S sont extensives ; distinguer ce passage à l’échelle des lois de scaling des modèles LLM.
7. Formuler les limites de l’analogie : unités, objets probabilisés, mécanismes et domaines de validité.
8. Conclure par une grille de lecture : quelle variable, quelle distribution, quel ensemble, quelles unités, quelles hypothèses ?

## Claims et preuves
| Claim | Statut | Preuve requise |
|---|---|---|
| Structure mathématique apparentée Shannon/Gibbs | **À valider #321** | Sources Shannon/Jaynes et définitions alignées |
| Boltzmann comme cas équiprobable | **Bloqué #321** | Preuves des fiches Boltzmann et Gibbs |
| Entropie prédictive LLM = distribution conditionnelle de tokens | Source LLM Lab existante ; vérifier lien/version | Page canonique et protocole |
| Température de sampling = transformation des logits avant softmax | À sourcer | Documentation technique LLM Lab ; formule et effet des limites T→0 et T élevée |
| Température LLM et température thermodynamique sont analogues sans être identiques | À argumenter | Comparaison des distributions, objets, unités et mécanismes |
| Cette mesure ne suffit pas à établir vérité/compréhension/qualité | À argumenter | Sources et portée de la métrique |

## Exemple et média
Tableau de logits et de distributions après softmax pour τ = 0,5 et τ = 2 ; ajouter un exemple canonique à trois niveaux d’énergie pour montrer l’effet de T thermodynamique. Montrer les limites T→0 et T élevée, puis juxtaposer le schéma extensif/intensif en physique. Ne pas construire un démonstrateur de décodage. Matrice comparative lisible plutôt qu’une infographie chargée.

## Anti-duplication
J05 reste propriétaire de l'entropie prédictive de classes et de l'information mutuelle entre modèle et prédiction. LLM Lab conserve l’explication technique complète des logits, softmax, tokenisation, cross-entropy, NLL, perplexité, compression et stratégies de décodage. Cette page ne garde que le parallèle conceptuel de température. 3Blue1Brown peut être référencé comme ressource pédagogique, sans copier visuels ni transcription.

## Limites
Une forme algébrique commune ne prouve pas une équivalence ontologique ou opérationnelle. Dans un système canonique fini, T thermodynamique basse favorise les états de plus faible énergie et T thermodynamique élevée tend vers une pondération uniforme ; dans un LLM, ces limites concernent les logits et le vocabulaire, pas des énergies physiques. Comparer des valeurs exige d'aligner variables, distributions, base logarithmique, unités et protocole. Ne pas inférer intelligence, créativité ou compréhension d'une seule mesure d'entropie.

## Liens
Réutilise les fiches Boltzmann, Shannon, Gibbs et Agrégation, ainsi que J05, J13 et LLM Lab. Sortie : lecteur capable de qualifier un rapprochement avant généralisation.

## Acceptation
- [ ] Matrice relue par statisticien/physicien.
- [ ] Liens LLM Lab et J05 vérifiés.
- [ ] Aucun développement LLM redondant.
- [ ] Chaque analogie assortie de conditions et limites.
