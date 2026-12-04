# Audit éditorial et décisions — calendrier 2026

Date : 26 novembre 2026  
Périmètre : 24 journées ; articles J01–J05 et squelettes J06–J24.  
Statut : audit consolidé et décisions de cadrage proposées. Il ne vaut pas validation scientifique finale ni autorisation de publication.

## 1. Objet et décision générale

Cet audit consolide les évaluations du calendrier après clarification du critère éditorial : l'originalité ne suffit pas. Chaque journée doit apporter un intérêt réel à un data scientist, une compréhension non triviale et une matière suffisante pour justifier un article autonome.

La conclusion est de **ne pas remplacer massivement les sujets**. La plupart ont un potentiel substantiel, mais plusieurs titres ou promesses réduisent artificiellement leur portée. Le travail prioritaire consiste à formuler le problème scientifique, isoler une découverte centrale, construire une démonstration vérifiable et distinguer les journées voisines.

Les articles publiés J01–J05 ont été lus dans leur contenu source. Les journées J06–J24 ont été évaluées à partir des dossiers de conception disponibles ; leurs verdicts restent provisoires jusqu'à la lecture des articles rédigés et de leur rendu.

## 2. Principes d'évaluation

Six dimensions sont examinées :

1. **Intérêt pour un data scientist** — la compréhension améliore-t-elle une analyse, une expérimentation, une modélisation ou une décision réelle ?
2. **Profondeur scientifique** — existe-t-il un mécanisme statistique, mathématique ou méthodologique qui mérite d'être développé ?
3. **Valeur de découverte** — le lecteur apprend-il quelque chose qui ne se réduit pas à une définition ou à une évidence ?
4. **Connexions** — le sujet relie-t-il utilement plusieurs notions sans les juxtaposer artificiellement ?
5. **Potentiel narratif et visuel** — peut-on construire une enquête, un contre-exemple, une expérience ou une visualisation qui fait progresser le raisonnement ?
6. **Autonomie éditoriale** — la question justifie-t-elle un article de 7 à 15 minutes (20 minutes exceptionnellement), plutôt qu'un encadré ou un tutoriel ?

### Critères éliminatoires

- **Réponse évidente** : si le titre contient déjà toute la réponse et que le développement ne fait que l'illustrer, le sujet est trop faible dans sa formulation actuelle.
- **Substituabilité** : si le contenu peut être résumé dans une section d'une autre journée sans perte importante, il ne justifie pas une journée autonome.
- **Transfert artificiel** : ajouter une application ML à une notion ne suffit pas à rendre le sujet pertinent pour un data scientist.
- **Profondeur par accumulation** : multiplier les concepts ne constitue pas une progression ; il faut un mécanisme directeur.

La simplicité mathématique n'est pas un défaut. Une idée élémentaire peut être riche si elle révèle une structure inattendue. Le critère est la simplicité intellectuelle, non le niveau technique des outils. Une bonne note d'originalité ne compense pas un intérêt professionnel faible, une démonstration pauvre ou l'absence d'autonomie.

## 3. Synthèse des décisions par journée

Légende : **Conserver** = promesse solide ; **Recentrer** = question directrice à préciser ; **Transformer** = matière à garder, problème à reformuler.

| Jour | Sujet actuel | Décision | Question / angle recommandé | Base |
|---|---|---|---|---|
| J01 | Une mesure précise peut-elle être fausse ? | Recentrer | Votre modèle apprend-il le phénomène ou l'instrument ? | Article lu |
| J02 | 50 000 réponses valent-elles mieux que 1 000 ? | Conserver | Quand un grand échantillon estime-t-il très précisément la mauvaise population ? | Article lu |
| J03 | Trois distributions, une même moyenne | Conserver, préciser | Quelles structures un résumé statistique efface-t-il ? | Article lu |
| J04 | Quand la covariance change-t-elle la variance d'une somme ? | Conserver en priorité | Comment la dépendance limite-t-elle le gain d'une agrégation ? | Article lu |
| J05 | Quelle distribution est la plus incertaine ? | Recentrer | Une prédiction incertaine signifie-t-elle que le modèle ne sait pas ? | Article lu |
| J06 | Corrélation n'est pas causalité | Recentrer | Comment une conclusion statistique peut-elle s'inverser lorsqu'on contrôle une variable ? | Squelette |
| J07 | Une droite peut-elle apprendre ? | Transformer | Pourquoi la meilleure droite n'est-elle pas nécessairement une bonne explication ? | Squelette |
| J08 | Retrouver le biais d'une pièce | Transformer | Comment les données départagent-elles des explications concurrentes ? | Squelette |
| J09 | Le modèle optimise ce qu'on lui demande | Conserver | Quelle quantité statistique une fonction de perte fait-elle estimer ? | Squelette |
| J10 | Un pas trop grand fait rater la vallée | Recentrer | Pourquoi la géométrie d'un problème rend-elle son optimisation difficile ? | Squelette |
| J11 | Payer pour un modèle plus simple | Conserver | Régularisation, compromis biais-variance et géométrie des contraintes | Squelette |
| J12 | Un modèle stable vaut parfois mieux qu'un modèle précis | Conserver | Pourquoi le même modèle change-t-il quand les données changent ? | Squelette |
| J13 | Apprendre en posant des questions | Transformer | Un arbre peut-il choisir le meilleur mauvais découpage ? | Squelette |
| J14 | Corriger ses erreurs, arbre après arbre | Conserver | Comment optimiser une fonction en lui ajoutant des arbres ? | Squelette |
| J15 | Le test doit ressembler au futur | Conserver | Quelle population et quelle quantité mesure réellement une évaluation ? | Squelette |
| J16 | Le score parfait qui cache une fuite | Conserver en priorité | Comment un modèle peut-il connaître une réponse qu'il ne devrait pas connaître ? | Squelette |
| J17 | 99 % d'accuracy : bon modèle ou mauvais problème ? | Recentrer | Pourquoi la performance d'un classifieur dépend-elle de la population mesurée ? | Squelette |
| J18 | Quand 80 % veut-il vraiment dire 80 % ? | Conserver en priorité | Une probabilité annoncée correspond-elle à la fréquence observée ? | Squelette |
| J19 | Un gain de 0,3 point est-il réel ? | Conserver | Quelle incertitude entoure une différence de performance ? | Squelette |
| J20 | Qu'est-ce qui a vraiment amélioré le modèle ? | Conserver en priorité | Comment attribuer un gain à une modification expérimentale ? | Squelette |
| J21 | Peut-on simplifier des données sans perdre leur structure ? | Recentrer | Préserver la variance, est-ce préserver l'information utile ? | Squelette |
| J22 | Peut-on découvrir des groupes sans connaître les réponses ? | Transformer | Les clusters sont-ils dans les données ou dans leur représentation ? | Squelette |
| J23 | Pourquoi prévoir une série temporelle n'est pas prédire des lignes au hasard ? | Recentrer | Que devient un modèle lorsque le monde change après son entraînement ? | Squelette |
| J24 | Une bonne prédiction conduit-elle à une bonne décision ? | Conserver en priorité | Pourquoi le meilleur modèle prédictif n'est-il pas toujours la meilleure aide à la décision ? | Squelette |

## 4. Diagnostic des articles J01–J05

### J01 — Mesure

Le titre suggère une réponse trop rapide : une mesure peut être répétable sans être juste. Le contenu est plus intéressant : référence incertaine, correction instrumentale, définition du mesurande et confusion entre effet du capteur et effet du site.

**Décision :** conserver le matériau et déplacer le centre narratif vers le risque d'apprendre l'instrument plutôt que le phénomène. Le contraste répétabilité/justesse reste le mécanisme introductif, pas la promesse complète.

### J02 — Taille d'échantillon et sélection

La valeur n'est pas le constat générique « grand échantillon ne signifie pas échantillon représentatif ». Elle réside dans la distinction entre population cible, mécanisme d'inclusion, non-réponse et possibilité réelle de correction.

**Décision :** conserver. Renforcer les hypothèses qui rendent une pondération défendable : support commun/positivité, mécanisme de sélection conditionnellement ignorable, stabilité des poids et coût en variance. Une pondération n'est pas une réparation universelle.

### J03 — Résumés statistiques

Le quartette d'Anscombe donne une expérience forte : des statistiques résumées similaires peuvent masquer des géométries très différentes. Le transfert vers les métriques agrégées en ML est légitime.

**Décision :** conserver. Faire de la perte de structure le fil conducteur, en distinguant moyenne identique, statistiques usuelles identiques et géométries différentes. Ne pas conclure par une morale générique « visualisez toujours ».

### J04 — Covariance et agrégation

C'est un sujet particulièrement solide. La formule centrale, Var(X+Y) = Var(X) + Var(Y) + 2 Cov(X,Y), ouvre vers la matrice de covariance, les combinaisons linéaires, les mesures répétées, les erreurs corrélées et les ensembles de modèles.

**Décision :** conserver en priorité. Renforcer l'exemple quantitatif sur la diversité des erreurs et distinguer soigneusement covariance nulle et indépendance. Ne pas réduire le sujet à une formule à mémoriser.

### J05 — Entropie et incertitude

L'article contient plusieurs thèmes importants, mais les juxtapose : entropie, entropie conditionnelle, information mutuelle, calibration, log-loss, entropie différentielle et désaccord entre modèles.

**Décision :** recentrer sur la distinction entre ambiguïté de la prédiction et manque de connaissance du modèle. Une distribution à forte entropie n'indique pas à elle seule pourquoi le modèle hésite ; une faible entropie ne garantit pas une bonne prévision. Ne pas concurrencer J18 sur la calibration. Garder l'entropie différentielle et le panorama des scores pour une réserve séparée.

## 5. Cadrage des journées J06–J24

Ces propositions sont des orientations éditoriales, pas des modifications déjà appliquées aux squelettes.

