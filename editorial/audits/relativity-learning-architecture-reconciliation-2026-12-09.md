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
- des branches facultatives sur les signaux/Doppler, trois voyageurs, Mach et les orbites opposées ; l'article existant de composition des vitesses est destiné au parcours de fondations ;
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

- composition relativiste des vitesses, comme application secondaire de l'article 2 des fondations ;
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

La section 11.5 de l'audit R0 (PR #372, fusionnée) recommande explicitement l'ordre suivant, désormais repris par la page d'entrée et les données de série :

**temps propre → simultanéité → synthèse de l'asymétrie.**

Cette divergence doit être traitée comme une incohérence documentaire à résoudre, pas comme une invitation à écraser l'une des versions. L'historique et la provenance des deux choix doivent rester consultables.

### Arbitrage proposé

L'ordre **temps propre → simultanéité → synthèse de l'asymétrie** paraît pédagogiquement plus solide pour le fil de démonstration, sous réserve d'une revue des contenus :

1. Le temps propre répond d'abord à la question physique précise : quelle durée chaque horloge accumule-t-elle entre les mêmes événements ?
2. La simultanéité explique ensuite pourquoi les descriptions coordonnées des référentiels d'aller et de retour attribuent des dates différentes aux événements terrestres distants.
3. La synthèse de l'asymétrie réunit les deux niveaux : comparaison des temps propres et cohérence des descriptions coordonnées.

