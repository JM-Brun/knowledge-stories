---
title: "Audit pédagogique détaillé — paradoxe des jumeaux"
date: 2026-11-25
status: editorial-audit
scope: "Sept articles de la série paradoxe-des-jumeaux et l'approfondissement connexe sur l'inertie"
---

# Audit pédagogique détaillé — paradoxe des jumeaux

## Portée et méthode

Lecture du contenu intégral des huit articles MDX concernés, de leurs métadonnées, de la configuration de série, de l'index de relecture, du bandeau de navigation et du composant interactif `TwinsExplorer`.

L'audit est mené du point de vue de trois lecteurs : novice complet, lecteur qui connaît l'anecdote sans maîtriser son explication, et lecteur déjà familier de la relativité restreinte qui attend les hypothèses et les démonstrations. Il distingue ce que le texte affirme, ce qu'il démontre effectivement et ce qu'il demande au lecteur de savoir déjà.

Les durées ci-dessous sont les valeurs déclarées dans les métadonnées, pas des mesures chronométrées sur le site rendu. Les tests visuels, clavier et lecteur d'écran ne sont pas déclarés réalisés.

## 1. Carte pédagogique article par article

| Article | Rôle éditorial réel | Prérequis nécessaires à la compréhension | Résultat à acquérir | Démonstration présente | Exercices / transfert |
|---|---|---|---|---|---|
| `paradoxe-des-jumeaux` (7 min) | Porte d'entrée et carte du dossier | Lire un graphique espace-temps simple ; vitesse = distance / durée ; notions de montre et de référentiel à construire ici | Comprendre le scénario 0,8 c, anticiper 10 ans contre 6 ans et savoir pourquoi le calcul initial ne résout pas encore la réciprocité | Calcul numérique par facteur de Lorentz, mais ni dérivation de Lorentz ni explication complète de la simultanéité | Explorateur de simultanéité ; pas de questions diagnostiques ni de vérification de compréhension intégrées |
| `composition-vitesses-relativite` (7 min) | Préparation recommandée, non obligatoire si Lorentz est déjà connu | Addition des vitesses, dérivation élémentaire, coordonnées ; les postulats de la relativité restreinte et les transformations de Lorentz sont utilisés mais pas établis depuis zéro | Comprendre la limite de l'addition galiléenne et dériver la loi colinéaire de composition relativiste à partir de Lorentz | Dérivation correcte de w = (u+v)/(1+uv/c²) à partir des transformations inverses ; pas de dérivation des transformations elles-mêmes | Exemples train/quai et limite classique ; pas d'exercice de transfert explicite |
| `simultaneite-relativite-restreinte` (9 min) | Premier chapitre essentiel ; pivot explicatif du demi-tour | Référentiel inertiel, événement, coordonnées, synchronisation, vitesse de la lumière ; transformation de Lorentz introduite sans dérivation complète | Distinguer lecture locale, date coordonnée et simultanéité ; expliquer pourquoi la date terrestre attribuée au demi-tour change | Synchronisation d'Einstein décrite ; relation t - ux/c² = constante ; calculs 1,8 et 8,2 ans corrects dans le modèle idéal | Application numérique claire ; pas d'exercice demandant au lecteur de reconstruire le signe ou de prévoir le résultat pour une autre vitesse |
| `asymetrie-paradoxe-jumeaux` (9 min) | Deuxième chapitre essentiel ; explication de la non-symétrie globale | Résultat de la simultanéité ; référentiel inertiel ; accélération propre et accélération de coordonnées | Comprendre pourquoi la réciprocité vaut sur chaque segment inertiel mais ne rend pas les histoires globales équivalentes ; ne pas attribuer l'écart à une « pénalité d'accélération » | Distinction conceptuelle de l'accélération ; changement de référentiel au demi-tour ; expérience miroir ; l'énoncé de maximisation du temps propre est renvoyé à l'article suivant | Expérience miroir utile au transfert ; aucun exercice explicite de diagnostic |
| `temps-propre-paradoxe-jumeaux` (9 min) | Conclusion quantitative du parcours essentiel | Temps propre, ligne d'univers, intervalle de Minkowski et vitesse dans un référentiel ; ces notions ne sont pas toutes formalisées avant la formule | Calculer les durées propres et comprendre que les montres comparent localement des durées le long de trajectoires distinctes | Formule différentielle et intégrale ; calcul 10 ans / 6 ans ; énoncé de maximisation de la ligne inertielle, mais démonstration géométrique seulement intuitive | Expérience miroir ; pas de calcul guidé pour une vitesse variable ni de contrôle de cas limite |
| `signaux-doppler-relativiste` (8 min) | Complément observationnel facultatif | Propagation lumineuse, fréquence, mouvement radial, facteur Doppler ; distinguer émission et réception | Calculer les cadences effectivement reçues et ne pas les confondre avec la simultanéité ou le temps propre | Facteurs Doppler 1/3 et 3 à beta = 0,8 ; comptage des tops cohérent ; signal du demi-tour reçu par Simon à l'an 9 | Comptage explicite des tops ; pas d'exercice de variation de beta ou de convention d'approche/éloignement |
| `trois-voyageurs-deux-planetes` (9 min) | Extension facultative / laboratoire de généralisation | Temps propre par morceaux, événements de rencontre, référentiel inertiel commun | Comparer plusieurs trajectoires et rejeter la règle simpliste « le voyageur est toujours plus jeune » | Scénario défini ; tableau des temps propres et différences algébriques cohérents | Tableau multi-événements et explorateur ; bonne distinction entre comparaison locale et calcul à distance |
| `inertie-referentiels-principe-mach` (12 min) | Approfondissement conceptuel connexe, hors série obligatoire | Accélération propre, référentiels inertiels, relativité générale, notions de géométrie et de philosophie des sciences | Distinguer le calcul conditionnel des âges, l'identification d'un repère inertiel et l'origine de l'inertie | Discussion historique et conceptuelle, argument de transformation commune, contre-exemples et limites du principe de Mach | Questions de transfert conceptuelles ; contenu avancé, à ne pas présenter comme nécessaire à la résolution standard |

