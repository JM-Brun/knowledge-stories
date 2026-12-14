# Audit de traçabilité éditoriale — séries Karatsuba et paradoxe des jumeaux

**Date de l'inspection :** 14 décembre 2026  
**Périmètre :** les 12 fichiers `src/content/articles/*.mdx` appartenant aux deux séries, les modèles `src/data/karatsuba-series.ts`, `src/data/twins-series.ts` et leur projection `src/data/series.ts`.  
**Statut :** audit documentaire et éditorial ; ne vaut ni validation scientifique exhaustive ni validation du rendu.

## 1. Résultat exécutif

L'inventaire confirme 5 articles Karatsuba (ordres 1–5) et 7 articles jumeaux (ordres 0–6), sans trou d'ordre. Les 12 articles sont en `status: review` : ils ne doivent pas être présentés comme une série publiée/indexable.

Les 12 articles possèdent désormais des `learningObjectives` (les sept articles jumeaux depuis la fusion de #509). La traçabilité reste cependant incomplète dans les frontmatters :

- les sept frontmatters jumeaux omettent `concepts` ; le schéma Astro/Zod autorise ce champ et lui applique `default([])`, donc l'absence dans le YAML devient une liste vide à l'exécution ;
- les articles Karatsuba 1 et 2 renseignent un concept canonique, tandis que les articles 3, 4 et 5 ont `concepts: []` ;
- les articles relient déjà Wiki Knowledge dans leur corps, mais les liens éditoriaux ne constituent pas à eux seuls une relation machine-readable entre article et concept ;
- les articles de frontière théorique et FFT contiennent des sources datées et des distinctions de statut utiles ; la vérification des versions actuelles des prépublications reste nécessaire avant publication.

Ne pas corriger cette lacune en recopiant les fiches canoniques de Wiki Knowledge dans Knowledge Stories. Le dépôt public doit conserver une projection éditoriale légère ; le registre de concepts, sources et claims reste dans Wiki Knowledge.

## 2. Inventaire comparatif

| Série | Ordres | Articles | Durée déclarée | Statut |
|---|---:|---:|---:|---|
| Karatsuba | 1–5 | 5 | 63 min | 5/5 review |
| Jumeaux | 0–6 | 7 | 63 min | 7/7 review |

Pour les jumeaux, le parcours essentiel correspond à l'entrée (9 min) puis temps propre (12), simultanéité (9) et asymétrie (9), soit **39 minutes indicatives**. Composition des vitesses (7 min) est une préparation recommandée, Doppler (8 min) un complément et trois voyageurs (9 min) une extension. Les durées sont des estimations frontmatter, pas des mesures.

## 3. Matrice de traçabilité éditoriale

Les notions ci-dessous sont une lecture éditoriale des objectifs, sections et relations existants. Elles ne remplacent pas le registre canonique des concepts et claims de Wiki Knowledge.

### 3.1 Paradoxe des jumeaux

| Ordre / article | Fonction dans le parcours | Concepts à tracer | Preuves / sources mobilisées | Diagnostic |
|---|---|---|---|---|
| 0 — `paradoxe-des-jumeaux` | Poser le scénario et séparer résultat et explication | événement, référentiel inertiel, facteur de Lorentz, temps propre, simultanéité, signal reçu | Einstein (1905), Langevin (1911), Nordmann (1922), Borella (1996), Pössel / Einstein Online, archives SFP | Bonne carte d'entrée. Veiller à ne pas faire passer le résultat numérique (10 ans / 6 ans) pour une résolution du paradoxe. |
| 1 — `composition-vitesses-relativite` | Préparation facultative | transformations de Galilée et Lorentz, composition colinéaire, limite classique, convention de signe | Einstein (1905), §§1 et 5 | Une source primaire est pertinente pour la dérivation annoncée. Elle ne construit pas à elle seule une introduction complète aux postulats ; cette limite est explicitement assumée. |
| 2 — `temps-propre-paradoxe-jumeaux` | Première étape essentielle : définir et calculer la durée propre | événement, ligne d'univers, intervalle de Minkowski, temps propre, géodésique inertielle | Einstein (1905), Pössel, da Câmara et al. (2025), Hafele–Keating (1972), Bailey et al. (1977), Chou et al. (2010) | Partie la mieux étayée empiriquement. La maximalité doit rester bornée aux hypothèses annoncées : Minkowski standard, mêmes événements d'extrémité, trajectoires temporelles admissibles. |
| 3 — `simultaneite-relativite-restreinte` | Deuxième étape essentielle : dater les événements distants | synchronisation d'Einstein, temps coordonnée, simultanéité, transformation de Lorentz | Einstein (1905), Pössel | La source primaire est pertinente. Faire apparaître les conventions de signe et distinguer explicitement simultanéité et réception optique. |
| 4 — `asymetrie-paradoxe-jumeaux` | Troisième étape essentielle : réconcilier les descriptions | accélération propre, référentiel inertiel, trajectoire par morceaux, changement de simultanéité, temps propre | Pössel ; Scott A. Hughes, MIT 8.033 (2024) | Bonne séparation entre accélération et différence de temps propre. La résolution doit s'appuyer sur le changement de référentiel et les trajectoires complètes, pas sur une formule « l'accélération ralentit l'horloge ». |
| 5 — `signaux-doppler-relativiste` | Complément observationnel | émission, réception, fréquence, Doppler relativiste, temps de propagation | Pössel ; références de relativité/Doppler indiquées dans l'article | Complément utile si les facteurs et conventions sont contrôlés. Ne pas le présenter comme nécessaire au calcul des temps propres. |
| 6 — `trois-voyageurs-deux-planetes` | Extension de transfert | ligne d'univers par morceaux, rencontre, temps propre cumulé, comparaison locale | Références de relativité indiquées dans l'article | La valeur pédagogique est de forcer la définition des événements communs. Vérifier les calculs du scénario à partir des données et non seulement la cohérence de la narration. |

**Observation de modèle :** les sept frontmatters jumeaux omettent `concepts`, mais le schéma `src/content.config.ts` définit déjà ce champ comme une liste d'identifiants slugifiés, avec unicité et valeur par défaut vide. Le problème n'est donc pas un manque de capacité du schéma : c'est une couverture éditoriale non renseignée. Les identifiants candidats doivent être vérifiés dans Wiki Knowledge et ne doivent pas être considérés comme stables pour publication tant que leur fiche canonique est en `lifecycle: draft`.

### 3.2 Multiplication rapide / Karatsuba

| Ordre / article | Fonction dans le parcours | Concepts à tracer | Preuves / sources mobilisées | Diagnostic |
|---|---|---|---|---|
| 1 — `karatsuba-multiplication` | Construire l'identité et l'algorithme | découpage en blocs, terme croisé, récursion, identité de Karatsuba | Karatsuba (1962) et références algorithmiques présentes | Le concept canonique `multiplication-de-karatsuba` est déjà relié. Vérifier que l'exemple pas à pas et le code respectent les tailles inégales et le chiffre supplémentaire des sommes. |
| 2 — `complexite-multiplication-karatsuba` | Démontrer la borne | récurrence, arbre de récursion, théorème maître, coût des additions | Références de complexité et documentation d'implémentation présentes | Le concept Karatsuba est relié et le prérequis vers l'article 1 est explicite. Maintenir la distinction entre modèle équilibré et comportement de l'implémentation. |
| 3 — `multiplication-rapide-et-preuves-2026` | Généraliser par évaluation-interpolation | polynôme, évaluation, interpolation, Toom–Cook, exactitude des divisions | Toom (1963), Math-Net et fac-similé ; GNU MP 6.3.0 ; documentation d'implémentation | `concepts: []` malgré un contenu conceptuel riche. C'est une lacune de liaison, pas une preuve d'absence de concepts. Ne pas confondre l'article historique de Toom et la variante Toom–3 concrète. |
| 4 — `multiplication-fft-convolution-2026` | Changer d'échelle par convolution et FFT | produit polynomial, convolution linéaire/circulaire, DFT/FFT, racines de l'unité, NTT, exactitude | Cooley–Tukey (1965), Schönhage–Strassen (1971), Gaudry et al. (2007), documentation FLINT | `concepts: []` malgré le cœur technique de l'article. Très bonne distinction entre FFT complexe, NTT et calcul exact ; l'article indique correctement que Cooley–Tukey ne prouve pas seul les garanties d'une NTT. |
| 5 — `frontiere-theorique-multiplication-entiere-2026` | Approfondissement théorique facultatif | modèle de calcul, borne asymptotique, preuve écrite/formalisée, Lean, borne conditionnelle/inconditionnelle | Schönhage–Strassen (1971), Harvey–van der Hoeven (2021), prépublications OpenAI, Cui–Liu–Woodruff et artefacts Lean | `concepts: []` malgré une forte densité notionnelle. Les versions, commits, statuts de preuve et dates de consultation sont explicités ; réaudit indispensable avant toute publication, car le sujet évolue rapidement. |

**Observation de modèle au moment de l'inventaire initial :** les articles 3 à 5 avaient explicitement `concepts: []`. Le dépôt Wiki Knowledge ne contenait alors qu'une fiche spécialisée pour Karatsuba parmi les notions centrales de la série. La suite de travail du 14 décembre a depuis créé deux propositions canoniques en brouillon dans [Wiki Knowledge #662](https://github.com/JM-Brun/wiki-knowledge/pull/662) : `multiplication-toom-cook` et `convolution-et-transformees-de-fourier-rapides`. Les articles 3 à 5 sont reliés à ces identifiants dans [Knowledge Stories #622](https://github.com/JM-Brun/knowledge-stories/pull/622). Les concepts restent en `lifecycle: draft` et les relations éditoriales ne valent pas validation scientifique.

### 3.3 Candidats de liaison déjà présents dans Wiki Knowledge

L'inventaire de `JM-Brun/wiki-knowledge` confirme les IDs suivants. Les fiches correspondantes portent toutefois actuellement `lifecycle: draft` : ils sont donc des candidats de liaison pour le travail éditorial, pas une validation de maturité canonique ou de publication.

| Article jumeaux | IDs canoniques existants candidats | Réserve |
|---|---|---|
| `paradoxe-des-jumeaux` | `paradoxe-des-jumeaux`, `temps-propre`, `simultaneite-relativiste` | L'article d'entrée cite aussi lignes d'univers, Minkowski et signaux ; limiter la liste aux notions réellement mobilisées dans l'article. |
| `composition-vitesses-relativite` | `composition-relativiste-des-vitesses`, `transformation-de-lorentz` | Vérifier que la fiche Lorentz est bien présente et relue avant de la référencer. |
| `temps-propre-paradoxe-jumeaux` | `temps-propre`, `espace-temps-de-minkowski`, `ligne-d-univers` | Le concept de maximalité doit être formulé avec ses hypothèses, sans l'ériger en loi sans domaine. |
| `simultaneite-relativite-restreinte` | `simultaneite-relativiste`, `synchronisation-des-horloges`, `transformation-de-lorentz` | Trois notions proches mais distinctes ; vérifier que les sections de l'article les développent effectivement. |
| `asymetrie-paradoxe-jumeaux` | `acceleration-propre-et-referentiels-inertiels`, `temps-propre`, `ligne-d-univers` | L'accélération propre ne doit pas être présentée comme cause additive de la différence d'âge. |
| `signaux-doppler-relativiste` | `effet-doppler-relativiste` | Lien direct ; ajouter simultanéité seulement si l'article la développe, pas par simple proximité. |
| `trois-voyageurs-deux-planetes` | `ligne-d-univers`, `temps-propre`, `paradoxe-des-jumeaux` | L'extension doit être reliée aux concepts effectivement utilisés pour calculer les rencontres. |

Pour Karatsuba, `multiplication-de-karatsuba` est le seul ID spécialisé identifié dans l'inventaire actuel. Il peut être conservé pour les deux premiers articles. Aucun ID ne doit être fabriqué pour Toom–Cook, FFT/convolution ou la frontière des preuves : les fiches canoniques correspondantes restent à créer ou à identifier dans Wiki Knowledge. Une fois les concepts validés, l'article peut référencer plusieurs IDs ; le champ n'est pas limité à un seul concept.

## 4. Constats transversaux

### 4.1 Objectifs pédagogiques

- Les 12 frontmatters ont des objectifs d'apprentissage.
- Les objectifs des jumeaux ont été ajoutés par la PR #509 (fusionnée le 10 décembre 2026).
- Présence ne signifie pas encore vérification : il reste à relier chaque objectif à une section, une preuve ou un exercice observable.
- Certains objectifs d'articles d'entrée sont des objectifs de navigation et de distinction ; ils ne doivent pas être évalués comme des démonstrations mathématiques.

### 4.2 Sources et indépendance

Le nombre de références par article varie fortement (de 1 à 12 dans l'échantillon inspecté). Ce nombre ne mesure ni la qualité ni l'indépendance des preuves. Les sources partagées entre articles ne sont pas des corroborations indépendantes. Les sources primaires, secondaires, documentations et prépublications doivent conserver leur statut distinct.

Points de vigilance :
- Einstein (1905) est une source primaire historique pour les postulats et transformations, pas une source expérimentale moderne.
- Hafele–Keating, Bailey et Chou étayent des tests expérimentaux de la relativité, mais ne constituent pas des expériences reproduisant littéralement le scénario narratif des jumeaux.
- La documentation GNU MP / FLINT renseigne les choix d'implémentation et seuils ; elle ne remplace pas les preuves algorithmiques.
- Les prépublications et dépôts de preuve formelle de la série théorique doivent être épinglés à des versions et décrits selon leur périmètre exact.

### 4.3 Dépendances et navigation

- Les jumeaux distinguent correctement ordre de lecture et dépendances : préparation facultative, parcours essentiel, complément, extension.
- Karatsuba progresse du mécanisme à l'analyse, puis à Toom–Cook, FFT et frontière théorique.
- Les relations `relatedArticles` sont des liens éditoriaux, pas toujours des prérequis. Ne pas les interpréter automatiquement comme un graphe de dépendance.
- La projection `src/data/series.ts` duplique titre/question des modèles de série. La divergence de question détectée a été corrigée dans la PR #622. À terme, dériver les cartes de la source de vérité plutôt que multiplier les comparaisons de copies.

### 4.4 Autonomie et statut public

Les douze articles ont `status: review`. Les routes Atelier et les liens vers Wiki Knowledge sont utiles à la revue, mais un article public doit rester intelligible sans accès à la base privée. Avant publication, contrôler les liens, les éventuels identifiants ou chemins internes et la cohérence entre statut, canonical URL, indexation et navigation.

## 5. Décisions recommandées

1. **Ne pas dupliquer le registre canonique.** Faire de Wiki Knowledge la source de vérité pour concepts, sources et claims ; Knowledge Stories ne conserve que les identifiants et les relations éditoriales nécessaires à l'affichage.
2. **Résoudre la lacune concepts avant d'ajouter un validateur.** Le schéma Astro/Zod autorise déjà `concepts` et contrôle le format slugifié ainsi que l'unicité. Les deux fiches manquantes prioritaires Toom–Cook et convolution/FFT sont proposées dans Wiki Knowledge #662 ; les liens des articles sont proposés dans Knowledge Stories #622. Les autres notions (modèles de calcul, détails de NTT et formalisation) ne doivent être ajoutées que si les articles les enseignent réellement et si des sources adéquates sont enregistrées.
3. **Construire une table de couverture objectif → section → vérification.** Elle doit distinguer compréhension, calcul, démonstration, interprétation et navigation.
4. **Auditer les claims sensibles par renvoi au registre canonique.** Priorité aux hypothèses du théorème de maximalité du temps propre, au demi-tour/simultanéité, aux facteurs Doppler, à l'exactitude FFT/NTT et au statut des résultats sub- n log n.
5. **Ne pas lancer une CI par série.** Ajouter les contrôles au mécanisme de validation éditoriale existant, après définition du contrat ; tests locaux ou scripts réutilisables avant toute automatisation coûteuse.
6. **Ne pas marquer #246 comme terminée.** L'inventaire et les durées sont couverts ; les objectifs sont présents ; la traçabilité concepts/preuves, l'autonomie, les liens, la confidentialité et le rendu restent à valider.

## 6. Contrôles effectués et limites

Contrôles effectués le 14 décembre 2026 :
- lecture des deux modèles de série et de la projection `series.ts` ;
- lecture des 12 frontmatters et inventaire des objectifs, sources, concepts, prérequis, liens et durées ;
- lecture des sections principales des 12 articles ;
- comparaison avec les constats et critères de l'issue #246.

Non effectués :
- build Astro, tests de schéma et rendu navigateur ;
- contrôle exhaustif de chaque calcul et de chaque référence externe ;
- audit d'accessibilité, responsive, indexation et liens en production ;
- relecture indépendante de toutes les preuves scientifiques.

Ce document est un état de travail daté. Toute modification d'article doit conduire à actualiser uniquement les lignes et contrôles affectés, et non à recommencer l'audit complet.


## 7. Mise à jour du suivi — 14 décembre 2026, 16:53 UTC

Depuis l'inventaire initial, le chantier de traçabilité a progressé :

- [Wiki Knowledge #662](https://github.com/JM-Brun/wiki-knowledge/pull/662) propose deux fiches canoniques en brouillon : évaluation-interpolation / Toom–Cook et convolution / TFD / FFT / NTT. Le registre, la taxonomie et les index mathématiques sont mis à jour dans la même PR.
- [Knowledge Stories #622](https://github.com/JM-Brun/knowledge-stories/pull/622) renseigne les identifiants canoniques des trois articles Karatsuba dont le champ `concepts` était vide.
- Les sept articles jumeaux sont déjà concernés par [Knowledge Stories #622](https://github.com/JM-Brun/knowledge-stories/pull/622).
- Les PR #662 et #622 sont ouvertes et fusionnables à cette vérification ; elles restent en brouillon.

Les trois familles d'articles ont donc maintenant une proposition de couverture article → concepts. La couverture ne devient effective sur la branche principale qu'après fusion coordonnée des PR, dans l'ordre Wiki Knowledge #662 puis Knowledge Stories #622. Les concepts restent en draft ; le statut des articles reste review.

### Contrôles de cohérence ciblés

Le test existant `tests/test_taxonomy_navigation.py` exige que chaque ID de concept affecté à un index taxonomique apparaisse explicitement dans cet index sous forme ``id``. Les deux IDs ajoutés sont maintenant visibles dans `wiki/concepts/mathematiques/index.md`. Les tests `wk-semantic check-corpus`, `wk-sync --registry-only`, `wk-lint` et le build complet n'ont pas été exécutés dans cette session ; la CI n'a pas été déclenchée.

La PR #662 a été corrigée après inspection pour préserver les commandes LaTeX et les retours à la ligne Markdown, intégrer les liens dans les sections de navigation existantes (sans créer de doublons) et limiter la provenance de la fiche Toom à la source primaire Toom (1963).

### Synchronisation des branches et vocabulaire contrôlé — 14 décembre 2026, 16:54 UTC

Le dépôt principal a avancé avec la fusion de la PR #616 pendant cette passe. Les branches des PR #610 et #615 avaient donc divergé d'un commit. J'ai intégré le commit courant de `main` dans chacune sans écraser leurs changements ; les comparaisons indiquent maintenant `ahead` avec `behind: 0`. Les PR #610, #615 et #618 ont été consolidées dans [Knowledge Stories #622](https://github.com/JM-Brun/knowledge-stories/pull/622), qui reprend leurs 11 changements de métadonnées. Le suivi actif est désormais limité à #614 (rapport), #622 (métadonnées des deux séries) et Wiki Knowledge #662 (concepts canoniques).

Les deux nouveaux concepts de Wiki Knowledge utilisent désormais uniquement des tags présents dans `wiki/TAGS.yml` (`mathematiques`, `informatique`, `complexite`). Les notions plus spécifiques restent dans `topics`, conformément à la distinction du vocabulaire contrôlé. Le contrôle automatisé `wk-lint` n'a pas été exécuté ; cette vérification est une inspection des listes de tags, pas un résultat de test.

La fusion reste à coordonner : Wiki Knowledge #662 d'abord, puis Knowledge Stories #622. La PR #614 documente l'audit ; #622 dépend de #662. Aucune n'est fusionnée à ce stade.


### Réduction du nombre de PR — 14 décembre 2026, 17:03 UTC

Pour éviter de laisser trois PR de métadonnées presque indépendantes ouvertes dans le même dépôt, les changements de #610 (question directrice), #615 (concepts des sept articles jumeaux) et #618 (concepts des trois articles Karatsuba) ont été regroupés dans [Knowledge Stories #622](https://github.com/JM-Brun/knowledge-stories/pull/622).

La comparaison Git confirme 11 fichiers modifiés, sans retard sur `main`. Les trois anciennes PR #610, #615 et #618 sont fermées comme supersédées après transfert de leurs changements dans #622. La dépendance envers Wiki Knowledge #662 est conservée explicitement : les nouveaux IDs Toom–Cook et convolution/FFT ne sont pas encore dans la branche principale.


## 8. Traçabilité des objectifs d'apprentissage vers les sections

**Méthode :** lecture des blocs `learningObjectives` et des titres de sections des douze fichiers MDX sur `main`, le 14 décembre 2026. La table indique où le lecteur est censé acquérir chaque capacité. Elle ne prouve ni que la section suffit à atteindre l'objectif, ni que celui-ci est effectivement évalué par un exercice. Les ancres exactes et le rendu n'ont pas été testés dans un navigateur.

| Article | Objectifs regroupés | Sections qui portent l'objectif | Diagnostic de couverture textuelle |
|---|---|---|---|
| Jumeaux — entrée | Distinguer temps propre, simultanéité et signaux ; comprendre l'asymétrie ; naviguer dans le dossier | « Pourquoi la réciprocité ne conduit-elle pas à une contradiction ? », « Le demi-tour change la simultanéité attribuée à distance », « Trois notions temporelles à ne pas confondre », « Parcours du dossier » | Bonne fonction d'orientation. L'article annonce les démonstrations mais ne doit pas les remplacer. |
| Composition des vitesses | Hypothèses galiléennes ; appliquer Lorentz ; retrouver la limite classique et la vitesse de la lumière | « 1. L'addition des vitesses dans la mécanique classique », « 2. La lumière met cette règle en défaut », « 3. D'où vient cette formule ? », « 4. Ce qui change réellement » | Alignement direct. Vérifier dans le rendu que la dérivation et les conventions de signe sont lisibles. |
| Temps propre | Définir événements/référentiels/lignes d'univers ; dériver et calculer le temps propre ; démontrer la maximalité ; distinguer géométrie et accélération propre | « 1. Événements, référentiels et trajectoires », « 2. De l'intervalle de Minkowski au temps propre », « 3. Le calcul des deux jumeaux », « 4. Pourquoi la trajectoire inertielle maximise-t-elle le temps propre ? », « 5. L'accélération n'est pas une pénalité ajoutée au calcul » | Couverture structurelle forte. L'objectif de maximalité doit rester borné au cadre plat et aux événements temporellement séparés fixés ; les limites topologiques/curves sont à renvoyer vers la synthèse avancée. |
| Simultanéité | Synchroniser ; dériver la relativité de la simultanéité ; appliquer au demi-tour et distinguer signal reçu | « 1. Synchroniser des horloges éloignées », « 2. Deux référentiels, deux découpages du maintenant », « 3. Application au demi-tour des jumeaux », « 4. Trois notions à ne pas confondre » | Alignement direct. La construction des transformations de Lorentz depuis les postulats reste un arbitrage de périmètre dans l'issue #121. |
| Asymétrie | Localiser la réciprocité ; distinguer accélération de coordonnées et accélération propre ; comparer les trajectoires complètes | « 1. Ce qui est réellement symétrique », « 2. Ce que mesure un accéléromètre », « 3. Une trajectoire inertielle, deux segments pour le voyageur », « 4. L'accélération est-elle la cause du vieillissement différentiel ? » | Bonne correspondance. Éviter toute phrase qui transforme le demi-tour en cause additive du temps propre. |
| Signaux et Doppler | Distinguer dates attribuées et lumière reçue ; calculer les facteurs Doppler ; reconstruire la cadence des tops | « 1. Voir n'est pas dater à distance », « 2. L'effet Doppler relativiste », « 3. Compter les tops dans le voyage idéal », « 4. Pourquoi le paradoxe ne se résout-il pas par la seule observation ? » | Alignement direct. Contrôler les conventions de signe, les phases d'émission/réception et la continuité des tops dans les figures. |
| Trois voyageurs | Formaliser les trajectoires et rencontres ; calculer les temps propres par segments ; interpréter les comparaisons | « 1. Définir précisément le scénario », « 2. Organiser les trois trajectoires », « 3. Calculer les durées propres », « 4. Interpréter le résultat sans règle simpliste », « 5. Ce que les rencontres permettent réellement d'affirmer » | Progression cohérente. L'exercice doit faire identifier les événements communs avant de comparer les montres. |
| Karatsuba — mécanisme | Décomposer en blocs ; dériver l'identité ; calculer un exemple ; distinguer identité et complexité récursive | « Le mécanisme : une multiplication en moins », « Un exemple pas à pas », « Un algorithme récursif, pas seulement une identité », « Pourquoi Karatsuba est-il plus rapide ? » | Bonne correspondance, avec exemple et exercices de transfert présents. |
| Complexité de Karatsuba | Établir la récurrence ; démontrer l'ordre ; distinguer tailles idéales et exactes ; compter les feuilles | « Suivre un appel concret jusqu'à la récurrence », « Analyser la récurrence… », « Compter les multiplications aux feuilles », « Une précision sur les tailles réelles des blocs », « Vérifier une borne par induction » | Couverture structurée. Les modèles d'arrondi et les hypothèses du théorème maître doivent rester explicites. |
| Toom–Cook | Représenter par polynômes ; expliquer l'évaluation ; interpoler exactement ; relier à Karatsuba | « 2. De Karatsuba à Toom–Cook : penser en polynômes », « 2.1 Le changement de représentation », « 2.2 Toom–Cook à trois blocs », « Vérifier l'interpolation sur un exemple numérique », « Repère historique : l'article de Toom (1963) » | Très bon alignement annoncé par les sections. La PR #622 ajoute les IDs ; le concept canonique correspondant reste proposé en draft dans #662. |
| FFT et convolution | Relier produit et convolution ; expliquer TFD ; justifier le padding ; distinguer calcul approché et exact | « 1.1 Le produit de polynômes est une convolution », « 1.2 L'idée de la transformée de Fourier discrète », « 1.3 Un point crucial : éviter la convolution circulaire », « 1.4 Comment cela devient-il une multiplication exacte d'entiers ? » | Alignement direct. La NTT et les garanties exactes doivent être traitées sans confondre les modèles de calcul. |
| Frontière théorique | Comparer les bornes et modèles ; distinguer les statuts de preuve ; séparer bornes conditionnelles/inconditionnelles ; relativiser l'intérêt pratique | « 1. Les résultats et leurs statuts de preuve », « 2. Comment lire ces résultats », « 3. Pour vérifier que l'on a compris » | Bonne architecture argumentative. Le principal risque n'est pas l'absence de section, mais l'obsolescence rapide des statuts et la confusion entre preuve d'un résultat apparenté et preuve du manuscrit discuté. |

### Constat transversal

1. **Présence :** les 12 articles ont des objectifs et des sections qui leur correspondent ; aucune lacune grossière « objectif sans section identifiable » n'apparaît dans cette lecture.
2. **Évaluation :** cette correspondance est essentiellement narrative. Les articles Karatsuba comportent des vérifications et exercices explicites ; les articles jumeaux s'appuient davantage sur le raisonnement, les schémas et les explorateurs. Il reste à décider quels objectifs nécessitent une question de contrôle observable, sans ajouter artificiellement un exercice à chaque paragraphe.
3. **Autonomie :** les articles de parcours essentiel doivent définir leurs termes avant usage ou renvoyer explicitement vers le bon chapitre. Une section qui porte un objectif ne suffit pas si elle dépend d'un concept jamais défini.
4. **Rendu :** titres, tableaux, formules, visualisations, alternatives textuelles et navigation précédente/suivante restent à contrôler sur le site ; le présent audit n'est pas un audit UX.
5. **Maintenance :** à chaque modification d'un objectif ou d'un titre de section, ne mettre à jour que la ligne concernée. Ne pas refaire les douze audits si le changement est localisé.



## 9. Autonomie de la projection Atelier et références internes — 14 décembre 2026

### Constat

Le contrôle des 12 articles a révélé une non-conformité au critère de l'issue #246 relatif à l'absence de divulgation de chemins ou artefacts internes : chacun contenait en fin de page une section « Dans Wiki Knowledge » qui exposait des URL vers des fichiers du dépôt privé `JM-Brun/wiki-knowledge`. Trois articles Karatsuba contenaient en outre des liens directs vers des fiches de sources privées dans leur corps de texte. Un article des jumeaux (trois voyageurs) renvoyait également à deux concepts privés.

Ces liens n'étaient pas des références bibliographiques publiques : ils exposaient la structure et les chemins d'un référentiel privé, sans garantir l'accès au lecteur de Knowledge Stories. Leur présence contredisait le principe d'autonomie de la projection éditoriale.

### Correction proposée dans Knowledge Stories #622

- Retrait des sections « Dans Wiki Knowledge » des douze articles.
- Retrait des liens directs vers les fiches privées de provenance Karatsuba, Slideserve et Toom.
- Conservation des références bibliographiques publiques (notice Math-Net, catalogue et fac-similé Toom, support CS4102, notes de cours, DOI et PDF éditeurs).
- Reformulation de deux passages afin que la portée des affirmations reste compréhensible sans renvoi à une fiche privée.
- Conservation des liens internes entre articles Atelier et des relations `concepts` dans les frontmatters : ces dernières sont des métadonnées structurées non rendues dans le corps de l'article.

### Contrôle après modification

Sur la branche de [Knowledge Stories #622](https://github.com/JM-Brun/knowledge-stories/pull/622), inspection des douze fichiers MDX :
- zéro URL `github.com/JM-Brun/wiki-knowledge` ;
- zéro section `## Dans Wiki Knowledge` ;
- les douze blocs `learningObjectives` sont présents ;
- les champs `concepts` restent renseignés pour les articles concernés ;
- les liens bibliographiques publics et les liens internes de parcours ont été conservés.

Ce contrôle est une inspection textuelle des fichiers source, pas un test de rendu ou une preuve que chaque URL publique répond encore.

### Questions directrices

Le même contrôle a révélé une divergence mineure mais réelle entre le registre `src/data/series.ts` et la vue détaillée `src/data/karatsuba-series.ts` : la question du registre omettait « d'une multiplication ». Elle est alignée dans #622. La question de la série des jumeaux est également alignée entre le registre et `twins-series.ts`.

### Portée et limites

Cette correction rend la projection Atelier plus autonome et évite d'exposer des chemins de dépôt privé. Elle ne transforme pas les articles en contenus publiés : les douze articles restent `status: review`, les pages Atelier restent `noindex`, et les concepts canoniques Toom–Cook / convolution restent `draft` dans Wiki Knowledge. La validation des preuves scientifiques, l'accessibilité, le responsive et le build restent à effectuer.
