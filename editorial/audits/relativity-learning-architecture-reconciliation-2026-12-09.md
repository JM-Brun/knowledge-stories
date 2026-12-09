# Relativité : réconciliation documentaire et architecture des parcours

> **État au 9 décembre 2026 — document de consolidation éditoriale.**  
> Ce document réconcilie les blueprints, audits pédagogiques et dossiers documentaires existants. Il fixe une architecture de travail et distingue les décisions suffisamment étayées des arbitrages encore à valider. Il ne vaut ni validation scientifique finale des sources, ni autorisation de réécrire ou publier les articles.

## 1. Objet et principe directeur

La refonte doit rendre lisible une progression intellectuelle complète :

**principes physiques → formalisation → conséquences → prédictions → cas limites → domaine de validité.**

Il ne s'agit pas de juxtaposer un cours de relativité et un article sur les jumeaux. Il faut montrer comment une théorie construit ses objets, transforme les intuitions, produit des résultats vérifiables, puis rencontre des situations qui obligent à préciser ses hypothèses.

La série doit donc satisfaire simultanément quatre exigences :

1. **Autonomie narrative** : un lecteur peut entrer par le paradoxe des jumeaux sans avoir lu préalablement toute la série sur la vitesse de la lumière.
2. **Dépendances scientifiques explicites** : aucune démonstration ne doit utiliser une notion avant qu'elle ait été définie ou construite.
3. **Traçabilité documentaire** : chaque résultat important renvoie à des sources, claims, hypothèses, localisateurs et évaluations conservés dans Wiki Knowledge.
4. **Progression éditoriale** : les approfondissements et controverses prolongent le raisonnement sans devenir des prérequis artificiels.

Les parcours « Fondations de la relativité » et « Paradoxe des jumeaux » restent deux entrées éditoriales distinctes, reliées par des dépendances explicites. Les approfondissements sont des branches rattachées, pas une troisième série concurrente.

## 2. État documentaire : acquis à préserver

### 2.1 Parcours « Fondations de la relativité »

Le blueprint `editorial/blueprints/vitesse-de-la-lumiere.md` prévoit déjà huit étapes (entrée et étapes 1 à 7) :

0. Clarifier ce que désigne la constante (c) : photon, onde, signal, référentiel.
1. Faire émerger la vitesse caractéristique dans les équations de Maxwell.
2. Replacer mesures, éther, expériences et théories dans leur contexte historique.
3. Construire l'invariance de (c) et les transformations de Lorentz.
4. Interpréter (c) comme constante de structure de l'espace-temps.
5. Introduire l'intervalle de Minkowski.
6. Déduire la structure causale des cônes de lumière.
7. Examiner les dépassements apparents ou spécialisés de (c).

Ce découpage détaillé doit être conservé comme **décomposition conceptuelle et matrice de couverture**. L'arbitrage R0 consolidé dans l'audit du 3 décembre propose toutefois un parcours public compact de quatre articles. La bonne réconciliation n'est donc ni de supprimer les huit étapes, ni d'imposer huit articles : les huit étapes servent de modules de contenu, regroupés dans quatre articles tant que la densité et les objectifs restent compatibles. Toute scission ultérieure doit respecter les critères de R0.

Le blueprint est explicitement une proposition de recherche non validée. La section 11 de l'audit R0, ajoutée par la PR #372 fusionnée, fournit depuis une proposition éditoriale plus récente : quatre articles essentiels, une histoire des mesures proportionnée, et un prologue jumeaux autonome. La matrice documentaire du dossier lumière présente des lacunes réelles : les sources Maxwell (1865), Michelson–Morley (1887), Einstein (1905) et Minkowski (1908/1909) constituent des points d'appui historiques identifiés ; les références BIPM/NIST, Feynman, Sommerfeld–Brillouin et les théories VSL demandent un traitement distinct. Les cellules non couvertes doivent rester signalées comme telles.