## 2. Diagnostic transversal : ce qui manque au lecteur qui part de zéro

### 2.1 Les notions sont utilisées avant d'être construites

L'article d'entrée introduit le facteur de Lorentz et le temps propre avant de les définir conceptuellement. L'article sur la simultanéité utilise directement une transformation de Lorentz ; l'article de composition des vitesses la suppose également. Le dossier n'explique donc pas encore, dans un parcours accessible de bout en bout, comment les postulats de la relativité restreinte conduisent aux transformations de Lorentz.

Le lecteur qui connaît l'anecdote peut suivre les résultats numériques, mais ne peut pas auditer entièrement le fondement de la formule. Le novice doit accepter une boîte noire au moment même où le dossier prétend construire le raisonnement.

**Correction nécessaire :** insérer dans le parcours essentiel, avant l'usage de la transformation de Lorentz, un socle court mais rigoureux : événement et référentiel inertiel ; postulats d'Einstein ; synchronisation opérationnelle ; transformation de Lorentz (dérivation ou dérivation guidée avec hypothèses explicites) ; définition du facteur gamma. La composition des vitesses doit rester une application facultative de ces transformations, pas leur unique justification.

### 2.2 Le temps propre est défini par une formule avant d'être relié à la géométrie

L'article du temps propre donne correctement dτ = dt sqrt(1-v²/c²) dans un référentiel inertiel de Minkowski, puis l'intègre. Il ne définit cependant pas explicitement l'intervalle d'espace-temps et ne montre pas comment la formule découle de l'invariance de cet intervalle. La « ligne d'univers » apparaît dans les tags et les explications sans être construite par un diagramme pédagogique gradué.

