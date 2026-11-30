# Revue indépendante — jour 4 : covariance, agrégation et effectif équivalent

Date : 30 novembre 2026  
Page : `calendar/days/jour-04.qmd`  
Atelier : `calendar/exercices/jour-04.qmd`  
Périmètre : vérification algébrique, numérique et cohérence article/atelier. Pas de validation du rendu.

## 1. Exemple à trois couples

Pour les trois couples équiprobables `(1,2), (2,4), (3,6)`, les moyennes sont 2 et 4. Avec le diviseur n=3 :
- Var(X) = 2/3 ;
- Var(Y) = 8/3 ;
- Cov(X,Y) = 4/3 ;
- Corr(X,Y) = 1 ;
- Var(X+Y) = 6.

Le terme de covariance apporte bien `2 × 4/3 = 8/3`. Omettre ce terme donne `10/3`, soit une variance sous-estimée d'un facteur `6/(10/3)=1,8`. Les valeurs du tableau et la convention descriptive (distribution empirique équipondérée) sont cohérentes. La remarque sur les estimateurs corrigés avec n−1 est correcte.

## 2. Deux variables de même variance

Pour Var(X)=Var(Y)=σ² et Corr(X,Y)=ρ :
`Var((X+Y)/2) = σ²(1+ρ)/2`.
Les cas −1, 0 et +1 donnent respectivement 0, σ²/2 et σ². Ces bornes sont atteignables dans les cas idéaux indiqués. La formule suppose des variances finies et non nulles ; cette condition est présente.

## 3. Modèle additif des capteurs

Sous `X_i = θ + U + ε_i`, avec U centrée, erreurs propres centrées, indépendantes entre elles et indépendantes de U, Var(U)=τ² et Var(ε_i)=σ² :
`Var(X̄)=τ²+σ²/m`.
Le raisonnement et la distinction entre perturbation aléatoire commune et biais constant b sont corrects. Le terme commun crée une covariance τ² entre deux capteurs distincts dans ce modèle ; le biais constant décale l'espérance et ne relève pas de la variance.

## 4. Combinaison linéaire et matrice de covariance

Pour un vecteur X de covariance Σ et des poids déterministes w :
`Var(wᵀX)=wᵀΣw`.
Le développement avec le facteur 2 sur les paires i<j est exact, car Σ est symétrique. La page distingue correctement les termes diagonaux (variances) et hors diagonale (covariances).

## 5. Effectif indépendant équivalent

Sous l'hypothèse de m variables de même variance σ² et de corrélation commune ρ entre chaque paire :
`Var(X̄)=σ²[1+(m−1)ρ]/m`.
En l'égalant à σ²/m_eff, on obtient `m_eff=m/[1+(m−1)ρ]`. Pour m=100 et ρ=0,2, le résultat est 100/20,8 ≈ 4,8077, donc 4,8.

**Précision ajoutée dans l'article :** la matrice de corrélation échangeable doit être semi-définie positive, ce qui impose `−1/(m−1) ≤ ρ ≤ 1`. La formulation de l'analogie Kish est précisée : elle a la même forme que le design effect d'une grappe de taille m, pas une formule générale pour toute structure de grappes. Le texte continue de préciser que les prompts ne sont pas nécessairement des grappes d'enquête et que cette valeur n'est pas un nombre universel d'observations indépendantes.

La valeur de ρ=0,2 est illustrative, pas une estimation empirique. L'effectif équivalent ne remplace ni le plan d'analyse, ni les degrés de liberté d'un test, ni un modèle de dépendance plus réaliste.

## 6. Revue de l'atelier

Les quatre questions couvrent les notions principales et les solutions sont correctes :
1. deux variables identiques parfaitement corrélées : la moyenne conserve la variance d'une variable ;
2. le bruit indépendant décroît en σ²/m, la perturbation commune τ² reste, le biais constant relève de l'espérance ;
3. Σ rassemble variances et covariances ;
4. X uniforme sur {−1,0,1}, Y=X² : dépendance déterministe mais covariance nulle.

L'atelier est cohérent avec l'article et reste court (5–8 min). Il gagnerait toutefois à demander explicitement un calcul de l'effectif équivalent ou de la variance de moyenne pour vérifier la formule quantitative, car ce résultat occupe une place importante dans l'article. À ce stade, les questions vérifient surtout la compréhension qualitative.

## 7. Périmètre et points restants

**Vérifié :** calculs, formules, conventions, exemples, hypothèses du modèle de capteurs, calcul de m_eff et corrigé des quatre exercices.

**À compléter avant validation finale :**
- ajouter une référence mathématique/statistique primaire et des localisateurs précis pour `Var(wᵀX)=wᵀΣw` et la formule de variance sous corrélation échangeable ; les sources actuelles sont plus introductives ou portent sur le design effect ;
- envisager un exercice numérique sur m_eff et expliciter les hypothèses dans son corrigé ;
- relire la page comme novice : densité du récit, transitions capteurs → portefeuille → modèles → prompts, et proportion des développements ;
- mesurer le temps réel sur HTML (la durée annoncée de 13–15 min n'est pas vérifiée) ;
- vérifier SVG, formules, reflow mobile, clavier, focus, contrastes et lecteur d'écran ;
- consigner le commit final, le build et les preuves de rendu avant décision humaine.

La page est mathématiquement cohérente dans les hypothèses annoncées. Cette passe ne constitue pas une validation éditoriale complète et ne justifie pas la clôture de l'issue #156.