- **J06 — Association et causalité :** faire de l'inversion d'une conclusion sous stratification (paradoxe de Simpson) l'expérience d'ouverture. Introduire confusion, médiation et collider avec des graphes causaux. Question de fond : contrôler davantage de variables peut-il empirer une analyse ?
- **J07 — Régression linéaire :** éviter le tutoriel pente/intercept/moindres carrés. Examiner hypothèses, résidus, valeurs influentes et limites de l'explication. Garder distincte la question causale de J06.
- **J08 — Estimation :** l'estimateur du biais d'une pièce est trop élémentaire comme sujet complet. Conserver la pièce comme exemple, puis montrer ce qu'une estimation ponctuelle ne dit pas : incertitude, identifiabilité, comparaison d'hypothèses et rapport de vraisemblance. Ne pas confondre rapport de vraisemblance et probabilité du paramètre.
- **J09 — Fonction de perte :** relier la perte à la quantité estimée : MSE et moyenne conditionnelle, MAE et médiane conditionnelle, perte quantile et quantiles conditionnels. Distinguer perte d'entraînement, risque populationnel, métrique de compte rendu et règle de décision.
- **J10 — Optimisation :** aller au-delà de la parabole. Montrer courbure, valeurs propres, conditionnement, directions raides et plates, oscillation et préconditionnement. Les garanties doivent rester dans leur cadre mathématique.
- **J11 — Régularisation :** garder une frontière nette avec J12 : J11 traite pénalisation et géométrie des contraintes (L1/L2, biais-variance, sélection), pas variabilité entre échantillons.
- **J12 — Stabilité :** faire varier les échantillons d'entraînement et visualiser la distribution des prédictions/frontières. Éviter de répéter la décomposition biais-variance de J11. Bootstrap et bagging peuvent servir le raisonnement.
- **J13 — Arbres :** expliquer le caractère glouton des splits : un choix localement optimal n'est pas nécessairement un optimum global. Distinguer importance prédictive et interprétation causale. Rester distinct du boosting de J14.
- **J14 — Boosting :** montrer la construction additive dans l'espace des fonctions, les résidus/gradients et le shrinkage. Ne pas faire un catalogue de bibliothèques.
- **J15 — Évaluation :** préciser l'estimand : quelle population, quelles unités et quelle procédure de déploiement l'évaluation vise-t-elle ? Traiter dépendance, validation groupée/temporelle et incertitude des scores.
- **J16 — Fuite :** traiter la fuite comme une erreur de conception de l'expérience, pas seulement comme une colonne postérieure à la cible. Inclure preprocessing avant split, doublons, target encoding, dépendances de groupe et information temporelle indirecte.
- **J17 — Métriques :** faire travailler prévalence, seuil et métriques (ROC/PR, précision/rappel), avec changement de population. Frontière avec J24 : J17 mesure le système, J24 choisit une action.
- **J18 — Calibration :** comparer des modèles de même pouvoir de classement mais de probabilités différentes. Examiner calibration globale/conditionnelle, scores probabilistes et conséquences des probabilités mal calibrées. Ne pas reprendre l'entropie de J05.
- **J19 — Incertitude sur une amélioration :** traiter comparaisons appariées, bootstrap, variabilité des seeds, multiplicité et sélection après essais répétés. Distinguer significativité statistique et importance pratique.
- **J20 — Attribution expérimentale :** faire apparaître facteurs confondants et interactions : une ablation isolée ne mesure pas nécessairement la contribution d'un composant lorsque les composants interagissent. Les plans factoriels peuvent fournir le mécanisme central.
- **J21 — Réduction de dimension :** construire un contre-exemple où une direction de faible variance contient l'information prédictive. Distinguer préservation de variance, reconstruction et information utile à une tâche.
- **J22 — Clustering :** montrer comment échelle, métrique, représentation, initialisation et densité changent les partitions. Traiter l'absence de vérité terrain et la stabilité des groupes.
- **J23 — Séries temporelles :** distinguer changement de covariables, changement de relation prédictive et changement de régime. Faire de la non-stationnarité et de l'adaptation le problème central, pas seulement du split chronologique.
- **J24 — Décision :** construire un exemple chiffré où le modèle au meilleur score n'induit pas la meilleure décision. Introduire coûts, utilité, seuils, contraintes et valeur de l'information.

## 6. Frontières entre journées

| Journées | Frontière à préserver |
|---|---|
| J01 / J02 | Erreur dans la production/mesure d'une variable vs mécanisme de sélection des unités |
| J03 / J04 | Structures effacées par les résumés vs effet de dépendance sur la variance d'un agrégat |
| J05 / J18 | Concentration et information d'une distribution vs fiabilité des probabilités annoncées |
| J06 / J17 | Identification d'un effet causal vs mesure descriptive de performance |
| J07 / J09 | Hypothèses d'un modèle de régression vs choix de la fonction de perte et de l'estimand |
| J09 / J24 | Quantité estimée par l'apprentissage vs action optimale sous coûts |
| J10 / J14 | Optimisation paramétrique et conditionnement vs optimisation additive dans l'espace des fonctions |
| J11 / J12 | Pénalisation/complexité d'un modèle vs variabilité due aux données d'entraînement |
| J13 / J14 | Construction gloutonne d'un arbre vs combinaison séquentielle d'arbres |
| J15 / J16 / J23 | Population/estimand de validation vs contamination du protocole vs changement temporel |
| J17 / J18 / J24 | Classement et seuils vs calibration des probabilités vs utilité des décisions |
| J19 / J20 | Incertitude sur un écart observé vs attribution causale d'un changement expérimental |

## 7. Architecture éditoriale suggérée

Le calendrier peut être organisé en quatre ensembles thématiques sans imposer une lecture strictement linéaire :

1. **Observer et décrire** — J01 à J06 : mesure, sélection, résumés, dépendance, information, causalité.
2. **Construire un modèle** — J07 à J14 : hypothèses, estimation, pertes, optimisation, régularisation, stabilité, arbres et boosting.
3. **Évaluer une preuve** — J15 à J20 : généralisation, fuite, métriques, calibration, incertitude, expérimentation.
4. **Comprendre et décider** — J21 à J24 : représentation, clustering, évolution temporelle, décision.

Ces ensembles clarifient les transitions et les redondances ; ils ne doivent pas devenir des prérequis rigides.

## 8. Priorités

1. Finaliser les contrats éditoriaux des journées à recentrer ou transformer : J01, J05, J06, J07, J08, J10, J13, J17 et J22.
2. Établir une frontière vérifiable pour les couples à risque de redondance.
3. Pour chaque article, choisir une expérience ou démonstration centrale avant d'étendre le texte.
4. Vérifier références primaires, calculs et figures ; distinguer preuve, illustration et analogie.
5. Mesurer la durée réelle et vérifier l'autonomie.
6. Réaliser une seconde passe sur J06–J24 après rédaction ; les décisions actuelles sont provisoires.

## 9. Limites et traçabilité

- J01–J05 : lecture des fichiers sources des articles au 26 novembre 2026. Cette synthèse ne remplace pas les audits antérieurs plus détaillés.
- J06–J24 : lecture des dossiers éditoriaux et comparaison avec les titres/structure du calendrier. Aucun article final n'a été évalué ici pour ces journées.
- Les titres proposés sont des options éditoriales, pas des changements déjà effectués dans les pages publiques.
- Les idées déplacées hors du périmètre d'un article ne sont pas supprimées : elles sont consignées dans le registre compagnon « editorial/backlog/future-calendar-ideas.md », avec leur origine et leur statut.
- Aucun contrôle de rendu, d'accessibilité, de bibliographie exhaustive ou de build n'est revendiqué par cet audit.

## Documents liés

- [Registre des idées à conserver pour les calendriers futurs](../backlog/future-calendar-ideas.md)
- [Revue initiale de qualité du calendrier](calendar-2026-article-quality-review-2026-11-25.md)
- [Audit détaillé des journées 1 à 5](calendar-days-01-05.md)
- [Revue de contenu des journées 8 à 10](calendar-days-08-10-content-depth-2026-11-25.md)
- [Dossiers éditoriaux J06–J24](../calendar-2026/skeletons/README.md)


## 7. Mise à jour de l'état de préparation — 30 novembre 2026

Cette mise à jour prévaut sur toute lecture qui considérerait les cinq premières journées comme prêtes à publier. Elle distingue l'existence d'une page rendue dans le calendrier de sa validation éditoriale. **Aucune journée J01–J05 n'est déclarée prête à ce stade.**

| Journée | État du contenu au 30/11 | Travaux encore requis | Décision |
|---|---|---|---|
| J01 | L'ancien article sur les capteurs est archivé. Le nouveau brouillon sur les limites des données est dans `editorial/drafts/calendar-2026/jour-01-limits-of-data.qmd`. Les PR #288, #290, #291 et #292 ont corrigé/documenté la sémantique ; la PR #293 a ajouté le rendu Quarto privé et corrigé le SVG tronqué ainsi que la lisibilité mobile des schémas. | Le rendu isolé est passé ; DOM : trois SVG complets avec titres/descriptions, trois régions focusables, langue française et aucun ancrage interne cassé. Les contrastes statiques testés dépassent 4,5:1. Reste l'inspection visuelle réelle desktop/mobile, le clavier et les technologies d'assistance, la relecture finale et l'adaptation séparée de la route publique. | En cours ; ne pas publier le nouveau texte avant ces contrôles. |
| J02 | La page actuelle traite l'échantillonnage, la sélection, la représentativité et le transfert ML. Des améliorations antérieures sont intégrées (PR #45). | Revalider le fil principal, les hypothèses du raisonnement de sélection, le support commun et les limites de la pondération ; vérifier les sources, les figures et le rendu. | À réviser ; PR #45 ne vaut pas validation finale. |
| J03 | La page actuelle développe les résumés statistiques, le quartette d'Anscombe et le transfert ML. | Renforcer la distinction entre distribution empirique et loi ; relier chaque résumé à la question diagnostique correspondante ; vérifier que la visualisation révèle une structure sans prétendre établir un mécanisme. | À réviser. |
| J04 | La page actuelle traite la covariance, les agrégations et la dépendance, avec une densité mathématique élevée. | Harmoniser les conventions empiriques (diviseur \\(n\\) ou \\(n-1\\)), supprimer les répétitions de la formule générale, faire progresser le cas à deux variables vers (w^T\Sigma w), et quantifier le transfert aux ensembles de modèles. | À réviser en priorité scientifique/maths. |
| J05 | La page actuelle traite l'entropie prédictive, l'information mutuelle et les limites de l'interprétation d'un score. | Ajouter un exemple numérique court d'entropie conditionnelle ou d'information mutuelle ; distinguer explicitement entropie, calibration et qualité prédictive ; réexaminer la place de l'entropie différentielle. | À réviser en priorité pédagogique. |

### Mesures de volume — repères, pas critères de qualité

Comptage mécanique des fichiers Quarto actuels, frontmatter exclu, balises HTML et URL retirées, effectué le 30 novembre : J02 environ 2 160 mots, J03 2 236, J04 1 457 et J05 1 559. Ces valeurs sont des repères indicatifs, pas les temps de lecture affichés par le site. J04 mérite une attention particulière : son volume verbal est plus court, mais sa densité mathématique est nettement supérieure.

### Ordre de travail proposé