**Correction nécessaire :** introduire les événements et la ligne d'univers avant l'intégrale ; partir de l'intervalle invariant ds² = c²dt² - dx² - dy² - dz² avec la convention de signature annoncée ; pour une trajectoire temporelle, poser ds² = c²dτ² ; retrouver la formule différentielle et contrôler les unités. Expliquer que cette expression est valable dans le cadre plat annoncé, et qu'en espace-temps courbe la métrique générale remplace l'expression minkowskienne.

### 2.3 La maximisation du temps propre est affirmée, pas démontrée

L'article sur le temps propre affirme que la ligne inertielle maximise le temps propre entre deux événements temporellement séparés dans l'espace-temps de Minkowski. C'est le résultat central qui transforme le calcul en compréhension géométrique, mais le texte le justifie surtout par le fait que la vitesse de Kara est non nulle dans le référentiel de Simon.

**Correction nécessaire :** ajouter une démonstration au niveau adapté : dans le référentiel de repos de Simon, comparer l'intégrale τ = ∫ sqrt(1-v²/c²) dt à Δt, avec égalité seulement si v=0 presque partout ; préciser le domaine de validité (espace-temps de Minkowski, mêmes événements de départ et d'arrivée, trajectoires temporelles admissibles). Ajouter ensuite une lecture géométrique de l'intervalle, sans suggérer que cette preuve élémentaire remplace une discussion générale des géodésiques en espace-temps courbe.

### 2.4 Le rôle de l'accélération est bien nuancé, mais le lien causal reste à structurer

L'article sur l'asymétrie corrige explicitement l'erreur « l'accélération ralentit le temps ». Il explique que l'accélération propre est mesurable et que Kara change de référentiel inertiel. Il gagnerait à séparer plus nettement trois questions :
1. quelle trajectoire chaque personne suit-elle ?
2. quelle règle de simultanéité Kara utilise-t-elle avant et après le demi-tour ?
3. quelle durée propre chaque trajectoire accumule-t-elle ?

La simultanéité répond à l'apparente contradiction des descriptions réciproques ; la géométrie du temps propre établit quantitativement les lectures finales. L'accélération propre caractérise la manœuvre et l'asymétrie locale, mais n'est pas une « cause additive » du différentiel d'âge.

**Correction nécessaire :** faire de cette séparation le plan explicite de l'article sur l'asymétrie et renvoyer à la démonstration de simultanéité puis à celle du temps propre, sans refaire leurs calculs.

## 3. Vérification scientifique des résultats numériques et des conventions

### 3.1 Scénario principal

Avec v = 0,8 c et une distance aller de 4 années-lumière dans le référentiel terrestre :
- durée coordonnée de chaque segment : 4 / 0,8 = 5 ans ;
- durée totale de Simon : 10 ans ;
- gamma = 1 / sqrt(1 - 0,8²) = 5/3 ;
- durée propre de Kara par segment : 5 / gamma = 3 ans ;
- durée totale de Kara : 6 ans.

Ces valeurs sont cohérentes sous les hypothèses annoncées : espace-temps de Minkowski, station assimilée à un référentiel inertiel, vitesse de croisière constante par morceaux et demi-tour instantané idéalisé.

### 3.2 Simultanéité au demi-tour

Au demi-tour, l'événement de Kara a pour coordonnées terrestres (t,x) = (5 ans, 4 années-lumière). Avec c = 1 année-lumière/an et une convention de Lorentz t' = gamma(t - vx/c²), la simultanéité dans le référentiel d'aller donne t = 5 - 0,8 × 4 = 1,8 an. Dans le référentiel de retour, v = -0,8c donne t = 5 + 0,8 × 4 = 8,2 ans.

La différence 6,4 ans est une différence entre deux événements terrestres attribués comme simultanés au même événement de Kara par deux référentiels différents. Ce n'est pas une discontinuité physique de l'horloge de Simon. Le texte de l'article de simultanéité est correct sur ce point.

**Précision à ajouter :** annoncer explicitement les conventions de signe et d'axes avant les deux substitutions numériques ; écrire la transformation complète une seule fois et préciser pourquoi le référentiel du retour a une vitesse signée négative.

