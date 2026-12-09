# StoryBlueprint — Changer d'échelle : conditionnement, information et coarse-graining

> Statut : identités probabilistes et exemples numériques vérifiés ; lien physique qualifié ; validation éditoriale, pédagogique globale et visuelle restante.

## Rôle
- **Question :** que perd-on ou conserve-t-on lorsqu'on passe d'une description détaillée à une description agrégée ?
- **Promesse :** distinguer marginalisation (somme sur une variable), conditionnement (loi sachant une valeur), information mutuelle (dépendance dans une loi jointe) et coarse-graining (regroupement d'états fins) ; ne pas confondre perte de résolution descriptive et dissipation physique.
- **Public :** probabilités discrètes ; fiches Shannon et Gibbs recommandées.
- **Durée :** 9–13 min.

## Objectifs observables
Distinguer loi jointe, marginale et conditionnelle ; calculer \(H(X\mid Y)\) et \(I(X;Y)\) ; interpréter l'information mutuelle dans le modèle probabiliste ; décrire une agrégation ; expliquer pourquoi perte de distinctions descriptives n'implique pas dissipation physique.

## Progression pédagogique

1. **Partir d'une description jointe.** Introduire deux variables discrètes \(X\) et \(Y\) et une table \(P(X,Y)\). Préciser que la loi jointe décrit les couples possibles et leurs probabilités.
2. **Marginaliser : oublier une coordonnée.** Obtenir \(P(Y=y)=\sum_xP(X=x,Y=y)\). La marginale conserve la distribution de \(Y\), mais ne permet généralement plus de retrouver \(X\) ni la loi jointe.
3. **Conditionner : restreindre la description à une valeur connue.** Définir \(P(X=x\mid Y=y)=P(X=x,Y=y)/P(Y=y)\) lorsque \(P(Y=y)>0\). Distinguer cette loi conditionnelle de la marginale ; le conditionnement n'est ni une intervention ni une relation causale.
4. **Quantifier la dépendance.** Calculer \(H(X)\), \(H(X\mid Y)\) et \(I(X;Y)=H(X)-H(X\mid Y)\). Interpréter \(I(X;Y)\) comme la réduction moyenne de l'incertitude sur \(X\) apportée par la connaissance de \(Y\), dans cette loi jointe.
5. **Construire un coarse-graining déterministe.** Poser \(W=(X,Y)\), puis appliquer la projection \(W\mapsto Y\). Les états fins qui partagent la même valeur de \(Y\) sont regroupés dans une même classe ; c'est une partition de l'espace des états, pas une évolution du système.
6. **Lire ce que la projection ne permet plus de distinguer.** Utiliser \(H(W)=H(Y)+H(W\mid Y)\). Dans cet exemple, \(H(W\mid Y)=H(X\mid Y)\) mesure l'incertitude résiduelle sur la coordonnée supprimée, connaissant \(Y\). Cette quantité caractérise la perte de résolution de la description, pas une quantité d'information physiquement détruite.
7. **Qualifier le rapprochement physique.** Évoquer le coarse-graining en physique statistique uniquement comme choix de description macro à partir de micro-états ; ne pas assimiler automatiquement cette opération à une dynamique, une dissipation ou une production d'entropie.

## Claims et preuves
| Claim | Statut | Preuve requise |
|---|---|---|
| Identités entropiques discrètes et règle de chaîne | Vérifié algébriquement | MIT OCW, chap. 5 « Probability » et chap. 6 « Communications » ; calcul sur la table jointe |
| Non-négativité de l'information mutuelle | Vérifié algébriquement | I(X;Y) = D_KL(P_XY || P_X P_Y) ≥ 0 ; MIT OCW, chap. 6 |
| Agrégation déterministe = fusion de distinctions | Vérifié sur l'exemple | Définition de la projection (W\mapsto Y) et identité (H(W)=H(Y)+H(W\mid Y)) |
| Coarse-graining physique lié aux descriptions macro | Lien qualifié, non assimilé à la projection probabiliste | Bain, §2.2, notes sur le coarse-graining des distributions de Gibbs ; Tong, §1.2 |
| Perte descriptive ≠ dissipation physique | Distinction de périmètre établie | Bain, §§1–3 ; l'exemple de projection est informationnel et ne modélise ni transfert de chaleur ni dissipation |

## Exemple et figure
Utiliser une loi jointe binaire explicite, en bits :

| \(P(X,Y)\) | \(Y=0\) | \(Y=1\) | \(P(X)\) |
|---|---:|---:|---:|
| \(X=0\) | 0,4 | 0,1 | 0,5 |
| \(X=1\) | 0,1 | 0,4 | 0,5 |
| \(P(Y)\) | 0,5 | 0,5 | 1 |

Les marginales sont uniformes, donc \(H(X)=H(Y)=1\) bit. Les lois conditionnelles ont les probabilités \(0,8\) et \(0,2\), d'où \(H(X\mid Y)=h_2(0,2)\approx0,722\) bit et \(I(X;Y)=H(X)-H(X\mid Y)\approx0,278\) bit. La table vérifie aussi \(H(X,Y)=H(Y)+H(X\mid Y)\approx1,722\) bits.

Pour le coarse-graining, considérer l'état fin \(W=(X,Y)\) et ne conserver que \(Y\) : la projection \(W\mapsto Y\) est déterministe et \(H(W)=H(Y)+H(W\mid Y)\). La quantité \(H(W\mid Y)=H(X\mid Y)\) mesure l'incertitude moyenne qui subsiste sur \(X\) lorsque \(Y\) est connu ; elle ne compte pas un nombre de distinctions. Figure en deux panneaux : à gauche, table jointe avec sommes marginales visibles ; à droite, projection déterministe \(W=(X,Y)\mapsto Y\), les deux états ayant le même Y étant regroupés. Annoter \(H(W\mid Y)=0,722\) bit comme incertitude conditionnelle moyenne sur X sachant Y. Texte alternatif : « Une loi jointe binaire est marginalisée sur Y ; les deux valeurs de X restent distinguables dans la description fine mais sont fusionnées dans la description agrégée. » Aucun symbole de chaleur, de dissipation ou de flèche temporelle.

## Limites
Information mutuelle n'implique pas causalité ; conditionnement n'est pas intervention. La marginalisation somme sur les valeurs d'une variable, tandis que le coarse-graining regroupe des états fins selon une application déterministe : les opérations sont liées dans l'exemple, mais ne sont pas synonymes en général. \\(H(W\\mid Y)\\) quantifie l'incertitude résiduelle sur l'état fin connaissant l'état agrégé ; ce n'est ni une mesure universelle de « l'information perdue », ni une mesure de dissipation. Une perte de résolution descriptive n'implique pas une destruction physique d'information. « Émergence » n'est pas synonyme d'entropie. Ne pas reprendre l'exemple de désaccord de J05 ni les arbres de J13.

## Liens
Fiches Shannon et Gibbs recommandées ; connexion à J05 pour une application distincte ; prépare la comparaison physique/LLM. Transition : une forme mathématique commune implique-t-elle qu'on mesure le même objet ?

## Acceptation
- [x] Table et calculs vérifiés indépendamment : \(H(X\mid Y)=0,721928\ldots\) bit, \(I(X;Y)=0,278072\ldots\) bit et \(H(X,Y)=1,721928\ldots\) bits.
- [x] Non-négativité de l'information mutuelle contrôlée par sa représentation en divergence KL.
- [x] Corrélation/causalité distinguées ; aucune interprétation causale tirée de la table.
- [x] Toute interprétation physique est limitée et référencée ; la projection est explicitement descriptive, pas une dissipation.
- [ ] Figure ne suggérant pas une évolution physique fictive.

## Références de contrôle
- MIT OpenCourseWare, *Information and Entropy*, chap. 5 « Probability » et chap. 6 « Communications » : https://ocw.mit.edu/courses/6-050j-information-and-entropy-spring-2008/resources/readings/
- Jonathan Bain, *Notes on Entropy*, §1 (thermodynamic entropy), §2 (statistical mechanics), §3 (Shannon entropy) : https://research.engineering.nyu.edu/~jbain/tcs_seminar/Notes_Entropy.pdf
- David Tong, *Statistical Physics*, §1.2 : https://www.damtp.cam.ac.uk/user/tong/statphys/statmechhtml/

Les identités de marginalisation, conditionnement et information mutuelle ont été vérifiées par calcul sur une table de probabilités explicite. Le coarse-graining physique reste un rapprochement qualifié, non assimilé à la projection probabiliste.