1. Terminer l'inspection visuelle et l'accessibilité du nouveau brouillon J01 à partir de l'artefact privé ; le rendu Quarto et les contrôles structurels sont désormais passés. Garder sa publication distincte.
2. Réviser J05 autour d'un exemple calculé d'information mutuelle, car il s'agit d'une lacune pédagogique concrète.
3. Réviser J04 : conventions, déduplication de la formule, progression de la démonstration et exemple appliqué.
4. Réviser J03 : fil directeur et distinction entre distribution empirique, loi et structure révélée par le graphique.
5. Repasser sur J02 : hypothèses de sélection, validité des corrections et alignement de la validation ML sur la population cible.
6. Effectuer une revue transversale J01→J05 après révision de chaque page : continuité, non-répétition, prérequis, liens et autonomie.

Les journées J06–J24 restent elles aussi à l'état de dossiers de conception ou de squelettes selon les cas ; leur présence dans le calendrier ne doit pas être interprétée comme une validation éditoriale. Cet audit de statut ne remplace pas la revue scientifique, le contrôle des calculs et la validation du rendu de chaque article.


## Mise à jour J05 — 30 novembre 2026

Une nouvelle version de travail est préparée hors du site public dans `editorial/drafts/calendar-2026/jour-05-predictive-uncertainty.qmd`, avec son blueprint dans `editorial/blueprints/jour-05-predictive-uncertainty.md`.

Cette version recentre la journée sur trois questions distinctes :
1. **Concentration** d'une distribution : entropie prédictive.
2. **Désaccord** entre modèles : entropie conditionnelle et information mutuelle, avec un exemple numérique à deux modèles.
3. **Fiabilité** des probabilités : calibration et scores probabilistes, avec un exemple de 100 prédictions à 0,9 dont la fréquence positive observée est 0,5.

Les calculs du cas de désaccord donnent $h(0.99)\approx0.080793$ bit et $I(Y;M)\approx0.919207$ bit. Pour le cas de calibration, le Brier moyen vaut 0,41 et la log-loss moyenne 1,204 nat ; la référence constante à 0,5 donne respectivement 0,25 et 0,693 nat. Ces valeurs sont des exemples illustratifs, pas une évaluation empirique d'un modèle réel.

La nouvelle frontière éditoriale est explicite : J05 ne doit pas devenir un second article sur la calibration ; J18 conserve le traitement approfondi de la fiabilité des probabilités. L'entropie différentielle est laissée hors de cette version, car elle exige un cadre distinct sur les variables continues et la mesure.

**État :** brouillon rédigé, non validé. La page publique `calendar/days/jour-05.qmd` n'a pas été modifiée. Restent à faire : vérification indépendante des calculs, revue des sources et de la décomposition bayésienne, rendu Quarto isolé, contrôle desktop/mobile/clavier, mesure de durée et revue éditoriale. Aucune journée supplémentaire n'est déclarée prête à publier.


### Suivi J05 — rendu privé initial

La PR #297 a été fusionnée avec le brouillon privé et son blueprint. Le fichier public `calendar/days/jour-05.qmd` n'a pas été modifié. Le rendu Quarto isolé a réussi dans le run [46439498762](https://github.com/JM-Brun/knowledge-stories/actions/runs/46439498762) ; l'artefact [day-05-editorial-preview](https://github.com/JM-Brun/knowledge-stories/actions/runs/46439498762/artifacts/15388903064) expire le 7 décembre 2026. Le HTML contient le français, MathJax, 12 blocs mathématiques affichés, 21 expressions inline et un SVG doté d'un titre et d'une description.

Une amélioration supplémentaire rend le schéma défilable et focalisable sur mobile (`.diagram-scroll`, `role="region"`, `tabindex="0"`). Sa validation Quarto est en cours dans une PR distincte. L'inspection visuelle navigateur, le test réel du défilement, la navigation clavier et les technologies d'assistance ne sont pas encore validés. J05 reste un brouillon ; aucune journée n'est déclarée prête à publier.


### Résultat de la validation J05 — version avec schéma mobile

La PR #298 a ajouté le conteneur défilable et focalisable au schéma d'entropie, puis a étendu les assertions du workflow Pages existant. Le rendu Quarto et les contrôles qualité ont réussi dans le run [46440374892](https://github.com/JM-Brun/knowledge-stories/actions/runs/46440374892). L'artefact privé [day-05-editorial-preview](https://github.com/JM-Brun/knowledge-stories/actions/runs/46440374892/artifacts/15388014533) expire le 7 décembre 2026.

Les assertions et l'inspection du HTML confirment la locale française, MathJax, 12 blocs mathématiques affichés, 21 expressions inline, un SVG titré et décrit, et un conteneur `.diagram-scroll` avec rôle de région et focus clavier. Les calculs du Brier, de la log-loss et de l'information mutuelle sont présents dans le rendu.

Cela ne valide pas encore le comportement réel dans un navigateur mobile : défilement tactile, navigation clavier et technologies d'assistance restent à effectuer. Le contenu J05 reste hors de la route publique ; aucune page publique n'a été remplacée.


---

## 8. Registre opérationnel du travail restant — 30 novembre 2026

Cette section actualise les décisions précédentes à partir des brouillons, blueprints, PR et rendus réellement vérifiés au 30 novembre. Elle constitue le point de suivi courant ; les diagnostics antérieurs restent conservés comme historique. Un rendu CI réussi ne vaut ni validation éditoriale ni décision de publication.

### 8.1 État synthétique

