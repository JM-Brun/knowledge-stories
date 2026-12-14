# Audit de couverture pédagogique — série Karatsuba

**Date :** 14 décembre 2026  
**Périmètre :** cinq articles de la série, leurs objectifs déclarés, les tâches proposées, les composants interactifs et la vue de révision Atelier.  
**Statut :** audit éditorial et pédagogique préliminaire, fondé sur la lecture des sources du dépôt. Ce document ne vaut ni validation mathématique exhaustive, ni test d'interface, ni autorisation de publication scientifique.

## 1. Conclusion exécutive

La série possède déjà une bonne densité explicative et plusieurs contrôles utiles. Le déficit principal n'est pas le nombre d'illustrations : il concerne la transformation de certaines explications en tâches où le lecteur doit prendre une décision, produire un résultat, puis interpréter une correction.

Trois niveaux doivent être distingués :

1. **Démonstration guidée** : l'auteur déroule les étapes et le lecteur peut suivre les calculs.
2. **Exploration** : le lecteur modifie des paramètres ou choisit une étape et observe le résultat.
3. **Évaluation** : le lecteur formule une prédiction ou une réponse avant de voir un feedback qui diagnostique son raisonnement.

Les composants Toom–Cook, FFT et Schönhage–Strassen sont principalement des démonstrations guidées séquencées. Leurs boutons changent le panneau visible ; ils ne changent pas les données mathématiques et ne vérifient pas une réponse du lecteur. Les appeler « explorateurs » ne doit donc pas conduire à leur attribuer une fonction d'évaluation qu'ils n'ont pas.

**Décision recommandée :** ne pas ajouter une série d'exercices redondants dans les cinq articles. Préserver les exercices déjà présents dans les deux premiers, conserver les ateliers guidés des articles 3 et 4, puis ajouter une seule épreuve de synthèse à la vue de révision de la série. Elle doit tester le choix de représentation, la justification du zéro-padding et la lecture critique d'une borne, sans refaire les calculs déjà corrigés dans les articles.

## 2. Inventaire des objectifs et des preuves observables

