# Revue indépendante — jour 3 : résumés statistiques et quartette d'Anscombe

Date : 30 novembre 2026  
Page examinée : `calendar/days/jour-03.qmd`  
Statut : contrôle mathématique et bibliographique de la source courante ; aucune validation de rendu n'est déduite.

## 1. Recalcul indépendant du quartette

Les quatre jeux standard d'Anscombe ont été recalculés à partir des 11 paires `(x,y)` de chacun. Résultats :

| Statistique | Jeu I | Jeu II | Jeu III | Jeu IV |
|---|---:|---:|---:|---:|
| Moyenne de x | 9,000000 | 9,000000 | 9,000000 | 9,000000 |
| Moyenne de y | 7,500909 | 7,500909 | 7,500000 | 7,500909 |
| Variance d'échantillon de x | 11,000000 | 11,000000 | 11,000000 | 11,000000 |
| Variance d'échantillon de y | 4,127269 | 4,127629 | 4,122620 | 4,123249 |
| Corrélation de Pearson | 0,816421 | 0,816237 | 0,816287 | 0,816521 |
| Ordonnée à l'origine | 3,000091 | 3,000909 | 3,002455 | 3,001727 |
| Pente OLS | 0,500091 | 0,500000 | 0,499727 | 0,499909 |

Les calculs confirment les valeurs publiées à la précision usuelle. Les quatre jeux ne sont toutefois pas strictement identiques dans toutes les statistiques : la variance de y varie de 4,122620 à 4,127629 ; la corrélation varie de 0,816237 à 0,816521 ; les coefficients OLS varient légèrement autour de 3 et 0,5.

**Correction de précision proposée dans la page :** afficher les intervalles 4,12–4,13 et 0,816–0,817, qualifier la droite de référence comme une approximation et ne pas suggérer une égalité exacte. Les quatre droites restent presque confondues à l'échelle de la figure.

## 2. Contrôle des exemples élémentaires

Pour les séries A, B et C :
- les trois moyennes valent exactement 5 ;
- les sommes des écarts au carré valent respectivement 2, 40 et 200 ;
- les variances descriptives avec diviseur n valent respectivement 0,4, 8 et 40.

La distinction entre variance descriptive avec diviseur n et estimateur de variance d'échantillon avec diviseur n−1 est correctement formulée.

## 3. Contrôle des affirmations de régression

Pour une régression linéaire simple avec constante, les formules
`β̂₁ = Sxy / Sxx` et `β̂₀ = moyenne(y) − β̂₁ moyenne(x)`
sont correctes. Les coefficients dépendent des moyennes, de Sxx et de Sxy ; l'identité de ces agrégats implique l'identité des coefficients. La corrélation est une autre statistique agrégée, mais n'est pas nécessaire au calcul des coefficients OLS.

Les interprétations des quatre panneaux sont conformes aux données :
- I : nuage approximativement linéaire ;
- II : structure courbe ;
- III : valeur atypique verticale (résidu élevé) ;
- IV : dix observations à x = 8 et une observation à x = 19, à fort levier.

La distinction entre résidu, levier et influence est correcte. Un point à fort levier peut avoir un résidu faible ; le levier n'implique pas automatiquement une influence forte. La ressource NIST sur les diagnostics de régression étaye explicitement cette distinction. Une référence NIST et un lien contextuel ont été ajoutés dans la page.

## 4. Sources et traçabilité

- Anscombe, F. J. (1973), “Graphs in Statistical Analysis”, *The American Statistician*, 27(1), 17–21, DOI [10.1080/00031305.1973.10478966](https://doi.org/10.1080/00031305.1973.10478966) : source historique du quartette.
- Documentation R, [`datasets::anscombe`](https://stat.ethz.ch/R-manual/R-devel/library/datasets/html/anscombe.html) : décrit les quatre jeux comme ayant les mêmes propriétés statistiques traditionnelles à la précision usuelle et fournit les données standard.
- Matejka, J. & Fitzmaurice, G. (2017), “Same Stats, Different Graphs: Generating Datasets with Varied Appearance and Identical Statistics through Simulated Annealing”, CHI 2017, DOI [10.1145/3025453.3025912](https://doi.org/10.1145/3025453.3025912) : extension de l'idée avec des jeux générés présentant des formes graphiques variées.
- NIST, [“Regression Diagnostics”](https://www.itl.nist.gov/div898/software/dataplot/refman1/auxillar/regrdiag.htm) : distinction entre points aberrants, levier et influence, et intérêt des graphiques de résidus.

## 5. Revue pédagogique et périmètre

Points solides :
- la progression moyenne → variance → quartette → diagnostic visuel est cohérente ;
- la page ne présente pas le graphique comme un substitut au calcul, mais comme un contrôle de l'interprétation ;
- le transfert ML sur les scores agrégés et les différences de pertes entre groupes est explicitement illustratif, sans être présenté comme un résultat expérimental ;
- le lien entre J01 (mesure), J02 (sélection) et J03 (résumé) construit une progression cohérente.

Point à surveiller :
- la notion de statistique suffisante apparaît dans la dernière partie sans exemple concret. La phrase actuelle est correcte au niveau intuitif, mais une relecture novice devra vérifier que le terme n'introduit pas une difficulté disproportionnée à la fin d'un article déjà annoncé à 18–20 minutes. Si nécessaire, ajouter une définition formelle courte ou déplacer ce terme vers un approfondissement.

## 6. Décision

Aucune erreur de calcul ou de raisonnement central détectée. Une correction de précision a été proposée pour les valeurs arrondies du quartette et une source a été ajoutée pour les diagnostics de régression. L'audit ne valide pas la durée réelle, le rendu des figures, les interactions, l'accessibilité ou l'atelier.

Restent à effectuer : relecture novice, vérification de l'atelier et de ses réponses, mesure de durée sur HTML rendu, contrôle des figures/équations desktop et mobile, navigation clavier et lecteur d'écran.