**Précaution historique et épistémique :** ne jamais raconter Michelson–Morley comme une expérience qui aurait, à elle seule, démontré la relativité. Distinguer résultat expérimental, interprétations historiques, construction théorique et reformulation géométrique.

### 2.2 Parcours « Paradoxe des jumeaux »

Le blueprint `editorial/blueprints/twin-paradox.md` possède déjà :
- un brief et des résultats d'apprentissage ;
- une carte de progression et un squelette détaillé ;
- une entrée narrative autonome ;
- les chapitres de fondations, simultanéité, asymétrie et temps propre ;
- des branches facultatives sur la composition des vitesses, les signaux/Doppler, trois voyageurs, Mach et les orbites opposées ;
- des précautions sur les hypothèses, les conventions et les limites de généralisation.

Le dossier Wiki Knowledge `docs/research/story-packages/twin-paradox.yml` contient un corpus comparatif structuré (9 sources, 63 cellules comparatives renseignées sur 63 dans l'état recensé, 10 nœuds pédagogiques). Cette couverture documentaire ne signifie pas que chaque démonstration a fait l'objet d'une réplication indépendante ni que toutes les interprétations sont validées. Les statuts de revue doivent être conservés.

Le registre des idées fausses comporte 22 entrées. Il est transversal : il doit guider la rédaction, les figures, les exemples et la validation des articles. Il ne faut pas en faire un article autonome ni créer un concept canonique distinct pour chaque formulation erronée.

### 2.3 Sources et apports à conserver dans le dossier jumeaux

Le corpus existant ne doit pas être réduit à une explication standard du paradoxe. Il documente notamment :

- **Minkowski (1908)** : lignes d'univers et temps propre comme objet géométrique.
- **Eagle (2005)** : référentiels successifs et temps radar ; utile pour distinguer description coordonnée et comparaison des horloges.
- **Mainguet** : réciprocité, simultanéité, accélération et signaux reçus.
- **Barrow–Levin (2001)** : topologie spatiale compacte et décalage global de synchronisation ; cas distinct du Minkowski simplement connexe.
- **Herrmann–Pohlig (2024)** et **da Câmara et al. (2025)** : clarification des effets de vieillissement et des généralisations ; à exploiter selon leurs hypothèses exactes.
- **Vavryčuk–Křížek (2024)** et **Lambare (2025)** : controverse sur les référentiels en chute libre et les orbites opposées ; les textes doivent être comparés ensemble, en maintenant visible le caractère partiel de la capture de Lambare.
- **Gomes (2026)** : point conjugué et limite de maximalité dans un modèle courbe.
- **Fung et al.** : méthodes numériques de comparaison des temps propres en espace-temps courbe.

La présence d'une référence dans le package ne suffit pas à en faire une preuve validée. Les formulations du dossier doivent conserver le statut de chaque source, la couverture effective, les lacunes et les réserves.

## 3. Architecture éditoriale retenue

### Parcours A — Fondations : de l'électromagnétisme à la causalité

Le parcours suit les huit étapes du blueprint existant. Son rôle est de construire les principes et les outils réutilisables :

- vitesse caractéristique des équations de Maxwell ;
- mesures et histoire critique de la relativité ;
- postulats et transformations de Lorentz ;
- invariance de (c) ;
- intervalle de Minkowski ;
- cônes de lumière et causalité ;
- distinction entre vitesse de phase, de groupe, de front, corrélations quantiques et expansion cosmologique.

Il ne doit pas devenir un cours complet de relativité générale ou d'électrodynamique. Les branches avancées sont annoncées comme telles.

### Parcours B — Jumeaux : une application qui met les principes à l'épreuve

Le paradoxe garde une entrée narrative autonome. Son parcours essentiel doit conduire à comparer deux horloges qui se retrouvent, et non à mémoriser une explication verbale du type « un seul jumeau accélère ».

Le fil argumentatif recommandé est :

1. **Poser le problème** : mêmes événements de départ et de retrouvailles, trajectoires différentes.
2. **Construire les outils nécessaires** : événement, référentiel inertiel, synchronisation, transformations de Lorentz.
3. **Définir la grandeur comparée** : temps propre accumulé le long de chaque ligne d'univers ; établir le calcul standard.
4. **Expliquer la datation à distance** : simultanéité et changement de référentiel au demi-tour.
5. **Faire la synthèse de l'asymétrie** : réciprocité locale, différence des histoires globales, rôle de l'accélération comme indice de trajectoire et non comme pénalité temporelle.

Cette séquence correspond bien à la recommandation R0 de la section 11.5 de l'audit, introduite par la [PR #372](https://github.com/JM-Brun/knowledge-stories/pull/372), fusionnée le 3 décembre 2026. Elle reste néanmoins une **proposition éditoriale non approuvée**, comme le précise explicitement R0. Elle doit être validée avant de modifier les blueprints ou le graphe canonique.

### Branches d'approfondissement

Les thèmes suivants sont rattachés au parcours B, avec leurs prérequis affichés :

- composition relativiste des vitesses ;
- signaux reçus, Doppler et temps radar ;
- accélération finie et référentiels comobiles successifs ;
- trois voyageurs et comparaison de plusieurs trajectoires ;
- inertie et principe de Mach ;
- orbites circulaires opposées en géométrie de Schwarzschild ;
- topologie non triviale ;
- géométrie courbe, points conjugués et maximalité globale.

Ils ne doivent ni interrompre le parcours essentiel, ni être présentés comme nécessaires à la résolution du paradoxe standard.

## 4. Dépendances : ne pas confondre cinq ordres différents

Les documents actuels mélangent parfois plusieurs notions d'ordre. La réconciliation doit les distinguer explicitement :

| Dimension | Question | Règle |
|---|---|---|
| Entrée narrative | Par où le lecteur peut-il commencer ? | L'entrée « jumeaux » reste autonome et pose le problème sans exiger les fondations. |
| Prérequis scientifique | Quelles notions sont nécessaires à une démonstration ? | Les transformations de Lorentz précèdent les calculs de simultanéité ; l'intervalle précède le calcul du temps propre. |
| Ordre de lecture | Dans quel ordre les pages sont-elles proposées ? | Peut être adapté à la motivation du lecteur, sans falsifier les prérequis. |
| Ordre de démonstration | Dans quel ordre les résultats sont-ils établis ? | Définir les grandeurs avant de comparer les résultats ; séparer calcul invariant et interprétation des coordonnées. |
| Approfondissements | Qu'est-ce qui dépasse le modèle essentiel ? | Branches facultatives avec prérequis et domaine de validité explicites. |

Une dépendance scientifique n'impose donc pas nécessairement que l'article de fondation soit lu avant l'entrée narrative. Inversement, l'autonomie narrative ne justifie pas qu'une page de calcul utilise des notions non définies.

## 5. Arbitrage prioritaire : ordre temps propre / simultanéité / asymétrie

### État constaté

Le blueprint jumeaux et le `learning_path` du package Wiki Knowledge décrivent actuellement, après les fondations, l'ordre :

**simultanéité → asymétrie → temps propre.**

La section 11.5 de l'audit R0 (PR #372, fusionnée) recommande explicitement plutôt :

**temps propre → simultanéité → synthèse de l'asymétrie.**

Cette divergence doit être traitée comme une incohérence documentaire à résoudre, pas comme une invitation à écraser l'une des versions. L'historique et la provenance des deux choix doivent rester consultables.

### Arbitrage proposé

L'ordre **temps propre → simultanéité → synthèse de l'asymétrie** paraît pédagogiquement plus solide pour le fil de démonstration, sous réserve d'une revue des contenus :

1. Le temps propre répond d'abord à la question physique précise : quelle durée chaque horloge accumule-t-elle entre les mêmes événements ?
2. La simultanéité explique ensuite pourquoi les descriptions coordonnées des référentiels d'aller et de retour attribuent des dates différentes aux événements terrestres distants.
3. La synthèse de l'asymétrie réunit les deux niveaux : comparaison des temps propres et cohérence des descriptions coordonnées.

Cette proposition évite de faire de la simultanéité une cause du vieillissement. Elle ne doit cependant pas conduire à introduire le calcul du temps propre avant d'avoir défini l'intervalle de Minkowski et les lignes d'univers.

### Conditions de validation

Avant toute modification :
- relire la section 11 de l'audit R0 et vérifier la cohérence entre son parcours compact de quatre articles, les huit étapes détaillées du blueprint fondations et les articles déjà publiés ;
- vérifier les prérequis mathématiques et les contenus des pages publiées ;
- contrôler que la simultanéité n'est pas présentée comme un saut physique d'horloge ;
- contrôler que la page d'asymétrie ne réduit pas la solution à l'accélération ;
- synchroniser ensuite le blueprint Knowledge Stories et le graphe canonique Wiki Knowledge, avec une trace de migration.

## 6. Noyau scientifique : distinctions non négociables

### 6.1 Temps propre, temps coordonné et signal reçu

Trois objets doivent rester distincts :

- **Temps propre** : durée mesurée par une horloge le long de sa propre ligne d'univers.
- **Temps coordonné / simultanéité** : attribution de coordonnées temporelles à des événements distants dans un référentiel et selon une convention de synchronisation.
- **Signal reçu** : information effectivement reçue, déterminée par les événements d'émission et de réception et par la propagation.

Le Doppler décrit la cadence des signaux reçus ; il n'explique pas à lui seul les âges finaux. Voir une horloge, dater simultanément un événement distant et comparer deux horloges réunies sont trois opérations différentes.

### 6.2 Accélération et asymétrie

L'accélération propre distingue les histoires du scénario standard, mais elle n'est pas une pénalité temporelle additive. Le résultat quantitatif est déterminé par l'intégrale du temps propre le long de chaque trajectoire entre les événements communs.

Éviter « l'accélération ralentit le temps » comme explication autonome. Il faut préciser la trajectoire, le référentiel, les événements et la grandeur comparée. Une accélération finie ne doit pas être confondue avec l'idéalisation d'un demi-tour instantané.

### 6.3 Maximalité et géométrie

Dans l'espace-temps de Minkowski simplement connexe, la ligne inertielle entre deux événements temporellement séparés maximise le temps propre parmi les trajectoires temporelles admissibles reliant ces événements.

Ne pas transformer ce résultat en loi universelle selon laquelle toute géodésique maximise toujours le temps propre. En espace-temps courbe, la maximalité dépend notamment de la géométrie, du domaine considéré et de la présence de points conjugués. Les cas topologiques et courbes sont des approfondissements qui précisent la portée du résultat plat ; ils ne réfutent pas le calcul standard dans son domaine.

### 6.4 Orbites opposées : présenter précisément la controverse

Deux orbites circulaires opposées de même rayon dans une géométrie de Schwarzschild peuvent accumuler des temps propres égaux entre des rencontres correspondantes par symétrie (phi mapsto -phi). Cette égalité ne signifie pas que les deux satellites ont le même temps propre qu'un observateur statique au même rayon, et ne réfute pas la dilatation temporelle en général.

La présentation doit séparer :
- le résultat de symétrie pour les deux trajectoires ;
- la comparaison de chacune avec un observateur statique ;
- les hypothèses de la métrique et des orbites ;
- l'interprétation proposée par Vavryčuk–Křížek ;
- la critique et la réponse de Lambare ;
- les points réellement établis, contestés ou encore insuffisamment vérifiés.

Ne pas présenter cette controverse comme un débat résolu par le seul titre ou résumé d'un article.

## 7. Registre transversal des idées fausses

Les 22 entrées du document `editorial/twin-paradox-misconceptions-audit-2026-11-25.md` restent le registre de contrôle éditorial. Elles doivent être utilisées au moment de la rédaction et de la validation, notamment pour vérifier les confusions suivantes :

- « le temps ralentit » sans référentiel ni comparaison définis ;
- « chacun voit l'autre ralentir » donc les âges finaux devraient être égaux ;
- « l'accélération fait vieillir moins vite » ;
- « le voyageur saute dans le futur » ;
- « le Doppler explique les âges finaux » ;
- « toute géodésique maximise le temps propre » ;
- « le voyageur accéléré est toujours le plus jeune » ;
- « le principe de Mach ou la relativité générale est nécessaire au paradoxe standard » ;
- « les orbites opposées de même rayon réfutent la dilatation temporelle ».

Le registre doit être conservé dans son intégralité. Une idée fausse peut être corrigée dans plusieurs pages, selon le contexte ; il ne faut pas forcer une correspondance univoque « une idée fausse = un article ».

## 8. Matrice de réconciliation à maintenir

| Élément | Source canonique principale | Traitement éditorial | État / contrôle restant |
|---|---|---|---|
| (c), Maxwell, histoire expérimentale | Blueprint vitesse de la lumière + dossier Wiki #197 | Parcours fondations, étapes 0–3 | Corpus à compléter ; lacunes de couverture visibles |
| Lorentz et invariance | Blueprint fondations + concepts Wiki | Socle réutilisable par les deux parcours | Vérifier les dérivations et conventions |
| Intervalle et causalité | Blueprint fondations + concepts Wiki | Fondations, étapes 5–6 | Vérifier continuité entre intervalle, cône et causalité |
| Entrée narrative jumeaux | Blueprint twin + page publiée | Entrée autonome | Ne pas imposer la lecture préalable des fondations |
| Temps propre | Package Wiki twin + sources géométriques | Démonstration quantitative du parcours essentiel | Vérifier intégrales, unités, signature et maximalité |
| Simultanéité | Package Wiki twin + Eagle/Mainguet | Explication des dates attribuées à distance | Résoudre l'ordre éditorial avec la PR #372 |
| Asymétrie | Package Wiki twin + Mainguet/Eagle | Synthèse des trajectoires et référentiels successifs | Ne pas attribuer une pénalité à l'accélération |
| Signaux / Doppler / temps radar | Package Wiki twin | Branche observationnelle facultative | Distinguer émission, réception, simultanéité et temps propre |
| Trois voyageurs | Package Wiki twin | Exercice de transfert | Vérifier événements de rencontre et domaine de maximalité |
| Topologie et courbure | Barrow–Levin, Gomes, Fung et al. | Approfondissements | Délimiter les hypothèses et éviter les généralisations |
| Orbites opposées | Vavryčuk–Křížek + Lambare | Étude de controverse | Revue contradictoire ; capture de Lambare partielle |
| Idées fausses M01–M22 | Audit éditorial dédié | Contrôle transversal | Vérifier chaque entrée sur le rendu final |

Cette matrice est un outil de réconciliation, pas un nouveau registre concurrent. Les identifiants, claims, sources et relations canoniques restent dans Wiki Knowledge.

## 9. Règles de gouvernance documentaire

Respecter la séparation des responsabilités du projet :

- **Workflows** : définissent les procédures d'ingestion, de comparaison, de validation et de publication.
- **Skills** : distribuent et orchestrent les responsabilités.
- **Registries** : définissent les données canoniques, identifiants, relations et statuts.
- **Validators** : contrôlent les invariants et la cohérence.
- **Knowledge Stories** : transforme le corpus validé en parcours pédagogique ; il ne devient pas un second registre de sources ou de claims.

En conséquence :
- ne pas recopier dans Knowledge Stories la totalité des métadonnées canoniques ;
- ne pas transformer une proposition éditoriale en vérité scientifique par simple fusion de PR ;
- ne pas considérer une CI verte comme validation d'un raisonnement physique ;
- ne pas remplacer une source manquante par une référence bibliographique non ingérée ;
- conserver les états « à vérifier », « partiel », « contesté » et « hors périmètre » ;
- préserver les articles publiés jusqu'à stabilisation de la matrice et des arbitrages.

## 10. Plan d'exécution par étapes

### P0 — Réconcilier sans réécrire
1. Relire la décision R0 de la PR #372.
2. Comparer les huit étapes conceptuelles du blueprint fondations au parcours public compact de quatre articles proposé par R0, puis aux concepts et sources du dossier Wiki #197.
3. Comparer chaque nœud du package twin avec le blueprint twin et les articles réellement publiés.
4. Établir la correspondance entre les 22 idées fausses et les passages qui les traitent.
5. Décider explicitement l'ordre du parcours essentiel et enregistrer les dépendances narratives/scientifiques séparément.

### P1 — Consolider les preuves
1. Compléter les lacunes documentaires du dossier fondations sans gonfler artificiellement sa couverture.
2. Revoir les démonstrations du temps propre, des dates de simultanéité et des orbites opposées.
3. Répliquer les calculs importants avec conventions, unités et événements explicités.
4. Qualifier les controverses et les sources partiellement accessibles.
5. Mettre à jour le package Wiki et ses relations après arbitrage, sans effacer la provenance.

### P2 — Réviser les contenus publiés
1. Réviser les pages une par une à partir de la matrice validée.
2. Conserver les exemples, figures, démonstrations et liens déjà utiles.
3. Ajouter les renvois entre fondations et jumeaux sans rendre l'entrée narrative dépendante.
4. Contrôler les durées de lecture, la lisibilité mobile, les alternatives textuelles, le clavier et les interactions.
5. Ne publier qu'après validation documentaire, scientifique et éditoriale.

## 11. Critères d'acceptation

La réconciliation est prête à être considérée comme stabilisée lorsque :

- les huit étapes des fondations sont préservées et reliées à des sources/claims vérifiables ;
- l'entrée des jumeaux est autonome, tandis que chaque démonstration affiche ses prérequis ;
- les cinq ordres (entrée, prérequis, lecture, démonstration, approfondissement) ne sont plus confondus ;
- l'ordre temps propre / simultanéité / asymétrie est arbitré et synchronisé dans Knowledge Stories et Wiki Knowledge ;
- les 22 idées fausses ont un traitement explicite ou un renvoi justifié ;
- les calculs et généralisations indiquent leur domaine de validité ;
- la controverse des orbites opposées est présentée contradictoirement et avec ses limites documentaires ;
- aucune source non ingérée n'est présentée comme preuve vérifiée ;
- les articles existants ne perdent ni contenu utile, ni démonstration, ni figure au cours de la refonte ;
- les rendus et interactions sont validés sur les formats ciblés.

## 12. Références de travail

### Knowledge Stories
- [Blueprint — La vitesse de la lumière](../blueprints/vitesse-de-la-lumiere.md)
- [Blueprint — Le paradoxe des jumeaux](../blueprints/twin-paradox.md)
- [Audit des idées fausses du paradoxe des jumeaux](../twin-paradox-misconceptions-audit-2026-11-25.md)
- [Audit de refonte et migration de la série relativité (3 décembre 2026)](./relativity-series-refactor-and-migration-2026-12-03.md)
- [PR #372 — arbitrage éditorial R0](https://github.com/JM-Brun/knowledge-stories/pull/372)
- [Issue #367 — réconciliation des parcours](https://github.com/JM-Brun/knowledge-stories/issues/367)

### Wiki Knowledge
- [Issue #197 — dossier lumière et relativité](https://github.com/JM-Brun/wiki-knowledge/issues/197)
- [Package documentaire du paradoxe des jumeaux](https://github.com/JM-Brun/wiki-knowledge/blob/main/docs/research/story-packages/twin-paradox.yml)

---

**Statut final de ce document :** consolidation de l'état documentaire et proposition d'architecture. Les arbitrages explicitement marqués « proposés » restent à valider ; aucune modification des articles publiés ni du graphe canonique Wiki Knowledge n'est implicitement autorisée par ce document.
