# StoryBlueprint — De la probabilité à la température : l’entropie de Gibbs

> Statut : dérivations physiques et cas numériques contrôlés ; ajout d'un rappel sur l'additivité de Gibbs pour les lois indépendantes, avec repères thermodynamiques vérifiés dans Tong et conditions de composition explicitées ; validation éditoriale, visuelle et pédagogique restante.

## Rôle
- **Question :** comment passer du comptage des configurations à une description probabiliste d'un système physique ?
- **Promesse :** comprendre une distribution sur des états physiques, l’entropie de Gibbs, le rôle de la température dans l’ensemble canonique et le lien, distinct, avec le principe du maximum d'entropie.
- **Public :** probabilités discrètes ; fiche « Des configurations à l’entropie de Boltzmann » recommandée, mais définitions reprises.
- **Durée :** 10–15 min.

## Périmètre maîtrisé
La page suit un fil unique : une distribution sur des états → entropie de Gibbs → cas équiprobable → distribution canonique obtenue par contact avec un réservoir thermique. Elle ne dérive pas exhaustivement les trois ensembles et ne démontre ni le deuxième principe ni l'irréversibilité. Les grandeurs extensives/intensives, l'équivalence détaillée des ensembles et la démonstration du deuxième principe ne sont pas des objectifs de cette fiche.

## Objectifs observables
Le lecteur peut expliquer le rôle d'une distribution \(p_i\), lire l'entropie statistique de Gibbs \(S_G[p]=-k_B\sum_i p_i\ln p_i\), retrouver l'entropie de Boltzmann \(S_B=k_B\ln\Omega\) dans le cas équiprobable, expliquer pourquoi la température fixe la pondération canonique et reconnaître que le maximum d'entropie sous contrainte d'énergie moyenne fournit une justification inférentielle distincte.

## Progression
1. Reprendre les micro/macro-états de la fiche Boltzmann et rappeler la condition d'équiprobabilité.
2. Définir l'entropie statistique de Gibbs \(S_G[p]=-k_B\sum_i p_i\ln p_i\) pour une distribution discrète normalisée.
3. Retrouver \(S_B=k_B\ln\Omega\) dans le cas équiprobable.
4. **Distinguer les ensembles avant de dériver une loi.** Dans l'ensemble microcanonique, le système isolé est décrit à énergie, volume et nombre de particules fixés ; les micro-états accessibles de la coquille d'énergie sont équiprobables dans le modèle retenu. Dans l'ensemble canonique, le système échange de l'énergie avec un réservoir : volume, nombre de particules et température sont fixés, tandis que l'énergie du système fluctue.
5. **Dériver les poids canoniques par contact avec un réservoir.** À partir de l'équiprobabilité des micro-états du système total isolé et de la multiplicité du réservoir, obtenir \(p_i\propto e^{-\beta E_i}\), avec \(\beta=1/(k_BT)\), puis normaliser par \(Z=\sum_i e^{-\beta E_i}\). Pour la distribution canonique d'équilibre, l'entropie statistique de Gibbs \\(S_G[p^{\\mathrm{eq}}]\\) correspond à l'entropie thermodynamique \\(S_{\\mathrm{th}}\\) du système dans le cadre considéré. Définir la température par la pente \(1/T=(\partial S_{\mathrm{th}}/\partial U)_{V,N}\).
6. Calculer l'exemple à deux niveaux pour \(T_0\) et \(2T_0\).
7. Présenter en contrepoint bref le maximum d'entropie sous contrainte d'énergie moyenne : même famille exponentielle, autre justification ; aucun calcul variationnel détaillé.
8. Relier brièvement l'additivité à la composition pour des variables discrètes : si \(p_{AB}(a,b)=p_A(a)p_B(b)\), développer \(\ln(p_Ap_B)\) dans la définition donne \(S_G(A,B)=S_G(A)+S_G(B)\). Pour une loi jointe dépendante, \(S_G(A,B)=S_G(A)+S_G(B)-k_B I_{\mathrm{nat}}(A;B)\), où \(I_{\mathrm{nat}}\) est l'information mutuelle exprimée en nats. La dérivation découle directement des définitions ; renvoyer l'interprétation de la dépendance à la fiche Agrégation.
9. Conclure par les limites : la formule ne démontre ni dynamique, ni irréversibilité, ni deuxième principe.

### Repère : microcanonique et canonique

