# StoryBlueprint — Changer d'échelle : conditionnement, information et coarse-graining

> Statut : provisoire ; claims physiques sur le coarse-graining bloqués par #321.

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
| Identités entropiques discrètes | **À valider #321** | Dérivation et source Shannon |
| Non-négativité de l'information mutuelle | **À valider #321** | Démonstration |
| Agrégation déterministe = fusion de distinctions | Démontrable | Définition et exemple |
| Coarse-graining physique lié aux descriptions macro | **Bloqué #321** | Source physique, conditions |
| Perte descriptive ≠ dissipation physique | **À sourcer #321** | Distinction conceptuelle référencée |

## Exemple et figure
Table de contingence binaire avec calculs exacts ; réutiliser le même univers d'états pour illustrer une agrégation. Afficher probabilités et unités. Figure en deux panneaux : table jointe/marginales puis partition des états fins en classes grossières.

## Limites
Information mutuelle ≠ causalité ; conditionnement ≠ intervention. Agrégation peut supprimer des distinctions de représentation, sans impliquer une destruction physique d'information. « Émergence » n'est pas synonyme d'entropie. Ne pas reprendre l'exemple de désaccord de J05 ni les arbres de J13.

## Liens
Fiches Shannon et Gibbs recommandées ; connexion à J05 pour une application distincte ; prépare la comparaison physique/LLM. Transition : une forme mathématique commune implique-t-elle qu'on mesure le même objet ?

## Acceptation
- [ ] Table et calculs vérifiés.
- [ ] Corrélation/causalité distinguées.
- [ ] Claims physiques sourcés.
- [ ] Figure ne suggérant pas une évolution physique fictive.
