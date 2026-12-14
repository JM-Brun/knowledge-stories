# Couverture pédagogique des exercices — parcours essentiel du paradoxe des jumeaux

Date : 14 décembre 2026  
Périmètre : articles 02 (temps propre), 03 (simultanéité), 04 (asymétrie), objectifs `learningObjectives` et exercices ajoutés dans la PR #625.  
Nature : audit de couverture éditoriale ; ce document ne constitue pas une évaluation empirique des apprentissages.

## Conclusion

Les trois articles disposent désormais chacun d'un exercice de transfert, mais la couverture des objectifs reste partielle. Le nombre d'exercices n'est pas un indicateur suffisant : certains objectifs déclarés sont seulement mobilisés dans l'explication, pas évalués par une question.

L'audit distingue :
- **Directe** : l'exercice demande explicitement la compétence ;
- **Partielle** : la compétence intervient, mais n'est pas isolée ou justifiée ;
- **Absente** : aucun item de l'exercice ne permet de vérifier l'objectif.

## Matrice objectif → preuve observable

| Article | Objectif déclaré | Couverture | Justification |
|---|---|---|---|
| 02 — Temps propre | Définir événement, référentiel inertiel et ligne d'univers | Absente | L'énoncé présuppose les événements et le référentiel ; il ne demande pas de les identifier ni de définir la ligne d'univers. |
| 02 — Temps propre | Dériver le temps propre depuis l'intervalle de Minkowski et calculer sur des trajectoires | Partielle | Le calcul sur quatre phases est direct ; la dérivation depuis l'intervalle n'est pas demandée. |
| 02 — Temps propre | Démontrer la maximalité inertielle pour deux événements temporellement séparés fixés | Partielle | L'exercice illustre une comparaison particulière, mais ne demande ni preuve générale ni énoncé des hypothèses. |
| 02 — Temps propre | Distinguer géométrie de la trajectoire et accélération propre | Absente | L'exercice compare les lignes d'univers, mais ne questionne pas la mesure d'accélération propre. |
| 03 — Simultanéité | Décrire la synchronisation d'Einstein | Absente | Aucun protocole de synchronisation n'est demandé. |
| 03 — Simultanéité | Expliquer avec Lorentz pourquoi deux référentiels ne partagent pas les mêmes événements simultanés | Directe | Les deux vitesses signées conduisent à deux événements terrestres simultanés distincts. |
| 03 — Simultanéité | Appliquer le changement au demi-tour et le distinguer de la réception optique | Directe | L'exercice demande de calculer l'émission lumineuse et les deux événements attribués comme simultanés, puis de les distinguer. |
| 04 — Asymétrie | Localiser la réciprocité dans les seuls segments inertiels | Absente | L'exercice ne demande pas d'expliquer la portée limitée des descriptions réciproques. |
| 04 — Asymétrie | Distinguer accélération de coordonnées et accélération propre | Directe | La lecture d'accéléromètre est explicitement distinguée de l'immobilité dans les coordonnées. |
| 04 — Asymétrie | Expliquer le différentiel de vieillissement par les temps propres des trajectoires complètes, sans pénalité d'accélération | Partielle | La correction écarte l'interprétation par accélération, mais ne demande pas au lecteur de réconcilier les descriptions aller/retour ni de comparer les temps propres jusqu'à la rencontre. |

## Risques et limites relevés

### Article 02

L'exercice donne un calcul pertinent de temps propre à vitesse variable. Il ne prouve toutefois pas la maximalité générale de la ligne d'univers inertielle. Cette proposition requiert des hypothèses précises : espace-temps de Minkowski, événements d'extrémité fixés et trajectoires temporelles admissibles. Ne pas transformer un exemple numérique en preuve générale.

La comparaison de la vitesse moyenne est utile, mais secondaire par rapport à l'objectif déclaré de dériver la grandeur depuis l'intervalle invariant. Le prochain exercice éventuel devrait plutôt demander d'identifier les événements, d'écrire l'intervalle et de justifier la relation entre $ds^2$ et $d\tau$.

### Article 03

C'est la meilleure correspondance entre objectifs et exercice. Un point de formulation reste à surveiller : « le vaisseau passe d'un référentiel inertiel à un autre » est une idéalisation. Le référentiel inertiel n'est pas un objet physique qui change ; il s'agit du choix de référentiel utilisé pour décrire les segments avant et après le demi-tour. L'article doit garder cette précision explicite.