### 3.3 Effet Doppler et réception des tops

Pour beta = 0,8, les facteurs colinéaires sont sqrt((1-beta)/(1+beta)) = 1/3 en éloignement et 3 en rapprochement. Le comptage présenté est cohérent :
- Kara reçoit 1 année de tops terrestres pendant 3 ans de réception à un tiers de cadence, puis 9 années pendant 3 ans à triple cadence : 10 ans de tops terrestres ;
- Simon reçoit 9 ans de tops du vaisseau pendant 9 ans à un tiers de cadence, puis 3 ans pendant 1 an à triple cadence : 6 ans de tops du vaisseau.

**Précision à ajouter :** définir sans ambiguïté « fréquence reçue / fréquence émise », le signe de beta et le point de vue de l'émetteur/récepteur avant les formules. Les périodes de réception ne doivent pas être décrites comme les mêmes intervalles de temps que les périodes d'émission.

### 3.4 Trois voyageurs

Le tableau des temps propres est algébriquement cohérent pour le scénario défini : Simon et Odile accumulent chacun 2T + T/gamma à la rencontre finale ; Kara accumule 3T/gamma. Les rencontres et les comparaisons locales sont bien distinguées. L'article doit rester une extension, car il suppose déjà acquis le calcul du temps propre.

## 4. Architecture pédagogique recommandée

Ne pas réordonner les articles uniquement par leur numéro actuel. Le parcours de lecture proposé est :

1. **Entrée — Le paradoxe des jumeaux** : poser la question, présenter les hypothèses du scénario et annoncer le résultat sans exiger la maîtrise de gamma.
2. **Fondements — Événements, référentiels et transformations de Lorentz** : construire le vocabulaire et les outils manquants depuis les postulats de la relativité restreinte. Ce contenu peut être une section substantielle de l'article sur la simultanéité ou un article de fond dédié, à décider après prototypage.
3. **Essentiel — La relativité de la simultanéité** : synchronisation, transformation de Lorentz, calcul des dates 1,8 et 8,2 ans, absence de saut physique.
4. **Essentiel — L'asymétrie des trajectoires** : réciprocité sur les segments inertiels, changement de référentiel, accélération propre et limites de l'explication par l'accélération seule.
5. **Essentiel — Le temps propre** : intervalle invariant, intégrale, calcul 10 ans / 6 ans et maximisation de la ligne inertielle dans le cadre de Minkowski.
6. **Complément — Signaux lumineux et Doppler** : ce que les voyageurs reçoivent effectivement.
7. **Extension — Trois voyageurs, deux planètes** : transfert à plusieurs lignes d'univers et événements de rencontre.
8. **Approfondissement connexe — Inertie et principe de Mach** : question distincte sur l'identification et l'origine des référentiels inertiels.

La composition des vitesses est une préparation facultative ou une application des transformations de Lorentz. Elle ne doit pas être un prérequis caché du parcours essentiel. Le socle de Lorentz, lui, est indispensable dès lors que le dossier veut justifier les équations et pas seulement les utiliser.

## 5. Problèmes de navigation et de métadonnées constatés

La page d'entrée présente correctement le Doppler après le parcours essentiel. En revanche, les cartes de l'index et le bandeau de navigation trient par `seriesOrder` numérique : l'ordre actuel place le Doppler (ordre 4) avant le temps propre (ordre 5), alors que le Doppler est étiqueté « Complément » et le temps propre « Parcours essentiel ». Le lecteur reçoit donc deux séquences contradictoires.

**Correction immédiate :** réordonner les métadonnées pour que l'ordre affiché soit : entrée (0), composition (1), simultanéité (2), asymétrie (3), temps propre (4), Doppler (5), trois voyageurs (6). Les rôles restent explicitement portés par `getSeriesRoleLabel`.

