# StoryBlueprint — Des configurations à l’entropie de Boltzmann

> Statut : provisoire, non validé scientifiquement ni éditorialement. Claims à contrôler avec des références universitaires secondaires ; aucune collation du texte allemand n'est requise.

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
| Un macro-état regroupe plusieurs micro-états | Démontrable dans l'exemple | Dénombrement explicite |
| La multiplicité dépend du modèle, des contraintes et de la description | À contrôler | Tong, §1.2 ; Bain, §2.1 |
| La relation de Boltzmann et ses hypothèses | À contrôler | Tong, §1.2 ; Bain, §2.1 ; vérifier la convention de Ω |
| Rôle dimensionnel de \(k_B\) | À contrôler | Tong, §1.2 ; contrôle dimensionnel indépendant |

Ne pas affirmer que le macro-état de multiplicité maximale est toujours observé, ni que multiplicité = désordre. Le comptage seul ne détermine ni dynamique ni probabilité. L’article doit dire dès son ouverture que Ω est la multiplicité et que `k_B ln Ω` est l’entropie, sous les hypothèses du modèle.

## Exemple et média
Système d'objets distinguables répartis entre deux compartiments ; tableau exhaustif des configurations puis regroupement par nombre d'objets dans un compartiment. Fixer toutes les conventions. Figure à deux niveaux : micro-états puis classes macroscopiques avec leur cardinal. Pas d'animation suggérant une évolution physique.

## Limites
Micro/macro sont relatifs aux variables retenues. Une relation combinatoire n'établit pas à elle seule une loi dynamique. La formule de Boltzmann n'est pas interchangeable sans précaution avec Shannon.

## Liens
Aucun prérequis. Prépare « De la probabilité à la température : l’entropie de Gibbs ». Connexion facultative à « Quantifier l’incertitude : l’entropie de Shannon ». Transition : le comptage ne suffit plus lorsque les possibilités ont des probabilités différentes.

## Acceptation
- [ ] Conventions de comptage explicites.
- [ ] Dérivation et hypothèses contrôlées avec Tong et une seconde référence universitaire.
- [ ] Exemple et figure cohérents ; revue scientifique indépendante.
\n\n## Références de contrôle\n- David Tong, *Statistical Physics*, §§1.1–1.2 : https://www.damtp.cam.ac.uk/user/tong/statphys/statmechhtml/\n- Jonathan Bain, *Notes on Entropy*, §2.1 : https://research.engineering.nyu.edu/~jbain/tcs_seminar/Notes_Entropy.pdf\n- Daniel F. Styer, *Statistical Mechanics* : https://isis2.oberlin.edu/physics/dstyer/StatMech/book.pdf\n\nLe but est de contrôler le modèle, le comptage et les hypothèses avec des exposés pédagogiques fiables. Le texte allemand de 1877 n'est pas un prérequis.\n