Cette progression évite de faire de la simultanéité une cause du vieillissement. Le chapitre actuel sur le temps propre construit déjà les événements, les lignes d'univers, l'intervalle de Minkowski, la formule différentielle et intégrale, ainsi qu'une preuve élémentaire de maximalité dans Minkowski. Le contrôle restant porte donc moins sur l'existence de ces explications que sur leur niveau d'accessibilité, leurs prérequis et leur raccord avec le parcours de fondations.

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
1. Utiliser la section 11 de l'audit R0 fusionnée par la PR #372 comme proposition de référence, en gardant visible son statut non approuvé.
2. Comparer les huit étapes conceptuelles du blueprint fondations au parcours public compact de quatre articles proposé par R0, puis aux concepts et sources du dossier Wiki #197.
3. Réconcilier le blueprint twin et le \`learning_path\` Wiki avec l'ordre déjà publié et rendu : temps propre → simultanéité → asymétrie.
4. Comparer chaque nœud du package twin avec le blueprint twin et les articles réellement publiés.
5. Établir la correspondance entre les 22 idées fausses et les passages qui les traitent.
6. Séparer explicitement dépendances narratives, scientifiques, de navigation et d'approfondissement.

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


## 13. Addendum — vérification des contenus publiés et état réel au 9 décembre 2026

Cet addendum corrige les écarts entre les audits historiques (25 novembre et 2 décembre), les blueprints de recherche et les fichiers actuellement présents dans `main`. Les audits antérieurs restent utiles comme historique ; leurs constats ne doivent pas être recopiés sans vérifier s'ils ont été corrigés depuis.

### 13.1 Ordre du parcours jumeaux : décision déjà appliquée dans Knowledge Stories

La page d'entrée `src/content/articles/paradoxe-des-jumeaux.mdx` affiche déjà :
**temps propre → simultanéité → asymétrie**.

Le fichier `src/data/twins-series.ts` confirme les relations et rôles suivants :
- `00` : entrée narrative ;
- `01` : composition des vitesses, préparation recommandée et facultative si Lorentz est déjà maîtrisé ;
- `02` : temps propre, première étape essentielle ;
- `03` : simultanéité, deuxième étape essentielle ;
- `04` : asymétrie, troisième étape essentielle ;
- `05` : Doppler, complément observationnel ;
- `06` : trois voyageurs, extension.

L'audit article par article et son addendum du 2 décembre documentent déjà cet ordre, les rôles et les métadonnées. **Il ne faut pas rouvrir cet arbitrage comme s'il était à prendre.** Le travail restant est documentaire : aligner le blueprint `editorial/blueprints/twin-paradox.md` et le `learning_path` canonique Wiki Knowledge, après vérification de leur structure exacte et en conservant la provenance des décisions.

### 13.2 Contenu réel des articles essentiels : plusieurs corrections sont déjà présentes

La lecture actuelle des fichiers MDX confirme les éléments suivants.

| Article | Contenu effectivement présent | Contrôle restant |
|---|---|---|
| Entrée `paradoxe-des-jumeaux.mdx` | Scénario, résultat 10 ans / 6 ans, distinction entre calcul et explication, explorateur, carte des rôles et parcours essentiel explicite | Vérifier le rendu interactif, l'accessibilité et l'autonomie réelle du lecteur novice |
| `temps-propre-paradoxe-jumeaux.mdx` | Événements, lignes d'univers, intervalle de Minkowski, dérivation de \(d\tau\), intégrale, calcul 10/6 ans, preuve élémentaire de maximalité sous hypothèses explicites, demi-tour fini vs instantané, expérience de symétrie, tests expérimentaux (muons, Hafele–Keating, horloges optiques) | Vérifier le niveau mathématique, la précision des sources expérimentales et la progression depuis les fondations ; ne pas répéter une correction déjà faite |
| `simultaneite-relativite-restreinte.mdx` | Synchronisation opérationnelle, transformation de Lorentz, calcul 1,8 / 8,2 ans, distinction lecture locale / date attribuée / signal reçu, demi-tour fini | Vérifier l'introduction préalable des transformations et les conventions de signe dans le parcours complet |
| `asymetrie-paradoxe-jumeaux.mdx` | Réciprocité locale, accélération propre vs accélération de coordonnées, changement de référentiel, absence de pénalité additive, maximalité renvoyée à l'article du temps propre, expérience miroir | Vérifier que les figures rendent visible le changement de référentiel et que les renvois fonctionnent |

Le constat du premier audit selon lequel la maximisation était seulement affirmée dans l'article du temps propre est **historique et désormais dépassé** : le fichier actuel contient une démonstration par comparaison de l'intégrale \(\int \sqrt{1-v(t)^2/c^2}\,dt\) à \(\Delta t\), dans le référentiel inertiel où les événements d'extrémité ont même position. Il précise les événements fixés, le cadre de Minkowski et la restriction topologique. Le contrôle utile est maintenant celui de la lisibilité et de la justesse du raccord avec les fondations, pas l'ajout d'une preuve déjà présente.

### 13.3 Durées déclarées et parcours réel

L'addendum du 2 décembre à l'audit article par article donne les valeurs courantes suivantes :
- entrée : 9 min ;
- composition des vitesses : 7 min ;
- temps propre : 12 min ;
- simultanéité : 9 min ;
- asymétrie : 9 min ;
- Doppler : 8 min ;
- trois voyageurs : 9 min.

Le total arithmétique du catalogue est **63 minutes**, mais il additionne des rôles pédagogiques distincts. Le parcours essentiel, entrée comprise, représente **39 minutes indicatives** (9 + 12 + 9 + 9). La préparation (7 min), le complément Doppler (8 min) et l'extension (9 min) ne sont pas des étapes obligatoires. Ces durées sont des estimations de frontmatter, pas des mesures chronométrées sur le site.

### 13.4 Lacune structurelle principale : les transformations de Lorentz restent une boîte noire dans le parcours

L'audit pédagogique identifie une vraie lacune, toujours pertinente à contrôler dans les fichiers actuels :
- l'article de simultanéité utilise la transformation de Lorentz ;
- l'article de composition des vitesses dérive une loi à partir de Lorentz, mais ne dérive pas Lorentz depuis les postulats ;
- l'article d'entrée donne le résultat numérique avant d'avoir construit les fondements ;
- le parcours jumeaux ne contient pas encore, sous une forme clairement identifiée et accessible, le socle complet reliant postulats, synchronisation, homogénéité/isotropie et transformations.

La proposition R0 pour les fondations de relativité (quatre articles essentiels) doit résoudre cette lacune. Ces quatre articles ne sont pas encore présents dans le catalogue publié : ils restent à concevoir et rédiger à partir du blueprint fondations et du dossier documentaire Wiki #197. La composition des vitesses est destinée à devenir une application secondaire de l'article 2, pas un substitut à la dérivation des transformations ni un prérequis du temps propre. Il faut donc construire le lien entre les deux parcours sans transformer la préparation actuellement affichée dans la série des jumeaux en faux chapitre de fondations.

### 13.5 Travail restant, révisé après lecture des articles

Priorité réelle :
1. **Réconcilier les artefacts** : blueprint jumeaux et package Wiki avec le parcours déjà affiché et les dépendances documentées ; ne pas changer les articles pour les faire correspondre à un ordre ancien.
2. **Construire le raccord fondations → jumeaux** : déterminer précisément quelles notions sont construites dans les quatre articles R0, puis ajouter des renvois contextuels et des prérequis explicites dans les articles d'application.
3. **Vérifier le chapitre temps propre** : relire la démonstration de maximalité, la dérivation depuis l'intervalle, les unités et les sources expérimentales ; ne pas la réécrire avant cette revue.
4. **Réviser les figures** : confirmer qu'elles distinguent événements, lignes d'univers, plans de simultanéité et signaux reçus ; effectuer une revue visuelle sur le site publié.
5. **Terminer les contrôles empiriques** : clavier, lecteur d'écran, contrastes, mobile, zoom, alternatives textuelles, états sans JavaScript.
6. **Compléter la matrice des idées fausses** : relier chaque entrée M01–M22 aux passages précis qui la corrigent, ou noter explicitement le manque.

### 13.6 Règle de mise à jour des audits

À chaque nouvelle passe, noter séparément :
- le constat historique et son commit/date ;
- l'état du fichier courant sur `main` ;
- la correction déjà effectuée (PR/commit) ;
- le contrôle restant ;
- le statut de validation (documentaire, scientifique, éditorial ou rendu).

Ne pas marquer un point comme « à corriger » si le correctif existe déjà dans `main`. Ne pas considérer une correction de texte comme preuve que les tests de rendu ou l'accessibilité sont achevés.


### 13.7 Écart exact du graphe pédagogique Wiki Knowledge

La lecture complète de `docs/research/story-packages/twin-paradox.yml` confirme que le graphe Wiki n'est pas simplement « un peu ancien » : il encode une dépendance pédagogique plus forte que celle du parcours public actuel.

État du graphe dans le package :
- `entry → foundations` (`motivates`) ;
- `foundations → simultaneity` (`teaches_before`) ;
- `simultaneity → asymmetry` (`teaches_before`) ;
- `asymmetry → proper-time` (`teaches_before`).

Or, l'ordre éditorial publié est :
- entrée narrative ;
- fondations nécessaires aux démonstrations ;
- temps propre ;
- simultanéité ;
- synthèse de l'asymétrie.

Le graphe actuel fait donc du temps propre une conséquence de l'asymétrie, alors que le parcours publié le présente comme la première grandeur à définir et calculer. Il ne suffit pas d'inverser deux arêtes : le graphe doit représenter séparément **l'ordre de présentation** et **les prérequis réels**.

Modèle conceptuel à proposer pour la révision du package :
- `entry` motive l'étude des `foundations`, sans être lui-même un prérequis scientifique ;
- `foundations` est un prérequis pour `proper-time` et `simultaneity` ;
- `proper-time` et `simultaneity` sont deux modules essentiels distincts, ordonnés dans l'interface par le choix éditorial actuel, mais pas artificiellement reliés par une dépendance scientifique si le contenu ne l'exige pas ;
- `asymmetry` réutilise les résultats des deux modules et doit donc dépendre des deux ;
- `doppler`, `three-travelers`, `schwarzschild-orbits` et `mach` restent facultatifs, chacun avec ses prérequis propres ;
- `velocity-composition` reste une extension de `foundations`, et non un prérequis de l'ensemble du parcours.

**Point de schéma à résoudre avant édition du YAML :** les relations actuelles (`motivates`, `teaches_before`, `extends`) semblent mêler motivation, dépendance et ordre. Vérifier le contrat du schéma et les validateurs Wiki avant d'introduire une relation de séquencement éditorial distincte. Ne pas inventer une nouvelle valeur d'enum sans mise à jour coordonnée du contrat. Si le schéma ne permet pas de représenter les deux dimensions, conserver les prérequis dans les nœuds et l'ordre d'affichage dans une propriété éditoriale explicitement non normative, plutôt que d'encoder une fausse dépendance.

### 13.8 Matrice des prérequis corrigée — proposition à valider

| Nœud | Dépendance scientifique | Position dans le parcours affiché | Statut |
|---|---|---:|---|
| Entrée narrative | Aucune relativité formalisée ; scénario et événements communs | 0 | Autonome |
| Fondations | Algèbre élémentaire, vitesse, lecture de graphique | Après l'entrée, avant les démonstrations | Essentiel pour le parcours novice |
| Temps propre | Fondations : événement, référentiel inertiel, intervalle de Minkowski | 1 | Essentiel |
| Simultanéité | Fondations : synchronisation et transformations de Lorentz | 2 | Essentiel |
| Asymétrie | Temps propre + simultanéité + trajectoires complètes | 3 | Essentiel, synthèse |
| Composition des vitesses | Transformations de Lorentz | Hors parcours essentiel, avant ou après selon besoin | Préparation facultative |
| Doppler | Propagation des signaux, fréquence, mouvement relatif ; articulation avec les référentiels | Après le noyau essentiel | Complément |
| Trois voyageurs | Calcul du temps propre par segments et événements de rencontre | Après le noyau essentiel | Extension |
| Orbites de Schwarzschild | Temps propre en métrique courbe, géométrie de Schwarzschild | Approfondissement avancé | Extension avancée |
| Principe de Mach | Inertie, référentiels, limites conceptuelles | Hors parcours essentiel | Approfondissement connexe |

Cette matrice est une proposition de dépendances, pas un remplacement du graphe canonique. Les concepts et claims associés restent ceux du package Wiki. Elle est compatible avec le contrat existant : `prerequisites` encode les dépendances nécessaires, et `teaches_before` encode les transitions de progression.

### 13.9 Prochaine action documentaire

Avant toute modification du package Wiki :
1. retrouver le contrat exact du champ `learning_path` et les valeurs de relation acceptées ;
2. vérifier si l'ordre des nœuds est déjà exploité par un consommateur ou un rendu ;
3. comparer les dépendances proposées ci-dessus aux claims et concepts réellement reliés ;
4. modifier le package dans le dépôt Wiki uniquement après validation du contrat ;
5. mettre à jour la provenance et ajouter une note de migration indiquant les anciennes arêtes et leur remplacement.

La PR Knowledge Stories ne doit pas prétendre avoir synchronisé le graphe Wiki : ce travail est explicitement hors de son périmètre.


**Résultat de l'inspection du contrat :** le modèle Pydantic `LearningPath` valide les clés, les références de prérequis et l'acyclicité de ces prérequis ; il ne valide pas la vérité pédagogique des arêtes ni l'ordre de navigation. Le rapport CLI précise explicitement que la validation sémantique n'est pas effectuée. La future modification du package devra donc être accompagnée d'une revue humaine des dépendances et des transitions, même si la commande retourne `valid`.


## 13.10 Addendum — réconciliation du package Wiki proposée dans une PR dédiée

L'inspection du contrat et des consommateurs a permis de préparer une modification minimale dans Wiki Knowledge, sans étendre le schéma :

- `LearningNode.prerequisites` encode les dépendances scientifiques et le modèle vérifie leurs références, leur unicité et leur acyclicité.
- `LearningEdge` encode les transitions pédagogiques avec l'enum existant ; aucune relation nouvelle n'est nécessaire.
- Le modèle ne possède pas de champ dédié à l'ordre de navigation. Aucun consommateur applicatif du package n'a été identifié : les usages trouvés sont le modèle Pydantic, la commande CLI de validation et le test de régression du package pilote.
- La liste `learning_path.nodes` est donc ordonnée selon le parcours éditorial comme convention du package, et cette convention est maintenant verrouillée par le test. Elle ne doit pas être interprétée comme une relation de prérequis.

Une PR dédiée a été ouverte en brouillon dans le dépôt privé Wiki Knowledge : [PR #566 — réconcilier le parcours pédagogique du paradoxe des jumeaux](https://github.com/JM-Brun/wiki-knowledge/pull/566).

Elle propose les dépendances suivantes :

| Nœud | Prérequis proposés |
|---|---|
| Entrée narrative | Aucun |
| Fondations | Aucun ; l'entrée la motive sans la rendre scientifiquement obligatoire |
| Temps propre | Fondations |
| Simultanéité | Fondations |
| Asymétrie | Temps propre + simultanéité |
| Composition des vitesses | Fondations |
| Doppler | Temps propre |
| Trois voyageurs | Temps propre |
| Orbites de Schwarzschild | Temps propre |
| Principe de Mach | Asymétrie + temps propre |

L'ordre du graphe lié est désormais représenté dans la liste : **entrée autonome → fondations → application facultative de composition des vitesses (rattachée aux fondations) → temps propre → simultanéité → asymétrie → Doppler → trois voyageurs**, puis les approfondissements Schwarzschild et Mach. La composition n'est pas un prérequis du temps propre et n'est pas destinée à rester un module interne de la série des jumeaux ; son nœud reste dans ce graphe transversal faute de champ de propriété de parcours dans le schéma. Les transitions essentielles suivent `foundations → proper-time → simultaneity → asymmetry`. La dépendance scientifique de l'asymétrie envers les deux modules est exprimée séparément dans `prerequisites`.

La PR ajoute des assertions de régression couvrant l'ordre, les prérequis et les transitions. Elle reste en brouillon : la validation CLI du package et l'exécution ciblée des tests n'ont pas encore été réalisées. Les workflows de PR sont conditionnés à l'état « prêt pour revue » ; le brouillon évite donc de consommer les crédits CI avant la validation locale.

**Limite restante :** le schéma ne formalise pas encore un champ d'ordre de navigation distinct. La convention de liste est explicite et testée pour ce package, mais ne constitue pas un contrat générique pour un futur moteur de rendu. Si Wiki Knowledge doit ultérieurement piloter directement une navigation publique, il faudra alors concevoir une évolution de schéma versionnée plutôt que détourner les prérequis ou les arêtes.


## 13.11 Addendum — synchronisation effective du blueprint des jumeaux

Le blueprint `editorial/blueprints/twin-paradox.md` a été mis à jour sur cette branche. La correction ne se limite pas à une note finale : les sections de parcours, la carte de progression et l'ordre du squelette détaillé ont été alignés.

- Le parcours essentiel de la série des jumeaux est désormais **entrée autonome → application du temps propre → simultanéité → asymétrie**. Les fondations forment un parcours distinct qui fournit les prérequis des modules calculatoires, sans conditionner l'entrée.
- La composition relativiste des vitesses est désormais attribuée au parcours de fondations, comme application secondaire de l'article 2 ; elle n'est pas un prérequis du temps propre ni une branche de la série des jumeaux. Le catalogue public actuel la conserve encore provisoirement dans la série des jumeaux ; le transfert de métadonnées et de navigation reste à effectuer après validation R0.
- Les modules temps propre et simultanéité dépendent séparément des fondations ; l'asymétrie dépend des deux.
- Le texte détaillé du temps propre précède maintenant celui de la simultanéité ; leurs transitions et critères de sortie ont été révisés.
- Les branches Doppler, trois voyageurs, Schwarzschild et Mach restent facultatives ou connexes. Le contenu de composition des vitesses est destiné à être récupéré dans l'article 2 des fondations, sans duplication ; son déplacement effectif n'est pas effectué dans cette PR.
- L'article de fondations demeure à produire : aucun article publié n'est présenté comme couvrant déjà l'ensemble des postulats, de la synchronisation et de la dérivation de Lorentz.

La section 11 du blueprint explicite les dépendances scientifiques et les distingue de l'ordre éditorial. Elle sépare explicitement le parcours fondations de la série des jumeaux, maintient l'entrée autonome et prévaut sur l'ordre ancien des sections historiques. Les articles publiés n'ont pas été modifiés.

Cette synchronisation documentaire ne constitue ni une validation scientifique finale ni une validation de rendu. La PR Wiki #566 reste ouverte en brouillon ; ses tests n'ont pas été exécutés localement à ce stade.


## 13.12 Addendum — séparation des fondations et des applications, sans perte de contenu

La revue de l'issue #367 et de R0 §11.6 impose de préciser le partage du contenu existant sur le temps propre. Le blueprint des jumeaux ne doit pas faire porter à l'article d'application la construction générale qui appartient au parcours de fondations.

### Répartition cible

| Contenu existant | Destination cible | Traitement |
|---|---|---|
| Définition du temps propre depuis l'intervalle de Minkowski | Fondations, article 4 | Généraliser et enseigner une fois |
| Formule différentielle et intégrale sur une ligne d'univers | Fondations, article 4 | Construire la méthode générale |
| Preuve de maximalité inertielle dans Minkowski | Fondations, article 4 | Établir le résultat avec événements fixés, hypothèses et limites |
| Application numérique Simon/Kara, 10 ans contre 6 ans | Série des jumeaux, module temps propre | Réutiliser la formule et le théorème, sans répéter la preuve |
| Distinction entre durée propre, date simultanée et signal reçu | Fondations puis applications | Définir les objets, puis montrer leur rôle dans le scénario |
| Dates 1,8 ans / 8,2 ans et changement de référentiel | Série des jumeaux, module simultanéité | Application spécifique au demi-tour |
| Réciprocité locale et synthèse de l'asymétrie | Série des jumeaux, module asymétrie | Réunir les deux résultats sans faire de l'accélération une pénalité additive |

L'article existant `temps-propre-paradoxe-jumeaux.mdx` contient actuellement à la fois la construction générale, l'intégrale, la preuve de maximalité et l'application 10/6. La migration cible est donc un **découpage raisonné**, pas une réécriture à partir de zéro : préserver les calculs, les hypothèses, les références expérimentales et les limites, puis déplacer le socle général vers l'article 4 des fondations.

### Entrée narrative

R0 §11.5 demande une entrée autonome qui pose le scénario sans livrer les résultats ni la résolution avant les articles d'application. Le blueprint cible donc une entrée qui formule la question et identifie les événements communs, sans révéler 10/6 ni 1,8/8,2. L'article d'entrée et `src/data/twins-series.ts` les affichent encore actuellement : cette correction de contenu et de métadonnées reste à effectuer après validation R0.

### Restauration et ordre du squelette

Le squelette détaillé du blueprint des jumeaux est maintenant complet et ordonné : entrée autonome, renvoi explicite vers les prérequis transversaux des fondations (hors série jumeaux), application du temps propre, simultanéité, asymétrie, puis branches facultatives Doppler, trois voyageurs, Mach et Schwarzschild. La composition relativiste des vitesses n'y figure plus : elle est récupérée dans le blueprint des fondations, article 2, comme application secondaire des transformations.

Le blueprint fondations, article 4, inclut maintenant l'intervalle de Minkowski, la définition différentielle et intégrale du temps propre et la maximalité inertielle sous hypothèses explicites. Le blueprint jumeaux renvoie à ce socle et conserve l'application Simon/Kara.

### État

Ces changements restent des propositions documentaires en brouillon. Aucun article MDX, frontmatter, slug, registre de navigation ou donnée de série n'est modifié dans cette PR. Les migrations attendent la validation humaine de R0 et la revue scientifique des preuves et sources.


### Séquence de migration après validation humaine de R0

1. Créer la projection de série des fondations conformément au contrat générique de métadonnées ; ne pas créer un second mécanisme de navigation.
2. Réaffecter `composition-vitesses-relativite.mdx` à l'article 2 des fondations, compléter la dérivation de Lorentz depuis les postulats et conserver la composition comme application secondaire.
3. Répartir `temps-propre-paradoxe-jumeaux.mdx` : socle général (intervalle, définition/intégrale, maximalité qualifiée) dans l'article 4 des fondations ; application Simon/Kara (10/6) dans le parcours jumeaux. Préserver les calculs, localisateurs, sources, figures utiles et limites ; éviter la duplication.
4. Réviser `paradoxe-des-jumeaux.mdx` pour poser la question sans révéler prématurément 10/6 ni 1,8/8,2 ; maintenir les événements et les paramètres nécessaires au raisonnement.
5. Mettre à jour `src/data/twins-series.ts`, les rôles, appartenances, liens et dépendances selon le contrat générique ; retirer la composition de la série des jumeaux et conserver le parcours essentiel temps propre → simultanéité → asymétrie.
6. Réconcilier les issues transversales #121 et les issues individuelles #180–#186 uniquement pour les changements décidés ; conserver leurs validations propres.
7. Valider séparément : sources/claims dans Wiki Knowledge, exactitude des démonstrations, cohérence pédagogique, non-régression des médias et interactions, rendu responsive/accessibilité, puis temps de lecture.

**Condition de départ :** aucune de ces migrations de contenu ou de métadonnées ne doit être engagée avant l'approbation humaine de R0 et la validation documentaire des preuves qui seront déplacées.


## 13.13 Matrice de conservation et de redistribution des articles existants

L'inspection des cinq fichiers MDX existants permet maintenant de définir une migration section par section. Tous sont actuellement en statut frontmatter `review` ; il s'agit de contenus présents dans le catalogue, pas de textes dont la publication finale serait acquise. Aucun de ces fichiers n'est modifié dans les PR #433 ou #569.

| Fichier et section actuelle | Destination cible | Décision de conservation |
|---|---|---|
| `composition-vitesses-relativite.mdx` — §1 addition classique | Fondations, article 2 | Conserver comme point de départ galiléen |
| Même article — §2 lumière et échec galiléen | Fondations, article 2 | Conserver l'invariance de c comme motivation |
| Même article — §3 origine de la formule | Fondations, article 2 | Réécrire l'amont : dériver Lorentz depuis les postulats avant de dériver la composition |
| Même article — §4 conséquences | Fondations, article 2 | Conserver l'interprétation du mélange espace-temps ; retirer les renvois qui font des jumeaux la suite immédiate obligatoire |
| `temps-propre-paradoxe-jumeaux.mdx` — §1 événements, référentiels, trajectoires | Fondations articles 3–4 et application jumeaux | Répartir les définitions générales dans le socle ; garder les événements Simon/Kara dans l'application |
| Même article — §2 intervalle de Minkowski et temps propre | Fondations, article 4 | Déplacer la définition, la signature, la relation différentielle et l'intégrale |
| Même article — §3 calcul des deux jumeaux | Jumeaux, module temps propre | Conserver l'application numérique 10/6 et les intégrales du scénario |
| Même article — §4 maximalité inertielle | Fondations, article 4 | Conserver la preuve, mais borner explicitement Minkowski simplement connexe, événements fixés et trajectoires temporelles admissibles |
| Même article — §5 accélération non additive | Jumeaux, module asymétrie | Consolider avec la section 4 de l'article asymétrie ; éviter la répétition |
| Même article — §6 expérience de symétrie | Jumeaux, module asymétrie | Conserver comme contre-exemple à l'explication « l'accélération fait vieillir moins » ; fusionner avec l'expérience déjà présente en asymétrie |
| Même article — §7 tests expérimentaux (muons, Hafele–Keating, horloges optiques) | Fondations, article 4 | Conserver les trois familles de tests et leurs sources ; prévoir un renvoi bref depuis l'application jumeaux |
| `simultaneite-relativite-restreinte.mdx` — §1 synchronisation | Fondations, article 3 | Conserver la procédure opérationnelle et ses hypothèses |
| Même article — §2 référentiels et découpages du maintenant | Fondations, article 3 | Conserver la transformation et la simultanéité relative |
| Même article — §3 application au demi-tour | Jumeaux, module simultanéité | Conserver les calculs 1,8/8,2, la différence de 6,4 ans et le cas du demi-tour fini |
| Même article — §4 trois notions | Fondations article 3 + rappel dans jumeaux | Définir lecture locale, date attribuée et signal reçu une fois ; réutiliser sans redéfinir longuement |
| `asymetrie-paradoxe-jumeaux.mdx` — §§1–3 | Jumeaux, module asymétrie | Conserver réciprocité locale, accéléromètre, référentiels successifs et trajectoire globale |
| Même article — §4 accélération et vieillissement | Jumeaux, module asymétrie | Conserver comme synthèse ; renvoyer à la preuve générale de maximalité des fondations |
| Même article — §5 expérience de symétrie | Jumeaux, module asymétrie | Conserver ; fusionner avec le doublon de l'actuel article temps propre |

### Entrée des jumeaux : contenu à dégonfler, médias à préserver

Le fichier `paradoxe-des-jumeaux.mdx` révèle actuellement trop tôt une partie de la résolution :

- `Le scénario de référence` donne déjà les durées 10 ans et 6 ans.
- `Pourquoi la réciprocité ne conduit-elle pas à une contradiction ?` explique déjà le changement de référentiel et les dates 1,8/8,2.
- `Explorer le demi-tour` place `<TwinsExplorer />` avant l'article qui construit la simultanéité.
- `Le résultat en bref` livre la conclusion complète sur la différence d'âge et l'asymétrie.

Cible après validation R0 : conserver le cadre et les paramètres du scénario, mais laisser les durées finales et les dates attribuées aux articles qui les démontrent ; transformer le paragraphe sur la réciprocité en question ouverte ; retirer du parcours jumeaux la rubrique « Préparation recommandée — Partir de la mécanique classique » et renvoyer plutôt vers l'article 2 des fondations comme application secondaire ; déplacer l'explorateur interactif dans l'article de simultanéité, après le calcul ; déplacer la synthèse finale après le noyau essentiel.

Le composant `<TwinsExplorer />` doit être conservé, pas supprimé. `<TwinsConceptDiagrams />` doit également être conservé : ses diagrammes de composition, de temps propre et de lignes d'univers devront être distribués dans les articles qui enseignent effectivement ces notions ou dans une synthèse post-parcours. Les alternatives textuelles, interactions clavier, états initiaux et rendus mobiles devront être vérifiés après déplacement.

### Règles de migration

- Ne pas dupliquer une démonstration complète entre fondations et jumeaux ; préférer un résultat démontré une fois et une application qui le cite.
- Ne pas supprimer les preuves expérimentales ni les références lors du déplacement ; conserver leur provenance et leurs localisateurs.
- Ne pas confondre déplacement de contenu, changement de `series` / `seriesOrder` / `seriesRole` et ordre des prérequis.
- Préserver les slugs ou fournir des redirections si une page change d'appartenance ou d'URL.
- Réexécuter les contrôles de contenu, liens internes, médias, navigation, responsive et accessibilité après migration.


## 13.14 Contrôle mathématique ciblé — maximalité inertielle

La preuve déjà présente dans `temps-propre-paradoxe-jumeaux.mdx` est mathématiquement cohérente dans le cadre annoncé. Pour deux événements séparés par un intervalle de genre temps dans le Minkowski standard, il existe un référentiel inertiel où ils ont le même lieu spatial. Dans ce référentiel, toute trajectoire temporelle future reliant ces événements vérifie :

`dτ/dt = √(1−v²/c²) ≤ 1`.

En intégrant entre les deux coordonnées temporelles fixées, on obtient `τ ≤ Δt`. L'égalité exige `v=0` presque partout dans ce référentiel : la ligne d'univers inertielle qui relie les événements maximise donc le temps propre. Dans le scénario Simon/Kara, Simon suit cette ligne et Kara une autre trajectoire entre les mêmes événements.

**Hypothèses à conserver dans la version fondations :**
- les deux événements sont fixés et séparés par un intervalle de genre temps ;
- les trajectoires comparées sont futures et temporelles ;
- l'espace-temps est le Minkowski standard, sans identification topologique ;
- la comparaison porte sur les mêmes événements, et non sur des durées coordonnées prises dans des référentiels différents.

La formulation « Minkowski simplement connexe » sert ici à exclure les identifications topologiques ; elle ne doit pas être présentée comme une hypothèse technique supplémentaire de l'inégalité dans les coordonnées de Minkowski standard. En espace-temps courbe, une géodésique peut maximiser localement le temps propre avant des points conjugués, mais la maximalité globale dépend de la géométrie et de la topologie. Ne jamais généraliser en « toute géodésique maximise toujours le temps propre ».

Ce contrôle confirme la faisabilité du transfert vers l'article 4 des fondations ; il ne remplace pas la revue scientifique de toutes les autres affirmations ou controverses.


## 13.15 Projection cible de `src/data/twins-series.ts` et des métadonnées

La migration devra rester alignée sur le contrat générique de série : `seriesOrder` est l'ordre canonique ; `seriesTrack` et `seriesRole` qualifient l'appartenance et la fonction. Ne pas créer une seconde liste d'ordre dans `twinsSeries`.

| Élément actuel | Cible après validation R0 |
|---|---|
| `overview` : l'entrée « pose le scénario et ses résultats » | Dire qu'elle pose la question et les événements, sans annoncer les résultats |
| `prerequisites` globaux : Lorentz est utilisé mais non construit | Distinguer les prérequis minimaux de l'entrée des prérequis locaux des articles calculatoires, couverts par la série fondations |
| Étape `00` entrée | Garder `seriesOrder: 0`, supprimer les durées 10/6 de `idea`, `relations` et `example`, ne plus expliquer 1,8/8,2 ; renvoyer vers les épisodes qui établissent ces résultats |
| Étape `01` composition | Retirer de `twinsSeries.steps` ; réaffecter l'article existant à l'article 2 des fondations, sans changer son slug si cela n'est pas nécessaire |
| Étape `02` temps propre | Devient le premier module d'application des jumeaux (`seriesOrder: 1`) ; objectifs, notions et preuves décrivent le calcul 10/6, avec renvoi au socle général de l'article 4 des fondations |
| Étape `03` simultanéité | Devient `seriesOrder: 2` ; conserver l'application 1,8/8,2 et déplacer la construction générale de synchronisation/Lorentz vers l'article 3 des fondations |
| Étape `04` asymétrie | Devient `seriesOrder: 3` ; conserver la synthèse, sans répéter la preuve de maximalité |
| Étape `05` Doppler | Devient `seriesOrder: 4`, reste complément observationnel facultatif |
| Étape `06` trois voyageurs | Devient `seriesOrder: 5`, reste extension facultative |
| Dépendance `01 → 03` « Préparation recommandée » | Supprimer ; la composition n'est plus un prérequis ni une étape interne des jumeaux |
| Dépendances `02 → 03 → 04` | Renuméroter en `01 → 02 → 03`, sans changer le sens pédagogique |
| Dépendances vers Doppler et trois voyageurs | Renuméroter selon les nouveaux indices, conserver leur caractère facultatif et leurs prérequis effectifs |
| `dependencyNote` et liens de l'entrée | Expliquer l'autonomie de l'entrée, les prérequis locaux des calculs et le renvoi vers les fondations ; ne plus présenter la composition comme une préparation interne |

Le slug de la série fondations et les valeurs exactes de `seriesTrack`/`seriesRole` devront être pris dans le contrat existant ou validés avant implémentation ; ils ne sont pas inventés dans ce plan.