| Article | Objectif déclaré | Preuve pédagogique présente | Diagnostic |
|---|---|---|---|
| 01 — Karatsuba | Décomposer deux entiers en blocs et retrouver les quatre produits de la distributivité | Décomposition explicitée, comparaison travaillée, explorateur modifiable | Couverture directe ; l'explorateur permet de changer les opérandes et affiche les sous-problèmes. |
| 01 — Karatsuba | Dériver l'identité qui reconstruit le terme croisé | Dérivation complète, question sur la retenue, exercice 47 × 83 corrigé | Couverture directe ; la correction montre le calcul mais le diagnostic d'une erreur de signe ou de mauvais produit peut être rendu plus explicite dans une synthèse. |
| 01 — Karatsuba | Calculer un exemple et expliquer la recomposition | Exemple 1 234 × 5 678, composant de comparaison et exercice corrigé | Couverture directe et redondance acceptable à ce niveau : exemple suivi puis transfert numérique court. |
| 01 — Karatsuba | Distinguer mécanisme algébrique et complexité récursive | Section dédiée, comparaison du nombre de feuilles pour 1 024 chiffres | Couverture partielle à directe : le calcul du nombre de feuilles est demandé, mais l'interprétation de la portée du modèle équilibré est surtout développée dans l'article 02. |
| 02 — Complexité | Établir la récurrence à partir des trois sous-multiplications et du travail local | Construction pas à pas de T(n) = 3T(n/2) + O(n), arbre et coût local | Couverture directe ; vérifier que le lecteur peut reconstruire la récurrence sans recopier la page. |
| 02 — Complexité | Démontrer l'ordre de grandeur dans le modèle équilibré | Arbre, comptage des feuilles, théorème maître et preuve par induction | Couverture directe ; la preuve par induction est le point d'évaluation le plus substantiel de la série. |
| 02 — Complexité | Distinguer modèle asymptotique et tailles réelles dues aux retenues | Section spécifique sur les tailles réelles, exemple des sommes de blocs | Couverture directe dans l'explication ; pas de tâche de transfert autonome repérée dans les deux questions de preuve. |
| 02 — Complexité | Comparer coût par niveau et contribution des feuilles | Visualisation de croissance et calcul de feuilles | Couverture directe mais surtout illustrative pour la figure ; l'article contient les éléments nécessaires à une question de synthèse. |
| 03 — Toom–Cook | Représenter les blocs comme polynômes | Passage explicite de la base positionnelle à la représentation polynomiale | Couverture directe dans l'explication ; pas d'exercice autonome avec correction repéré. |
| 03 — Toom–Cook | Expliquer l'évaluation en plusieurs points | Atelier fixe sur P(x) et Q(x), cinq produits affichés | Démonstration guidée, pas évaluation : les valeurs sont fournies et les étapes sont déjà calculées. |
| 03 — Toom–Cook | Reconstruire les coefficients et identifier les divisions exactes | Panneau d'interpolation avec calcul des coefficients | Couverture explicative directe, mais pas de reconstruction demandée au lecteur. |
| 03 — Toom–Cook | Relier Karatsuba à Toom–Cook sans confondre les paramètres | Comparaison Toom-2 / Toom-3 / Toom-k et récurrences | Couverture directe ; le risque résiduel est la confusion entre nombre de blocs, degré du produit et nombre d'évaluations. |
| 04 — FFT | Relier produit polynomial et convolution | Démonstration de la convolution des coefficients | Couverture directe dans l'explication. |
| 04 — FFT | Expliquer le théorème de convolution | Atelier fixe en quatre étapes : compléter, transformer, multiplier, inverser | Démonstration guidée ; aucune entrée de l'apprenant ni vérification de réponse. |
| 04 — FFT | Justifier le zéro-padding | Explication du repliement circulaire, exemple de longueur insuffisante | Couverture explicative directe ; justification à mobiliser dans une tâche de transfert. |
| 04 — FFT | Distinguer approximation flottante et calcul entier exact | Comparaison FFT complexe / NTT et transition vers Schönhage–Strassen | Couverture directe dans le texte ; l'atelier ne fait pas choisir une représentation ni diagnostiquer une erreur d'arrondi. |
| 05 — Frontière théorique | Comparer les bornes en alignant modèle et mesure | Huit questions transversales et section « Comment lire ces résultats » | Couverture partielle : question de comparaison conceptuelle présente, mais la réponse attendue n'est pas structurée dans la section. |
| 05 — Frontière théorique | Distinguer les statuts de preuve | Distinctions détaillées dans le texte et questions de révision | Couverture directe dans l'explication, évaluation seulement partielle. |
| 05 — Frontière théorique | Séparer borne supérieure inconditionnelle et borne inférieure conditionnelle | Distinction explicitée dans l'analyse des résultats récents | Couverture directe dans le texte ; aucune tâche qui demande d'identifier les hypothèses attachées à chaque borne. |
| 05 — Frontière théorique | Expliquer pourquoi asymptotique ne signifie pas pratique | Question 6 et section de synthèse | Couverture directe, avec possibilité d'une réponse courte mais argumentée. |

## 3. Nature réelle des composants interactifs

