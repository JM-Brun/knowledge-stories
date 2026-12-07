# StoryBlueprint — De la probabilité à la température : l’entropie de Gibbs

> Statut : provisoire. Claims physiques à contrôler avec des cours universitaires de mécanique statistique ; l'extraction primaire exhaustive n'est pas un prérequis.

## Rôle
- **Question :** comment passer du comptage des configurations à une description probabiliste d'un système physique ?
- **Promesse :** comprendre une distribution sur des états physiques, l’entropie de Gibbs, le rôle de la température dans l’ensemble canonique et le passage à l’échelle thermodynamique.
- **Public :** probabilités discrètes ; fiche « Des configurations à l’entropie de Boltzmann » recommandée, mais définitions reprises.
- **Durée :** 10–15 min.

## Périmètre maîtrisé
La page couvre : (1) ensemble statistique comme description probabiliste d'états possibles, (2) forme de Gibbs, (3) cas équiprobable et lien avec Boltzmann, (4) ensemble canonique et température, (5) un exemple simple si les preuves le permettent. Elle ne prétend pas dériver exhaustivement les ensembles microcanonique, canonique et grand canonique, ni le deuxième principe ou l'irréversibilité. Le deuxième principe est contextualisé, pas démontré. Si une démonstration complète est indispensable, créer une piste séparée plutôt qu'une sixième page automatique.

## Objectifs observables
Le lecteur peut expliquer le rôle d'une distribution \(p_i\), lire \(S=-k_B\sum_i p_i\ln p_i\), retrouver \(S=k_B\ln\Omega\) dans le cas équiprobable, expliquer la pondération canonique par T et distinguer grandeurs intensives et extensives.

## Progression
1. Reprendre les micro/macro-états de la fiche « Des configurations à l’entropie de Boltzmann ».
2. Définir états accessibles, probabilités et normalisation.
3. Introduire l'entropie statistique de Gibbs.
4. Démontrer le cas équiprobable.
5. Introduire l’ensemble canonique : `pᵢ = exp(−Eᵢ/(k_B T))/Z` et définir la fonction de partition.
6. Relier la température à la pente de l’entropie : `1/T = (∂S/∂U)ᵥ,ₙ`, en précisant le cadre d’équilibre.
7. Montrer le rôle de T dans le passage à l’échelle : les grandeurs extensives (U, S, V, N) croissent avec la taille du système, tandis que T reste intensive ; préciser que cela suppose un système homogène et une limite thermodynamique où les effets de bord sont négligeables ; utiliser deux systèmes identiques à la même température comme exemple.
8. Présenter un seul exemple physique, uniquement si les contraintes sont explicites et sourcées.
9. Distinguer identité mathématique, interprétation physique et grandeur thermodynamique.
10. Énoncer ce qui n'est pas démontré : dynamique, irréversibilité et deuxième principe.

## Claims et preuves
| Claim | Statut | Preuve requise |
|---|---|---|
| Forme de Gibbs pour une distribution d'états définis | À contrôler | Tong, §1.3.3 ; ETH Zürich, §2.1–2.3 ; Bain, §2.2 |
| Cas équiprobable → Boltzmann | Démonstration conditionnelle | Algèbre + Tong, §1.3.3 |
| Contraintes et ensemble déterminent la distribution pertinente | À contrôler | Tong, §1.3 ; ETH Zürich, §§2.1–2.3 |
| Lien statistique / thermodynamique | À contrôler | Tong, §1.2.2 ; Callen ou manuel de thermodynamique à sélectionner |
| Distribution canonique et facteur de Boltzmann | À contrôler | Tong, §§1.3.1–1.3.3 ; ETH Zürich, §2.3 |
| Définition thermodynamique de T par la dérivée de S | **Bloqué #321** | Source de thermodynamique, contraintes constantes explicites |
| Grandeurs extensives / intensives et limite thermodynamique | À contrôler | Tong, §§1.2–1.3 ; ETH Zürich, §2.5 |
| Formulation précise du deuxième principe | À vérifier | Source de thermodynamique |

## Exemple et figure
Petit ensemble d'états à probabilités non uniformes, calcul de S puis cas uniforme. Ne pas présenter une distribution arbitraire comme un état d'équilibre. Schéma espace des états → probabilités → entropie.

## Limites
Un ensemble statistique n'est pas un système physique supplémentaire. Une distribution mathématique ne prouve pas l'équilibre. Ne pas déduire le deuxième principe de la seule formule de Gibbs, ni assimiler toute entropie de Shannon à une entropie thermodynamique. La température n’est pas une mesure directe de l’entropie : dans le cadre usuel, son inverse est la dérivée de l’entropie par rapport à l’énergie interne, à volume et quantité de matière constants.

## Liens
Pré-requis recommandé : « Des configurations à l’entropie de Boltzmann » ; connexion à « Quantifier l’incertitude : l’entropie de Shannon » ; prépare « Changer d’échelle : agréger les états et l’information ». Transition : que devient l'information quand on change de niveau d'observation ?

## Acceptation
- [ ] Ensemble et contraintes définis.
- [ ] Formules, unités et cas équiprobable validés.
- [ ] Aucun claim non sourcé sur équilibre/irréversibilité.
- [ ] Durée compatible avec 10–15 min.
\n\n## Références de contrôle\n- David Tong, *Statistical Physics*, §§1.2–1.3 : https://www.damtp.cam.ac.uk/user/tong/statphys/statmechhtml/\n- Manfred Sigrist, ETH Zürich, *Statistical Physics*, §§2.1–2.5 : https://itp-www-beisert.ethz.ch/hs14/StatPhys/Lecture-Notes.pdf\n- Daniel F. Styer, *Statistical Mechanics*, §§4.3–4.4 : https://isis2.oberlin.edu/physics/dstyer/StatMech/book.pdf\n- Jonathan Bain, *Notes on Entropy*, §2.2 : https://research.engineering.nyu.edu/~jbain/tcs_seminar/Notes_Entropy.pdf\n\nCes références secondaires sont suffisantes pour la dérivation pédagogique ; Gibbs et Jaynes restent des repères historiques facultatifs.\n