Le protocole de synchronisation d'Einstein reste non évalué. Un exercice court pourrait demander de reconstruire la règle de synchronisation à partir d'un aller-retour lumineux entre deux horloges, mais il n'est pas prioritaire si le corps de l'article la construit déjà correctement.

### Article 04

L'exercice distingue correctement une grandeur locale mesurée d'une accélération de coordonnées. Il ne couvre cependant pas le cœur explicatif de l'article : la réciprocité apparente sur les segments inertiels, la rupture de cette symétrie globale au demi-tour et la réconciliation par le changement de simultanéité et les temps propres.

C'est le principal manque pédagogique restant. Ajouter un second exercice à l'article 04 n'est pas automatiquement la bonne solution : une question de synthèse peut compléter l'exercice actuel, ou la fiche de révision peut porter l'intégration transversale. Éviter de surcharger l'article.

## Priorités recommandées

1. **Priorité haute — article 04 :** ajouter une question de synthèse qui demande au lecteur d'expliquer pourquoi la réciprocité des phases inertielles ne conduit pas à une contradiction au retour. Elle doit articuler les référentiels avant/après le demi-tour, la simultanéité et la comparaison des temps propres ; ne pas réduire l'explication à « le voyageur accélère ».
2. **Priorité moyenne — article 02 :** ajouter une micro-question sur les événements d'extrémité et les hypothèses du résultat de maximalité, plutôt qu'un second calcul numérique.
3. **Priorité moyenne — article 03 :** vérifier si la procédure de synchronisation est déjà évaluée ailleurs dans le parcours ; ne créer un nouvel item que si ce manque subsiste.
4. **Transversal :** relier les trois exercices à la fiche de révision de la série, sans dupliquer les corrections complètes.

## Contrôle de non-régression

- Les exercices présents restent utiles et ne doivent pas être supprimés au seul motif que la couverture est partielle.
- Ne pas modifier les objectifs déclarés pour les faire artificiellement coïncider avec les exercices.
- Ne pas convertir les liens `relatedArticles` en prérequis.
- Ne pas augmenter les durées de lecture sans mesure.
- Conserver le statut `review` tant que les validations de rendu, d'accessibilité et de fond ne sont pas achevées.

## Validation

Audit fondé sur la comparaison des dix objectifs YAML avec le contenu des trois exercices et leurs corrections sur la branche de travail. Aucune compilation Astro/MDX, exécution de `npm test`, navigation clavier ou étude apprenant n'a été effectuée dans cette étape. Les appréciations de couverture sont des jugements éditoriaux explicites, pas des résultats expérimentaux.


## Addendum — suite à l'intégration de l'épreuve de synthèse (14 décembre 2026)

Le manque prioritaire relevé pour l'article 04 a été traité au niveau de la fiche de révision transversale, plutôt que par l'ajout d'un second exercice dans l'article. Le champ optionnel `synthesisCheck` de `SeriesRevisionData` permet à la série des jumeaux de proposer une question intégrative ; le composant partagé affiche la correction dans un élément natif `details/summary`. La série Karatsuba ne fournit pas ce champ et conserve donc son rendu actuel.

L'épreuve demande d'articuler les temps propres (3 ans par segment), les dates terrestres attribuées comme simultanées au demi-tour (1,8 et 8,2 ans), les 10 ans effectivement accumulés par l'horloge terrestre, et la distinction entre accélération propre et pénalité temporelle. La correction diagnostique notamment la confusion entre simultanéité et réception optique, ainsi que l'interprétation d'un saut de simultanéité comme un saut physique d'horloge.

**État de couverture après ajout :** le manque d'évaluation intégrative de l'objectif 04 est désormais traité au niveau de la série. Cela ne transforme pas les objectifs individuels non évalués dans les exercices d'article en objectifs couverts : la synchronisation d'Einstein (article 03), la dérivation depuis l'intervalle de Minkowski et la preuve générale de maximalité (article 02) restent des points à vérifier dans le texte et/ou dans les ressources de révision. L'épreuve est une question de synthèse éditoriale ; elle n'a pas été testée auprès d'apprenants.

**Validation :** ajout du test structurel `tests/series-synthesis.test.js`. Le test, `npm test`, le build Astro/MDX et l'audit clavier/navigateur ne sont pas exécutés à ce stade. Aucune CI n'a été déclenchée.
