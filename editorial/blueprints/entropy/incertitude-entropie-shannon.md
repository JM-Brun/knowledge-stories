# StoryBlueprint — Quantifier l’incertitude : l’entropie de Shannon

> Statut : provisoire ; contrôle des définitions et propriétés par des références universitaires.

## Rôle
- **Question :** comment résumer l'incertitude associée à une distribution de probabilités ?
- **Promesse :** distinguer surprise réalisée et entropie moyenne ; calculer l'entropie d'une variable discrète en bits ou en nats, sans confondre incertitude moyenne et valeur d'une issue.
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
| Entropie = espérance de surprise | À contrôler | MIT OCW, unités 1–3 et 8–9 ; Cover–Thomas si besoin |
| Maximum uniforme à support fini fixé | À contrôler | MIT OCW, manuel de cours ; démonstration par concavité |
| Lien au codage | À contrôler | MIT OCW, unité 3 ; expliciter le cadre du codage sans perte |

## Exemple et média
Pièce équilibrée et pièce biaisée, calculs complets, plus cas déterministe \(H=0\). Figure comparant deux distributions avec leurs entropies recalculées. Pas d'exemple Random Forest ni de split chiffré.

## Anti-duplication et limites
J05 (#157) conserve l'explication de l'entropie prédictive, du surprisal et de l'information mutuelle dans le contexte des prédictions de classes et du désaccord de modèles. J13 conserve l'application aux arbres : renvoi bref seulement. LLM Lab conserve tokens, cross-entropy, NLL et perplexité. L'entropie ne mesure pas seule sens, vérité ou valeur.

## Liens
Connexion facultative à 01 ; prépare 04. Renvois vers J05 et J13 sans en faire des prérequis. Transition : comment cette structure probabiliste intervient-elle en physique ?

## Acceptation
- [ ] Calculs vérifiés indépendamment.
- [ ] Calculs et propriétés contrôlés avec MIT OCW et, si nécessaire, Cover–Thomas.
- [ ] Renvois exacts, durée confirmée sur texte rédigé.


## Références de contrôle
- MIT OpenCourseWare, *Information and Entropy*, chapitres 1 « Bits », 5 « Probability » et 6 « Communications » : https://ocw.mit.edu/courses/6-050j-information-and-entropy-spring-2008/resources/readings/
- Cover & Thomas, *Elements of Information Theory*, pour les propriétés et le codage si une référence de manuel est nécessaire.

La fiche Shannon déjà existante dans Wiki Knowledge reste un support de cohérence ; la progression de l'article ne dépend pas d'une nouvelle ingestion primaire.
