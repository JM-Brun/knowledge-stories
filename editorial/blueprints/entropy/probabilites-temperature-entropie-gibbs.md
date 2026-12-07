# StoryBlueprint — De la probabilité à la température : l’entropie de Gibbs

> Statut : provisoire. Claims physiques à contrôler avec des cours universitaires de mécanique statistique ; l'extraction primaire exhaustive n'est pas un prérequis.

## Rôle
- **Question :** comment passer du comptage des configurations à une description probabiliste d'un système physique ?
- **Promesse :** comprendre une distribution sur des états physiques, l’entropie de Gibbs, le rôle de la température dans l’ensemble canonique et le lien, distinct, avec le principe du maximum d'entropie.
- **Public :** probabilités discrètes ; fiche « Des configurations à l’entropie de Boltzmann » recommandée, mais définitions reprises.
- **Durée :** 10–15 min.

## Périmètre maîtrisé
La page suit un fil unique : une distribution sur des états → entropie de Gibbs → cas équiprobable → distribution canonique obtenue par contact avec un réservoir thermique. Elle ne dérive pas exhaustivement les trois ensembles et ne démontre ni le deuxième principe ni l'irréversibilité. Les grandeurs extensives/intensives, l'équivalence détaillée des ensembles et la démonstration du deuxième principe ne sont pas des objectifs de cette fiche.

## Objectifs observables
Le lecteur peut expliquer le rôle d'une distribution \(p_i\), lire \(S=-k_B\sum_i p_i\ln p_i\), retrouver \(S=k_B\ln\Omega\) dans le cas équiprobable, expliquer pourquoi la température fixe la pondération canonique et reconnaître que le maximum d'entropie sous contrainte d'énergie moyenne fournit une justification inférentielle distincte.

## Progression
1. Reprendre les micro/macro-états de la fiche « Des configurations à l’entropie de Boltzmann ».
2. Définir états accessibles, probabilités et normalisation.
3. Introduire l'entropie statistique de Gibbs.
4. Démontrer le cas équiprobable.
5. Introduire l’ensemble canonique : `pᵢ = exp(−Eᵢ/(k_B T))/Z` et définir la fonction de partition.
6. Relier la température à la pente de l’entropie : `1/T = (∂S/∂U)ᵥ,ₙ`, en précisant le cadre d’équilibre.
7. Présenter un seul exemple physique à deux niveaux d'énergie : calculer les poids de Boltzmann, les normaliser, puis comparer deux températures.
8. Présenter en contrepoint bref le maximum d'entropie sous contrainte d'énergie moyenne : même famille exponentielle, autre justification ; ne pas développer le calcul variationnel.
9. Distinguer identité mathématique, interprétation physique et grandeur thermodynamique.
10. Énoncer ce qui n'est pas démontré : dynamique, irréversibilité et deuxième principe.

## Claims et preuves
| Claim | Statut | Preuve requise |
|---|---|---|
| Forme de Gibbs pour une distribution discrète normalisée | Vérifié | Tong, §1.3.3, équation (1.30) ; Bain, §2.2 ; préciser que le logarithme est naturel |
| Cas équiprobable → Boltzmann | Vérifié algébriquement | Pour Ω états équiprobables, S_G = −k_B × Ω × (1/Ω) × ln(1/Ω) = k_B ln Ω ; Tong, §1.3.3 |
| Distribution canonique issue du contact avec un réservoir | Vérifié sous hypothèses | Tong, §1.3.1 ; Bain, §2.2 ; réservoir beaucoup plus grand, échange d'énergie et couplage suffisamment faible |
| Température thermodynamique `1/T = (∂S/∂U)ᵥ,ₙ` | Vérifié | Tong, §1.2.2 ; dérivée à volume et nombre de particules fixés dans le cadre d'équilibre |

## Exemple et figure
Système à deux niveaux non dégénérés, \(E_0=0\) et \(E_1=\varepsilon>0\). La fonction de partition vaut \(Z=1+e^{-\varepsilon/(k_BT)}\), et la probabilité du niveau excité :

\[
p_1(T)=\frac{1}{1+e^{\varepsilon/(k_BT)}}.
\]

En posant \(T_0=\varepsilon/k_B\), on obtient \(p_1(T_0)=1/(1+e)\approx0,269\). À température doublée, \(p_1(2T_0)=1/(1+e^{1/2})\approx0,378\). La probabilité du niveau fondamental est \(p_0=1-p_1\). Ce calcul montre que l'augmentation de T rend ici la distribution moins concentrée sur l'état fondamental ; il ne prétend pas modéliser un gaz réel. Figure : deux diagrammes de probabilités comparant \(T_0\) et \(2T_0\).

## Limites
Un ensemble statistique est une représentation probabiliste, pas un système physique supplémentaire. Une distribution arbitraire ne prouve pas l'équilibre. La loi canonique obtenue par réservoir suppose un couplage suffisamment faible et un réservoir beaucoup plus grand. La maximisation d'entropie est une règle d'inférence sous contraintes ; elle ne décrit pas à elle seule une dynamique ni une relaxation physique. Les deux routes peuvent conduire à la même forme mathématique sans avoir la même interprétation. Ne pas déduire le deuxième principe de la seule formule de Gibbs, ni assimiler toute entropie de Shannon à une entropie thermodynamique. La relation `1/T = (∂S/∂U)ᵥ,ₙ` concerne l'entropie thermodynamique à l'équilibre.

## Liens
Pré-requis recommandé : « Des configurations à l’entropie de Boltzmann » ; connexion à « Quantifier l’incertitude : l’entropie de Shannon » ; prépare « Changer d’échelle : agréger les états et l’information ». Transition : que devient l'information quand on change de niveau d'observation ?

## Acceptation
- [x] Ensemble canonique, échange d'énergie et hypothèses de réservoir définis.
- [x] Formules, unités et cas équiprobable contrôlés avec Tong, §§1.2.2 et 1.3.1–1.3.3, et Bain, §2.2.
- [x] Exemple à deux niveaux recalculé : \(p_1(T_0)=0,269\), \(p_1(2T_0)=0,378\), avec \(T_0=\varepsilon/k_B\).
- [x] Justification physique par réservoir distinguée du principe inférentiel de maximum d'entropie (MIT OCW, chap. 9).
- [ ] Durée et charge cognitive à confirmer sur la fiche de révision.


## Références de contrôle
- David Tong, *Statistical Physics*, §§1.2.1–1.2.2 et §§1.3.1–1.3.3 : https://www.damtp.cam.ac.uk/user/tong/statphys/statmechhtml/S1.html
- Manfred Sigrist, ETH Zürich, *Statistical Physics* (2014), §§2.1–2.3 : https://edu.itp.phys.ethz.ch/hs14/StatPhys/Lecture-Notes.pdf
- Daniel F. Styer, *Statistical Mechanics*, §§4.3–4.4 : https://www2.oberlin.edu/physics/dstyer/StatMech/book.pdf
- Jonathan Bain, *Notes on Entropy*, §2.2 : https://research.engineering.nyu.edu/~jbain/tcs_seminar/Notes_Entropy.pdf
- MIT OpenCourseWare, *Information and Entropy*, chap. 8 « Inference » et chap. 9 « Principle of Maximum Entropy » : https://ocw.mit.edu/courses/6-050j-information-and-entropy-spring-2008/resources/readings/

Ces références secondaires suffisent pour la dérivation pédagogique. Jaynes est mobilisé pour distinguer l'inférence par maximum d'entropie de la justification physique par réservoir ; aucune collation de son article original n'est requise.
