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

## Revue scientifique indépendante — J05 (30 novembre 2026)

### Périmètre et méthode

Relecture du brouillon `editorial/drafts/calendar-2026/jour-05-predictive-uncertainty.qmd` et de son blueprint, avec recalcul indépendant des valeurs numériques. Cette revue porte sur le contenu source courant ; elle ne constitue ni une validation du rendu navigateur, ni une validation éditoriale novice, ni une autorisation d'intégration publique.

### Résultats vérifiés

Les calculs sont cohérents avec les formules et conventions annoncées :

| Quantité | Valeur recalculée | Valeur du brouillon |
|---|---:|---:|
| Entropie binaire h(0,5) | 1 bit | 1 bit |
| Entropie binaire h(0,9) | 0,468996 bit | ≈ 0,469 bit |
| Entropie binaire h(0,99) | 0,080793 bit | ≈ 0,081 bit |
| Information mutuelle du cas 0,99 / 0,01 équipondéré | 0,919207 bit | ≈ 0,919 bit |
| Score de Brier moyen (50 % positifs, prédiction 0,9) | 0,41 | 0,41 |
| Log-loss moyenne (mêmes données, logarithme naturel) | 1,203973 nat | ≈ 1,204 |
| Brier de la référence constante 0,5 | 0,25 | 0,25 |
| Log-loss de la référence constante 0,5 | 0,693147 nat | ≈ 0,693 |

Aucune erreur arithmétique n'a été détectée. Les conversions bits/nats sont cohérentes : l'entropie utilise explicitement log₂, tandis que la log-loss utilise ln.

### Vérification conceptuelle et bibliographique

- L'identité `I(Y;M)=H(Y)-H(Y|M)` est correctement appliquée au modèle aléatoire `M` et à une issue `Y` tirée selon sa distribution prédictive. Pour deux modèles équiprobables, elle correspond à la divergence de Jensen–Shannon entre les deux distributions prédictives. Cette précision pourrait être ajoutée pour relier l'exemple à une notion standard.
- La décomposition bayésienne entre entropie prédictive, entropie conditionnelle moyenne et information mutuelle est correcte lorsque l'espérance est prise sous la distribution a posteriori des paramètres. Hüllermeier & Waegeman (2021), notamment les équations (19)–(21), fournissent une source directement pertinente. Leur article insiste également sur le caractère dépendant du cadre de la distinction aléatoire/épistémique.
- La séparation entre entropie, désaccord et calibration est juste. L'accord d'un ensemble ne garantit pas la justesse ; l'information mutuelle dépend de l'ensemble d'hypothèses et de ses poids.
- L'exemple de calibration est arithmétiquement correct, mais la fréquence 0,5 est une fréquence empirique sur 100 observations, pas la fréquence de la population connue sans incertitude. Formulation recommandée : « dans cet échantillon, la fréquence observée est de 50 % ; si ce groupe est représentatif et suffisamment documenté, cet écart constitue un signal de mauvaise calibration ». Cela évite de transformer une observation finie en propriété certaine du processus.
- Les scores de Brier et log-loss sont correctement calculés sur l'échantillon décrit. La comparaison à la référence 0,5 doit rester présentée comme une comparaison empirique sur ce même échantillon, non comme une supériorité générale.
- Le passage « l'entropie répond à la concentration » gagnerait à rappeler qu'il s'agit d'une mesure d'incertitude/distribution, pas d'une distance géométrique ou d'une dispersion au sens de la variance.

### Modifications éditoriales recommandées

1. Ajouter une phrase reliant explicitement l'information mutuelle de l'ensemble fini à la divergence de Jensen–Shannon, en précisant que les poids des modèles déterminent la moyenne.
2. Nuancer la conclusion de l'exemple à 0,9 : distinguer fréquence empirique observée, calibration de population et incertitude d'échantillonnage.
3. Indiquer explicitement que la log-loss est exprimée en nats dans le passage de calcul, comme le fait déjà le blueprint.
4. Ajouter des références contextuelles dans les sections concernées, plutôt que de laisser les références scientifiques uniquement dans « Pour aller plus loin » : Shannon pour l'entropie, Cover & Thomas pour l'information mutuelle, Hüllermeier & Waegeman pour la décomposition et ses limites, Gneiting & Raftery pour les scores propres.
5. Conserver la frontière J05/J18 : J05 explique concentration et désaccord ; J18 doit traiter la calibration et ses diagnostics de façon approfondie.

### Décision

**Fond mathématique : vérifié sur les calculs présentés. Fond conceptuel : globalement cohérent, avec deux précisions éditoriales recommandées avant validation.** Aucun motif de réécriture structurelle n'a été identifié dans cette passe. J05 reste `draft` et hors de la route publique.

Restent indépendamment à effectuer : relecture novice complète, vérification des références et localisateurs, mesure de durée sur le HTML, inspection visuelle desktop/mobile, clavier et technologies d'assistance, puis décision humaine explicite d'intégration.

### Références de contrôle

- Shannon, C. E. (1948), « A Mathematical Theory of Communication », *Bell System Technical Journal*, 27(3), 379–423 et 27(4), 623–656. https://doi.org/10.1002/j.1538-7305.1948.tb01338.x
- Cover, T. M. & Thomas, J. A., *Elements of Information Theory*, 2e éd., Wiley (2006), chapitres sur l'entropie et l'information mutuelle.
- Hüllermeier, E. & Waegeman, W. (2021), « Aleatoric and epistemic uncertainty in machine learning: an introduction to concepts and methods », *Machine Learning*, 110, 457–506. https://doi.org/10.1007/s10994-021-05946-3
- Gneiting, T. & Raftery, A. E. (2007), « Strictly Proper Scoring Rules, Prediction, and Estimation », *Journal of the American Statistical Association*, 102(477), 359–378. https://doi.org/10.1198/016214506000001437