| Ensemble | Système considéré | Grandeurs fixées | Grandeur qui fluctue | Origine de la loi |
|---|---|---|---|---|
| Microcanonique | Système isolé | \(E,V,N\) | Le micro-état est pris parmi les états accessibles ; E,V,N restent fixés | Équiprobabilité des micro-états accessibles à l'énergie considérée |
| Canonique | Système en contact avec un réservoir thermique | \(T,V,N\) | Énergie \(E\) du système | Échange d'énergie avec un réservoir beaucoup plus grand ; \(p_i=e^{-\beta E_i}/Z\) |

Le passage au canonique ne signifie pas que l'énergie n'est plus conservée : l'énergie du sous-système étudié fluctue, tandis que l'énergie totale du système isolé « sous-système + réservoir » reste fixée. La température est le paramètre qui caractérise le réservoir à l'équilibre.

## Claims et preuves
| Claim | Statut | Preuve requise |
|---|---|---|
| Forme de Gibbs pour une distribution discrète normalisée | Vérifié | \(S_G[p]=-k_B\sum_i p_i\ln p_i\) ; Tong, §1.3.3, équation (1.30) ; Bain, §2.2 ; logarithme naturel |
| Cas équiprobable → Boltzmann | Vérifié algébriquement | Pour \(\Omega\) états équiprobables, \(S_G[p]=-k_B\sum_i(1/\Omega)\ln(1/\Omega)=k_B\ln\Omega=S_B\) ; Tong, §1.3.3 |
| Distribution canonique issue du contact avec un réservoir | Vérifié sous hypothèses | Tong, §1.3.1 ; Bain, §2.2 ; réservoir beaucoup plus grand, échange d'énergie et couplage suffisamment faible |
| Température thermodynamique \(1/T=(\partial S_{\mathrm{th}}/\partial U)_{V,N}\) | Vérifié | Tong, §1.2.2 ; dérivée de l'entropie thermodynamique à volume et nombre de particules fixés, à l'équilibre |
| Additivité de Gibbs et correction par dépendance | Démontrée algébriquement (variables discrètes) | Développer la définition avec \(p_{AB}=p_Ap_B\) ; pour une loi jointe générale, \(S_G(A,B)=S_G(A)+S_G(B)-k_B I_{\mathrm{nat}}(A;B)\) |

## Exemple et figure
Système à deux niveaux non dégénérés, \(E_0=0\) et \(E_1=\varepsilon>0\). La fonction de partition vaut \(Z=1+e^{-\varepsilon/(k_BT)}\), et la probabilité du niveau excité :

\[
p_1(T)=\frac{1}{1+e^{\varepsilon/(k_BT)}}.
\]

En posant \(T_0=\varepsilon/k_B\), on obtient \(p_1(T_0)=1/(1+e)\approx0,269\). À température doublée, \(p_1(2T_0)=1/(1+e^{1/2})\approx0,378\). La probabilité du niveau fondamental est \(p_0=1-p_1\). Ce calcul montre que l'augmentation de T rend ici la distribution moins concentrée sur l'état fondamental ; il ne prétend pas modéliser un gaz réel. Figure : deux panneaux strictement à la même échelle, \(T=T_0\) puis \(T=2T_0\), chacun avec deux barres \(p_0\) et \(p_1\) et les valeurs numériques affichées ; conserver les niveaux \(E_0=0\) et \(E_1=\varepsilon\) dans la légende. Texte alternatif : « Dans un système canonique non dégénéré à deux niveaux, la probabilité du niveau excité passe d'environ 0,269 à 0,378 quand la température double. » Ne pas représenter un gaz réel ni une trajectoire temporelle.

