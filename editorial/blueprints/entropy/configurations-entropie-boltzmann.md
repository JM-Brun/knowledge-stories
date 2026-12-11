# StoryBlueprint — Des configurations à l’entropie de Boltzmann

> Statut : revue du modèle de comptage et des références Boltzmann terminée ; compléments sur l'additivité et la caractérisation logarithmique intégrés ; composition thermodynamique localisée dans Tong §1.2.1 et extensivité qualifiée dans §1.4.3 ; validation éditoriale, visuelle et pédagogique restante.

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
5. **Passer du comptage à la probabilité.** Pour un macro-état \(A\), écrire \(P(A)=\sum_{m_i\in A}p_i\). Sous équiprobabilité des \(N\) micro-états accessibles, cela devient \(P(A)=\Omega(A)/N\). Sans équiprobabilité, la somme des poids reste valable mais la cardinalité seule ne suffit plus.
6. Introduire \(S_B=k_B\ln\Omega\) comme entropie associée à la multiplicité dans le cadre équiprobable ; distinguer explicitement multiplicité, probabilité du macro-état et entropie.
7. **Motiver l’additivité avant le logarithme.** Pour deux sous-systèmes non-interagissants dont les énergies individuelles sont fixées, les multiplicités se composent exactement par produit : \(\Omega_{AB}=\Omega_A\Omega_B\). Si le couplage est négligeable dans l'approximation retenue, cette factorisation est approchée. L’additivité thermodynamique dans ce cadre conduit à chercher \(f(xy)=f(x)+f(y)\). Poser \(g(t)=f(e^t)\) donne \(g(u+v)=g(u)+g(v)\). Si \(g\) est continue en 0, alors \(g(q)=qg(1)\) pour tout rationnel \(q\), puis par continuité \(g(t)=Ct\) pour tout réel \(t\). Ainsi \(f(x)=C\ln x\). La continuité est une hypothèse suffisante ; sans hypothèse de régularité, l'équation de Cauchy admet des solutions pathologiques. L’équation ne fixe pas \(C\), dont l’échelle physique est \(k_B\).
8. **Borner la portée.** Interactions, corrélations, contraintes globales ou systèmes non additifs peuvent invalider la factorisation simple ; ne pas généraliser l’argument sans vérifier les hypothèses.

## Claims et preuves
| Claim | Statut | Preuve requise |
|---|---|---|
| Un macro-état regroupe plusieurs micro-états | Vérifié dans l'exemple | Dénombrement explicite des classes de configurations |
| La multiplicité dépend du modèle, des contraintes et de la description | Vérifié sur le modèle explicite | Tong, §1.2.1 ; Bain, §2.1 |
| La relation de Boltzmann et ses hypothèses | Vérifié sous hypothèses | Tong, §1.2.1 ; Bain, §2.1 ; Ω(M) compte les micro-états du macro-état défini, et l'équiprobabilité est requise pour en déduire une probabilité |
| Rôle dimensionnel de \(k_B\) | Vérifié | Tong, §1.2.1 : \(k_B\) porte l'unité J·K⁻¹, tandis que \(\ln\Omega\) est sans dimension |
| Composition et additivité thermodynamique | Localisé avec hypothèses | Tong, §1.2.1 : pour deux systèmes non-interagissants à énergies fixées, \\(\\Omega(E_1,E_2)=\\Omega_1(E_1)\\Omega_2(E_2)\\) et \\(S=S_1+S_2\\) (après (1.2)) ; après mise en contact avec échange d'énergie, (1.4)–(1.5) donnent le comptage par somme et \\(S(E_{\\mathrm{total}})\\geq S_1(E_1)+S_2(E_2)\\), puis l'approximation au partage dominant à grand N. §1.4.3, avant (1.46), formule l'extensivité de S. |
| Caractérisation logarithmique | Démontrée sous hypothèse de continuité | Réduction à l'équation de Cauchy par (g(t)=f(e^t)), puis extension des rationnels aux réels par continuité en 0 ; ne pas affirmer l'unicité sans régularité | \(f(xy)=f(x)+f(y)\), hypothèse de régularité et distinction des solutions pathologiques de Cauchy |

Ne pas affirmer que le macro-état de multiplicité maximale est toujours observé, ni que multiplicité = désordre. La multiplicité ne devient une probabilité de macro-état que si une loi sur les micro-états est spécifiée ; sous équiprobabilité, \(P(M)=\Omega(M)/\Omega_{\mathrm{total}}\). Plus généralement, \(P(M)=\sum_{m_i\in M}p_i\). Le dénombrement fournit une cardinalité ; la loi uniforme est un choix de mesure obtenu en normalisant la mesure de comptage sur un espace fini. Le comptage seul ne détermine ni dynamique ni probabilité. L’article doit dire dès son ouverture que Ω est la multiplicité et que `k_B ln Ω` est l’entropie, sous les hypothèses du modèle.

