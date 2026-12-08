# StoryBlueprint — Quantifier l’incertitude : l’entropie de Shannon

> Statut : revue des définitions, propriétés et calculs élémentaires terminée ; validation éditoriale, visuelle et pédagogique restante.

## Rôle
- **Question :** comment résumer l'incertitude associée à une distribution de probabilités ?
- **Promesse :** distinguer surprise réalisée et entropie moyenne ; calculer l'entropie d'une variable discrète en bits ou en nats, sans confondre incertitude moyenne et valeur d'une issue.
- **Public :** probabilités discrètes et logarithmes.
- **Durée :** 8–12 min. Entrée autonome, indépendante de « Des configurations à l’entropie de Boltzmann ».

## Objectifs observables
Calculer \(-\log p(x)\), calculer \(H(X)=-\sum_xp(x)\log p(x)\), distinguer surprise et espérance, expliquer l'effet de la base du logarithme et identifier ce que l'entropie ne mesure pas (vérité, utilité, qualité).

## Progression pédagogique

1. **Fixer le support et comparer trois lois.** Partir d'une variable binaire et comparer une loi uniforme, une loi biaisée et une loi déterministe. Faire formuler ce qui change lorsque les probabilités se concentrent.
2. **Mesurer une issue : la surprise.** Définir \(I(x)=-\log_2 p(x)\). La surprise dépend de l'issue considérée : une issue moins probable porte une surprise plus élevée.
3. **Expliquer le logarithme sans surpromettre.** La surprise (I(x)=-\log p(x)) est décroissante en la probabilité, tandis que le logarithme transforme les produits en sommes : \(\log(ab)=\log a+\log b\). Pour deux événements indépendants, \(p(x,y)=p(x)p(y)\), donc \(I(x,y)=I(x)+I(y)\). Pour deux événements indépendants, \(p(x,y)=p(x)p(y)\), donc \(I(x,y)=I(x)+I(y)\). Cette propriété motive le choix du logarithme ; la caractérisation axiomatique complète de la mesure de Shannon repose sur des hypothèses supplémentaires, qui ne seront pas démontrées ici.
4. **Passer de l'issue à la loi.** Définir l'entropie comme l'espérance de la surprise : \(H(X)=\mathbb E[I(X)]=\sum_xp(x)I(x)\). Insister sur la différence entre une surprise réalisée et une moyenne définie par la distribution.
5. **Calculer les contributions.** Pour la loi biaisée \((0,8;0,2)\), distinguer les valeurs de surprise des contributions \(p(x)I(x)\) à l'entropie ; vérifier que leur somme donne \(H(X)\).
6. **Comparer les trois cas et interpréter.** Le cas déterministe a une entropie nulle ; à support fini fixé, la loi uniforme maximise l'entropie. Terminer par les limites : l'entropie ne mesure ni vérité, ni utilité, ni qualité prédictive.
7. **Expliciter bits et nats.** La base du logarithme fixe l'unité ; les valeurs changent d'échelle, pas le contenu informationnel de la comparaison.

## Claims et preuves
| Claim | Statut | Preuve requise |
|---|---|---|
| Surprise définie par la probabilité de l'issue | Vérifié algébriquement | Définition (I(x)=-\log p(x)) et calcul ; Bain, §3 |
| Entropie = espérance de surprise | Vérifié algébriquement | \(H(X)=\mathbb E[-\log p(X)]=-\sum_xp(x)\log p(x)\) |
| Maximum uniforme à support fini fixé | Vérifié algébriquement | \(D_{\mathrm{KL}}(p\|u)=\log_b n-H_b(p)\geq0\), où \(u\) est uniforme sur le support de taille \(n\) et toutes les quantités utilisent la même base \(b\) |
| Bits / nats | Vérifié algébriquement | \(H_{\mathrm{bits}}=H_{\mathrm{nats}}/\ln2\) |