Autre point : le total de 58 minutes affiché dans la navigation additionne préparation, parcours essentiel, complément et extension. Il est arithmétiquement exact mais ne décrit pas la durée du parcours essentiel. Afficher séparément une durée indicative du parcours essentiel (34 min, entrée comprise selon les valeurs actuelles) et la durée de l'ensemble des contenus (58 min), en signalant que ces durées restent des estimations éditoriales non chronométrées.

## 6. Évaluation des interactions et de l'accessibilité

Le composant `TwinsExplorer` fournit un diagramme SVG, une description accessible, des radios natifs et des états CSS sans JavaScript. C'est une base robuste. L'audit du code ne suffit toutefois pas à établir son accessibilité effective.

Points à vérifier sur le rendu :
- les trois radios sont atteignables et sélectionnables au clavier, avec un focus visible ;
- les états masqués sont correctement exclus de l'arbre d'accessibilité ;
- la légende et le texte de résultat annoncent clairement la date associée à l'état sélectionné ;
- le diagramme reste lisible à 320–375 px et à 200 % de zoom ;
- la description textuelle explique les trois lignes de simultanéité, pas seulement la trajectoire ;
- les couleurs ne sont pas l'unique moyen de distinguer Terre, vaisseau et simultanéité ;
- le rendu conserve une explication intelligible si les styles ou scripts échouent.

Le diagramme actuel est statique et l'interaction change la droite de simultanéité ; il ne montre pas explicitement les référentiels comme des axes transformés. Il faut le présenter comme une coupe de simultanéité dans les coordonnées terrestres, pas comme une visualisation complète des référentiels de Kara.

## 7. Plan de correction

### P0 — Cohérence immédiate
- [ ] Aligner l'ordre numérique de la série avec l'ordre pédagogique affiché : temps propre avant Doppler.
- [ ] Distinguer dans la navigation la durée du parcours essentiel de la durée totale de tous les contenus.
- [ ] Ajouter un repère de prérequis et d'objectifs à la page d'entrée.

### P1 — Fondations mathématiques et physiques
- [ ] Construire explicitement le passage des postulats de la relativité restreinte à la transformation de Lorentz avant de l'utiliser comme boîte noire.
- [ ] Définir événement, référentiel inertiel, coordonnées et synchronisation avant le calcul de simultanéité.
- [ ] Déduire le temps propre de l'intervalle de Minkowski et annoncer la convention de signature.
- [ ] Démontrer la maximisation du temps propre dans le cadre exact où elle est utilisée.
- [ ] Rendre explicites conventions de signe, axes, unités et domaine de validité dans les calculs de simultanéité et Doppler.

### P2 — Apprentissage actif et cohérence des transitions
- [ ] Ajouter des questions diagnostiques : prédire la date terrestre simultanée avant/après le demi-tour ; identifier ce qui saute ou ne saute pas ; distinguer événement émis/reçu/simultané ; calculer un temps propre pour une autre vitesse.
- [ ] Ajouter un exercice de lecture de diagramme d'espace-temps avec événements, lignes d'univers, droites de simultanéité et rayons lumineux identifiés séparément.
- [ ] Faire de l'article sur le temps propre la conclusion explicitement annoncée du parcours essentiel.
- [ ] Garder le Doppler et les trois voyageurs comme contenus facultatifs sans les inclure dans la durée essentielle.

### P3 — Validation du rendu
- [ ] Tester desktop, mobile, zoom 200 %, clavier et lecteur d'écran.
- [ ] Contrôler les équations longues, les légendes, les contrastes et le repli sans JavaScript.
- [ ] Chronométrer la lecture sur le rendu publié, exercices et manipulations distingués.

## 8. Définition du terminé

Un novice peut suivre le parcours essentiel sans accepter une transformation ou une formule comme une boîte noire ; un lecteur qui connaît déjà l'anecdote comprend précisément où son raisonnement intuitif échoue ; un lecteur avancé peut vérifier les conventions, hypothèses, équations, unités et limites du modèle. Les résultats numériques sont reproductibles, les notions de temps propre, simultanéité et réception sont distinguées, les extensions sont accessibles sans être imposées, et les interactions ont été testées plutôt que simplement inspectées dans le code.


