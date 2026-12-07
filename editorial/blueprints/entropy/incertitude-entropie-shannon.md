# StoryBlueprint — Quantifier l’incertitude : l’entropie de Shannon

> Statut : revue des définitions, propriétés et calculs élémentaires terminée ; validation éditoriale, visuelle et pédagogique restante.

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
| Surprise définie par la probabilité de l'issue | Vérifié algébriquement | Définition (I(x)=-\log p(x)) et calcul ; Bain, §3 |
| Entropie = espérance de surprise | Vérifié algébriquement | \(H(X)=\mathbb E[-\log p(X)]=-\sum_xp(x)\log p(x)\) |
| Maximum uniforme à support fini fixé | Vérifié algébriquement | \(D_{\mathrm{KL}}(p\|u)=\log n-H(p)\geq0\), où \(u\) est uniforme sur le support de taille \(n\) |
| Bits / nats | Vérifié algébriquement | \(H_{\mathrm{bits}}=H_{\mathrm{nats}}/\ln2\) |

Les calculs sont faits sur une variable discrète à support fini. Pour les termes nuls, utiliser la convention \(0\log 0=0\). Le détour par les théorèmes de codage n'est pas nécessaire au fil pédagogique et sort du noyau de cette fiche.

## Exemple et média
Utiliser une pièce équilibrée, une pièce biaisée et un cas déterministe :

- Équilibrée : \(p=(0,5;0,5)\), donc \(H=1\) bit.
- Biaisée : \(p=(0,8;0,2)\), donc
  \[
  H=-0,8\log_2(0,8)-0,2\log_2(0,2)
  =0,721928\ldots\text{ bit}.
  \]
  L'issue rare a un surprisal de \(-\log_2(0,2)=2,321928\ldots\) bits.
- Déterministe : \(p=(1;0)\), donc \(H=0\).

La figure comporte deux panneaux à échelle commune : loi équilibrée et loi biaisée, avec les probabilités au-dessus des barres et les surprisals correspondants sous les issues ; afficher à côté l'entropie moyenne (1 bit puis 0,722 bit). Le cas déterministe reste un repère textuel \(H=0\), sans troisième graphique. Texte alternatif : « Deux distributions binaires sont comparées ; la loi biaisée a une entropie moyenne plus faible, mais son issue rare porte un surprisal plus élevé. » Ne pas assimiler entropie et désordre. Pas d'exemple Random Forest ni de split chiffré.

## Anti-duplication et limites
J05 (#157) conserve l'explication de l'entropie prédictive, du surprisal et de l'information mutuelle dans le contexte des prédictions de classes et du désaccord de modèles. J13 conserve l'application aux arbres : renvoi bref seulement. LLM Lab conserve tokens, cross-entropy, NLL et perplexité. L'entropie ne mesure pas seule sens, vérité ou valeur.

## Liens
Connexion facultative à 01 ; prépare 04. Renvois vers J05 et J13 sans en faire des prérequis. Transition : comment cette structure probabiliste intervient-elle en physique ?

## Acceptation
- [x] Calculs vérifiés indépendamment : \(H(0,8;0,2)=0,721928\ldots\) bit et surprisal de l'issue de probabilité 0,2 : \(2,321928\ldots\) bits.
- [x] Maximum uniforme contrôlé par \(D_{\mathrm{KL}}(p\|u)=\log n-H(p)\geq0\) ; conversion \(H_{\mathrm{bits}}=H_{\mathrm{nats}}/\ln2\).
- [x] Références de base vérifiées dans MIT OCW, chap. 1, 5 et 6 ; le détour codage est retiré du noyau.
- [ ] Renvois exacts et durée à confirmer sur la fiche de révision rédigée.

## Références de contrôle
- MIT OpenCourseWare, *Information and Entropy*, chapitres 1 « Bits », 5 « Probability » et 6 « Communications » : https://ocw.mit.edu/courses/6-050j-information-and-entropy-spring-2008/resources/readings/
- Jonathan Bain, *Notes on Entropy*, §3 « Shannon Entropy » : https://research.engineering.nyu.edu/~jbain/tcs_seminar/Notes_Entropy.pdf

La fiche Shannon déjà existante dans Wiki Knowledge reste un support de cohérence ; la progression de l'article ne dépend pas d'une nouvelle ingestion primaire.