| Périmètre | État vérifié | Travail restant prioritaire |
|---|---|---|
| J01 — nouveau récit sur les limites des données | Brouillon privé et blueprint présents ; rendu Quarto isolé validé (PR #293) ; ancienne version capteurs archivée (PR #281). La route publique sert toujours l'ancien article. | Inspection visuelle et accessibilité ; revue éditoriale finale ; préparer séparément l'intégration sur la route publique. |
| J02 — échantillonnage et sélection | Page publique améliorée précédemment (PR #45). | Revue finale des hypothèses de sélection, du support commun, de la stabilité des poids, de la validation ML et des figures rendues. |
| J03 — résumés, distributions et visualisation | Page publique existante ; audit conceptuel disponible. | Clarifier les niveaux empirique/théorique, consolider le fil de la perte d'information et encadrer l'interprétation des figures. |
| J04 — covariance et agrégation | Page publique existante ; les recommandations de fond les plus importantes sont déjà présentes. | Faire vérifier le rendu des figures, les sources et la durée ; PR #299 ajoute la provenance Kish et actualise l'audit. La branche a été resynchronisée avec `main` le 30 novembre ; les contrôles CI doivent être confirmés sur le nouveau head. |
| J05 — entropie et incertitude prédictive | Nouveau brouillon privé et blueprint présents (PR #297) ; rendu Quarto isolé et assertions HTML validés ; conteneur de schéma mobile ajouté et fusionné (PR #298). La route publique reste inchangée. | Inspection navigateur et tests clavier/tactile/assistifs ; revue scientifique et éditoriale finale ; mesure de durée ; décision distincte d'intégration. |
| J06–J24 | Dossiers de conception ou squelettes, non équivalents à des articles validés. | Revue des promesses, des prérequis, de la profondeur scientifique et de la valeur autonome ; rédiger puis auditer chaque article et son rendu. |

### 8.2 Ordre de travail recommandé

L'ordre ci-dessous vise à réduire les dépendances et à terminer les validations déjà engagées avant d'ouvrir de nouvelles réécritures.

1. **Fermer la boucle J01/J05 — contrôle des rendus privés.**
   - Ouvrir les artefacts Quarto des PR #293 et #298 sur un navigateur desktop et un écran étroit.
   - Vérifier les dimensions et le cadrage des SVG, les légendes, le défilement horizontal, l'absence de débordement global et la lisibilité à zoom usuel.
   - Parcourir tous les liens et contrôles au clavier ; vérifier l'ordre de focus, l'indication de focus et l'accès aux descriptions des figures avec au moins une technologie d'assistance disponible.
   - Pour J05, tester le défilement tactile réel ; pour J01, tester les trois schémas.
   - Consigner les limites des tests si un lecteur d'écran ou un appareil réel n'est pas disponible. Une assertion DOM ou un contraste calculé ne remplace pas ces essais.
   - Les artefacts de prévisualisation des runs #46434919824 (J01) et #46440374892 (J05) ont une expiration annoncée au 7 décembre 2026 : les récupérer avant cette date ou relancer les rendus si nécessaire.

2. **Terminer la revue scientifique et éditoriale J05.**
   - Refaire indépendamment les calculs numériques et vérifier les conventions de logarithme/base et les unités en bits/nats.
   - Vérifier précisément la décomposition bayésienne entre incertitude conditionnelle moyenne et information mutuelle épistémique, ainsi que ses conditions d'interprétation.
   - Relire les distinctions entre entropie, surprise, incertitude prédictive, calibration, scores propres, désaccord des modèles et sélection active ; éviter toute équivalence implicite entre entropie élevée et ignorance du modèle.
   - Contrôler les références, les liens, les légendes, la transition vers J18 et le risque de répétition avec les journées consacrées à la calibration.
   - Mesurer la durée sur le texte rendu ; les 10–12 minutes indiquées sont provisoires.

3. **Terminer la revue J01 et préparer une intégration isolée.**
   - Vérifier que le construit, le proxy, la cible individuelle et la métrique agrégée conservent leurs rôles distincts et cohérents dans tout le récit.
   - Contrôler les sources et les affirmations, les transitions, la promesse de l'article et la durée réelle.
   - Préparer une PR dédiée pour remplacer calendar/days/jour-01.qmd par le nouveau récit seulement après validation ; conserver l'ancienne enquête sur les capteurs dans l'archive et vérifier qu'aucun contenu utile n'est perdu.
   - Vérifier les index, liens de navigation, traductions et références croisées avant toute publication.

4. **Réviser J03, puis J02, sans réécriture automatique.**
   - J03 : expliciter la différence entre distribution empirique observée et loi de probabilité ; faire de la perte d'information le fil directeur ; distinguer constat graphique, diagnostic et explication causale ; vérifier que le quartette d'Anscombe soutient exactement les conclusions formulées.
   - J02 : expliciter l'estimand et la population cible ; vérifier les hypothèses de sélection conditionnellement ignorable, positivité/support commun et stabilité des poids ; distinguer correction du biais et augmentation de variance ; vérifier la cohérence entre exemple numérique, figures et protocole de validation ML.
   - Dans les deux cas, commencer par un relevé des éléments déjà satisfaits et ne modifier que les lacunes démontrées.

5. **Terminer J04.**
   - Examiner les figures dans le rendu réel, leurs alternatives textuelles et leur comportement mobile/clavier.
   - Vérifier la référence primaire de Kish et la correspondance exacte entre la formule de design effect citée et le modèle équicorrélé simplifié utilisé dans l'exemple.
   - Vérifier les liens externes et la durée de lecture annoncée.
   - Fusionner la PR #299 uniquement après revue de son diff et confirmation des contrôles CI sur le head synchronisé ; elle reste ouverte et n'est pas encore intégrée à `main`.

6. **Auditer les journées J06–J24 avant leur rédaction finale.**
   - Reprendre les décisions de cadrage du présent audit et les confronter aux squelettes actuels.
   - Détecter les doublons et les frontières conceptuelles, en particulier J11/J12, J13/J14, J15/J16/J17, J18/J19/J20 et J21/J22/J23/J24.
   - Pour chaque journée, fixer une question directrice, une découverte démontrable, les prérequis, un exemple calculable, les limites, les sources et la valeur professionnelle.
   - Ne pas considérer les titres, résumés ou squelettes comme preuve qu'un article est prêt.

### 8.3 Critères de sortie communs à chaque journée

Une journée ne passe à l'état « prête à intégrer » que si les éléments suivants sont vérifiés et documentés :

- **Fond scientifique** : définitions exactes ; hypothèses explicites ; calculs reproductibles ; distinction entre résultat, interprétation et limite ; sources primaires ou de référence accessibles.
- **Progression pédagogique** : question directrice maintenue ; concepts introduits au bon moment ; exemple suffisamment travaillé ; transitions nécessaires ; autonomie raisonnable sans prérequis cachés.
- **Frontières éditoriales** : pas de doublon substantiel avec les journées voisines ; transfert vers la Data Science démontré plutôt qu'ajouté artificiellement ; durée cohérente avec la promesse.
- **Rendu** : build Quarto réussi ; MathJax, SVG, ancres, tableaux, liens et légendes contrôlés dans le HTML généré ; aucun défaut visible majeur sur desktop et mobile.
- **Accessibilité** : figures décrites ; contraste vérifié ; focus visible ; navigation clavier possible ; défilement utilisable ; vérification assistive documentée, avec limites explicites.
- **Intégration** : navigation, index, liens entre journées, métadonnées et contrôles de publication vérifiés ; ancienne version archivée si remplacement ; aucune publication implicite via une prévisualisation privée.
- **Traçabilité** : blueprint et audit mis à jour avec les preuves, les PR/runs, les limites de validation et la décision finale.

### 8.4 États à ne pas confondre

- draft : contenu en cours, non validé.
- content-reviewed : fond et progression relus, mais rendu/intégration pas nécessairement terminés.
- render-validated : rendu technique contrôlé ; ne garantit pas la qualité scientifique ou éditoriale.
- integration-ready : critères de fond, pédagogie, rendu et accessibilité satisfaits ; une PR d'intégration reste à examiner.
- published : route publique effectivement mise à jour et vérifiée.

Au 30 novembre 2026, **aucun des nouveaux brouillons J01 et J05 n'a remplacé sa route publique**. La validation Quarto privée de J01 et J05 ne doit pas être présentée comme une publication. Les pages J02–J04 restent à finaliser selon les contrôles ci-dessus. J06–J24 restent au stade de conception tant que leur contenu et leur rendu n'ont pas été audités.


---

## Mise à jour J04 — vérification de l'état courant (30 novembre 2026)

La lecture du fichier actuel `calendar/days/jour-04.qmd` montre que plusieurs recommandations de l'audit initial sont déjà satisfaites et que celui-ci doit être nuancé :

- La convention empirique avec diviseur \(n\) est explicitée pour les trois couples équiprobables ; le texte distingue les estimateurs corrigés avec \(n-1\) pour un échantillon.
- Le passage à la combinaison pondérée apparaît sous deux formes complémentaires : identité matricielle \(\operatorname{Var}(w^\top X)=w^\top\Sigma w\), puis développement terme à terme. Ce n'est pas une répétition de la même démonstration.
- Le transfert vers les benchmarks comporte déjà un exemple quantitatif : 100 observations équicorrélées avec \(\rho=0.2\) donnent \(m_{\mathrm{eff}}\approx4.8\) dans le modèle simplifié.
- Un recalcul indépendant confirme les moments du cas \(Y=2X\) : covariance \(4/3\), variances \(2/3\) et \(8/3\), corrélation 1, variance de la somme 6 ; il confirme aussi l'effectif équivalent \(100/(1+99\times0.2)\approx4.81\).

La formule d'effectif équivalent est reliée au *design effect* de Kish pour des grappes de taille égale. La page J04 précise désormais qu'il s'agit d'une analogie algébrique avec le modèle à corrélation échangeable utilisé pour les prompts, et non de l'identité des plans d'échantillonnage. Une source de Statistics Canada confirme la formule et sa référence à Kish (1965, p. 162). La mise en garde précise que ce cas équicorrélé ne constitue pas un estimateur universel pour tout benchmark.

**Conclusion de revue :** pas de réécriture structurelle de J04 à engager à ce stade. Les améliorations restantes sont une vérification du rendu visuel et de l'accessibilité des figures, la mesure de la durée réelle (13–15 minutes annoncées à confirmer), et une revue finale des liens/sources. Le volume source est d'environ 19 400 caractères ; une simple conversion caractères/mots ne remplace pas la mesure sur la page rendue. J04 n'est pas déclarée prête sans ces contrôles.


---

## Revues quantitatives et scientifiques indépendantes — J05, J07 et J08 (30 novembre 2026)

Ces trois contrôles sont regroupés dans une seule mise à jour documentaire afin d'éviter plusieurs PR concurrentes modifiant ce même registre. Ils portent sur les brouillons/squelettes et ne valent ni validation du rendu navigateur ni autorisation de publication.

### J05 — Entropie prédictive, désaccord et calibration

**Calculs reproduits indépendamment :**

| Quantité | Valeur recalculée |
|---|---:|
| h(0,5) | 1 bit |
| h(0,9) | 0,468996 bit |
| h(0,99) | 0,080793 bit |
| I(Y;M), modèles équiprobables (0,99; 0,01) et (0,01; 0,99) | 0,919207 bit |
| Brier moyen, 50 % de positifs et prédiction constante 0,9 | 0,41 |
| Log-loss moyenne avec ln | 1,203973 nat |
| Brier de la référence 0,5 | 0,25 |
| Log-loss de la référence 0,5 | 0,693147 nat |

Aucune erreur arithmétique n'a été détectée. Les unités sont cohérentes : bits pour les entropies utilisant log₂, nats pour la log-loss utilisant ln.

**Revue conceptuelle :**
- L'information mutuelle est correctement définie pour le modèle aléatoire M et une issue Y tirée selon sa distribution prédictive. Pour deux modèles équiprobables, elle est la divergence de Jensen–Shannon des deux distributions prédictives.
- La décomposition bayésienne entre entropie prédictive, entropie conditionnelle moyenne et information mutuelle est correcte lorsque l'espérance est prise sous la distribution a posteriori des paramètres. Hüllermeier & Waegeman (2021), équations (19)–(21), est une source directement pertinente ; leur discussion invite à ne pas traiter la distinction aléatoire/épistémique comme indépendante du cadre de modélisation.
- La fréquence de 50 % dans l'exemple de calibration est une fréquence empirique sur 100 observations, non une fréquence de population connue sans incertitude. Formulation à privilégier : « dans cet échantillon, la fréquence observée est de 50 % ; si ce groupe est représentatif et suffisamment documenté, cet écart constitue un signal de mauvaise calibration ».
- Les scores Brier/log-loss et leur comparaison à la référence 0,5 sont corrects pour cet échantillon ; ils ne démontrent pas une supériorité générale.
- Ajouter des références contextuelles dans le texte : Shannon pour l'entropie, Cover & Thomas pour l'information mutuelle, Hüllermeier & Waegeman pour la décomposition, Gneiting & Raftery pour les scores propres.

**Décision :** fond mathématique vérifié ; fond conceptuel globalement cohérent. Nuancer l'exemple empirique de calibration et expliciter le lien à Jensen–Shannon avant validation. J05 reste `draft`, hors route publique. Relecture novice, localisateurs bibliographiques, durée réelle, inspection navigateur et accessibilité restent à effectuer.

### J07 — Multicolinéarité et stabilité des coefficients

Le jeu synthétique de huit observations du squelette a été reproduit par moindres carrés avec constante.

| δ | Corrélation | β₀ | β₁ | β₂ | RSS |
|---:|---:|---:|---:|---:|---:|
| 0,05 | 0,9999884002 | 0,012681 | 9,344203 | −4,347826 | 0,13007246 |
| 0,005 | 0,9999998839 | 0,012681 | 48,474638 | −43,478261 | 0,13007246 |

Les valeurs du squelette sont correctes à l'arrondi annoncé. Les prédictions ajustées sont identiques à la précision numérique de la reproduction ; la somme β₁+β₂ reste proche de 5 (4,996377 puis 4,999638), tandis que les coefficients individuels augmentent fortement en valeur absolue. Le nombre de condition de la matrice de conception augmente d'environ 766 à 7 653.

**Précisions recommandées :**
1. Ajouter β₀ au tableau ou préciser explicitement qu'il est stable et omis.
2. Fournir un script ou les données avec un protocole de calcul reproductible.
3. Distinguer stabilité numérique sur ces huit observations et performance hors échantillon : l'expérience ne démontre pas à elle seule une bonne généralisation.
4. Relier les références à des affirmations/localisateurs précis sur rang, conditionnement et colinéarité.

**Décision :** exemple numérique reproduit et cohérent ; mécanisme démonstratif pertinent. Le squelette peut passer à une rédaction contrôlée après ajout de la trace reproductible et vérification des références. Il ne constitue pas un article prêt à publier.

### J08 — Vraisemblance et test binomial exact

Sous le modèle binomial `X ~ Bin(n, 0,5)`, avec alternative bilatérale, les valeurs ont été recalculées indépendamment :

| Observations | Estimation MV | L(p̂)/L(0,5) | p-value exacte bilatérale |
|---|---:|---:|---:|
| 7/10 | 0,7 | 2,2769317 | 0,34375 |
| 70/100 | 0,7 | 3 745,4155 | 0,0000785014 |

Les calculs sont corrects selon la convention de probabilité ordonnée (somme des probabilités sous H₀ dont la masse est inférieure ou égale à celle du résultat observé). Pour cette loi binomiale symétrique sous p=0,5, cela coïncide avec le double de la queue la plus extrême.

**Point de terminologie à corriger :** le squelette définit R=L(p̂)/L(0,5), rapport de la vraisemblance maximisée à celle sous H₀. La statistique usuelle du test du rapport de vraisemblance est souvent définie dans le sens inverse, Λ=L(0,5)/L(p̂)≤1. Nommer explicitement R comme rapport maximisée/nulle, ou écrire R=1/Λ. Ne pas l'assimiler à un facteur de Bayes ni à une probabilité que l'alternative soit vraie.

La convention bilatérale doit être explicitée avant les valeurs. Maintenir les distinctions entre estimateur, vraisemblance, p-value, probabilité bayésienne du paramètre et décision pratique.

**Décision :** calculs contrôlés et corrects ; corriger la terminologie du rapport et documenter la convention du test bilatéral avant rédaction finale. J08 reste un squelette.

### Références de contrôle J05

- Shannon, C. E. (1948), « A Mathematical Theory of Communication », *Bell System Technical Journal*, 27(3), 379–423 et 27(4), 623–656. https://doi.org/10.1002/j.1538-7305.1948.tb01338.x
- Cover, T. M. & Thomas, J. A., *Elements of Information Theory*, 2e éd., Wiley (2006).
- Hüllermeier, E. & Waegeman, W. (2021), « Aleatoric and epistemic uncertainty in machine learning: an introduction to concepts and methods », *Machine Learning*, 110, 457–506. https://doi.org/10.1007/s10994-021-05946-3
- Gneiting, T. & Raftery, A. E. (2007), « Strictly Proper Scoring Rules, Prediction, and Estimation », *Journal of the American Statistical Association*, 102(477), 359–378. https://doi.org/10.1198/016214506000001437

### Références de contrôle J07–J08

Les références des squelettes J07 et J08 restent à vérifier avec édition, chapitre/section et localisateur précis avant rédaction. Les chiffres ci-dessus proviennent de recalculs indépendants des données et formules consignées dans les squelettes, non d'une reprise d'une source secondaire.


---

## Revue causale et bibliographique indépendante — J06 (30 novembre 2026)

### Périmètre

Relecture du squelette `editorial/calendar-2026/skeletons/jour-06.md` et de la portée de l'issue #158. Les calculs de taux et de standardisation avaient déjà été vérifiés dans la PR #212 ; cette passe contrôle les graphes causaux, les hypothèses, les formulations et les sources. Elle ne constitue pas une rédaction d'article ni une validation de publication.

### Résultats de la revue causale

**1. Inversion de Simpson et choix des poids**

L'exemple construit est arithmétiquement cohérent :
- faible risque : A = 9/10 = 90 %, B = 80/100 = 80 % ;
- haut risque : A = 1/100 = 1 %, B = 0/10 = 0 % ;
- marginal : A = 10/110 = 9,09 %, B = 80/110 = 72,73 % ;
- standardisation avec poids égaux (50 % / 50 %) : A = 45,5 %, B = 40 %.

Les poids marginaux sont différents entre les traitements. La standardisation applique un même vecteur de poids aux risques conditionnels. **Le 50/50 est une population de référence choisie pour l'illustration, pas un poids universellement correct.** Dans un article appliqué, le choix des poids doit correspondre à la population cible et à l'estimand annoncé. Il faut nommer cette cible avant d'interpréter le contraste standardisé.

L'exemple comporte bien des observations dans chaque combinaison traitement × strate, mais certaines cellules sont petites. La positivité structurelle est représentée ; cela ne garantit ni une précision statistique suffisante ni l'absence de confusion résiduelle.

**2. DAG de confusion**

Le graphe `Z → X`, `Z → Y`, `X → Y` représente correctement un niveau de risque pré-traitement qui influence à la fois l'affectation du traitement et le pronostic. Ajuster sur Z ferme le chemin arrière `X ← Z → Y`. Pour interpréter le contraste standardisé comme un effet causal, le texte doit poser explicitement :
- échangeabilité conditionnelle : absence de confusion non mesurée après conditionnement sur Z ;
- positivité : chaque traitement a une probabilité non nulle dans chaque strate pertinente de la population cible ;
- cohérence : les résultats potentiels correspondent aux interventions suffisamment bien définies et au traitement effectivement reçu ;
- ordre temporel et mesure : Z est mesuré avant le traitement et représente correctement le niveau de risque.

La standardisation descriptive calcule une moyenne pondérée de résultats conditionnels observés. Son identification comme moyenne de résultats potentiels exige ces hypothèses ; la formule seule ne les démontre pas.

**3. Médiateur et collider**

Les deux contre-exemples ajoutés dans le squelette sont conceptuellement corrects :
- pour `X → M → Y`, ajuster sur M bloque une partie du chemin causal et change l'estimand si l'objectif est l'effet total ;
- pour `X → C ← Y`, conditionner sur le collider C peut ouvrir une association non causale entre X et Y.

Dans l'exemple binaire proposé, X et Y indépendantes et équiprobables, avec `C = 1` si `X = 1` ou `Y = 1` :
- dans la population, `P(Y=1|X=1)=P(Y=1|X=0)=0,5` ;
- parmi les individus avec C=1, `P(Y=1|X=1,C=1)=0,5` et `P(Y=1|X=0,C=1)=1`.

Le calcul montre bien une association négative induite par le conditionnement. En revanche, la présence de ces deux graphes risque d'élargir J06 au-delà de son noyau. Recommandation éditoriale : garder un encadré bref « stratifier n'est pas toujours ajuster correctement », limiter chaque graphe à une figure et une conséquence, et ne pas développer un catalogue des biais. Si la durée excède 20 minutes, déplacer les contre-exemples médiateur/collider vers un approfondissement plutôt que supprimer leurs distinctions.

**4. Nuance conceptuelle à préserver**

Le paradoxe de Simpson est un phénomène d'agrégation et de pondération ; il n'est pas en lui-même un diagnostic de confusion ni une preuve que les taux conditionnels représentent les effets causaux. L'inversion peut dépendre de l'hétérogénéité des effets et des poids de population. Dans l'exemple du calendrier, Z est intentionnellement posé comme confondeur dans un DAG explicatif ; ne pas généraliser cette structure à toute inversion de Simpson.

### Références vérifiées et localisateurs

- Simpson, E. H. (1951), « The Interpretation of Interaction in Contingency Tables », *Journal of the Royal Statistical Society: Series B*, 13(2), 238–241, DOI : https://doi.org/10.1111/j.2517-6161.1951.tb00088.x. Le titre et la référence sont confirmés par la notice de l'éditeur. À utiliser comme source historique sur l'interprétation des tableaux de contingence, sans prétendre que l'article est un traité moderne d'identification causale.
- Hernán, M. A. & Robins, J. M., *Causal Inference: What If*, version PDF 2 janvier 2024 : chapitre 2, section 2.4 « Inverse probability weighting » et Technical Point 2.3 pour l'équivalence entre standardisation et pondération, échangeabilité conditionnelle, positivité et cohérence ; chapitre 6 « Graphical representation of causal effects », sections 6.1–6.5 (diagrammes, indépendance conditionnelle, positivité/cohérence et classification des biais) ; chapitre 7 « Confounding », sections 7.1–7.3. Les numéros de page varient selon les versions PDF ; conserver les numéros de chapitre/section comme localisateurs stables et préciser la version consultée.
- La table des matières de la version 2025 de *What If* confirme le chapitre 6 à partir de la page 75, le chapitre 7 à partir de la page 91 et le chapitre 13 « Standardization and the parametric g-formula » à partir de la page 175. Ne pas mélanger ces pages avec la pagination de la version 2024.

### Modifications éditoriales requises avant rédaction

1. Définir explicitement la population cible correspondant aux poids 50/50 et distinguer cette standardisation illustrative de la distribution marginale observée.
2. Ajouter la phrase « l'exemple est construit ; les différences de taux ne constituent pas une estimation empirique d'efficacité » au voisinage du premier tableau.
3. Énoncer les quatre conditions d'interprétation causale (échangeabilité conditionnelle, positivité, cohérence, mesure pré-traitement) sans suggérer qu'elles sont vérifiées par les seuls tableaux.
4. Préciser que la positivité des cellules observées n'assure pas la précision statistique, surtout avec des effectifs 10 et 0.
5. Conserver médiateur et collider en format bref, ou déplacer leur développement si la durée réelle dépasse la cible.
6. Citer Simpson (1951) pour le contexte historique et Hernán & Robins pour l'identification causale, avec version/localisateurs distincts.

### Décision

**Calculs déjà contrôlés ; raisonnement causal du squelette globalement correct sous les hypothèses explicitées.** Deux risques éditoriaux restent à traiter : le caractère arbitraire du poids 50/50 doit être relié à une population cible, et le périmètre médiateur/collider doit rester proportionné à l'objectif J06. La référence Simpson (1951) et les sections pertinentes de *What If* sont identifiées ; la pagination doit être rattachée à une version précise.

L'issue #158 reste ouverte. J06 reste un squelette : rédaction autonome, durée réelle, revue novice, figures accessibles, build et inspection desktop/mobile restent à effectuer.


---

## Réconciliation du suivi opérationnel — 2 décembre 2026

Cette note met à jour les renvois opérationnels sans réécrire les décisions scientifiques et éditoriales datées du 26 au 30 novembre. Les issues sont les suivis actifs ; ce rapport reste la trace consolidée des arbitrages et des preuves.

### J01 — distinguer la revue de fond et la revue du rendu

La source de référence est `calendar/days/jour-01.qmd`. L'ancien chemin de brouillon `editorial/drafts/calendar-2026/jour-01-limits-of-data.qmd` ne doit plus être utilisé comme cible de revue ou de correction.

- [#286](https://github.com/JM-Brun/knowledge-stories/issues/286) porte la validation scientifique et pédagogique du nouveau contenu courant `calendar/days/jour-01.qmd`. Les contrôles de contenu, la revue novice et la cohérence article/atelier sont documentés comme réalisés au niveau des sources ; inspection navigateur, liens rendus et décision humaine restent ouverts.
- [#228](https://github.com/JM-Brun/knowledge-stories/issues/228) porte exclusivement le HTML effectivement rendu, les viewports desktop/mobile, le clavier et les technologies d'assistance. Les vérifications statiques du QMD et les assertions CI ne valent pas inspection navigateur.
- [#153](https://github.com/JM-Brun/knowledge-stories/issues/153) concerne l'ancienne version « Le modèle voit-il le bâtiment ou le capteur ? ». Elle est historique ; ne pas y reporter de nouvelles corrections du jour 1 courant. La garder ouverte jusqu'à clôture des suivis #286 et #228 pour préserver la traçabilité.

### J02–J05 — validations individuelles

Les issues [#154](https://github.com/JM-Brun/knowledge-stories/issues/154), [#155](https://github.com/JM-Brun/knowledge-stories/issues/155), [#156](https://github.com/JM-Brun/knowledge-stories/issues/156) et [#157](https://github.com/JM-Brun/knowledge-stories/issues/157) restent les propriétaires des validations individuelles. Les PR fusionnées et les recalculs consignés dans ces issues ne valent pas validation finale : sources/localisateurs, rendu, accessibilité, durée réelle et décision humaine restent à contrôler selon chaque page.

### J06–J10 — dossiers de conception et validations

- [#158](https://github.com/JM-Brun/knowledge-stories/issues/158) reste le suivi de J06. Les calculs de taux et de standardisation sont vérifiés ; la définition de la population cible pour les poids 50/50, les hypothèses causales, les références/localisateurs, la rédaction et le rendu restent à finaliser.
- [#160](https://github.com/JM-Brun/knowledge-stories/issues/160), [#161](https://github.com/JM-Brun/knowledge-stories/issues/161) et [#162](https://github.com/JM-Brun/knowledge-stories/issues/162) portent les validations de J08–J10. Les vérifications numériques déjà consignées ne remplacent pas la vérification des sources, la rédaction autonome, le rendu et la décision humaine.
- [#159](https://github.com/JM-Brun/knowledge-stories/issues/159) est le suivi individuel de J07. Les calculs de colinéarité sont déjà reproduits ; références/localisateurs, rédaction autonome, figure accessible, rendu et validation humaine restent à effectuer. Ne pas ouvrir une issue supplémentaire pour recopier le résultat numérique déjà contrôlé.

### Manifestes et contrôles transversaux

- [#145](https://github.com/JM-Brun/knowledge-stories/issues/145) : l'implémentation du manifeste canonique du calendrier est terminée par les PR #275–277 ; seul le contrôle de l'interface publiée (FR/EN, destinations, clavier et lecteur d'écran) reste ouvert. Aucun nouveau générateur ou workflow n'est demandé.
- [#271](https://github.com/JM-Brun/knowledge-stories/issues/271) : manifeste local des capacités de vérification du dépôt ; il est distinct du manifeste éditorial des 24 journées et ne doit pas être fusionné avec #145.

### Statut des documents de revue

- Le présent audit est le dossier de décision transversal du calendrier ; les mises à jour successives et les preuves quantitatives restent ici avec leur date et leur périmètre.
- `calendar-days-01-05.md` est une photographie au 24 novembre. Ses constats sur les cinq premiers jours doivent être comparés au présent audit et aux issues #154–157 avant tout archivage ; ne pas le maintenir comme deuxième checklist active.
- `calendar-2026-article-quality-review-2026-11-25.md` est un diagnostic antérieur ; conserver ses critères non repris comme provenance, mais ne pas créer de tâches à partir de ses cases ouvertes sans comparaison avec les articles et issues actuels.

**Règle de pilotage :** une seule issue propriétaire par contrôle opérationnel ; les audits gardent les preuves, hypothèses, limites et décisions datées. Ne pas recopier des checklists entières dans ce rapport ni créer des workflows CI par journée.


## Réévaluation éditoriale des dossiers courants — 4 décembre 2026

### Périmètre et méthode

Cette mise à jour réconcilie les décisions antérieures avec l'état réellement présent dans le dépôt au 4 décembre 2026. Elle ne crée pas un second audit concurrent.

- La source de statut est `calendar/data/calendar-2026.json` : J01–J05 sont publiées ; J06–J24 sont au statut `outline` et renvoient vers leurs squelettes.
- Les dossiers examinés sont `editorial/calendar-2026/skeletons/jour-06.md` à `jour-24.md`.
- Les audits individuels et contrôles déjà consignés pour J01–J08 restent la provenance des vérifications antérieures. Cette passe ne les transforme pas en validations définitives.
- Une intention éditoriale, même bien construite, n'est pas une preuve de qualité d'article. Pour J06–J24, les verdicts ci-dessous évaluent le potentiel et le cadrage du squelette, pas un texte final, son rendu ou sa validation scientifique.
- Les critères appliqués sont ceux de la charte : valeur conceptuelle, force narrative, transfert réel vers la Data Science, exactitude des hypothèses, contribution distinctive et frontières avec les autres journées.

### Conclusion actualisée

Le calendrier n'a pas besoin d'un remplacement massif de sujets. La plupart des thèmes sont pertinents et certains dossiers ont déjà une vraie question scientifique. Le problème principal est l'inégalité de maturité et, pour quelques journées, le risque de rester au niveau d'une présentation de méthode.

La référence J01 ne doit pas être imitée par une accroche artificiellement philosophique. Ce qui doit être reproduit est son exigence : partir d'une question concrète, rendre visible une limite ou une tension réelle, construire la démonstration qui la révèle, puis donner au lecteur une compréhension réutilisable.

La précédente réponse conversationnelle a classé certains sujets trop rapidement à partir des titres. Cette mise à jour corrige ce biais : J10, J14 et J19 ont des dispositifs plus solides que ne le laissait entendre une lecture des seuls titres ; J13 présente en revanche une incohérence précise entre son titre et son contenu.

### Évaluation des journées J06–J24

L'échelle est qualitative : **fort** signifie que la question et le mécanisme peuvent porter une enquête autonome ; **solide sous condition** signifie que le sujet est pertinent mais que sa contribution doit être rendue visible ; **à recadrer** signifie qu'un écart de promesse, un chevauchement ou une faiblesse de dispositif doit être résolu avant rédaction.

| Jour | Contribution intellectuelle attendue | Diagnostic du dossier courant | Décision |
|---|---|---|---|
| J06 | Une inversion sous agrégation révèle le rôle des poids et oblige à distinguer comparaison descriptive et effet causal. | Dossier précis : tableau de contingence, standardisation et DAG. Bonne profondeur. Le paradoxe de Simpson ne prouve pas à lui seul la confusion ; les hypothèses d'identification doivent rester explicites. | **Conserver.** Maintenir le cadrage causal soigneux déjà établi ; limiter médiateur et collider à ce qui sert la question. |
| J07 | Les prédictions peuvent être stables alors que l'attribution des coefficients ne l'est pas. | Très bonne tension entre ajustement prédictif et identifiabilité des paramètres ; expérience de colinéarité parfaite puis quasi-colinéarité. | **Conserver.** Faire de la distinction « prédire / attribuer / expliquer » la synthèse, sans glisser vers une interprétation causale. |
| J08 | Une estimation ponctuelle ne constitue pas à elle seule une preuve contre une hypothèse. | Bonne transformation d'un exercice élémentaire en raisonnement sur vraisemblance, taille d'échantillon et test binomial. Les conventions du test bilatéral et la distinction p-value / probabilité du paramètre doivent être irréprochables. | **Conserver.** Réutiliser les contrôles numériques antérieurs ; stabiliser terminologie et convention avant rédaction. |
| J09 | La perte choisie détermine la quantité statistique ciblée par le modèle. | Sujet conceptuellement fort : moyenne, médiane et quantile conditionnels. L'exemple asymétrique permet une découverte calculable. Risque de juxtaposer pertes, risques et coûts sans expliquer leurs niveaux respectifs. | **Conserver.** Faire dériver les minimisateurs ; séparer risque empirique, risque populationnel, métrique de compte rendu et décision métier. |
| J10 | La géométrie de l'objectif impose des contraintes différentes selon les directions. | Démonstration progressive 1D puis quadratique anisotrope, valeurs propres et condition de stabilité. Transfert concret vers mise à l'échelle et préconditionnement. | **Conserver.** La hauteur vient de la géométrie et du conditionnement, pas d'une analogie de vallée seule. Encadrer les garanties au cas quadratique et aux hypothèses annoncées. |
| J11 | Une erreur d'entraînement plus grande peut produire une meilleure généralisation. | Bonne question et expérience possible en faisant varier la pénalité. Le dossier reste assez générique sur la contribution et le transfert. | **Conserver sous condition.** Montrer concrètement ce que la contrainte empêche ; distinguer régularisation, sélection d'hyperparamètre et validation. |
| J12 | Le réentraînement sur des échantillons différents révèle la variabilité d'un modèle. | Question mieux ciblée que le titre : comparer des distributions de prédictions issues de rééchantillonnages. Le titre peut faire croire qu'on oppose stabilité et précision de manière universelle. | **Conserver, préciser le titre.** Préférer une formulation centrée sur la variabilité des prédictions ou la sensibilité aux données. Distinguer stabilité, biais, variance, précision et robustesse hors distribution. |
| J13 | Un arbre choisit localement une question de séparation selon un critère d'impureté. | Le contenu traite de CART, du gain de Gini et du caractère glouton du split. Le titre « Apprendre en posant des questions » peut évoquer l'apprentissage actif ou l'interrogation d'un oracle, ce qui n'est pas le sujet. | **Recadrer le titre avant rédaction.** Proposition : « Comment un arbre choisit-il sa première question ? ». Garder le piège du choix local non optimal globalement et la distinction importance de variable / causalité. |
| J14 | Le boosting construit une fonction additive par corrections successives, et non par vote d'arbres indépendants. | Bonne progression baseline → résidus → apprenant correcteur → mise à jour. La généralisation de l'interprétation par résidus est dangereuse : elle dépend de la perte ; pour une perte générale, parler de pseudo-résidus / gradient négatif. | **Conserver.** Construire une itération numérique complète et expliciter le cas de perte quadratique avant de généraliser. |
| J15 | Une évaluation n'a de sens qu'au regard de la population et du scénario de prédiction visés. | Bonne question méthodologique, avec choix de l'unité indépendante et du protocole. | **Conserver.** Organiser l'article autour de la cible de généralisation, pas d'un catalogue de splits. Préserver la frontière avec J23 (chronologie) et J16 (fuite). |
| J16 | Un score excellent peut provenir d'une information indisponible au moment de la prédiction. | Très bon dispositif narratif et audit de pipeline. La fuite est présentée comme un défaut de protocole, pas seulement une erreur de code. | **Conserver.** Faire reconstituer la chronologie de disponibilité de chaque variable ; ne pas réduire l'article à une checklist de fuites. |
| J17 | Une métrique peut être excellente tout en étant inutile pour la tâche réelle. | Exemple de classe à 99 % et baseline majoritaire efficace. Le dossier relie métriques, prévalence, seuil et coûts. | **Conserver.** Garder le centre sur l'évaluation de classification et la métrique ; renvoyer le calcul de décision optimale à J24. |
| J18 | Une probabilité annoncée à 80 % doit correspondre à une fréquence observée proche de 80 % dans les conditions considérées. | Bonne distinction classement / calibration, avec pièges de calibration globale et par sous-groupe. Le diagramme de fiabilité peut donner une illusion de précision si l'incertitude des bins est ignorée. | **Conserver.** Montrer effectifs et incertitude par bin ; préciser que calibration parfaite ne garantit ni discrimination ni utilité décisionnelle. |
| J19 | Une différence mesurée entre modèles doit être rapportée à son incertitude et à son intérêt pratique. | Le plan apparié observation par observation est pertinent et évite de traiter les scores comme indépendants. Le sujet est plus riche qu'un simple cours sur les intervalles. | **Conserver.** Définir l'unité statistique et le protocole de rééchantillonnage ; séparer significativité, taille d'effet et seuil d'intérêt pratique. |
| J20 | Une amélioration observée après plusieurs changements ne permet pas d'attribuer le gain à l'un d'eux. | Très bon sujet sur la conception expérimentale et l'attribution. Le dossier reconnaît les interactions et les limites des ablations. | **Conserver en priorité.** Construire un exemple où l'ablation naïve donne une conclusion trompeuse ; distinguer effet isolé, interaction, stochasticité et budget expérimental. |
| J21 | Une projection conserve ce qu'un critère privilégie, pas nécessairement ce qui est utile à une tâche. | Bonne porte d'entrée vers ACP, géométrie et perte d'information. La tension dépasse la technique si l'on montre qu'une forte variance expliquée ne garantit pas la pertinence prédictive. | **Conserver.** Faire de la question « quelle structure et pour quel usage ? » le fil directeur ; préciser les limites linéaires et dépendantes de l'échelle de l'ACP. |
| J22 | Un algorithme peut produire des groupes sans que ceux-ci correspondent à des catégories naturelles. | Le dossier identifie correctement la dépendance à la représentation, à la distance et à l'initialisation, ainsi que l'absence de garantie d'une structure naturelle. | **Conserver en transformant l'angle.** Ne pas faire un tutoriel k-means. Faire varier représentation / échelle / distance et montrer que les groupes obtenus sont conditionnels aux choix de modélisation. |
| J23 | Une prévision doit être évaluée avec les seules informations disponibles à son origine temporelle. | Le dossier est nuancé : un split aléatoire n'est pas universellement invalide ; il peut être inadapté à une cible de prévision à origine croissante. Bonne attention aux baselines et horizons. | **Conserver.** Centrer sur l'information disponible à la date de prévision et la cible d'évaluation ; distinguer dérive, dépendance, saisonnalité et fuite temporelle. |
| J24 | Une bonne estimation probabiliste ne détermine pas seule l'action à entreprendre. | Très bonne conclusion conceptuelle : coûts attendus, seuils et contraintes. Le dossier peut faire le lien entre probabilité et décision sans confondre calibration et utilité. | **Conserver en priorité.** Construire un cas chiffré et une analyse de sensibilité ; traiter les contraintes de capacité comme une vraie contrainte d'allocation, pas comme un simple changement de seuil. |

### Incohérences et frontières à résoudre

#### J13 — titre et contenu ne désignent pas la même idée

Le titre actuel peut être compris comme de l'apprentissage actif : un système choisit quelles observations faire annoter ou quelles questions poser. Or le squelette explique la sélection gloutonne d'un split dans un arbre de décision. Ce n'est pas une nuance de formulation, mais une ambiguïté sur le sujet enseigné.

Décision recommandée : conserver le contenu CART et modifier le titre en « Comment un arbre choisit-il sa première question ? » (ou équivalent). Si l'intention était réellement l'apprentissage actif, il faudrait alors un autre dossier, un autre exemple et un autre objectif pédagogique ; ne pas mélanger les deux.

#### J11 / J12 — complexité contrainte versus variabilité d'échantillonnage

Les deux journées peuvent être complémentaires :
- J11 : comment une contrainte explicite sur le modèle modifie l'ajustement et la généralisation ;
- J12 : comment les estimations ou prédictions changent lorsque l'échantillon d'entraînement change.

Ne pas traiter deux fois le compromis biais-variance. J11 doit expliquer la pénalisation ; J12 la distribution des résultats sous rééchantillonnage. La stabilité n'est pas synonyme de justesse.

#### J15 / J16 / J23 — validité de l'évaluation

- J15 définit la cible de généralisation et l'unité indépendante (nouveaux individus, groupes, sites ou périodes).
- J16 montre une violation de disponibilité de l'information dans le pipeline (fuite).
- J23 traite le scénario temporel où l'information doit être disponible à une origine de prévision donnée.

Ces trois journées ne doivent pas devenir trois variantes de « ne pas faire de split aléatoire ». Chacune répond à une question distincte.

#### J17 / J18 / J19 / J24 — quatre niveaux de jugement

- J17 : qualité d'un classement / d'une classification selon la métrique et le seuil ;
- J18 : fiabilité des probabilités annoncées ;
- J19 : incertitude sur une différence de performance ;
- J24 : conséquences d'une action fondée sur une probabilité et une fonction de coût.

Cette séparation constitue une progression intellectuelle forte, même si les journées restent autonomes.

#### J03 / J07 / J21 — information et représentation

- J03 : plusieurs structures de données peuvent partager des résumés statistiques et une droite ajustée ;
- J07 : plusieurs paramètres peuvent être difficilement distinguables dans un modèle donné ;
- J21 : une projection optimise un critère de conservation de variance.

Ne pas employer « perte d'information » comme une formule générique : préciser ce qui est perdu, par quelle transformation, et au regard de quelle tâche.

### Arbitrages éditoriaux transversaux

1. **Ne pas réécrire tous les titres.** Les titres actuels de J06–J12 et J14–J24 sont globalement compréhensibles. La correction urgente est J13 ; J12 mérite une formulation moins ambiguë.
2. **Ne pas augmenter artificiellement la profondeur.** Un sujet mathématique comme J10 peut être une excellente enquête sans être transformé en essai philosophique. La prise de hauteur doit émerger du mécanisme démontré.
3. **Ne pas confondre une expérience de pensée et une preuve empirique.** Les données synthétiques doivent être identifiées comme telles ; les résultats calculés doivent être reproductibles ; les interprétations causales exigent leurs hypothèses.
4. **Réserver les ateliers aux exercices.** Les articles du calendrier doivent garder leur progression narrative autonome ; les questions d'entraînement et corrections détaillées restent dans les espaces de pratique.
5. **Ne pas présenter les squelettes comme des contenus prêts.** Les champs génériques encore présents (sources à vérifier, résultats à calculer, contribution à préciser) sont des tâches de préparation, pas des éléments à publier.
6. **Ne pas ouvrir une nouvelle issue pour chaque remarque.** Les validations individuelles déjà propriétaires restent la voie de suivi ; cette mise à jour sert à arbitrer la cohérence éditoriale transversale.

### Ordre de travail révisé

1. **J13 — corriger l'incohérence titre / sujet** avant tout développement.
2. **J11 / J12 — verrouiller les frontières** avant rédaction afin d'éviter une répétition du compromis biais-variance.
3. **J15 / J16 / J23 — formaliser les trois scénarios distincts** dans les introductions et expériences.
4. **J17 / J18 / J19 / J24 — préserver les quatre niveaux de jugement** dans les conclusions et renvois.
5. **J09 / J10 / J14 / J20 / J21 / J22 — passer de la promesse à une expérience chiffrée ou une démonstration vérifiable**, en conservant les limites propres à chaque méthode.
6. **J06 / J07 / J08 — réutiliser les contrôles déjà consignés**, ne pas recommencer les vérifications numériques sans raison.

### État et limites au 4 décembre

- J01–J05 : publiées selon le manifeste de calendrier ; leurs audits individuels et issues de validation restent la référence pour les travaux résiduels.
- J06–J24 : squelettes au statut `outline`, pas d'articles publiés ; l'évaluation porte sur le cadrage disponible.
- Cette mise à jour n'atteste pas une revue ligne à ligne des sources bibliographiques de chaque dossier, ni une validation des démonstrations non encore exécutées.
- Aucun changement n'est apporté aux pages publiques ou aux squelettes dans cette passe : elle actualise les décisions et évite une réécriture prématurée.


---

## Suivi opérationnel recentré — J01 à J10 (4 décembre 2026)

### Portée de cette mise à jour

À la demande de l'auteur, le travail éditorial actif est limité aux **dix premières journées**. Les évaluations J11–J24 ci-dessus sont conservées comme historique documentaire, mais ne constituent plus une file de travail active. Aucune modification, nouvelle issue ou rédaction ne doit être engagée sur J11–J24 dans cette phase.

Cette section devient le point de pilotage courant pour J01–J10. Les issues individuelles existantes restent propriétaires des validations propres à chaque journée ; le présent audit conserve la synthèse, les frontières éditoriales et les décisions transversales. Ne pas dupliquer leurs checklists.

### 1. Progression éditoriale à préserver

Les dix journées forment quatre mouvements, plutôt qu'une simple succession de notions :

1. **Produire les données — J01–J02.** J01 examine ce que le processus de mesure, de représentation et de transformation rend visible ou invisible. J02 examine quelles unités entrent dans l'échantillon et quelle population les observations permettent réellement de représenter.
2. **Comprendre l'information — J03–J05.** J03 montre que des résumés et une droite similaires peuvent masquer des structures différentes. J04 établit comment la dépendance modifie la variance d'un agrégat. J05 distingue la dispersion d'une prédiction du désaccord entre modèles.
3. **Raisonner sur les modèles et les preuves — J06–J08.** J06 traite l'inversion sous agrégation et les conditions d'une interprétation causale. J07 sépare stabilité des prédictions et stabilité des coefficients. J08 examine ce qu'une observation apporte comme évidence contre une hypothèse.
4. **Construire un apprentissage — J09–J10.** J09 relie la fonction de perte à la quantité statistique ciblée. J10 montre comment la géométrie de l'objectif conditionne la stabilité et la vitesse de l'optimisation.

Cette progression doit rester intelligible sans transformer les renvois en prérequis. Chaque article doit poser sa question, définir les notions indispensables et démontrer sa contribution.

### 2. Frontières conceptuelles vérifiées

| Journées | Question distincte à maintenir | Répétition à éviter |
|---|---|---|
| J01 / J02 | Construction et représentation d'une variable / sélection des unités observées | Réduire les deux à un message général sur les biais des données |
| J03 / J07 | Structures différentes malgré des résumés et ajustements similaires / coordonnées de coefficients fragiles dans une base quasi redondante | Employer indistinctement « mêmes statistiques » et « mêmes coefficients » |
| J03 / J04 | Information perdue par les résumés / dépendance qui change la variance d'une somme | Refaire en J04 le plaidoyer générique pour visualiser les données |
| J04 / J05 | Dépendance entre variables et erreurs / incertitude d'une distribution et désaccord entre modèles | Présenter covariance et information mutuelle comme deux mesures interchangeables |
| J02 / J06 | Sélection et population représentée / inversion après stratification et identification causale | Traiter tout ajustement comme une correction automatique du biais |
| J05 / J08 | Incertitude prédictive et désaccord / évidence des observations contre une hypothèse paramétrique | Confondre entropie, vraisemblance et p-value |
| J08 / J09 | Inférence sur un paramètre / quantité statistique ciblée par la perte | Présenter le minimiseur d'une perte comme une preuve statistique |
| J09 / J10 | Choix de l'objectif / difficulté géométrique de son optimisation | Confondre mauvaise cible statistique et convergence lente |

### 3. État de travail par journée

Les statuts ci-dessous distinguent l'existence d'un article publié, la maturité du dossier, les modifications proposées et la validation effective. « Publié » dans le manifeste ne signifie pas que tous les contrôles éditoriaux, scientifiques et d'accessibilité sont clos.

| Jour | État observé au 4 décembre | Décision et travail restant |
|---|---|---|
| J01 | Page publique actuelle sur les limites des données ; revue de fond et décisions antérieures consignées notamment dans #286 et #228. | Ne pas réécrire par réflexe. Terminer l'inspection du rendu réel, des figures, des liens et de l'accessibilité ; confirmer durée et autonomie. Conserver la distinction entre mesure, proxy et phénomène représenté. |
| J02 | Article public sur échantillonnage et sélection ; issue individuelle #154. | Vérifier une dernière fois population cible, mécanisme de sélection, non-réponse, positivité/support et stabilité des poids ; contrôler l'alignement entre exemple, figures et validation ML. Éviter de refaire un développement causal qui appartient à J06. |
| J03 | Article public sur le quartette d'Anscombe ; issue #155. | Préserver la précision « à l'arrondi près » et la distinction entre statistiques descriptives et géométrie des données. Revoir la densité et la durée annoncée (environ 18–20 min lors de l'audit) sans retirer la démonstration qui fait la valeur du sujet. |
| J04 | Article public sur covariance et agrégation ; issue #156. | Les calculs et conventions principales ont déjà été contrôlés. Restent le rendu réel des figures, l'accessibilité, les liens et la durée ; ne pas engager de réécriture structurelle sans défaut démontré. |
| J05 | Article public selon le manifeste ; issue #157. La version actuelle porte sur entropie prédictive, information mutuelle et désaccord entre modèles. | Conserver la réserve selon laquelle un consensus ne prouve pas une incertitude irréductible. Vérifier rendu, liens, accessibilité et durée ; ne pas déplacer vers J05 le traitement approfondi de la calibration réservé à J18 (hors périmètre actif actuel). |
| J06 | Squelette recentré ; PR #393 fusionnée dans main ; recentrage du dossier J06 intégré. | Rédiger l'article autour de l'inversion de Simpson. Nommer la population cible des poids de standardisation ; expliciter échangeabilité conditionnelle, positivité, cohérence et mesure pré-traitement. Maintenir médiateur/collider en bref, seulement si cela sert la démonstration. |
| J07 | Squelette modifié dans la PR #397 fusionnée dans main ; démonstration d'invariance des prédictions intégrée. Les calculs de l'exemple avaient été reproduits indépendamment. | La synchronisation du titre et du résumé dans le manifeste est proposée dans la PR #399 (ouverte au dernier contrôle) ; restent la vérification du rendu de la carte, les références avec localisateurs précis, un protocole reproductible et la rédaction de l'article autonome. La démonstration de l'égalité des espaces colonnes établit l'invariance OLS pour tout δ non nul dans la construction retenue ; elle ne prouve pas la stabilité hors échantillon. |
| J08 | Squelette précisé dans la PR #395 fusionnée dans main ; clarification du rapport de vraisemblance et de la convention bilatérale intégrée. | Vérifier les références et localisateurs ; maintenir la convention du test bilatéral exact et nommer sans ambiguïté le rapport L(p̂)/L(0,5). Distinguer estimation, vraisemblance, p-value et probabilité du paramètre avant rédaction. |
| J09 | Squelette enrichi dans la PR #396 fusionnée dans main ; conditions de minimisation des trois pertes intégrées. | Vérifier les références et les conditions populationnelles ; conserver les conditions de minimisation quadratique, absolue et quantile avec les conventions explicites. Distinguer perte, risque empirique, risque populationnel, métrique et décision. |
| J10 | Squelette examiné ; démonstration quadratique et bornes de stabilité cohérentes dans le cadre annoncé. | Vérifier une référence d'optimisation et ses localisateurs ; rédiger en gardant la garantie 0 < η < 2/λmax dans son cadre quadratique convexe. L'ajout du pas constant optimal est facultatif, pas un préalable. |

Les PR #393, #395, #396 et #397 ont toutes été fusionnées dans main le 4 décembre. Elles modifient des dossiers éditoriaux, pas des articles publiés. Leur fusion ne vaut pas validation d'un article ni validation CI : aucun build Quarto ou rendu navigateur n'est revendiqué pour ces changements Markdown. La PR #399 synchronise le manifeste J07 ; elle est ouverte en brouillon et n'a pas encore été fusionnée au moment de cette mise à jour.

### 4. Ordre de travail recommandé

1. **Réconcilier J07** : terminer la PR #399 qui synchronise le titre et le résumé français du manifeste avec le squelette ; vérifier ensuite les destinations et le rendu de la carte calendrier. Revoir les références/localisateurs et la reproductibilité de l'expérience.
2. **Terminer la revue des PR éditoriales J06–J09** : examiner chaque diff, éviter les changements additionnels non nécessaires et documenter les validations réellement exécutées. Ne pas fusionner sur la seule base de mergeable.
3. **Rédiger J06–J10 dans l'ordre de la progression** : J06 puis J07, J08, J09 et J10. Pour chaque article, partir de la démonstration centrale, vérifier les sources et les calculs, puis construire le récit autour de ce mécanisme.
4. **Fermer les validations de J01–J05** en s'appuyant sur les issues existantes : rendu réel, figures, liens, clavier/mobile et durée. Commencer par les défauts observables plutôt que par une réécriture de fond.
5. **Effectuer la revue transversale finale J01–J10** : vérifier les transitions entre les quatre blocs, les frontières du tableau ci-dessus, les renvois, l'autonomie de chaque page et l'absence de répétitions.
6. **Ne décider de l'intégration/publication qu'après validation** du contenu, du rendu et de l'accessibilité. Une page déjà marquée published dans le manifeste ne doit pas être considérée comme définitivement validée par ce seul statut.

### 5. Critères de sortie communs

Une journée est prête à intégrer seulement lorsque les preuves suivantes sont disponibles :

- **Exactitude** : définitions, hypothèses, conventions, calculs et interprétations vérifiés ; les résultats synthétiques sont identifiés comme tels.
- **Démonstration** : le lecteur peut suivre un mécanisme complet, pas seulement lire une liste de notions ou une formule.
- **Valeur professionnelle** : le transfert vers l'analyse, la modélisation ou la décision est démontré par une conséquence concrète.
- **Frontières** : la contribution est distincte des journées voisines ; les renvois ne sont pas des prérequis cachés.
- **Pédagogie** : article autonome, transitions utiles, notation définie, durée réelle compatible avec la cible de 7–15 minutes (20 exceptionnellement).
- **Édition** : les exercices et corrections restent dans les ateliers ; le calendrier n'est pas transformé en cahier d'exercices.
- **Rendu et accessibilité** : build contrôlé, MathJax et figures vérifiés dans le HTML, affichage desktop/mobile, navigation clavier et alternatives textuelles examinés.
- **Traçabilité** : références/localisateurs, calculs reproductibles, PR/runs et limites de validation consignés dans l'issue propriétaire et dans cet audit quand cela modifie une décision transversale.

### 6. Hors périmètre explicite

J11–J24 sont gelés pour cette phase. Les constats déjà consignés à leur sujet sont conservés comme contexte historique ; ils ne doivent pas générer de PR, d'issues ou de tâches éditoriales tant que le périmètre J01–J10 n'est pas réévalué. Cette restriction évite de disperser le travail et ne signifie pas que les journées ultérieures sont abandonnées.

### 7. Suivi CI et manifeste J07 — 4 décembre 2026

La PR [#400](https://github.com/JM-Brun/knowledge-stories/pull/400), qui documente le suivi actif J01–J10, est fusionnée. Ses workflows `Quality checks` et `Publish Knowledge Stories and Quarto calendar` ont tous deux conclu avec succès sur le commit contrôlé.

La PR [#399](https://github.com/JM-Brun/knowledge-stories/pull/399) synchronise le titre et le résumé de J07 dans le manifeste canonique. Le premier passage de `Quality checks` a échoué pendant `Unit tests`, et non pendant le build Quarto. Le diagnostic des tests a isolé deux incohérences :
- le manifeste portait le nouveau titre J07, mais les fragments calendrier générés (`fr-doors.qmd` et `en-doors.qmd`) conservaient l'ancien titre ;
- le fragment `fr-list.qmd` devait lui aussi refléter le résumé J07 actualisé.

Les trois fragments concernés ont été réalignés sur le manifeste. La correction est limitée à J07 ; les résumés génériques des autres journées restent inchangés. Le rendu Quarto du passage précédent avait réussi, mais cela ne valide pas les fragments modifiés depuis.

Au dernier contrôle, le nouveau commit de la PR #399 était `38c9934bb9f4012012017589e7a8976bf1d02c24`, la PR était ouverte et déclarée fusionnable par GitHub. Les deux workflows associés étaient encore en attente ; aucun résultat vert ne doit être annoncé avant leur conclusion.

**Travail restant sur J07 :**
1. Attendre et vérifier les conclusions des deux workflows sur le commit ci-dessus ; si un test échoue, diagnostiquer le log exact avant toute nouvelle modification.
2. Confirmer que le test `committed Quarto fragments are generated from the canonical calendar manifest` passe, afin de vérifier la cohérence entre source canonique et artefacts générés.
3. Vérifier le diff final de la PR #399 et son état de fusionnabilité après les checks ; ne pas assimiler `mergeable` à une validation CI.
4. Après intégration, reprendre le travail éditorial J07 : références et localisateurs précis, protocole reproductible, rédaction de l'article autonome, puis contrôle du rendu réel.

**Point de méthode :** lorsqu'un manifeste calendrier change, exécuter `npm run calendar:generate` plutôt que modifier manuellement un seul fragment. Les fragments sont des artefacts dérivés ; le manifeste reste la source canonique. Les contrôles automatisés doivent vérifier cette relation de dérivation.