## 9. Nouvelle borne de validité — maximalité et topologie

La démonstration de l'article `temps-propre-paradoxe-jumeaux` compare des trajectoires temporelles reliant deux événements dans le Minkowski standard. La formulation « espace-temps plat » doit être comprise ici comme `\mathbb{R}^{1,3}`, sans identification topologique.

da Câmara et al. (2025), § 3 et figure 2, distinguent explicitement le Minkowski simplement connexe d'un espace-temps plat à topologie cylindrique, où plusieurs géodésiques lisses peuvent relier les mêmes événements. La preuve élémentaire par choix d'un référentiel inertiel où les événements ont le même lieu spatial ne doit donc pas être présentée comme un théorème global sur tout espace-temps localement plat.

**Décision éditoriale :** ajouter une seule phrase de périmètre dans l'article sur le temps propre, sans introduire la topologie cylindrique dans le récit principal. Le résultat reste entièrement valable pour le scénario standard de la série. La variante topologique demeure un approfondissement avancé documenté par da Câmara et al. (2025), accessible via [le DOI de l'article](https://doi.org/10.1590/1806-9126-RBEF-2025-0049) et [sa prépublication arXiv](https://arxiv.org/abs/2509.21455).


---

## Addendum — réconciliation avec la version courante, 2 décembre 2026

Cet audit reste une trace de la revue du 25 novembre. Plusieurs constats de contenu ont depuis été traités ; ses recommandations de parcours ne doivent pas être recopiées sans tenir compte des décisions postérieures.

### Points désormais traités dans les articles courants

- La page d'entrée précise que le scénario standard se résout en relativité restreinte dans l'espace-temps plat de Minkowski, sans référentiel inertiel absolu ni recours nécessaire à la relativité générale. Elle distingue temps propre, simultanéité attribuée et signaux reçus.
- L'article sur le temps propre part désormais de l'intervalle de Minkowski, en déduit la formule différentielle puis l'intégrale, établit l'invariance de la durée le long d'une ligne d'univers et donne une preuve élémentaire de maximalité dans le Minkowski standard. Il précise les événements fixés et les limites topologiques de la généralisation.
- L'article sur l'asymétrie distingue accélération propre, accélération de coordonnées, changement de référentiel et trajectoire globale ; il renvoie aux démonstrations de temps propre et de simultanéité.
- L'article sur la simultanéité présente la synchronisation opérationnelle, la transformation de Lorentz et les calculs 1,8 / 8,2 ans avec les signes des vitesses aller/retour.

Les constats initiaux des sections 2.2 et 2.3 (temps propre défini avant la géométrie, maximalité seulement affirmée) sont donc supersédés par la version actuelle de `temps-propre-paradoxe-jumeaux.mdx`. Ils restent dans le corps du rapport comme photographie historique.

### Décision de parcours postérieure à l'audit

La page d'entrée a été réécrite dans la PR #127 et définit maintenant : préparation recommandée sur la composition des vitesses, puis parcours essentiel **temps propre → simultanéité → asymétrie**, suivi du complément Doppler et de l'extension des trois voyageurs. Cette décision postérieure remplace la proposition initiale de l'audit qui plaçait le temps propre en conclusion du parcours essentiel.

Les frontmatters de `main` n'étaient pas encore alignés sur cette présentation : la préparation apparaissait après les chapitres essentiels. [La PR #333](https://github.com/JM-Brun/knowledge-stories/pull/333) aligne les `seriesOrder` sur la page d'entrée.

### Point pédagogique encore ouvert

Le socle de relativité restreinte n'est pas entièrement construit depuis les postulats : l'article sur la composition des vitesses utilise les transformations de Lorentz pour dériver la loi de composition, et l'article sur la simultanéité les applique, mais aucun des deux ne dérive ces transformations à partir des postulats d'Einstein. Si la promesse « aucun prérequis mathématique avancé » signifie que le lecteur peut reconstruire les outils depuis zéro, il manque une dérivation courte et guidée ou un prérequis explicite. Ce point reste à arbitrer dans l'issue transversale #121 ; ne pas le considérer comme résolu par la seule présence des formules.

### Vérifications toujours non acquises

Cet addendum est une réconciliation textuelle des fichiers sources. Il ne vaut pas revue du rendu publié, test desktop/mobile, clavier, lecteur d'écran, zoom, contraste, ni chronométrage. Ces contrôles restent à documenter avant toute déclaration de conformité ou clôture des issues.


## Addendum — réconciliation du parcours essentiel (10 décembre 2026)

### Réexamen de l'ordre recommandé

La recommandation de la section 4 ci-dessus (simultanéité → asymétrie → temps propre) ne correspond pas au contenu réel du chapitre `temps-propre-paradoxe-jumeaux.mdx`, ni à la progression actuellement portée par `src/data/twins-series.ts` et les métadonnées des articles.

La lecture intégrale du chapitre du temps propre montre qu'il remplit déjà deux fonctions pédagogiques articulées :
1. **Fondement géométrique** : événements, référentiels inertiels, ligne d'univers, intervalle de Minkowski, définition du temps propre et intégrale sur une trajectoire quelconque.
2. **Première démonstration quantitative** : calcul des 10 ans / 6 ans, puis démonstration de la maximalité de la trajectoire inertielle entre deux événements temporellement séparés dans l'espace-temps de Minkowski.

La preuve de maximalité est explicite : dans le référentiel inertiel où les deux événements ont le même lieu spatial, toute trajectoire temporelle admissible vérifie $\sqrt{1-v(t)^2/c^2}\leq 1$ ; l'intégration donne $\Delta\tau\leq\Delta t$, avec égalité pour la ligne d'univers inertielle. Les hypothèses et limites du résultat sont annoncées dans le chapitre.

Le chapitre de simultanéité construit ensuite la réattribution des événements terrestres au demi-tour (1,8 puis 8,2 ans), et celui sur l'asymétrie réconcilie la réciprocité des phases inertielles avec les trajectoires globales. La progression actuelle est donc défendable :
- entrée et scénario ;
- temps propre : grandeur invariante et résultat quantitatif ;
- simultanéité : datation des événements distants au demi-tour ;
- asymétrie : résolution conceptuelle de la réciprocité ;
- Doppler : complément sur les signaux reçus ;
- trois voyageurs : extension.

### Décision éditoriale

**Conserver l'ordre actuel** (entrée → temps propre → simultanéité → asymétrie). Ne pas scinder le chapitre du temps propre et ne pas modifier les `seriesOrder` sur la seule base de la recommandation antérieure.

La recommandation de la section 4 doit être lue comme une autre architecture possible, mais elle n'est pas nécessaire pour corriger les lacunes identifiées : le socle géométrique et la démonstration quantitative sont déjà présents. La priorité restante est de rendre explicite dans la synthèse de série le rôle double du chapitre du temps propre et de conserver les transitions entre les trois articles essentiels.

### Vérifications et limites

- La transformation utilisée dans l'article de simultanéité, $t'=\gamma(t-vx/c^2)$, donne bien 1,8 an pour $v=+0,8c$ et 8,2 ans pour $v=-0,8c$, avec $c=1$ année-lumière/an et l'événement de demi-tour $(t,x)=(5,4)$.
- L'écart de 6,4 ans porte sur deux événements terrestres distincts attribués simultanés avec le même événement du vaisseau ; aucune horloge terrestre ne saute.
- Cette réconciliation porte sur la cohérence de la progression et des démonstrations. Elle ne vaut pas validation du socle complet des postulats d'Einstein et de la dérivation des transformations de Lorentz, qui reste une limite pédagogique identifiée dans cet audit.
- Les tests de rendu, clavier et lecteur d'écran restent à réaliser.
