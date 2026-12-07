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


## Claims et preuves
| Claim | Statut | Preuve requise |
|---|---|---|
| Surprise définie par la probabilité de l'issue | Démontrable | Définition et calcul |
| Entropie = espérance de surprise | À contrôler | MIT OCW, unités 1–3 et 8–9 ; Cover–Thomas si besoin |
| Maximum uniforme à support fini fixé | Vérifié algébriquement | (D_{KL}(p\|u)=\log n-H(p)\geq0), où (u) est uniforme sur le support de taille (n) |


## Exemple et média
Pièce équilibrée et pièce biaisée, calculs complets, plus cas déterministe \(H=0\). Figure comparant deux distributions avec leurs entropies recalculées. Pas d'exemple Random Forest ni de split chiffré.

## Anti-duplication et limites
J05 (#157) conserve l'explication de l'entropie prédictive, du surprisal et de l'information mutuelle dans le contexte des prédictions de classes et du désaccord de modèles. J13 conserve l'application aux arbres : renvoi bref seulement. LLM Lab conserve tokens, cross-entropy, NLL et perplexité. L'entropie ne mesure pas seule sens, vérité ou valeur.

## Liens
Connexion facultative à 01 ; prépare 04. Renvois vers J05 et J13 sans en faire des prérequis. Transition : comment cette structure probabiliste intervient-elle en physique ?

## Acceptation
- [x] Calculs vérifiés indépendamment : (H(0,8;0,2)=0,721928\ldots) bit et surprisal de l'issue de probabilité 0,2 : (2,321928\ldots) bits.
- [x] Maximum uniforme contrôlé par (D_{KL}(p\|u)=\log n-H(p)\geq0) ; conversion (H_{bits}=H_{nats}/\ln2).
- [x] Références de base vérifiées dans MIT OCW, chap. 1, 5 et 6 ; le détour codage est retiré du noyau.
- [ ] Renvois exacts et durée à confirmer sur la fiche de révision rédigée.


## Références de contrôle
- MIT OpenCourseWare, *Information and Entropy*, chapitres 1 « Bits », 5 « Probability » et 6 « Communications » : https://ocw.mit.edu/courses/6-050j-information-and-entropy-spring-2008/resources/readings/
- Cover & Thomas, *Elements of Information Theory*, pour les propriétés et le codage si une référence de manuel est nécessaire.

La fiche Shannon déjà existante dans Wiki Knowledge reste un support de cohérence ; la progression de l'article ne dépend pas d'une nouvelle ingestion primaire.