## Limites
Un ensemble statistique est une représentation probabiliste, pas un système physique supplémentaire. La composition thermodynamique doit être qualifiée : pour deux systèmes non-interagissants dont les énergies individuelles sont fixées, les multiplicités se factorisent et l'entropie s'additionne (Tong, §1.2.1, équations (1.2) et (1.4)–(1.5)). Lorsque les deux systèmes sont mis en contact et peuvent échanger de l'énergie, Tong écrit le nombre d'états du système composé comme une somme sur les partages d'énergie (équation (1.4)), puis établit \\(S(E_{\\mathrm{total}})\\geq S_1(E_1)+S_2(E_2)\\) (équation (1.5)). Pour un grand nombre de particules, la somme est dominée par le partage d'énergie le plus probable ; l'entropie totale est alors approximée par la somme des entropies évaluées à ce partage (discussion après (1.5), équations (1.6) et expression qui suit). L'extensivité de l'entropie est formulée par Tong au §1.4.3, dans le paragraphe précédant l'équation (1.46) : \\(S(\\lambda E,\\lambda V,\\lambda N)=\\lambda S(E,V,N)\\). Les équations (1.46)–(1.48) prolongent ensuite le raisonnement à l'énergie libre et au potentiel grand-canonique ; elles ne sont pas les équations de définition de l'extensivité de l'entropie. Cette propriété d'échelle n'est pas une conséquence universelle de l'identité de Gibbs pour des variables indépendantes. Une distribution arbitraire ne prouve pas l'équilibre. L'additivité de Gibbs vaut pour des distributions discrètes indépendantes ; pour des variables corrélées, la correction est donnée par l'information mutuelle exprimée en nats. Cette identité est algébrique et ne constitue pas, à elle seule, une assertion sur l'additivité thermodynamique. La loi canonique obtenue par réservoir suppose un couplage suffisamment faible et un réservoir beaucoup plus grand. La maximisation d'entropie est une règle d'inférence sous contraintes ; elle ne décrit pas à elle seule une dynamique ni une relaxation physique. Les deux routes peuvent conduire à la même forme mathématique sans avoir la même interprétation. Ne pas déduire le deuxième principe de la seule formule de Gibbs, ni assimiler toute entropie de Shannon à une entropie thermodynamique. La relation \(1/T=(\partial S_{\mathrm{th}}/\partial U)_{V,N}\) concerne l'entropie thermodynamique à l'équilibre ; ne pas la présenter comme une définition de l'entropie d'une distribution arbitraire.

## Liens
Pré-requis recommandé : « Des configurations à l’entropie de Boltzmann » ; connexion à « Quantifier l’incertitude : l’entropie de Shannon » ; prépare « Changer d’échelle : agréger les états et l’information ». Transition : que devient l'information quand on change de niveau d'observation ?

## Acceptation
- [x] Ensemble canonique, échange d'énergie et hypothèses de réservoir définis.
- [x] Formules, unités et cas équiprobable contrôlés avec Tong, §§1.2.2 et 1.3.1–1.3.3, et Bain, §2.2.
- [x] Exemple à deux niveaux recalculé : \(p_1(T_0)=0,269\), \(p_1(2T_0)=0,378\), avec \(T_0=\varepsilon/k_B\).
- [x] Justification physique par réservoir distinguée du principe inférentiel de maximum d'entropie (MIT OCW, chap. 9).
- [ ] Durée et charge cognitive à confirmer sur la fiche de révision.
- [x] Additivité de Gibbs et correction par information mutuelle dérivées directement de la définition pour des variables discrètes ; ne pas généraliser à des entropies différentielles.

## Références de contrôle
- David Tong, *Statistical Physics*, §1.2.1, équations (1.2), (1.4)–(1.6) et l'expression qui suit (1.6), pour l'additivité des systèmes non-interagissants et le cas avec échange d'énergie ; §1.4.3, paragraphe précédant (1.46), pour l'extensivité de l'entropie, puis équations (1.46)–(1.48) pour son prolongement aux potentiels thermodynamiques ; §§1.2.2 et 1.3.1–1.3.3 pour température et ensemble canonique : https://www.damtp.cam.ac.uk/user/tong/statphys/statmechhtml/S1.html
- Manfred Sigrist, ETH Zürich, *Statistical Physics* (2014), §§2.1–2.3 : https://edu.itp.phys.ethz.ch/hs14/StatPhys/Lecture-Notes.pdf

- Jonathan Bain, *Notes on Entropy*, §2.2 : https://research.engineering.nyu.edu/~jbain/tcs_seminar/Notes_Entropy.pdf
- MIT OpenCourseWare, *Information and Entropy*, chap. 8 « Inference » et chap. 9 « Principle of Maximum Entropy » : https://ocw.mit.edu/courses/6-050j-information-and-entropy-spring-2008/resources/readings/

Ces références secondaires suffisent pour la dérivation pédagogique. Jaynes est mobilisé pour distinguer l'inférence par maximum d'entropie de la justification physique par réservoir ; aucune collation de son article original n'est requise.