| Composant | Interaction constatée dans le code | Ce qu'il apporte | Ce qu'il ne vérifie pas |
|---|---|---|---|
| KaratsubaExplorer | Saisie de deux entiers, recalcul des blocs, des trois produits, des sous-problèmes et du résultat | Exploration paramétrique et vérification numérique du produit | La compréhension de l'identité ; l'apprenant peut observer le résultat sans expliquer pourquoi il fonctionne. |
| KaratsubaWorkedComparison | Comparaison calculée d'un exemple | Soutien au suivi du calcul | Pas de réponse à produire par le lecteur. |
| KaratsubaGrowth | Figure statique des arbres de récursion | Rend visible le facteur 4 contre 3 | Pas de manipulation ni d'évaluation. |
| ToomCookExplorer | Trois boutons affichent successivement des panneaux préremplis | Démonstration séquencée de l'évaluation, interpolation et recomposition | Pas de saisie, de prédiction ou de correction individualisée. |
| FFTConvolutionExplorer | Quatre boutons affichent des étapes préremplies | Démonstration séquencée du zéro-padding, de la DFT, des produits et de l'inverse | Pas de choix de longueur, de calcul par le lecteur ou de feedback. |
| SchonhageStrassenExplorer | Quatre boutons affichent des étapes préremplies | Décomposition conceptuelle d'une construction avancée | Pas d'évaluation ; l'algorithme est présenté, pas exécuté sur des paramètres choisis. |
| MultiplicationRecurrenceComparison | Comparaison visuelle statique | Rend visible le compromis entre nombre de blocs et produits récursifs | Pas de tâche d'interprétation. |

Les contrôles Toom–Cook, FFT et Schönhage–Strassen possèdent des états de boutons et des panneaux accessibles, et prévoient un contenu de repli sans JavaScript. Cela constitue une navigation didactique utile, mais pas une interaction d'apprentissage active. Il ne faut pas supprimer ces composants : leur rôle explicatif est pertinent.

## 4. Lacunes prioritaires

### P1 — Choix raisonné de la représentation et de la méthode

Aucun exercice de la série ne demande encore explicitement au lecteur de partir d'un problème de multiplication, de choisir entre découpage de Karatsuba, évaluation-interpolation et convolution, puis de justifier le choix par la structure mathématique pertinente.

C'est le meilleur candidat pour une épreuve de synthèse. Il ne faut pas demander de comparer des performances réelles sans seuils, plateforme et implémentation spécifiés.

### P1 — Distinguer une démonstration de mécanisme d'une garantie d'exactitude

L'article FFT explique que la DFT calcule une convolution circulaire et que le remplissage évite le repliement. Il distingue aussi FFT complexe, NTT et Schönhage–Strassen. Une tâche utile demanderait au lecteur d'expliquer ce qui échoue si la longueur est insuffisante, puis de dire ce que le zéro-padding ne résout pas : la précision flottante et les bornes de coefficients restent des questions distinctes.

### P2 — Lire un énoncé asymptotique avec ses hypothèses

L'article de frontière théorique contient les éléments nécessaires, mais la section de huit questions ne propose pas de correction raisonnée. Une épreuve finale peut demander d'annoter une affirmation de complexité en séparant modèle, quantité mesurée, hypothèses et statut de preuve. Elle ne doit pas tenter de résumer toute la littérature récente.

### P2 — Vérifier l'apprentissage plutôt que la simple présence d'un composant

La série dispose de figures et d'ateliers de qualité, mais leur nombre ne doit pas être utilisé comme indicateur de couverture des objectifs. Les critères à suivre sont : prédiction demandée, résultat produit, correction explicite, erreur diagnostiquée et transfert à un contexte voisin.

## 5. Épreuve de synthèse recommandée

Une seule épreuve, placée dans la vue de révision de la série, est préférable à une nouvelle section d'exercices dans chaque article.

**Question proposée**

> On vous présente trois situations : (a) deux entiers découpés en deux blocs, avec un objectif de réduire les produits récursifs ; (b) deux polynômes dont on veut reconstruire le produit à partir de valeurs ; (c) deux suites de coefficients dont on veut calculer la convolution. Pour chacune, indiquez la représentation utile, le mécanisme de calcul, une condition de validité importante et une confusion à éviter. Terminez en expliquant pourquoi une borne asymptotique plus favorable ne suffit pas à conclure qu'une méthode est plus rapide en pratique.

**Éléments attendus dans la correction**

