# StoryBlueprint — Quantifier l’incertitude : l’entropie de Shannon

> Statut : provisoire ; validation des claims documentaires dans Wiki Knowledge #321.

## Rôle
- **Question :** comment résumer l'incertitude associée à une distribution de probabilités ?
- **Promesse :** distinguer surprise réalisée et entropie moyenne ; calculer l'entropie d'une variable discrète en bits ou en nats.
- **Public :** probabilités discrètes et logarithmes.
- **Durée :** 8–12 min. Entrée autonome, indépendante de « Des configurations à l’entropie de Boltzmann ».

## Objectifs observables
Calculer \(-\log p(x)\), calculer \(H(X)=-\sum_xp(x)\log p(x)\), distinguer surprise et espérance, expliquer l'effet de la base du logarithme et identifier ce que l'entropie ne mesure pas (vérité, utilité, qualité).

## Progression
1. Comparer distributions uniforme et biaisée sur le même support.
2. Définir la surprise d'une issue.
3. Passer à son espérance : l'entropie.
4. Calculer les cas déterministe, uniforme et biaisé.
5. Expliciter bits/nats.
6. Évoquer le codage sans perte uniquement avec ses hypothèses.

## Claims et preuves
| Claim | Statut | Preuve requise |
|---|---|---|
| Surprise définie par la probabilité de l'issue | Démontrable | Définition et calcul |
| Entropie = espérance de surprise | **À valider #321** | Shannon (1948), localisation |
| Maximum uniforme à support fini fixé | **À valider #321** | Démonstration ou référence |
| Lien au codage | **À valider #321** | Théorème et hypothèses de codage |

## Exemple et média
Pièce équilibrée et pièce biaisée, calculs complets, plus cas déterministe \(H=0\). Figure comparant deux distributions avec leurs entropies recalculées. Pas d'exemple Random Forest ni de split chiffré.

## Anti-duplication et limites
J05 (#157) conserve l'explication de l'entropie prédictive, du surprisal et de l'information mutuelle dans le contexte des prédictions de classes et du désaccord de modèles. J13 conserve l'application aux arbres : renvoi bref seulement. LLM Lab conserve tokens, cross-entropy, NLL et perplexité. L'entropie ne mesure pas seule sens, vérité ou valeur.

## Liens
Connexion facultative à 01 ; prépare 04. Renvois vers J05 et J13 sans en faire des prérequis. Transition : comment cette structure probabiliste intervient-elle en physique ?

## Acceptation
- [ ] Calculs vérifiés indépendamment.
- [ ] Claims Shannon soutenus par #321.
- [ ] Renvois exacts, durée confirmée sur texte rédigé.
