# StoryBlueprint — Changer d'échelle : conditionnement, information et coarse-graining

> Statut : provisoire ; identités probabilistes à vérifier par calcul et références universitaires ; les implications physiques doivent rester qualifiées.

## Rôle
- **Question :** que perd-on ou conserve-t-on lorsqu'on passe d'une description détaillée à une description agrégée ?
- **Promesse :** distinguer marginalisation, conditionnement, information mutuelle et coarse-graining ; ne pas confondre perte descriptive et dissipation physique.
- **Public :** probabilités discrètes ; fiches Shannon et Gibbs recommandées.
- **Durée :** 9–13 min.

## Objectifs observables
Distinguer loi jointe, marginale et conditionnelle ; calculer \(H(X\mid Y)\) et \(I(X;Y)\) ; interpréter l'information mutuelle dans le modèle probabiliste ; décrire une agrégation ; expliquer pourquoi perte de distinctions descriptives n'implique pas dissipation physique.

## Progression
1. Construire une table jointe de deux variables discrètes.
2. En déduire marginales et conditionnelles.
3. Calculer \(H(X)\), \(H(X\mid Y)\), \(I(X;Y)=H(X)-H(X\mid Y)\).
4. Définir une application de coarse-graining qui fusionne des états fins.
5. Comparer les distinctions accessibles avant/après agrégation.
6. Faire le pont vers la physique seulement avec un modèle et des hypothèses explicités.

## Claims et preuves
| Claim | Statut | Preuve requise |
|---|---|---|
| Identités entropiques discrètes et règle de chaîne | À contrôler | MIT OCW, chap. 5 « Probability » et chap. 6 « Communications » ; démonstration sur table jointe |
| Non-négativité de l'information mutuelle | À contrôler | MIT OCW, chap. 6 ; démonstration par inégalité de Gibbs / divergence KL |
| Agrégation déterministe = fusion de distinctions | Démontrable | Définition et exemple |
| Coarse-graining physique lié aux descriptions macro | À contrôler si conservé | Tong, §1.2 ; Bain, §2.1–2.2 |
| Perte descriptive ≠ dissipation physique | À contrôler | Bain, §§1–3 ; séparer entropie thermodynamique, statistique et informationnelle |

## Exemple et figure
Table de contingence binaire avec calculs exacts ; réutiliser le même univers d'états pour illustrer une agrégation. Afficher probabilités et unités. Figure en deux panneaux : table jointe/marginales puis partition des états fins en classes grossières.

## Limites
Information mutuelle ≠ causalité ; conditionnement ≠ intervention. Agrégation peut supprimer des distinctions de représentation, sans impliquer une destruction physique d'information. « Émergence » n'est pas synonyme d'entropie. Ne pas reprendre l'exemple de désaccord de J05 ni les arbres de J13.

## Liens
Fiches Shannon et Gibbs recommandées ; connexion à J05 pour une application distincte ; prépare la comparaison physique/LLM. Transition : une forme mathématique commune implique-t-elle qu'on mesure le même objet ?

## Acceptation
- [ ] Table et calculs vérifiés.
- [ ] Corrélation/causalité distinguées.
- [ ] Toute interprétation physique est limitée et référencée ; les calculs probabilistes sont vérifiés indépendamment.
- [ ] Figure ne suggérant pas une évolution physique fictive.


## Références de contrôle
- MIT OpenCourseWare, *Information and Entropy*, chap. 5 « Probability » et chap. 6 « Communications » : https://ocw.mit.edu/courses/6-050j-information-and-entropy-spring-2008/resources/readings/
- Jonathan Bain, *Notes on Entropy*, §1 (thermodynamic entropy), §2 (statistical mechanics), §3 (Shannon entropy) : https://research.engineering.nyu.edu/~jbain/tcs_seminar/Notes_Entropy.pdf
- David Tong, *Statistical Physics*, §1.2 : https://www.damtp.cam.ac.uk/user/tong/statphys/statmechhtml/

Les identités de marginalisation, conditionnement et information mutuelle seront vérifiées par calcul sur une table de probabilités explicite. Le coarse-graining physique ne sera pas assimilé à une dissipation réelle.