## Exemple et média
Prendre N objets distinguables, chacun placé dans l'un de deux compartiments. Les 2^N affectations sont les micro-états ; le macro-état « k objets dans A » contient Ω(k)=C(N,k) micro-états. Pour N=4, les multiplicités sont 1, 4, 6, 4, 1 et les probabilités des macro-états deviennent 1/16, 1/4, 3/8, 1/4, 1/16. En général, si les 2^N micro-états sont équiprobables, P(k)=Ω(k)/2^N : c'est l'hypothèse qui relie multiplicité et probabilité du macro-état. Figure : cinq colonnes correspondant à k=0, 1, 2, 3, 4 ; montrer respectivement 1, 4, 6, 4 et 1 configurations microscopiques stylisées, avec le compte Ω(k) et P(k) sous chaque colonne. Utiliser quatre emplacements étiquetés par configuration ; ne pas coder les probabilités par la seule couleur. Texte alternatif : « Les seize configurations binaires de quatre objets distinguables sont regroupées en cinq macro-états, de multiplicité 1, 4, 6, 4, 1. » Aucun axe temporel ni flèche d'évolution.

## Limites
Micro/macro sont relatifs aux variables retenues. Une relation combinatoire n'établit pas à elle seule une loi dynamique. Pour deux systèmes non-interagissants à énergies individuelles fixées, les multiplicités se factorisent exactement et les entropies s'additionnent (Tong, §1.2.1, après (1.2)). Si les systèmes sont mis en contact et peuvent échanger de l'énergie, le nombre d'états du composé est une somme sur les partages d'énergie ; Tong établit alors l'inégalité (1.5), puis l'approximation par le partage dominant à grand N (discussion après (1.5), équation (1.6) et expression suivante). L'extensivité est une propriété d'échelle distincte, formulée au §1.4.3 avant (1.46) ; elle ne découle pas de la seule identité de factorisation. Interactions, corrélations et contraintes globales exigent donc un examen séparé. La formule de Boltzmann n'est pas interchangeable sans précaution avec Shannon. La théorie générale de la mesure et la construction axiomatique des probabilités restent hors fiche : un renvoi vers le prérequis transversal suffit.

## Liens
Aucun prérequis de théorie de la mesure ; le rappel cardinalité / mesure uniforme / probabilité reste limité au besoin de la fiche. Prépare « De la probabilité à la température : l’entropie de Gibbs ». Connexion facultative à « Quantifier l’incertitude : l’entropie de Shannon ». Transition : le comptage ne suffit plus lorsque les possibilités ont des probabilités différentes.

## Acceptation
- [x] Conventions de comptage explicites : objets distinguables, deux compartiments, macro-état défini par \(k\).
- [x] Relation \(S=k_B\ln\Omega\) et hypothèse d'équiprobabilité contrôlées avec Tong, §1.2.1, et Bain, §2.1 ; ne pas inférer une probabilité du seul comptage.
- [x] Multiplicités et probabilités de l'exemple \(N=4\) recalculées : \(\Omega(k)=(1,4,6,4,1)\), \(P(k)=\Omega(k)/16\) sous équiprobabilité des 16 micro-états.
- [ ] Figure des 16 configurations à produire et relire ; durée à confirmer sur la fiche de révision.
- [x] Localisateurs Tong §1.2.1 et §1.4.3 établis pour distinguer factorisation à énergies fixées, composition avec échange d'énergie et extensivité ; la caractérisation logarithmique est démontrée sous hypothèse de continuité.
- [x] Démonstration de la forme logarithmique relue sous l'hypothèse explicite de continuité en 0.
- [ ] Ajouter une représentation lisible de la composition (\Omega_{AB}=\Omega_A\Omega_B) et de sa transformation logarithmique, sans animation nécessaire.
- [ ] Ajouter un renvoi sobre vers le brouillon transversal « Fondements mesurés des probabilités » une fois son statut et son rendu validés dans Wiki Knowledge.

## Références de contrôle
- David Tong, *Statistical Physics*, §1.2.1 « Entropy and the Second Law of Thermodynamics » : https://www.damtp.cam.ac.uk/user/tong/statphys/statmechhtml/S1.html
- Jonathan Bain, *Notes on Entropy*, §2.1 « Boltzmannian Statistical Mechanics » : https://research.engineering.nyu.edu/~jbain/tcs_seminar/Notes_Entropy.pdf

Le but est de contrôler le modèle, le comptage et les hypothèses avec des exposés pédagogiques fiables. Le texte allemand de 1877 n'est pas un prérequis.
