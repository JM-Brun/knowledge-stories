# Refonte et migration — fondations de relativité et paradoxe des jumeaux

> **Statut :** modèle de migration proposé, audit de contenu effectué le 3 décembre 2026. Ce document réconcilie les deux StoryBlueprints existants ; il ne les remplace pas et ne vaut pas validation scientifique finale ni autorisation de publication.
>
> Suivis propriétaires : [Knowledge Stories #367](https://github.com/JM-Brun/knowledge-stories/issues/367) (architecture éditoriale), [#246](https://github.com/JM-Brun/knowledge-stories/issues/246) (contrat générique des séries), [#121](https://github.com/JM-Brun/knowledge-stories/issues/121) (validation transversale des jumeaux), [Wiki Knowledge #197](https://github.com/JM-Brun/wiki-knowledge/issues/197) (dossier documentaire des fondations), [Wiki Knowledge #167](https://github.com/JM-Brun/wiki-knowledge/issues/167) (dossier documentaire des jumeaux).

## 1. Décision d'architecture proposée

La refonte porte sur la **structure et les dépendances**, pas sur l'abandon des contenus. Elle sépare deux objets éditoriaux reliés :

1. **Fondations de relativité restreinte** : construire les outils généraux depuis la question de la constante c jusqu'au temps propre.
2. **Paradoxe des jumeaux** : appliquer ces outils à deux trajectoires entre les mêmes événements, puis résoudre l'apparente contradiction de réciprocité.

Cette séparation évite deux erreurs : transformer la série des jumeaux en cours complet de relativité ; ou faire du paradoxe une simple illustration sans enseigner les concepts qu'il mobilise.

### 1.1 Parcours des fondations — formule cible

| Ordre | Article candidat | Question centrale | Noyau à construire | Éléments hérités |
|---:|---|---|---|---|
| 0 | **La vitesse de la lumière : que signifie vraiment la constante c ?** | D'où vient la vitesse caractéristique de l'électromagnétisme, que signifie son invariance et pourquoi sa valeur numérique est-elle exacte ? | Onde électromagnétique dans le vide ; c = 1/√(μ₀ε₀) dans le cadre SI usuel ; distinction entre vitesse d'onde, invariance relativiste, valeur dimensionnée et définition du mètre. | Blueprint vitesse de la lumière §5.1–5.2 ; Maxwell ; BIPM/NIST ; statut de c. |
| 1 | **De Galilée à Lorentz : pourquoi les vitesses ne s'additionnent-elles plus ?** | Comment remplacer les transformations galiléennes tout en préservant la structure des lois physiques ? | Référentiels inertiels ; postulats ; homogénéité, isotropie et linéarité explicitées ; dérivation de Lorentz ; composition colinéaire comme conséquence. | Article composition-vitesses-relativite ; blueprint vitesse de la lumière §5.3 ; Einstein 1905. |
| 2 | **Quand l'espace et le temps cessent-ils d'être absolus ?** | Quelles conséquences découlent des transformations de Lorentz ? | Synchronisation ; simultanéité relative ; dilatation des durées ; contraction des longueurs ; distinction coordonnées/mesures locales/signaux. | Noyau général de simultaneite-relativite-restreinte ; blueprint vitesse de la lumière §5.3–5.4. |
| 3 | **L'espace-temps et le temps propre : que mesure une horloge ?** | Comment comparer des durées le long de trajectoires différentes ? | Intervalle de Minkowski ; genre temporel ; ligne d'univers ; dτ = dt√(1-v²/c²) dans un référentiel inertiel ; intégrale pour une vitesse variable ; interprétation par une horloge idéale. | Noyau général de temps-propre-paradoxe-jumeaux ; blueprint vitesse de la lumière §5.5 ; blueprint twin-paradox fondations. |

L'ordre 0–3 est un ordre de lecture, pas une affirmation que toute la physique de Maxwell ou l'histoire de l'éther soit un prérequis mathématique au paradoxe.

### 1.2 Branches conservées du blueprint « vitesse de la lumière »

Le blueprint existant contient huit étapes et ne doit pas être réduit à quatre sujets en supprimant le reste. Les sujets qui ne sont pas indispensables au calcul du paradoxe deviennent des branches identifiées :

| Sujet actuel | Destination cible | Statut par rapport aux jumeaux |
|---|---|---|
| Mesures historiques, éther, Michelson–Morley | Encadré historique dans l'article 0 + approfondissement historique autonome si la densité le justifie | Culture et contexte, non prérequis mathématique |
| c comme constante de structure | Article 0, démonstration dans l'article 1, interprétation dans l'article 2 | Fondamental pour comprendre la relativité, mais distinguer du calcul minimal |
| Intervalle de Minkowski | Article 3 | Prérequis direct au temps propre géométrique |
| Cônes de lumière et causalité | Approfondissement après l'article 3, potentiellement un article autonome | Pas nécessaire au calcul standard des âges |
| Vitesses de phase, de groupe et de front ; intrication ; expansion cosmologique ; tachyons hypothétiques | Branche « peut-on dépasser c ? », scindable selon le niveau de preuve requis | Hors parcours essentiel des jumeaux |
| Gravitation et cônes locaux en espace-temps courbe | Approfondissement distinct | Hors périmètre du scénario standard de Minkowski |

### 1.3 Parcours d'application — paradoxe des jumeaux

| Ordre | Article | Objectif | Répartition du contenu |
|---:|---|---|---|
| 0 | **Le paradoxe des jumeaux : que compare-t-on ?** | Poser la réciprocité apparente, les événements communs et la question des deux montres, sans livrer la résolution. | Conserver Langevin, Nordmann, Painlevé, Simon/Kara, cadre idéalisé et vocabulaire initial. Retarder les résultats chiffrés. |
| 1 | **Le temps propre appliqué aux deux trajectoires** | Calculer les durées accumulées entre départ et retrouvailles. | Conserver le calcul 10/6 ans, γ = 5/3, l'intégrale et la discussion de la maximalité inertielle, en s'appuyant sur les fondations. |
| 2 | **La simultanéité au demi-tour** | Montrer pourquoi les référentiels d'aller et de retour attribuent des dates terrestres différentes au même événement du voyageur. | Conserver synchronisation, événements terrestres 1,8/8,2 ans, écart de 6,4 ans, distinction date coordonnée / lecture locale / signal reçu et idéalisation du demi-tour instantané. |
| 3 | **Où se trouve l'asymétrie ?** | Réconcilier la réciprocité locale avec les trajectoires complètes. | Conserver accélération propre, référentiels inertiels successifs, expérience miroir et réfutation d'une pénalité additive d'accélération. |

**Pourquoi cet ordre ?** Il définit d'abord la grandeur réellement comparée (temps propre), puis résout le piège de datation distante (simultanéité), puis synthétise l'asymétrie globale. Les articles 1 et 2 sont des applications : ils ne redéfinissent pas intégralement les fondations.

**Écart assumé avec le blueprint actuel :** celui-ci propose aujourd'hui entrée → fondations → simultanéité → asymétrie → temps propre, et place la composition des vitesses en branche facultative. La nouvelle formule déplace la composition dans les fondations (sans en faire un prérequis strict du paradoxe), place l'application du temps propre avant l'application de la simultanéité, puis réserve l'asymétrie à la synthèse. Cette réorganisation est motivée par la question « quelle grandeur compare-t-on ? » : le lecteur doit savoir ce qu'est le temps propre avant de suivre le calcul des âges. Les deux blueprints restent inchangés jusqu'à validation de cette progression.

Branches :
- Doppler/signaux reçus : complément observationnel, non prérequis au temps propre.
- Trois voyageurs : extension après le cas à deux trajectoires.
- Inertie et principe de Mach : approfondissement connexe, pas une étape de résolution.
- Deux satellites en orbites opposées en Schwarzschild : étude avancée distincte du cas standard en relativité restreinte.

## 2. Graphe des dépendances

L'ordre de lecture ne suffit pas à exprimer les prérequis. Le graphe distingue les fondations, les applications et les branches facultatives.

```mermaid
flowchart TD
  C["c : électromagnétisme, invariance, SI"] --> L["Transformations de Lorentz"]
  L --> K["Conséquences : simultanéité, dilatation, contraction"]
  L --> M["Intervalle de Minkowski"]
  K --> M
  M --> P["Temps propre : définition et intégrale"]
  T0["Jumeaux : poser la comparaison (entrée autonome)"]
  T0 --> T1["Application : calcul des temps propres"]
  P --> T1
  T0 --> T2["Application : simultanéité au demi-tour"]
  K --> T2
  T1 --> T3["Synthèse : asymétrie des trajectoires"]
  T2 --> T3
  L -. "application facultative" .-> V["Composition des vitesses (si séparée)"]
  M -. "approfondissement" .-> Q["Cônes et causalité"]
  Q -.-> X["Vitesses supraluminiques apparentes"]
  P -. "extension" .-> N["Trois voyageurs"]
  P -. "complément" .-> D["Doppler et signaux reçus"]
```

**Nuance :** la composition relativiste des vitesses est une application pédagogique utile des transformations de Lorentz. Elle n'est pas une dépendance mathématique stricte du temps propre. À l'inverse, l'intervalle de Minkowski est le fondement géométrique de la définition du temps propre dans le traitement retenu.

## 3. Audit de conservation : inventaire des contenus, figures et interactions

Cette table constitue le registre de migration éditoriale. Aucun contenu listé ne doit être supprimé sans décision explicite et justification.

| Source actuelle | Éléments à préserver | Destination proposée | Opération de migration |
|---|---|---|---|
| `paradoxe-des-jumeaux.mdx` | Langevin (1911), Nordmann (1922), objection de Painlevé ; Simon/Kara ; hypothèses d'espace-temps plat, station inertielle, gravitation/rotation négligées ; trois notions temporelles ; parcours et renvois | Jumeaux, étape 0 | Réviser l'entrée pour poser la question sans divulguer 10/6 ni 1,8/8,2 ; garder les résultats dans les étapes qui les démontrent. |
| `composition-vitesses-relativite.mdx` | Exemple train/balle 100+20 et 100−20 ; hypothèses galiléennes ; contradiction liée à c ; formule colinéaire ; conventions de signe ; dérivation depuis Lorentz ; exemple 0,8c+0,8c → 0,976c ; limite classique ; limites non colinéaires ; lien vers simultanéité | Fondations, étape 1 | Réutiliser le texte, ajouter la construction de Lorentz avant la composition. Ne pas faire croire que la seule formule de Maxwell ou le seul postulat de c constitue une dérivation complète. |
| `simultaneite-relativite-restreinte.mdx` | Synchronisation d'Einstein ; réseau d'horloges ; coordonnées vs lectures locales ; transformation temporelle ; calculs 1,8 et 8,2 ; écart 6,4 ; an 1 vu par signal ; demi-tour fini vs instantané ; liens et renvois Wiki | Fondations étape 2 + Jumeaux étape 2 | Scinder le principe général et son application numérique. La fondation conserve la dérivation générale ; le chapitre jumeaux conserve les calculs et l'interprétation du demi-tour. |
| `temps-propre-paradoxe-jumeaux.mdx` | Événements ; référentiels ; lignes d'univers ; signature (-+++) ; intervalle ; genre temporel ; définition dτ ; intégrale à vitesse variable ; calcul 10/6 ; γ = 5/3 ; maximalité inertielle ; hypothèses et limites ; demi-tour fini ; Hafele–Keating, muons, horloges optiques ; références | Fondations étape 3 + Jumeaux étape 1 | Scinder le socle général et l'application. Garder la preuve de maximalité avec ses hypothèses exactes et les références expérimentales ; ne pas la répéter intégralement dans les deux articles. |
| `asymetrie-paradoxe-jumeaux.mdx` | Accélération de coordonnées vs accélération propre ; accéléromètre ; segments inertiels ; changement de référentiel ; argument miroir ; limites de « l'accélération ralentit le temps » ; maximalité de la trajectoire inertielle | Jumeaux étape 3 | Conserver comme synthèse, supprimer uniquement les répétitions déjà démontrées et renvoyer aux preuves détaillées. |
| `signaux-doppler-relativiste.mdx` | Signaux reçus, propagation, cadence observée et Doppler | Branche complémentaire | Garder séparé du calcul de simultanéité et du temps propre. |
| `trois-voyageurs-deux-planetes.mdx` | Comparaison multi-trajectoires et événements de rencontre | Extension | Garder après le cas standard ; vérifier que les événements comparés sont explicitement communs. |
| `inertie-referentiels-principe-mach.mdx` | Discussion de l'inertie et du principe de Mach | Approfondissement connexe | Ne pas le transformer en prérequis des jumeaux. |

### 3.0 État de référence des métadonnées avant migration

Les valeurs observées dans `src/data/series.ts` et les frontmatters constituent le point de comparaison à préserver :

| Ordre actuel | Article | Rôle affiché actuel | Durée déclarée |
|---:|---|---|---:|
| 0 | `paradoxe-des-jumeaux` | Introduction | 9 min |
| 1 | `composition-vitesses-relativite` | Préparation recommandée | 7 min |
| 2 | `temps-propre-paradoxe-jumeaux` | Parcours essentiel | 12 min |
| 3 | `simultaneite-relativite-restreinte` | Parcours essentiel | 9 min |
| 4 | `asymetrie-paradoxe-jumeaux` | Parcours essentiel | 9 min |
| 5 | `signaux-doppler-relativiste` | Complément | 8 min |
| 6 | `trois-voyageurs-deux-planetes` | Extension | 9 min |

Les durées sont des estimations `readingTime`, non des mesures chronométrées. Le parcours essentiel actuel représente 39 minutes indicatives, hors préparation et compléments. Les sept contenus sont en statut frontmatter `review`, donc dans l'Atelier et non validés comme articles publiés.

La page de série et `seriesInfo.question` promettent aujourd'hui une progression « de l'addition classique des vitesses au temps propre », alors que la composition est étiquetée préparation recommandée. La refonte doit corriger cette promesse en séparant le parcours de fondations et le parcours d'application. Les durées et rôles seront recalculés après migration ; ne pas présenter les durées historiques comme des engagements.

### 3.1 Inventaire des schémas et interactions existants

| Asset | Contenu / fonction | Destination et règle de conservation |
|---|---|---|
| `TwinsConceptDiagrams.astro` — schéma 1 | Comparaison addition galiléenne / composition relativiste ; 1,6c contre 0,976c | Fondations étape 1. Conserver le dessin et corriger/valider sa légende après dérivation de Lorentz. |
| `TwinsConceptDiagrams.astro` — schéma 2 | Horloge lumineuse au repos/en mouvement ; intuition de dilatation du temps | Fondations étape 2. Conserver avec mention « schématique, non à l'échelle » et compléter par les équations. |
| `TwinsConceptDiagrams.astro` — schéma 3 | Lignes d'univers de Simon et Kara, départ/demi-tour/retrouvailles | Jumeaux étapes 0–3. Conserver ; faire apparaître explicitement les événements communs et, dans une variante, les segments de simultanéité. |
| `TwinsExplorer.astro` | Interaction à trois référentiels (Terre, aller, retour) ; événements terrestres simultanés 5, 1,8 et 8,2 ans | Jumeaux étape 2. Conserver comme démonstrateur spécifique ; tester clavier, affichage sans JS et cohérence des unités après migration. |
| Figures proposées dans `twin-paradox.md` | Diagrammes des lignes d'univers, plans de simultanéité, manœuvre, comparaison des trajectoires | Réaffecter aux étapes concernées ; garder les descriptions textuelles et les limites de chaque schéma. |
| Figures proposées dans `vitesse-de-la-lumiere.md` | Champs électromagnétiques, frise historique, référentiels, intervalle, cônes, vitesses de phase/groupe/front | Conserver dans la série de fondations ou ses branches. Ne pas les remplacer par une illustration générique. |

**Règle de migration des médias :** inventorier chaque figure, formule, composant interactif, légende, alternative textuelle et référence avant le déplacement. Le changement de fichier ou de série ne doit pas entraîner une réécriture silencieuse du SVG, de l'échelle, des unités, des valeurs, des conventions de signe ou des descriptions accessibles.

### 3.2 Recherche comparative et cas avancés du blueprint des jumeaux

La migration ne doit pas réduire le dossier scientifique du blueprint `twin-paradox.md` à la résolution élémentaire en Minkowski. Les approches comparées et leurs réserves restent dans ce blueprint, puis seront redistribuées en approfondissements si elles sont retenues :

| Référence déjà étudiée dans le blueprint | Apport distinctif à conserver | Réserve / condition de réutilisation |
|---|---|---|
| Mainguet (2023–2025) | Objections de réciprocité, simultanéité, accélération, longueur des lignes d'univers et signaux Doppler ; utile pour diagnostiquer les difficultés du lecteur. | Ressource secondaire ; recalculer les exemples et ne pas la traiter comme autorité unique. |
| Eagle (2005) | Référentiels inertiels successifs, plans de simultanéité et temps radar. | Expliciter les hypothèses au point de rebroussement et les conditions d'unicité du temps radar. |
| Barrow & Levin (2001) | Contre-exemple en espace plat à topologie compacte et décalage global de synchronisation. | Ne concerne pas le Minkowski simplement connexe du scénario classique ; ne pas en faire une objection au résultat standard. |
| Gomes (2026) | Modèle terrestre en champ faible, trois temps propres et rôle d'un point conjugué. | Résultat conditionnel au modèle ; conserver les hypothèses et ne pas généraliser à tous les espaces-temps. |
| Herrmann & Pohlig (2024) | Rapprochement pédagogique du travel effect et du skyscraper effect. | Modèle homogène idéal et approximations ; ne pas présenter comme description universelle de la gravitation réelle. |
| da Câmara et al. (2025) | Synthèse des intuitions du paradoxe standard, de la topologie, de Schwarzschild et des limites du Doppler. | Les familles complètes de courbes ne sont pas toutes reproduites indépendamment ; maintenir le statut de ce qui a été vérifié. |
| Vavryčuk & Křížek (2024) | Cas de deux satellites sur orbites circulaires opposées ; égalité de leurs temps propres entre rencontres. | Distinguer le résultat géométrique de leur argument plus général. Vérifier les événements comparés et les conditions (x=0), (x'=0) ; l'égalité des deux orbites est compatible avec la symétrie de Schwarzschild. |
| Lambare (2025) | Discussion de la portée locale du principe d'équivalence et solution rapportée en Schwarzschild. | Texte intégral non vérifié dans le blueprint : limiter les affirmations aux passages consultés ; établir indépendamment le résultat géométrique. |
| Pössel / Einstein Online | Présentation conceptuelle et mise en récit du paradoxe. | Source secondaire ; ne pas reprendre texte ou illustrations sans vérifier les droits. |
| OpenStax, University Physics | Définitions et exercices sur les transformations de Lorentz. | Manuel secondaire ; vérifier les droits avant toute réutilisation de figures ou d'exercices. |

**Cas F5 — deux satellites en orbites opposées :** conserver comme approfondissement distinct, et non comme contre-exemple du scénario de Minkowski. La proposition à démontrer est que les deux trajectoires circulaires de même rayon, échangées par la symétrie \(\\phi \\mapsto -\\phi\) de Schwarzschild, accumulent des temps propres égaux entre les événements de rencontre correspondants. Cela ne signifie pas que leurs taux comparés à un observateur statique soient égaux, ni que la dilatation temporelle disparaisse. La dérivation, le choix précis des événements et la comparaison à l'observateur statique doivent être établis dans le dossier documentaire avant toute publication.

Les autres questions ouvertes du blueprint restent actives : accès au texte intégral de Lambare ; vérification indépendante de Vavryčuk–Křížek ; statut des points conjugués ; comparaison Minkowski simplement connexe / topologie compacte / espace-temps courbe ; reproduction éventuelle des courbes de da Câmara ; conditions d'application des approximations de Herrmann–Pohlig.

**Règle de conservation documentaire :** les références détaillées, localisateurs, droits, limites, questions non résolues et matrice de comparaison restent intégralement dans `editorial/blueprints/twin-paradox.md` tant qu'une migration explicitement tracée n'a pas été faite. Ce plan de migration ne les recopie pas en totalité afin d'éviter deux versions concurrentes.

## 4. Points scientifiques à verrouiller

1. **Valeur de c et définition du mètre.** Depuis 1983, la valeur numérique de c en m/s est fixée exactement par la définition du mètre. La révision SI de 2019 a modifié le statut de certaines constantes, notamment μ₀. La formule de Maxwell identifie une vitesse caractéristique dans le modèle électromagnétique du vide ; elle ne constitue pas une mesure indépendante actuelle de la valeur exacte de c.
2. **Maxwell et invariance.** La formule c = 1/√(μ₀ε₀) dans les conventions SI ne démontre pas à elle seule que tous les référentiels inertiels mesurent c. Le passage à l'invariance requiert la structure relativiste des lois et les hypothèses/postulats appropriés.
3. **Dérivation de Lorentz.** Expliciter les référentiels inertiels, le principe de relativité, l'invariance de c, ainsi que les hypothèses de symétrie, homogénéité et linéarité mobilisées. Ne pas présenter une simple substitution algébrique comme une dérivation sans prémisses.
4. **Simultanéité.** C'est une attribution de coordonnées à des événements distants après synchronisation, pas une lecture locale qui saute ni une illusion optique.
5. **Temps propre.** Définir dτ sur une ligne d'univers de genre temps. L'identification à la durée lue par une horloge idéale suppose les conditions physiques habituelles ; les effets instrumentaux propres à l'horloge sont distincts.
6. **Maximalité inertielle.** Formuler le résultat pour l'espace-temps de Minkowski, entre événements fixés, avec les hypothèses géométriques/topologiques pertinentes. Ne pas le généraliser sans précaution à tout espace-temps courbe ou toute topologie.
7. **Demi-tour.** Distinguer l'idéalisation instantanée, qui produit deux référentiels inertiels par morceaux et une discontinuité de simultanéité attribuée, d'une manœuvre de durée finie, où le référentiel comobile évolue continûment.

## 5. Modèle éditorial cible — version 0.1

Le modèle représente séparément la progression pédagogique, le graphe des prérequis, la couverture conceptuelle et l'ordre de lecture. Il ne doit pas chercher à inférer la vérité scientifique à partir des seuls titres ou du texte brut.

### 5.1 Objets et responsabilités

| Objet | Responsabilité | Source de données proposée |
|---|---|---|
| Article | Contenu, objectifs observables, concepts traités, statut de génération du site | Frontmatter Astro existant, étendu progressivement |
| Série | Question, promesse, public, objectifs globaux, périmètre et branches | Définition existante `src/data/series.ts`, enrichie sans dupliquer les concepts canoniques |
| Étape de série | Rôle, ordre, chemin essentiel/facultatif et liens de progression | Frontmatter article + configuration de série minimale |
| Concept | Définition scientifique canonique et identité | Wiki Knowledge ; pas de copie publique concurrente |
| Source / claim / preuve | Provenance, localisateur, extraction, évaluation et validation | Wiki Knowledge ; seuls les liens publics nécessaires sont projetés |
| Validateur | Invariants du graphe éditorial et de sa projection | Fonctions de validation génériques, indépendantes d'une série |
| Workflow | Procédure de migration, revue et publication | Workflow éditorial existant ; pas d'Action par série |

### 5.2 Métadonnées proposées

Le schéma actuel possède déjà `learningObjectives`, `concepts`, `recommendedPrerequisites`, `series` et `seriesOrder`. Il faut les faire évoluer par compatibilité, pas les remplacer brutalement.

**Niveau série** (dans la définition existante de `seriesInfo`) :

```ts
type SeriesObjective = {
  key: string;          // identifiant sémantique stable, ex. "derive-lorentz"
  description: string;  // capacité observable
};

type SeriesDefinition = {
  title: string;
  question: string;
  promise: string;
  audience: string;
  requiredBackground: string[];
  objectives: SeriesObjective[];
  // L’ordre et l’appartenance aux parcours sont dérivés des frontmatters des articles.
  // Ne pas maintenir une seconde liste de slugs concurrente ici.
};
```

**Niveau article** (frontmatter Astro, noms à confirmer avec les conventions du dépôt) :

```yaml
seriesRole: foundation # entry | foundation | application | synthesis | complement | extension
seriesTrack: essential # essential | optional
seriesLabel: "Dériver la composition relativiste" # libellé UI facultatif
seriesBranch: null # clé sémantique facultative pour regrouper une branche
supportsObjectives:
  - derive-lorentz
conceptCoverage:
  - concept: transformation-de-lorentz
    relation: develops # introduces | develops | applies | mentions
  - concept: composition-relativiste-des-vitesses
    relation: applies
pedagogicalPrerequisites:
  - targetType: concept # concept | article
    target: transformation-de-lorentz
    necessity: required # required | recommended
    scope: internal # internal | external
```

Principes :
- `concepts` reste provisoirement le champ de compatibilité historique ; à terme, il peut être dérivé de `conceptCoverage` et ne doit pas devenir une seconde source canonique.
- `recommendedPrerequisites` ne doit plus porter seul une sémantique ambiguë : le champ typé distingue un prérequis bloquant d'une recommandation.
- `seriesOrder` reste l’unique ordre canonique des articles dans la série ; `seriesTrack` indique si l’article appartient au parcours essentiel ou à une branche facultative. Les listes de parcours sont calculées depuis ces métadonnées et ne sont pas recopiées dans `seriesInfo`.
- `seriesRole` doit progressivement remplacer les tables de rôles codées en dur dans `src/data/series.ts` ; ce dernier conserve la présentation et les objectifs globaux, pas une seconde copie des rôles. `seriesLabel` préserve les libellés éditoriaux spécifiques (ex. « Analyser la complexité », « Changer d’échelle · FFT ») sans les confondre avec la catégorie normalisée du rôle.
- `conceptCoverage` qualifie le rapport réel de l'article à une notion canonique : introduire, développer, appliquer ou simplement mentionner.
- `pedagogicalPrerequisites` porte une dépendance d'apprentissage, pas une relation ontologique/scientifique.
- Les clés d'objectifs sont sémantiques et lisibles, jamais des identifiants opaques du type OBJ-014.
- Les données privées de provenance, claims et captures ne sont jamais recopiées dans le frontmatter public.

### 5.2.1 Forme Zod indicative et contrat du validateur

Le schéma de collection peut valider la forme locale des champs ; il ne peut pas, à lui seul, vérifier les relations entre plusieurs articles. Les champs restent optionnels pendant la migration.

```ts
const semanticSlug = z.string().regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/);

const articleSeriesMetadata = z.object({
  seriesRole: z.enum([
    "entry", "foundation", "application",
    "synthesis", "complement", "extension",
  ]).optional(),
  seriesTrack: z.enum(["essential", "optional"]).optional(),
  seriesLabel: z.string().trim().min(1).optional(), // libellé UI spécifique, préserve les rôles descriptifs actuels
  seriesBranch: semanticSlug.optional(),
  supportsObjectives: z.array(semanticSlug).default([]),
  conceptCoverage: z.array(z.object({
    concept: semanticSlug,
    relation: z.enum(["introduces", "develops", "applies", "mentions"]),
  })).default([]),
  pedagogicalPrerequisites: z.array(z.object({
    targetType: z.enum(["concept", "article"]),
    target: semanticSlug,
    necessity: z.enum(["required", "recommended"]),
    scope: z.enum(["internal", "external"]),
  })).default([]),
});
```

La validation locale peut aussi imposer :
- unicité de `supportsObjectives` ;
- unicité du couple (`concept`, `relation`) dans `conceptCoverage` ;
- unicité du triplet (`targetType`, `target`, `necessity`) dans les prérequis ;
- `seriesBranch` uniquement pour un article `optional` ;
- cohérence entre présence de `series`, `seriesOrder`, rôle et track une fois la migration achevée.

Le validateur transversal reçoit une définition de série et la collection des articles normalisés :

```ts
type SeriesDiagnostic = {
  code: string;
  severity: "error" | "warning";
  article?: string;
  target?: string;
  message: string;
};

function validateSeries(
  seriesId: SeriesId,
  articles: ArticleMetadata[],
  definition: SeriesDefinition,
): SeriesDiagnostic[];
```

Il doit produire des diagnostics stables et testables, pas modifier les métadonnées ni corriger silencieusement les parcours. Le calcul du chemin essentiel se fait en filtrant `seriesTrack === "essential"`, puis en triant par `seriesOrder` ; aucune liste d'articles concurrente n'est maintenue.

Cas de test minimaux :
1. série cohérente avec prérequis internes satisfaits ;
2. article requis absent ou slug inconnu ;
3. prérequis interne situé après son consommateur ;
4. cycle A → B → A ;
5. concept appliqué avant son introduction/développement ;
6. prérequis conceptuel externe explicitement déclaré ;
7. objectif global sans article essentiel qui le soutient ;
8. article essentiel dépendant d'un article facultatif ;
9. ordre dupliqué, rôle/track absent ou branche mal déclarée ;
10. série sans branche facultative, pour vérifier que le modèle ne l'impose pas.

### 5.3 Exemple de projection sur le parcours des jumeaux

```yaml
# Série : paradoxe-des-jumeaux
objectives:
  - key: compare-common-events
    description: Identifier les événements communs de départ et de retrouvailles.
  - key: calculate-proper-times
    description: Calculer les durées propres le long des deux lignes d'univers.
  - key: explain-turnaround-simultaneity
    description: Expliquer les dates attribuées au demi-tour sans postuler un saut d'horloge.
  - key: resolve-twin-asymmetry
    description: Réconcilier réciprocité locale et trajectoires globales.

# Article : temps-propre-jumeaux
seriesRole: application
seriesTrack: essential
supportsObjectives:
  - calculate-proper-times
conceptCoverage:
  - concept: espace-temps-de-minkowski
    relation: applies
  - concept: temps-propre
    relation: develops
pedagogicalPrerequisites:
  - targetType: concept
    target: espace-temps-de-minkowski
    necessity: required
    scope: internal
  - targetType: article
    target: espace-temps-et-temps-propre
    necessity: required
    scope: internal
```

Cet exemple est un contrat conceptuel, pas un frontmatter à copier tel quel : les slugs canoniques doivent être vérifiés dans Wiki Knowledge avant intégration.

### 5.4 Invariants génériques à valider

| Contrôle | Règle | Sévérité initiale |
|---|---|---|
| Identité et unicité | Slugs d'articles, ordres et clés d'objectifs uniques dans leur portée | Erreur |
| Fermeture des prérequis | Un prérequis requis est couvert avant l'article consommateur ou déclaré externe | Erreur |
| Ordre des dépendances | Un article prérequis interne apparaît avant son consommateur dans le parcours concerné | Erreur |
| Cycle | Le graphe des prérequis ne contient aucun cycle | Erreur |
| Notion non préparée | Une notion appliquée/utilisée sans introduction antérieure ni prérequis externe est signalée | Avertissement puis erreur après stabilisation |
| Objectifs non couverts | Chaque objectif global est soutenu par au moins un article du parcours essentiel | Erreur |
| Article orphelin | Chaque article inclus a un rôle, un objectif ou une fonction explicite | Avertissement |
| Branche facultative | Aucun article essentiel ne dépend obligatoirement d'un article facultatif | Erreur |
| Prérequis externe | Un prérequis externe est visible, explicite et compatible avec le public visé | Avertissement |
| Couverture sans surpromesse | Un objectif n'est pas déclaré acquis si l'article ne fait que mentionner le concept | Revue humaine |
| Traçabilité | Les concepts publics pointent vers des concepts canoniques ; les preuves restent dans Wiki Knowledge | Erreur de référence / revue de contenu |
| Confidentialité | Aucun identifiant privé, chemin de capture ou artefact interne n'est projeté | Erreur |

**Limite de l'automatisation :** le validateur peut contrôler les relations déclarées et repérer les incohérences de graphe. Il ne peut pas prouver que le texte enseigne réellement une notion ou qu'une démonstration est correcte. Cette qualification requiert une revue humaine et une traçabilité documentaire.

### 5.5 Stratégie d'implémentation

1. Décrire le contrat et les types sans modifier les contenus.
2. Ajouter les nouveaux champs comme optionnels et maintenir les anciens champs ; conserver `seriesOrder` comme ordre canonique et dériver les parcours depuis `seriesTrack`.
3. Écrire un validateur générique sur la collection entière (pas un validateur spécifique aux jumeaux).
4. Ajouter des tests unitaires couvrant au minimum les cas valides, prérequis manquant, dépendance inversée, cycle, objectif non couvert et branche facultative requise.
5. Piloter le contrat sur les jumeaux **et** Karatsuba ; vérifier que les champs ne sont pas biaisés vers la physique.
6. Migrer les frontmatters par petits lots ; comparer les rendus et liens avant/après.
7. Déprécier les anciens champs seulement après migration complète et preuve d'absence de consommateurs.
8. Ne pas créer de workflow CI ou d'Action par concept, article ou série. Réutiliser les procédures et validations existantes.

### 5.6 Test de généralité — série Karatsuba

Le pilote Karatsuba confirme que le contrat ne doit pas être construit autour de la physique. Les frontmatters actuels fournissent déjà des objectifs observables et des dépendances d'articles :

| Article | Objectifs déjà déclarés | Prérequis actuels | Rôle éditorial à projeter |
|---|---|---|---|
| `karatsuba-multiplication` | Décomposition en blocs, identité à trois produits, exemple complet, distinction mécanisme/complexité | Aucun | Fondation / mécanisme |
| `complexite-multiplication-karatsuba` | Récurrence, preuve asymptotique, tailles exactes et coût par niveau | `karatsuba-multiplication` | Développement / analyse |
| `multiplication-rapide-et-preuves-2026` | Représentation polynomiale, évaluation-interpolation, divisions exactes, généralisation Toom–Cook | Karatsuba et complexité | Généralisation / application |
| `multiplication-fft-convolution-2026` | Produit de polynômes, convolution, FFT, zéro-padding, calcul exact | Toom–Cook | Changement d'échelle / application |
| `frontiere-theorique-multiplication-entiere-2026` | Modèles de calcul, bornes, niveaux de preuve, limites pratiques | Toom–Cook et FFT | Approfondissement théorique facultatif |

Constats utiles pour éprouver le nouveau modèle :
- Le premier article référence déjà le concept canonique `multiplication-de-karatsuba`; les articles ultérieurs ont parfois `concepts: []` malgré des notions substantielles. Le validateur ne doit pas inventer les concepts manquants : il doit signaler une couverture conceptuelle à qualifier lors de la revue.
- `recommendedPrerequisites` est déjà utilisé pour des dépendances entre articles, mais son nom ne distingue pas un prérequis indispensable d'une recommandation. La migration vers `pedagogicalPrerequisites` doit conserver les liens existants et demander une qualification humaine de leur nécessité.
- Le rôle du dernier article est actuellement codé dans `src/data/series.ts` comme approfondissement facultatif ; le futur `seriesRole` et `seriesTrack` doivent le représenter dans les métadonnées de l'article, sans créer une seconde liste de rôles.
- Les objectifs globaux de la série doivent couvrir le mécanisme, l'analyse de complexité, les généralisations algorithmiques et l'évaluation critique des résultats ; les objectifs par article existants peuvent être réutilisés puis reliés à ces objectifs globaux.

Ce pilote est un **test de contrat**, pas une migration décidée de Karatsuba dans cette PR. Il permet de vérifier que les champs et invariants restent génériques, notamment pour les articles dont les concepts canoniques ne sont pas encore reliés.

## 6. Diagrammes de référence

### 6.1 Architecture des responsabilités

```mermaid
flowchart LR
  A["StoryBlueprints<br/>question, objectifs, squelette"] --> B["Métadonnées des articles<br/>rôle, ordre, couverture"]
  C["Wiki Knowledge<br/>concepts, sources, claims, preuves"] --> B
  B --> D["Validateur éditorial générique<br/>prérequis, cycles, couverture"]
  D --> E["Projection Knowledge Stories<br/>pages, parcours, navigation"]
  F["Workflow éditorial existant"] -. "orchestration des étapes" .-> A
  F -.-> D
```

Les workflows définissent les procédures ; les skills distribuent/orchestrent les responsabilités ; les registries portent les données canoniques ; les validators contrôlent les invariants. Aucun de ces rôles ne doit être absorbé par un autre.

### 6.2 Cycle de migration sans perte

```mermaid
flowchart TD
  A["Inventorier le contenu et les assets"] --> B["Attribuer une destination à chaque élément"]
  B --> C["Vérifier concepts, claims et sources"]
  C --> D["Valider les dépendances et la progression"]
  D --> E["Scinder / déplacer / réécrire avec traçabilité"]
  E --> F["Comparer ancien et nouveau contenu"]
  F --> G{"Aucune perte ni régression ?"}
  G -- "Non" --> B
  G -- "Oui" --> H["Valider scientifique, pédagogique et éditorial"]
  H --> I["Mettre à jour la navigation et publier après validation"]
```

## 7. Migration technique — règles anti-perte

Avant chaque PR de migration :
- enregistrer les fichiers source, commit de départ et destinations prévues ;
- établir une matrice des sections, équations, tableaux, exemples, contre-exemples, références, figures, légendes, alt text et composants interactifs ;
- conserver les identifiants d'articles et URLs canoniques lorsque le contenu reste le même ; documenter les redirections si un slug doit réellement changer ;
- conserver les sources publiques et leurs dates de consultation, mais vérifier les localisateurs et les droits ;
- garder une trace des formules et conventions (signature (-+++), axes, signe des vitesses, unités c=1 le cas échéant) ;
- comparer les composants SVG/HTML avant et après migration, y compris les descriptions accessibles et le fonctionnement clavier ;
- mettre à jour les liens internes et les références croisées dans la même migration ;
- ne pas effacer l'ancien contenu tant que son équivalent migré n'a pas été relu ;
- faire une revue de différentiel orientée contenu : chaque bloc source doit être marqué conservé, déplacé, fusionné avec justification, remplacé avec justification ou explicitement retiré ;
- séparer validation scientifique, validation documentaire, validation pédagogique, validation éditoriale et validation technique.

### 7.1 Table de correspondance des anciens et nouveaux slugs

Aucun slug n'est renommé à ce stade. Les nouveaux slugs proposés sont des noms de travail ; leur création dépendra de l'arbitrage final.

| Slug actuel | Action envisagée | Slug cible de travail |
|---|---|---|
| `composition-vitesses-relativite` | Déplacer et enrichir | `galilee-a-lorentz` |
| `simultaneite-relativite-restreinte` | Scinder fondation/application | `simultaneite-relativite` + `simultaneite-demi-tour-jumeaux` |
| `temps-propre-paradoxe-jumeaux` | Scinder fondation/application | `espace-temps-et-temps-propre` + `temps-propre-jumeaux` |
| `paradoxe-des-jumeaux` | Réviser comme entrée | slug conservé |
| `asymetrie-paradoxe-jumeaux` | Conserver comme synthèse | slug conservé |
| `signaux-doppler-relativiste` | Conserver en complément | slug conservé |
| `trois-voyageurs-deux-planetes` | Conserver en extension | slug conservé |

Le premier article sur c est nouveau. Les nouveaux slugs sont indicatifs et ne doivent pas être créés avant vérification des collisions, des liens et du besoin réel de scission.

## 8. Matrice de couverture — questions et notions

| Notion / question | Introduite | Développée / démontrée | Appliquée aux jumeaux | Risque à contrôler |
|---|---|---|---|---|
| Vitesse électromagnétique dans le vide | Fondations 0 | Maxwell, avec hypothèses | Non nécessaire au calcul | Confondre vitesse d'onde et invariance |
| Valeur exacte de c en SI | Fondations 0 | Définition du mètre | Contexte | Présenter une valeur définie comme une mesure indépendante |
| Postulats et référentiels inertiels | Fondations 1 | Dérivation Lorentz | Préparation de toute la suite | Omettre les hypothèses de symétrie/linéarité |
| Composition relativiste des vitesses | Fondations 1 | Article hérité enrichi | Non nécessaire au calcul des âges | La présenter comme prérequis strict |
| Simultanéité et synchronisation | Fondations 2 | Transformation temporelle | Jumeaux 2 | Confondre date coordonnée et lecture locale |
| Dilatation et contraction | Fondations 2 | Transformations de Lorentz | Contexte | Présenter une contraction comme effet visuel |
| Intervalle de Minkowski | Fondations 3 | Invariance et signature | Jumeaux 1 | Mélanger conventions de signature |
| Ligne d'univers | Fondations 3 | Géométrie | Jumeaux 1 et 3 | Comparer des événements non communs |
| Temps propre | Fondations 3 | Définition et intégrale | Jumeaux 1 | Limiter la formule au mouvement uniforme |
| Maximalité inertielle | Fondations 3 / Jumeaux 1 | Preuve avec hypothèses | Jumeaux 1 et 3 | Généralisation abusive en espace-temps courbe |
| Accélération propre | Jumeaux 3 | Accéléromètre et changement de référentiel | Jumeaux 3 | En faire une pénalité additive |
| Signaux reçus / Doppler | Complément | Propagation et fréquence | Complément | Confondre voir, dater et mesurer |
| Causalité / cônes | Branche avancée | Intervalle et cônes | Pas nécessaire | Étendre abusivement à la relativité générale |
| Vitesses supraluminiques apparentes | Branche avancée | Comparaison des définitions de vitesse | Non nécessaire | Généraliser le mot « vitesse » sans qualifier le signal |

## 9. Décisions restant à valider

- Le titre, la promesse et le public de la série de fondations.
- La densité de l'article 0 : intégrer un encadré historique et métrologique, ou séparer un approfondissement sur les mesures et l'éther.
- La profondeur de la dérivation de Lorentz dans l'article 1 et les prérequis mathématiques acceptables.
- Le niveau de détail de l'article 2 (simultanéité, dilatation, contraction).
- La place exacte de la preuve de maximalité inertielle : article fondamental, application jumeaux ou encadré avancé.
- Le maintien d'un parcours de quatre articles de fondation ou la scission d'un sujet trop dense après rédaction du squelette détaillé.
- Les nouveaux slugs et le statut des anciens articles après comparaison ligne à ligne.
- La validation documentaire des claims par Wiki Knowledge #197 et #167.

## 10. Séquence de travail et critères de sortie

| Phase | Travail | Sortie vérifiable | Condition de passage |
|---|---|---|---|
| M0 — Conservation | Inventaire texte, formules, sources, schémas et interactions | Matrice de migration (sections 3 et 7) | Tous les éléments existants ont une destination ou une décision explicite |
| M1 — Modèle | Contrat de série/article et invariants génériques | Spécification §5 et tests pilotes | Le modèle couvre jumeaux et Karatsuba sans cas spécial |
| M2 — Documentation | Ingestion et validation des sources | Packages documentaires Wiki #197 / #167 | Claims essentiels avec localisateurs et limites |
| M3 — Blueprints | Squelettes détaillés des nouveaux articles et mises à jour des deux blueprints existants | Plans relus et acceptés | Dépendances fermées et aucune lacune non assumée |
| M4 — Migration | Scission/déplacement contrôlé des articles et assets | PR de migration + matrice ancien/nouveau | Aucune perte de contenu, schéma ou lien |
| M5 — Validation | Revue scientifique, pédagogique, éditoriale, accessibilité et rendu | Résultats distincts et commit validé | Tous les critères sont satisfaits |
| M6 — Publication | Mise à jour des parcours, rôles, navigation et statuts | Parcours public cohérent | Validation humaine enregistrée |

### Critères d'acceptation globaux

- Les deux StoryBlueprints d'origine restent disponibles et leur contenu utile est intégralement réconcilié.
- Chaque bloc de texte, formule, exemple, source, schéma, composant et interaction existant a une destination traçable.
- Les prérequis sont distincts de l'ordre de lecture et les branches facultatives ne deviennent jamais des dépendances implicites.
- Le parcours des fondations explique c, construit Lorentz, expose les conséquences sur l'espace-temps et définit le temps propre avant son application aux jumeaux.
- La série des jumeaux pose le problème sans dévoiler prématurément les résultats, puis démontre le calcul et résout la réciprocité.
- Les validations automatiques contrôlent les relations déclarées ; les validations humaines établissent la qualité réelle du contenu.
- Les claims et preuves restent traçables dans Wiki Knowledge ; aucun registre privé n'est recopié dans Knowledge Stories.
- Le modèle est testé sur Karatsuba avant adoption générale.
- Aucun workflow, registre ou backlog parallèle n'est créé.

**Règle de clôture :** aucune suppression de fichier, figure, schéma, source ou passage n'est autorisée sur la seule base de la nouvelle architecture. Toute suppression doit être justifiée par une redondance démontrée, une erreur vérifiée ou un retrait explicitement décidé et tracé.


## 9. Travail restant — plan exécutable et critères de sortie

Cette section est le registre opérationnel de la migration. Elle complète les issues existantes ; elle ne crée pas un backlog parallèle. Les responsabilités restent réparties entre Knowledge Stories #367 (réconciliation éditoriale), #246 (contrat de métadonnées), #121 (correction scientifique des jumeaux), Wiki Knowledge #197 (fondations documentaires) et #167 (preuves du paradoxe).

### 9.1 Ordre de réalisation et dépendances

| Étape | Travail restant | Dépend de | Critère de sortie | Suivi |
|---|---|---|---|---|
| R0 | Arbitrer le modèle cible et les choix pédagogiques | Spécification présente | Parcours, promesses, rôles et frontière fondations/application approuvés | KS #367 |
| R1 | Auditer le contrat générique existant et le confronter à Karatsuba et aux séries existantes | R0 | Aucun champ redondant ; compatibilité et invariants stabilisés | KS #246 |
| R2 | Implémenter les champs Zod optionnels et validations locales | R1 | Anciens frontmatters valides ; rendu inchangé ; tests de schéma | KS #246 |
| R3 | Implémenter le validateur transversal du graphe | R2 | Diagnostics déterministes sur prérequis, cycles, ordre et couverture | KS #246 |
| R4 | Tester le contrat sur Karatsuba, les jumeaux et une série sans branche facultative | R3 | Cas positifs/négatifs du §5.2.1 couverts ; aucune règle propre à un domaine | KS #246 |
| R5 | Finaliser l'ingestion et la validation des sources des fondations | R0 | Claims, localisateurs, extractions, limites et comparaisons validés dans Wiki | WK #197 |
| R6 | Finaliser l'audit scientifique du paradoxe et des cas avancés | R0 | Calculs, hypothèses, événements comparés, maximalité et cas courbes/topologiques qualifiés | WK #167 / KS #121 |
| R7 | Préparer les métadonnées cibles des deux parcours, sans déplacer les contenus | R2–R6 | Chaque article possède rôle, track, objectifs, couverture et prérequis qualifiés | KS #367 |
| R8 | Migrer les contenus et médias par petits lots, avec journal de correspondance | R7 | Aucun passage, formule, source, figure, interaction ou limitation perdu | KS #367 |
| R9 | Mettre à jour navigation, pages de série et liens entre parcours | R8 | Parcours compréhensibles séparément ; aucune dépendance cachée | KS #367 |
| R10 | Revue scientifique, éditoriale, accessibilité et build | R9 | Critères du §9.5 satisfaits ; statut review conservé jusqu'à validation | KS #367 / #121 |

**Règle de séquencement :** ne pas commencer R8 avant R2–R7. Les prototypes de schéma et les tests peuvent avancer en amont ; les articles ne sont pas réécrits sur la base d'un contrat instable.

### 9.2 Décisions à prendre avant implémentation

1. **Portée du contrat :** valider que seriesRole, seriesTrack, seriesLabel, seriesBranch, supportsObjectives, conceptCoverage et pedagogicalPrerequisites couvrent le besoin sans introduire un second modèle de contenu.
2. **Identifiants d'objectifs :** définir où sont déclarés les objectifs globaux et leurs identifiants sémantiques ; ne pas utiliser les textes libres de learningObjectives comme clés implicites.
3. **Prérequis conceptuels externes :** préciser comment un concept externe est résolu dans le registre Wiki Knowledge, sans dupliquer ce registre.
4. **Prérequis d'articles externes :** décider si le contrat autorise des dépendances vers d'autres séries et comment les distinguer des prérequis internes.
5. **Couverture conceptuelle :** confirmer si mentions compte dans la couverture d'un objectif (par défaut non) et si applies implique une introduction préalable ou un prérequis explicite.
6. **Compatibilité :** définir la période de transition ; aucun champ historique n'est supprimé avant migration de tous ses consommateurs.
7. **Diagnostics :** stabiliser codes, niveaux et messages pour qu'ils soient testables et exploitables.
8. **Publication :** décider si les avertissements bloquent la promotion vers published ou également le build ; préférer une validation progressive.

### 9.3 Implémentation du métamodèle

- [ ] Auditer tous les consommateurs de series, seriesOrder, recommendedPrerequisites, learningObjectives, concepts et relatedArticles.
- [ ] Vérifier les contrats et usages des trois séries actuelles : Karatsuba, jumeaux et énergie libre.
- [ ] Ajouter les nouveaux champs optionnels dans src/content.config.ts, avec validations locales.
- [ ] Définir un type normalisé partagé, indépendant des composants de rendu.
- [ ] Implémenter le validateur transversal comme fonction pure : entrées explicites, diagnostics déterministes, aucune mutation automatique.
- [ ] Vérifier les doublons d'ordre dans chaque série ; l'ordre ne décrit pas à lui seul les dépendances.
- [ ] Vérifier la résolution des prérequis internes/externes et requis/recommandés.
- [ ] Détecter les cycles et les prérequis internes placés après leur consommateur.
- [ ] Détecter les articles essentiels dépendant d'une branche facultative.
- [ ] Détecter les objectifs globaux non soutenus par le parcours essentiel et les articles sans rôle/track qualifié.
- [ ] Détecter les concepts appliqués sans introduction ni prérequis explicite, sans exiger une introduction locale si le concept est acquis en amont.
- [ ] Remplacer progressivement les tables de rôles codées en dur dans src/data/series.ts ; préserver les libellés via seriesLabel.
- [ ] Dériver les parcours depuis les métadonnées et seriesOrder ; ne pas maintenir de listes concurrentes dans seriesInfo.
- [ ] Ajouter des tests de schéma, graphe, diagnostics et compatibilité historique.
- [ ] Documenter la commande locale ; intégrer à la CI seulement après mesure du coût et du périmètre.

### 9.4 Migration des contenus

- [ ] Produire une table de correspondance article source → destination → sections → médias → références → statut.
- [ ] Définir les nouveaux slugs et les redirections avant de modifier les URLs.
- [ ] Séparer les fondations génériques de leurs applications aux personnages, dates et trajectoires du paradoxe.
- [ ] Conserver les démonstrations et expliciter leurs hypothèses ; ne pas résumer au point d'effacer le raisonnement.
- [ ] Conserver les exemples numériques, unités, conventions de référentiels et événements comparés.
- [ ] Conserver citations, références expérimentales, liens, légendes, crédits et conditions de réutilisation.
- [ ] Conserver les trois schémas SVG ; contrôler labels, couleurs sémantiques, lisibilité et références textuelles.
- [ ] Conserver TwinsExplorer, ses états, interactions, descriptions accessibles et explications ; vérifier référentiels et événements.
- [ ] Replacer Doppler et trois voyageurs comme compléments/extensions sans les supprimer.
- [ ] Réconcilier pages de série, cartes, articles liés, pages d'atelier et index.
- [ ] Vérifier les liens entrants vers les anciens slugs ; ajouter redirections ou pages de transition si nécessaire.
- [ ] Comparer avant/après formules, images, composants, tableaux, références et objectifs ; justifier chaque écart.

### 9.5 Validation scientifique et éditoriale

- [ ] **Article c :** distinguer vitesse électromagnétique dans le modèle de Maxwell, invariance relativiste, valeur numérique en SI et définition exacte du mètre ; ne pas prétendre expliquer la valeur numérique de c.
- [ ] **Article Lorentz :** énoncer postulats et hypothèses de symétrie/linéarité avant la dérivation ; ne pas attribuer à Maxwell seul la transformation de Lorentz.
- [ ] **Article espace-temps :** distinguer simultanéité coordonnée, synchronisation et perception optique ; distinguer coordonnées et mesures locales.
- [ ] **Article temps propre :** préciser classe de trajectoires temporelles, idéalisation des horloges et conditions de l'intégrale.
- [ ] **Paradoxe :** identifier les mêmes événements de départ et de retrouvailles ; distinguer accélération propre, changement de référentiel et asymétrie globale des lignes d'univers.
- [ ] **Maximalité inertielle :** borner l'affirmation à Minkowski et aux événements fixés ; ne pas extrapoler sans preuve aux espaces-temps courbes ou topologies non triviales.
- [ ] **Cas avancés :** maintenir séparés topologie compacte, Schwarzschild et orbites opposées ; préciser hypothèses et niveau de vérification des sources.
- [ ] **Pédagogie :** l'entrée du paradoxe pose une question sans annoncer les résultats numériques ni la solution ; les fondations sont une préparation, pas un prérequis à la compréhension de la question.
- [ ] **Rendu :** vérifier formules, schémas, affichage mobile, accessibilité clavier, légendes et liens ; exécuter tests ciblés puis build.
- [ ] **Statut :** aucun article ne passe à published avant validation scientifique, éditoriale, documentaire et technique.

### 9.6 Règles de non-régression et de conservation

Une migration est sans perte uniquement si chaque élément est tracé et vérifié :

| Dimension | Contrôle obligatoire |
|---|---|
| Contenu | Chaque section source est conservée, déplacée avec destination connue, fusionnée avec justification, ou dépréciée explicitement |
| Mathématiques | Formules, définitions, hypothèses, conventions et étapes de démonstration comparées |
| Sources | Chaque citation garde son lien vers le dossier documentaire canonique |
| Figures | Chaque asset conserve fichier, crédit, légende et usage valide, sauf décision explicite |
| Interactivité | API, états, scénarios, accessibilité et explications vérifiés |
| Métadonnées | Objectifs, concepts, prérequis, rôles, ordre et statut migrés sans ambiguïté |
| Navigation | Anciennes URLs et liens entrants traités ; parcours sans cycles ni prérequis cachés |
| Qualité | Tests, validation de contenu et build exécutés sur le périmètre modifié |

Le journal de migration est versionné avec le changement correspondant. Un contenu n'est jamais supprimé au seul motif qu'il semble redondant : comparer d'abord son apport, ses preuves et ses références, puis conserver l'information unique dans une destination identifiée.

### 9.7 Hors périmètre

- Pas de registre de concepts ou de sources parallèle dans Knowledge Stories.
- Pas de publication de la série vitesse de la lumière avant validation de Wiki Knowledge #197.
- Pas d'intégration des cas supraluminiques, courbes ou controverses topologiques dans le parcours essentiel des jumeaux.
- Pas de workflow par série, article ou relation.
- Pas de campagne CI complète pour chaque modification documentaire ; privilégier tests locaux et ciblés.

### 9.8 Reprise du travail

1. Lire cette section et le statut de la PR #370.
2. Consulter #246 pour le contrat, Wiki #197 pour les sources des fondations, Wiki #167 et KS #121 pour les preuves et la résolution du paradoxe, KS #367 pour l'arbitrage éditorial.
3. Reprendre à la première étape non validée du tableau §9.1 ; ne pas recommencer les étapes dont les critères de sortie sont satisfaits.
4. Avant toute migration de contenu, actualiser la matrice de conservation et vérifier les fichiers sources sur la branche cible.


### 9.9 Audit R1 — état réel du contrat dans `main` (3 décembre 2026)

Audit effectué sur `src/content.config.ts`, `src/data/series.ts` et les frontmatters des cinq articles Karatsuba et des sept articles des jumeaux. Contrôle complémentaire de la série énergie libre à partir des fichiers réellement présents dans `src/content/articles/`.

#### Constats vérifiés

| Zone | État observé | Conséquence |
|---|---|---|
| Schéma local | `series` est une enum de trois clés ; `seriesOrder` est optionnel mais imposé dès que `series` est présent. | Bon contrôle de forme, mais le contrat mélange validation locale et connaissance du catalogue des séries. |
| Ordre | Les articles Karatsuba utilisent les ordres 1 à 5 ; les jumeaux utilisent 0 à 6. | Le validateur ne doit pas imposer arbitrairement un départ à zéro. Il doit exiger l'unicité et une politique explicite sur les trous, pas une numérotation supposée. |
| Prérequis | `recommendedPrerequisites` valide des slugs syntaxiquement et leur unicité ; aucune existence de cible ni cohérence de parcours n'est contrôlée. | Il s'agit aujourd'hui d'une recommandation d'article, pas d'un graphe de dépendances bloquantes. La migration doit préserver cette sémantique historique. |
| Concepts | `concepts` contient des identifiants canoniques Wiki Knowledge, syntaxiquement validés. | Ne pas transformer ces identifiants en concepts locaux Knowledge Stories ni les renommer par commodité éditoriale. |
| Objectifs | `learningObjectives` est un tableau de textes libres ; aucune clé d'objectif stable n'existe dans les frontmatters audités. | `supportsObjectives` nécessite un catalogue d'objectifs de série, mais il ne faut pas déduire des clés automatiquement des textes. |
| Rôles | Les rôles UI sont codés en dur dans trois dictionnaires indexés par slug dans `src/data/series.ts`. | Les rôles sont actuellement une projection de présentation, pas une propriété canonique des articles. Le futur `seriesRole` doit remplacer cette table progressivement, sans modifier les libellés existants par défaut. |
| Définition des séries | `seriesInfo` expose titre, question, parfois progression, domaine et accent ; il n'expose pas encore audience, promesse ni objectifs globaux. | Le contrat cible doit compléter l'objet existant, sans ajouter une seconde liste d'articles ou de parcours dans `seriesInfo`. |
| Énergie libre | Le schéma et `seriesInfo` déclarent `energie-libre-et-inference-active`. Dans les fichiers présents sur `main`, seul `cerveau-predit-perception-energie-libre.mdx` appartient à cette série ; les autres clés du dictionnaire `freeEnergySeriesRoles` ne correspondent pas à des articles présents. `sept-piles-sur-dix-vraisemblance-et-inference.mdx` n'appartient à aucune série. | La troisième entrée est actuellement un catalogue partiellement préparé, pas une série suffisamment peuplée pour servir de cas de validation positif. Ne pas traiter les slugs de rôles orphelins comme des articles ni les rattacher automatiquement. |
| Références croisées | `relatedArticles` est un tableau de chaînes sans validation de format ni de résolution. | Il faut auditer les liens comme relation distincte ; ne pas assimiler `relatedArticles` à un prérequis pédagogique. |
| Compatibilité | Les champs proposés dans la v0.1 n'existent pas encore dans les frontmatters audités. | Une introduction optionnelle et sans effet sur le rendu est nécessaire ; la bascule des consommateurs doit être séparée de l'ajout du schéma. |

#### Décisions techniques recommandées pour R1

1. **Conserver les champs historiques** `series`, `seriesOrder`, `learningObjectives`, `concepts`, `recommendedPrerequisites` et `relatedArticles` pendant toute la transition. Ne pas renommer ni supprimer un champ dans la première migration.
2. **Séparer les responsabilités de validation** :
   - Zod valide la forme locale et les invariants d'un article ;
   - un catalogue unique `seriesInfo` valide l'existence de la série et porte ses objectifs globaux ;
   - un validateur transversal pur reçoit explicitement les articles normalisés et le catalogue, puis contrôle les invariants inter-articles ;
   - les composants de rendu ne deviennent pas des validateurs et ne maintiennent pas de listes concurrentes.
3. **Ne pas confondre trois relations** :
   - `recommendedPrerequisites` : recommandation historique vers un article ;
   - `pedagogicalPrerequisites` : dépendance d'apprentissage typée, requise ou recommandée, interne ou externe ;
   - `relatedArticles` : lien éditorial sans implication de prérequis.
4. **Rendre les objectifs stables sans heuristique** : ajouter des clés sémantiques au niveau série et référencer ces clés dans `supportsObjectives`. Les textes libres des articles restent des objectifs locaux ; aucune clé ne doit être générée depuis un titre ou une phrase.
5. **Ne pas imposer de validation de graphe à l'import Astro** : conserver le schéma local déterministe ; exécuter le validateur transversal explicitement, avec diagnostics structurés et testables.
6. **Ne pas utiliser la série énergie libre comme preuve de couverture multi-séries** tant que ses articles, ordres et objectifs n'ont pas été réconciliés. Le jeu de validation positif initial doit être Karatsuba + jumeaux ; énergie libre sert d'abord de cas de détection des entrées orphelines/incomplètes.

#### Limites de cet audit

- Les cinq frontmatters Karatsuba et les sept frontmatters jumeaux ont été inspectés ; les constats de structure et d'ordre ci-dessus couvrent ces douze articles.
- La série énergie libre a été contrôlée contre les fichiers présents et ses entrées de configuration, mais ses contenus ne constituent pas encore un corpus complet à auditer pédagogiquement.
- Cet audit ne valide ni la vérité des concepts canoniques Wiki Knowledge, ni les preuves scientifiques, ni la progression finale des fondations de relativité.
- Aucun champ n'a été ajouté au schéma et aucun article n'a été migré. L'audit ne vaut pas approbation humaine des choix éditoriaux R0.

#### Sortie R1

**R1 est partiellement satisfait** : l'état du schéma et les écarts entre modèle, frontmatters et catalogue sont documentés. Restent à faire avant R2 : inventorier les consommateurs de `series`, `seriesOrder`, `recommendedPrerequisites`, `learningObjectives`, `concepts` et `relatedArticles` dans le code ; examiner le contrat de rendu de chaque série ; confirmer la politique sur les trous d'ordre et sur les références externes. Ne pas commencer R2 avant cette dernière vérification.


#### Complément R1 — consommateurs et écarts de projection

L'inspection des consommateurs dans `main` précise le périmètre de migration :

| Consommateur | Comportement actuel | Risque / action nécessaire |
|---|---|---|
| `src/pages/atelier/index.astro` | Regroupe les articles `review` par `series`, trie par `seriesOrder`, affiche titre/question/progression et appelle `getSeriesRoleLabel(slug, order)`. | Remplacer la table de rôles par les métadonnées article après phase de compatibilité ; garder le tri par ordre et les calculs de durée dérivés des articles. |
| `src/pages/atelier/[...slug].astro` | Construit la navigation d'une série en filtrant les articles `review`, trie par ordre et utilise le même helper de rôle. | Même migration ; vérifier les séries mono-article (aucune navigation affichée si longueur ≤ 1). |
| `src/pages/articles/[...slug].astro` | Construit une seconde navigation pour les articles `published`, avec un dictionnaire de titres et des libellés « Introduction / Étape N » codés séparément. | Troisième projection à réconcilier ; ne pas supposer que le rendu Atelier et le rendu public ont les mêmes besoins, mais éviter deux définitions concurrentes du rôle. |
| `src/content.config.ts` | Contrôle les champs individuels et la cohérence domaine/série. | Garder les validations locales ici ; ne pas y importer la collection complète ni exécuter des validations inter-articles. |
| `src/data/series.ts` | Catalogue de présentation, dictionnaires de rôles indexés par slug, formatage des durées. | Conserver le formatage et les informations de présentation ; retirer les tables de rôles seulement lorsque tous les consommateurs lisent le champ normalisé. |

Le contrôle de `package.json` confirme les commandes disponibles : `npm run check`, `npm test` (Node test runner) et `npm run build`. Le validateur transversal pourra être testé avec `node --test` sans ajouter de dépendance ni de workflow CI. Il faudra toutefois vérifier la convention d'emplacement des tests existants avant de choisir son chemin.

**Point de cohérence supplémentaire :** les libellés du rendu public ne sont pas équivalents aux rôles Atelier. Ils exposent aujourd'hui un ordre générique et ne savent pas distinguer une fondation, une application, une synthèse ou une branche. Le nouveau modèle doit porter la catégorie sémantique et, si nécessaire, un libellé de présentation séparé ; il ne faut pas faire de `seriesLabel` un substitut à `seriesRole`.

**R1 reste non clôturé** tant que les règles sur les cibles externes, les trous d'ordre et les objectifs globaux n'ont pas été fixées, et tant que les tests n'ont pas démontré que le catalogue est la seule source des informations de série.


### Complément R1 — série mono-article, cibles externes et politique d'ordre (3 décembre 2026)

Ce contrôle complète l'audit des consommateurs et des frontmatters. Il s'appuie sur le code de `main`, les fichiers présents et les arbitrages déjà consignés dans les commentaires de #367.

#### 1. Comportement des séries mono-article

- `src/pages/atelier/index.astro` construit une section de série dès qu'au moins un article `review` y appartient. Le panneau peut donc afficher une série mono-article sans erreur ; le libellé et la progression viennent de `seriesInfo`.
- `src/pages/atelier/[...slug].astro` n'affiche la navigation de série que si `seriesArticles.length > 1`. Un article seul reste lisible et son en-tête ne dépend pas de la navigation.
- `src/pages/articles/[...slug].astro` applique la même condition `> 1` pour la navigation publique. Une série mono-article publiée ne produit donc pas de navigation vide ou trompeuse.
- Le comportement de rendu est robuste, mais il ne définit pas la validité éditoriale d'une série à un article. Le validateur de métadonnées doit accepter une série temporairement mono-article ou vide lorsqu'elle est en construction, tout en pouvant signaler un avertissement éditorial non bloquant. Il ne faut pas imposer un minimum de deux articles au schéma Zod.

#### 2. Cibles internes et externes

Le schéma actuel de `recommendedPrerequisites` accepte des chaînes conformes à une syntaxe de slug, sans vérifier leur résolution. Cette propriété historique ne permet pas de savoir si une cible est :
- un article du même parcours ;
- un article d'une autre série Knowledge Stories ;
- un concept canonique Wiki Knowledge ;
- une connaissance externe supposée.

Il serait dangereux de résoudre automatiquement toute chaîne comme un slug local : cela transformerait une recommandation non qualifiée en dépendance implicite et pourrait masquer une référence conceptuelle externe. Décision de conception recommandée pour le futur `pedagogicalPrerequisites` : chaque relation doit porter explicitement son type de cible (`article` ou `concept`), son identifiant et sa force (`required` ou `recommended`). Une cible article est résolue dans la collection Knowledge Stories ; une cible concept est vérifiée contre le contrat ou l'export consommable de Wiki Knowledge, jamais contre un registre local dupliqué. Les connaissances générales supposées doivent être déclarées comme telles plutôt que déguisées en slugs. Les références non résolues produisent un diagnostic déterministe.

Les trois relations restent distinctes :
- `recommendedPrerequisites` est conservé comme historique, sans durcir rétroactivement sa sémantique ;
- `pedagogicalPrerequisites` devient le graphe pédagogique typé ;
- `relatedArticles` reste une relation éditoriale. Ses cibles doivent être contrôlées comme liens (existence et statut/publication selon le contexte de rendu), mais ne créent aucune dépendance d'apprentissage.

#### 3. Politique sur les rangs et les trous

Les données actuellement observées sont contiguës dans les deux corpus positifs : Karatsuba 1–5 et jumeaux 0–6. Cela ne justifie pas une règle générale de contiguïté. Les décisions déjà formulées dans #367 distinguent explicitement `seriesOrder` comme ordre canonique unique, et `seriesTrack` / `seriesRole` comme qualifications ; aucun tableau d'ordre concurrent ne doit être ajouté à `seriesInfo`.

Politique recommandée :
- unicité stricte de `seriesOrder` au sein d'une série ;
- rang entier non négatif, sans imposer que le premier rang soit 0 ou 1 ;
- trous autorisés : ils peuvent résulter d'une branche facultative, d'un article retiré temporairement ou d'une série en construction ; le graphe des prérequis, et non la contiguïté numérique, détermine la dépendance ;
- un trou inexpliqué dans un parcours déclaré complet produit un avertissement éditorial, pas une erreur structurelle du schéma ;
- les branches et tracks partagent le même axe d'ordre éditorial ; les dépendances restent modélisées séparément.

Cette politique préserve les ordres existants et évite qu'un réordonnancement de présentation soit interprété comme une preuve de prérequis.

#### 4. Série énergie libre : état confirmé

L'article `cerveau-predit-perception-energie-libre.mdx` est le seul fichier actuellement rattaché à `energie-libre-et-inference-active` : ordre 0, statut `review`, huit minutes déclarées, avec objectifs et concepts renseignés. Le fichier `sept-piles-sur-dix-vraisemblance-et-inference.mdx` n'a pas de champ `series` et appartient au domaine mathématiques ; il ne doit pas être ajouté à la série énergie libre (domaine informatique).

Les six entrées de `freeEnergySeriesRoles` ne correspondent donc pas à six articles existants : cinq sont des rôles préparatoires orphelins et une seule correspond à l'article existant. Ce dictionnaire ne constitue pas un registre de contenu ni une preuve que les articles annoncés ont été rédigés. La série mono-article est rendue sans navigation de série dans les pages d'article, mais son panneau Atelier est présent.

#### 5. Contrats de rendu et de test

Le dépôt possède déjà deux emplacements de tests (`test/` et `tests/`) et le script `npm test` exécute `node --test`. Il n'existe donc pas de convention unique de répertoire à imposer à cette étape. Pour le futur validateur pur, choisir un emplacement cohérent avec les tests Node existants et documenter la convention retenue ; ne pas ajouter de dépendance ni de workflow dédié.

Sur le commit `c8751193edcc8605a18bfff2461ee38c18a623c6` de la PR #370, les vérifications GitHub sont maintenant terminées :
- `validate` : success ;
- `build` : success ;
- `deploy` : skipped (attendu pour une PR documentaire, sans publication).
Ce résultat valide le commit documentaire, pas le contenu scientifique ni les décisions éditoriales R0.

#### Sortie R1 — mise à jour

L'audit du comportement des séries mono-article, des deux rendus de navigation, de la collection énergie libre et des tests existants est effectué. Les recommandations de contrat sont maintenant explicites : références typées, rangs uniques mais non nécessairement contigus, avertissements non bloquants pour les séries incomplètes, aucune validation de graphe dans le rendu.

**R1 peut être considéré comme achevé sur son volet d'audit technique.** Les décisions de conception recommandées ci-dessus doivent être intégrées à l'arbitrage R0 et validées avant R2 ; elles ne sont pas encore des règles implémentées. Aucun schéma, frontmatter, article ou composant n'a été modifié.


## 11. R0 — proposition éditoriale consolidée (3 décembre 2026)

Cette section transforme les points encore ouverts du §9 en une proposition arbitrable. Elle s'appuie sur les deux StoryBlueprints existants et sur les décisions déjà consignées dans KS #367. Elle ne constitue pas une validation humaine implicite : les choix sont formulés comme **recommandations de référence**, avec leurs conséquences et critères de révision. Les blueprints sources restent inchangés à ce stade.

### 11.1 Public commun et niveau mathématique

**Public cible recommandé :** lecteur curieux de sciences, novice en relativité restreinte, capable de manipuler l'algèbre élémentaire, les fonctions et les graphiques. Aucun calcul tensoriel, aucune relativité générale et aucune connaissance préalable des transformations de Lorentz ne sont requis.

Le parcours doit cependant distinguer trois niveaux mathématiques :
- **Noyau accessible :** rapports de vitesse, équations algébriques, graphiques et lecture de diagrammes.
- **Dérivations guidées :** dérivées partielles et opérateurs vectoriels nécessaires à l'équation d'onde de Maxwell ; les notations et identités utilisées sont rappelées au moment utile.
- **Approfondissement :** calcul intégral détaillé, dérivation plus générale et cas géométriques avancés. L'intégrale du temps propre est expliquée comme accumulation le long d'une trajectoire ; le calcul technique peut être proposé en encadré sans faire du calcul intégral un prérequis caché.

**Conséquence éditoriale :** les deux séries partagent un même seuil d'entrée, mais pas les mêmes prérequis locaux. L'article d'entrée des jumeaux reste autonome ; les fondations développent progressivement les outils utilisés dans ses articles d'application. Un lecteur peut donc découvrir le paradoxe avant d'étudier toute la série des fondations, puis suivre les renvois nécessaires au moment où le raisonnement l'exige.

### 11.2 Promesse et question directrice des fondations

**Titre de série recommandé :** *La vitesse de la lumière : de l'électromagnétisme à la géométrie de l'espace-temps*.

**Question directrice :** *Pourquoi la même constante apparaît-elle dans la propagation électromagnétique, les transformations entre référentiels inertiels et la structure causale de l'espace-temps ?*

**Promesse :** à la fin du parcours essentiel, le lecteur saura :
1. expliquer pourquoi les équations de Maxwell dans le vide font apparaître une vitesse caractéristique, et ce que cette dérivation ne démontre pas à elle seule ;
2. reconstruire les hypothèses et le raisonnement qui conduisent des transformations galiléennes aux transformations de Lorentz ;
3. interpréter la simultanéité relative, la dilatation des durées et la contraction des longueurs comme des conséquences cohérentes de ces transformations ;
4. lire l'intervalle de Minkowski et expliquer comment il définit le temps propre d'une trajectoire.

La causalité et les affirmations de dépassement de c restent des approfondissements reliés : ils ne sont pas supprimés, mais ne doivent pas surcharger la promesse minimale ni être affirmés avant que la notion de signal et la structure de l'intervalle aient été construites.

### 11.3 Frontière entre noyau essentiel et histoire

L'histoire des mesures et de l'éther doit être **présente mais proportionnée** :
- dans l'article 0, un encadré chronologique bref situe les mesures de la vitesse de la lumière, Maxwell, les débats sur l'éther et les travaux de Lorentz/Einstein ;
- chaque élément historique est qualifié selon ce qu'il établit réellement ; aucune expérience isolée n'est présentée comme preuve unique ou cause suffisante de la relativité ;
- un approfondissement facultatif conserve les détails des dispositifs, incertitudes, interprétations et controverses historiques.

Le noyau essentiel porte sur le raisonnement physique et mathématique, non sur une chronologie exhaustive. L'article Maxwell demeure essentiel parce qu'il établit le lien électromagnétique ; l'histoire détaillée des mesures n'est pas un prérequis du calcul relativiste.

**Précaution SI obligatoire :** la valeur numérique de c en unités SI est exacte par définition depuis 1983 ; la relation électromagnétique avec μ₀ et ε₀ doit être présentée comme une vitesse caractéristique du modèle de Maxwell dans le vide, et non comme une mesure indépendante actuelle de la valeur exacte de c. Le statut de μ₀ depuis la révision SI de 2019 doit être respecté.

### 11.4 Progression de référence proposée

| Ordre | Titre de travail | Question et sortie attendue | Contenu indispensable | Contenu à ne pas surcharger |
|---:|---|---|---|---|
| 0 | **La vitesse de la lumière : que signifie vraiment la constante c ?** | Distinguer vitesse d'onde, vitesse de propagation d'un signal, invariance et valeur numérique définie en SI | Maxwell dans le vide et vitesse caractéristique ; statut métrologique de c ; vocabulaire et distinctions | Histoire détaillée de l'éther ; vitesses de phase/groupe/front ; cosmologie |
| 1 | **De Galilée à Lorentz : pourquoi les vitesses ne s'additionnent-elles plus ?** | Reconstruire les prémisses et vérifier l'invariance de c sous Lorentz | Référentiels inertiels ; principe de relativité ; invariance de c ; hypothèses de symétrie/homogénéité/linéarité ; dérivation de Lorentz | Composition relativiste comme application secondaire, non comme finalité ou prérequis des jumeaux |
| 2 | **Quand l'espace et le temps cessent-ils d'être absolus ?** | Déduire les conséquences cinématiques des transformations | Synchronisation ; simultanéité ; dilatation ; contraction ; coordonnées, mesures locales et signaux | Développement complet des signaux Doppler, qui reste une branche |
| 3 | **L'espace-temps et le temps propre : que mesure une horloge ?** | Relier intervalle invariant, ligne d'univers et durée accumulée | Signature explicitée ; intervalle de Minkowski ; genre temporel ; temps propre différentiel et intégral ; interprétation par une horloge idéale | Causalité globale avancée, espace-temps courbe, preuve technique longue si elle nuit à l'objectif principal |

Le nombre de quatre articles est un **objectif de compacité**, pas une contrainte absolue. La scission d'un article ne sera décidée qu'après rédaction des squelettes et estimation argumentée de la densité. Critères de scission : plusieurs objectifs indépendants qui exigent chacun une démonstration complète ; longueur incompatible avec une lecture de 7–15 minutes (20 minutes maximum visées) ; ou prérequis mathématiques nettement différents. Ne pas scinder uniquement pour créer artificiellement une série plus longue.

### 11.5 Entrée autonome du paradoxe et ordre des applications

La série des jumeaux conserve une entrée autonome, avec un prologue qui :
- pose les événements communs, les deux trajectoires et la question de la comparaison ;
- donne le contexte historique minimal utile, sans transformer le prologue en chapitre d'histoire ;
- n'exige ni lecture préalable des fondations ni connaissance des transformations de Lorentz ;
- ne livre pas les résultats numériques ni la résolution avant que les articles correspondants les établissent.

Ordre recommandé des articles d'application :
1. calcul des temps propres, après renvoi explicite vers la définition et l'intégrale du temps propre ;
2. simultanéité au demi-tour, après renvoi vers synchronisation et transformation temporelle ;
3. synthèse de l'asymétrie, qui articule les deux résultats et traite l'accélération propre sans en faire une pénalité additive.

Cette progression répond d'abord à « quelle grandeur compare-t-on ? », puis à « comment les référentiels datent-ils l'événement distant du demi-tour ? », enfin à « pourquoi la réciprocité locale ne rend-elle pas les trajectoires globalement équivalentes ? ». Elle préserve l'autonomie narrative du prologue sans confondre autonomie de lecture et indépendance des démonstrations.

### 11.6 Place de la maximalité inertielle

La maximalité de la durée propre de la trajectoire inertielle entre deux événements fixés doit être introduite dans l'article fondamental sur le temps propre sous forme d'un résultat géométrique qualifié, avec les hypothèses explicites (espace-temps de Minkowski, événements de départ et d'arrivée fixés, domaine considéré). La preuve complète peut être placée en encadré ou en approfondissement si elle dépasse le niveau visé.

L'article d'application aux jumeaux réutilise le résultat et l'applique au scénario, sans recopier la démonstration. L'article de synthèse explique pourquoi ce résultat ne signifie pas que « l'accélération ralentit le temps » comme une pénalité locale additive. Les extensions en espace-temps courbe ou topologie non triviale restent dans les approfondissements et ne sont pas couvertes par la proposition élémentaire.

### 11.7 Critères de clôture de R0

R0 pourra être déclaré techniquement prêt pour R2 lorsque les éléments suivants seront consignés :
- question directrice, promesse et public des fondations fixés ;
- seuil mathématique commun explicite et dérivations exigeantes signalées comme guidées/approfondies ;
- distinction noyau historique bref / approfondissement détaillé établie ;
- ordre des quatre fondations et ordre des applications aux jumeaux confirmés ;
- autonomie du prologue et prérequis des applications explicités ;
- règle de scission après évaluation de densité confirmée ;
- placement de la maximalité inertielle établi avec ses hypothèses ;
- blueprints révisés seulement après validation du paquet, avec historique des changements et aucune suppression de contenu non tracée.

**État : proposition consolidée, non encore approuvée.** Le travail de cette section ne modifie aucun article, frontmatter, slug, schéma ou média. R1 technique est achevé ; R0 éditorial reste soumis à validation avant R2 et avant toute migration de contenu.
