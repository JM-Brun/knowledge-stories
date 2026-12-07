# StoryBlueprint — Des configurations à l’entropie de Boltzmann

> Statut : revue mathématique et bibliographique ciblée terminée ; validation éditoriale, visuelle et pédagogique restante.

## Rôle
- **Question :** pourquoi un même macro-état peut-il correspondre à plusieurs configurations microscopiques ?
- **Promesse :** comprendre pourquoi le comptage des micro-états conduit, sous hypothèse d’équiprobabilité, à l’entropie `S = k_B ln Ω`.
- **Public :** dénombrement élémentaire et logarithmes ; aucun prérequis de thermodynamique.
- **Durée cible :** 8–12 min. Première page ; autonome.

## Objectifs observables
Le lecteur sait distinguer micro/macro-état, dénombrer les configurations compatibles dans un modèle fini explicite, calculer une multiplicité \(\Omega\), et expliquer le rôle du logarithme sans le confondre avec une preuve physique.

## Progression
1. Définir un système-jouet fini et ses contraintes (objets étiquetés ou non, états accessibles).
2. Énumérer les configurations microscopiques.
3. Regrouper les configurations selon une observable macroscopique.
4. Calculer les multiplicités de chaque classe.
5. Introduire `S = k_B ln Ω` et expliquer explicitement pourquoi le logarithme de la multiplicité constitue l’entropie de Boltzmann dans le cadre équiprobable.
6. Montrer pourquoi le logarithme est adapté à la composition : pour deux systèmes indépendants, `Ω_AB = Ω_A Ω_B`, donc `S_AB = S_A + S_B` sous les mêmes hypothèses.

## Claims et preuves
| Claim | Statut | Preuve requise |
|---|---|---|
| Un macro-état regroupe plusieurs micro-états | Vérifié dans l'exemple | Dénombrement explicite des classes de configurations |
| La multiplicité dépend du modèle, des contraintes et de la description | Vérifié sur le modèle explicite | Tong, §1.2.1 ; Bain, §2.1 |
| La relation de Boltzmann et ses hypothèses | Vérifié sous hypothèses | Tong, §1.2.1 ; Bain, §2.1 ; Ω(M) compte les micro-états du macro-état défini, et l'équiprobabilité est requise pour en déduire une probabilité |
| Rôle dimensionnel de \(k_B\) | Vérifié | Tong, §1.2.1 : \(k_B\) porte l'unité J·K⁻¹, tandis que \(\ln\Omega\) est sans dimension |

Ne pas affirmer que le macro-état de multiplicité maximale est toujours observé, ni que multiplicité = désordre. La multiplicité ne devient une probabilité de macro-état que si une loi sur les micro-états est spécifiée ; sous équiprobabilité, P(M)=Ω(M)/Ω_total. Le comptage seul ne détermine ni dynamique ni probabilité. L’article doit dire dès son ouverture que Ω est la multiplicité et que `k_B ln Ω` est l’entropie, sous les hypothèses du modèle.

## Exemple et média
Prendre N objets distinguables, chacun placé dans l'un de deux compartiments. Les 2^N affectations sont les micro-états ; le macro-état « k objets dans A » contient Ω(k)=C(N,k) micro-états. Pour N=4, les multiplicités sont 1, 4, 6, 4, 1 et les probabilités des macro-états deviennent 1/16, 1/4, 3/8, 1/4, 1/16. En général, si les 2^N micro-états sont équiprobables, P(k)=Ω(k)/2^N : c'est l'hypothèse qui relie multiplicité et probabilité du macro-état. Figure : cinq colonnes correspondant à k=0, 1, 2, 3, 4 ; montrer respectivement 1, 4, 6, 4 et 1 configurations microscopiques stylisées, avec le compte Ω(k) et P(k) sous chaque colonne. Utiliser quatre emplacements étiquetés par configuration ; ne pas coder les probabilités par la seule couleur. Texte alternatif : « Les seize configurations binaires de quatre objets distinguables sont regroupées en cinq macro-états, de multiplicité 1, 4, 6, 4, 1. » Aucun axe temporel ni flèche d'évolution.

## Limites
Micro/macro sont relatifs aux variables retenues. Une relation combinatoire n'établit pas à elle seule une loi dynamique. La formule de Boltzmann n'est pas interchangeable sans précaution avec Shannon.

## Liens
Aucun prérequis. Prépare « De la probabilité à la température : l’entropie de Gibbs ». Connexion facultative à « Quantifier l’incertitude : l’entropie de Shannon ». Transition : le comptage ne suffit plus lorsque les possibilités ont des probabilités différentes.

## Acceptation
- [x] Conventions de comptage explicites : objets distinguables, deux compartiments, macro-état défini par \(k\).
- [x] Relation \(S=k_B\ln\Omega\) et hypothèse d'équiprobabilité contrôlées avec Tong, §1.2.1, et Bain, §2.1 ; ne pas inférer une probabilité du seul comptage.
- [x] Multiplicités et probabilités de l'exemple \(N=4\) recalculées : \(\Omega(k)=(1,4,6,4,1)\), \(P(k)=\Omega(k)/16\) sous équiprobabilité des 16 micro-états.
- [ ] Figure des 16 configurations à produire et relire ; durée à confirmer sur la fiche de révision.

## Références de contrôle
- David Tong, *Statistical Physics*, §1.2.1 « Entropy and the Second Law of Thermodynamics » : https://www.damtp.cam.ac.uk/user/tong/statphys/statmechhtml/S1.html
- Jonathan Bain, *Notes on Entropy*, §2.1 « Boltzmannian Statistical Mechanics » : https://research.engineering.nyu.edu/~jbain/tcs_seminar/Notes_Entropy.pdf

Le but est de contrôler le modèle, le comptage et les hypothèses avec des exposés pédagogiques fiables. Le texte allemand de 1877 n'est pas un prérequis.
