# StoryBlueprint 05 — Une même forme, des objets différents

> Statut : provisoire ; synthèse comparative, non validée scientifiquement ni éditorialement.

## Rôle
- **Question :** quand deux domaines utilisent-ils une expression mathématique apparentée, et pourquoi cela ne signifie-t-il pas qu'ils mesurent la même chose ?
- **Promesse :** comparer objets probabilisés, conventions, unités et interprétations de Shannon, Boltzmann, Gibbs et de l'entropie prédictive LLM.
- **Public :** pages 02 et 03 recommandées ; définitions rappelées brièvement.
- **Durée :** 8–12 min.

## Objectifs observables
Le lecteur peut identifier l'objet de chaque entropie, expliquer le lien formel Shannon/Gibbs, retrouver Boltzmann sous hypothèses d'équiprobabilité, expliquer que l'entropie prédictive LLM porte sur une distribution conditionnelle de tokens, et repérer trois analogies abusives.

## Progression
1. Construire une matrice objets/distributions/unités/interprétations.
2. Montrer la structure formelle Shannon/Gibbs et le facteur \(k_B\).
3. Rappeler le cas équiprobable de Boltzmann.
4. Présenter un exemple minimal de distribution de tokens, sans refaire les calculs LLM.
5. Examiner les analogies « même valeur = même sens », « entropie = désordre », « température de sampling = température physique ».
6. Conclure par une grille de lecture : quelle variable, quelle distribution, quel ensemble, quelles unités, quelles hypothèses ?

## Claims et preuves
| Claim | Statut | Preuve requise |
|---|---|---|
| Structure mathématique apparentée Shannon/Gibbs | **À valider #321** | Sources Shannon/Jaynes et définitions alignées |
| Boltzmann comme cas équiprobable | **Bloqué #321** | Preuves des pages 01/03 |
| Entropie prédictive LLM = distribution conditionnelle de tokens | Source LLM Lab existante ; vérifier lien/version | Page canonique et protocole |
| Cette mesure ne suffit pas à établir vérité/compréhension/qualité | À argumenter | Sources et portée de la métrique |

## Exemple et média
Petit tableau de distribution du prochain token pour identifier l'objet probabilisé. Pas de sampling, perplexité, température, top-k/top-p, ni démonstrateur. Matrice comparative lisible plutôt qu'infographie chargée.

## Anti-duplication
J05 reste propriétaire de l'entropie prédictive de classes et de l'information mutuelle entre modèle et prédiction. LLM Lab conserve logits, softmax, tokenisation, cross-entropy, NLL, perplexité, compression et décodage. 3Blue1Brown peut être référencé comme ressource pédagogique, sans copier visuels ni transcription.

## Limites
Une forme algébrique commune ne prouve pas une équivalence ontologique ou opérationnelle. Comparer des valeurs exige d'aligner variables, distributions, base logarithmique, unités et protocole. Ne pas inférer intelligence, créativité ou compréhension d'une seule mesure d'entropie.

## Liens
Réutilise 01–04, J05, J13 et LLM Lab. Sortie : lecteur capable de qualifier un rapprochement avant généralisation.

## Acceptation
- [ ] Matrice relue par statisticien/physicien.
- [ ] Liens LLM Lab et J05 vérifiés.
- [ ] Aucun développement LLM redondant.
- [ ] Chaque analogie assortie de conditions et limites.