- (a) Karatsuba : représentation en blocs positionnels ; identité du terme croisé par le produit des sommes ; trois produits récursifs ; tailles équilibrées et coût des additions à distinguer du cas réel avec retenues.
- (b) Toom–Cook : représentation polynomiale des blocs ; degré du produit au plus 2k−2 ; 2k−1 évaluations distinctes suffisent à déterminer le produit ; interpolation et divisions exactes à justifier dans le cadre considéré.
- (c) FFT : convolution des coefficients ; transformée, produits terme à terme et transformée inverse ; longueur suffisante pour éviter le repliement circulaire ; précision flottante à distinguer de l'exactitude entière.
- (d) Comparaison : préciser modèle de calcul, tailles, coûts auxiliaires, constantes et seuils ; une borne asymptotique n'est pas une mesure de performance sur machine.

**Erreurs à diagnostiquer**

- confondre nombre de blocs et nombre de produits récursifs ;
- croire que les cinq évaluations de Toom–3 sont cinq coefficients déjà connus ;
- confondre convolution linéaire et circulaire ;
- croire que le zéro-padding corrige les erreurs d'arrondi ;
- déduire une performance pratique d'un exposant asymptotique seul ;
- confondre preuve mathématique, formalisation, publication et implémentation.

Cette question ne doit pas être notée automatiquement si le composant ne collecte pas de réponse. Une correction repliée est adaptée à une auto-évaluation, à condition que la question reste visible avant elle.

## 6. Décisions éditoriales

1. **Conserver** les exercices 47 × 83, le comptage des feuilles et les deux tâches de preuve par induction des articles 01 et 02.
2. **Conserver** les ateliers Toom–Cook, FFT et Schönhage–Strassen comme démonstrations guidées ; ne pas les présenter comme des évaluations interactives.
3. **Ne pas ajouter** de nouvelles séries d'exercices redondants aux articles 03 et 04 à ce stade.
4. **Ajouter ultérieurement** une épreuve de synthèse à la vue Atelier Karatsuba, avec correction et erreurs fréquentes, en réutilisant le contrat de données partagé seulement après réconciliation des branches en cours.
5. **Ne pas modifier** les objectifs déclarés, les contenus mathématiques ou les statuts `review` sur la seule base de cet audit.
6. **Ne pas projeter** de liens, d'identifiants ou de chemins du référentiel documentaire privé dans les métadonnées publiques. Les liens privés déjà présents dans certains articles relèvent d'un chantier distinct de frontière public/privé ; cette PR d'audit ne les modifie pas.
7. **Réexaminer** la formulation « divisions exactes » dans l'atelier Toom–3 : l'exemple établit l'intégralité des coefficients reconstruits pour les polynômes choisis, mais l'explication générale doit rester liée aux hypothèses sur les coefficients et la formule d'interpolation. Ne pas généraliser à un anneau arbitraire sans préciser les inversibilités nécessaires.

## 7. Contrôles effectués et limites

- Lecture des cinq frontmatters et de leurs quatre objectifs respectifs.
- Lecture des sections d'exercices, des ateliers et des questions de révision.
- Inspection du code des composants Karatsuba, Toom–Cook, FFT, Schönhage–Strassen et de la comparaison de croissance.
- Vérification de la route `src/pages/atelier/karatsuba.astro` et du contrat de la vue de révision.
- Pas de build Astro, test automatisé, test navigateur, test clavier ou audit lecteur d'écran exécuté.
- Les composants sont inspectés statiquement ; le comportement réel dans un navigateur reste à vérifier.
- Les contenus de l'article 05 sur les résultats récents et leur statut de preuve ne font pas l'objet d'une nouvelle vérification bibliographique dans cet audit.

## 8. Suivi

Ce document complète l'audit transversal de la série ; il ne remplace ni l'audit scientifique des sources, ni la relecture des démonstrations, ni le contrôle du rendu. Les évolutions futures doivent mettre à jour cette matrice au lieu de recommencer l'audit sans tenir compte des constats précédents.

Références de suivi :
- [Issue #246 — audit transversal des séries](https://github.com/JM-Brun/knowledge-stories/issues/246)
- [Contrat des vues de révision](../../editorial/atelier-series-revision-contract.md)
- [Vue de révision Karatsuba](../../src/pages/atelier/karatsuba.astro)