Les calculs sont faits sur une variable discrète à support fini. Pour l'entropie, adopter la convention \(0\log 0=0\), qui correspond à la limite \(p\log p\to0\) lorsque \(p\to0^+\). Ne pas confondre cette convention avec la surprise \(-\log 0=+\infty\) : dans le modèle discret considéré, une issue de probabilité nulle ne se réalise pas. Le détour par les théorèmes de codage n'est pas nécessaire au fil pédagogique et sort du noyau de cette fiche.

## Exemple et média
Utiliser une pièce équilibrée, une pièce biaisée et un cas déterministe :

- Équilibrée : \(p=(0,5;0,5)\), donc \(H=1\) bit.
- Biaisée : \(p=(0,8;0,2)\). Les deux valeurs de surprise et leurs contributions sont :

  | Issue | Probabilité \(p(x)\) | Surprise \(I(x)\) | Contribution \(p(x)I(x)\) |
  |---|---:|---:|---:|
  | fréquente | 0,8 | 0,321928 bit | 0,257542 bit |
  | rare | 0,2 | 2,321928 bits | 0,464386 bit |

  Ainsi, \(H(X)=0,257542+0,464386=0,721928\ldots\) bit. La surprise élevée de l'issue rare ne signifie pas qu'elle contribue à elle seule le plus à l'entropie : la contribution dépend aussi de sa probabilité.
- Déterministe : \(p=(1;0)\), donc \(H=0\).

La figure comporte deux panneaux à échelle commune : loi équilibrée et loi biaisée, avec les probabilités au-dessus des barres et les valeurs de surprise correspondantes sous les issues ; afficher à côté l'entropie moyenne (1 bit puis 0,722 bit). Le cas déterministe reste un repère textuel \(H=0\), sans troisième graphique. Texte alternatif : « Deux distributions binaires sont comparées ; la loi biaisée a une entropie moyenne plus faible, mais son issue rare porte une surprise plus élevée. » Ne pas assimiler entropie et désordre. Pas d'exemple Random Forest ni de split chiffré.

## Anti-duplication et limites
J05 (#157) conserve l'explication de l'entropie prédictive, de la surprise et de l'information mutuelle dans le contexte des prédictions de classes et du désaccord de modèles. J13 conserve l'application aux arbres : renvoi bref seulement. LLM Lab conserve tokens, cross-entropy, NLL et perplexité. L'entropie ne mesure pas seule sens, vérité ou valeur.

## Liens
Connexion facultative à « Des configurations à l’entropie de Boltzmann » ; prépare « Changer d’échelle : agréger les états et l’information ». Renvois vers J05 et J13 sans en faire des prérequis. Transition : comment cette structure probabiliste intervient-elle en physique ?

## Acceptation
- [x] Calculs vérifiés indépendamment : \(H(0,8;0,2)=0,721928\ldots\) bit et surprise de l'issue de probabilité 0,2 : \(2,321928\ldots\) bits.
- [x] Maximum uniforme contrôlé par \(D_{\mathrm{KL}}(p\|u)=\log_b n-H_b(p)\geq0\), avec une même base \(b\) ; conversion \(H_{\mathrm{bits}}=H_{\mathrm{nats}}/\ln2\).
- [x] Références de base vérifiées dans MIT OCW, chap. 1, 5 et 6 ; le détour codage est retiré du noyau.
- [ ] Renvois exacts et durée à confirmer sur la fiche de révision rédigée.

## Références de contrôle
- MIT OpenCourseWare, *Information and Entropy*, chapitres 1 « Bits », 5 « Probability » et 6 « Communications » : https://ocw.mit.edu/courses/6-050j-information-and-entropy-spring-2008/resources/readings/
- Jonathan Bain, *Notes on Entropy*, §3 « Shannon Entropy » : https://research.engineering.nyu.edu/~jbain/tcs_seminar/Notes_Entropy.pdf

La fiche Shannon déjà existante dans Wiki Knowledge reste un support de cohérence ; la progression de l'article ne dépend pas d'une nouvelle ingestion primaire.
