# Série Entropie — parcours et métamodélisation

> **Statut :** proposition de conception, non validée scientifiquement ni éditorialement.  
> **Date :** 2026-12-03. Ce document est un plan de travail, pas un dossier documentaire ni une autorisation de publication.

## 1. Intention et promesse

**Question directrice :** comment une même structure mathématique permet-elle de quantifier l'incertitude d'un message, de décrire les configurations d'un système physique et de caractériser les prédictions d'un modèle de langage — et où s'arrêtent ces rapprochements ?

Le parcours doit montrer les structures communes, les objets auxquels elles s'appliquent, les hypothèses nécessaires et les limites des analogies. Il ne doit pas présenter l'entropie comme une explication universelle du désordre, de la complexité, de l'intelligence ou de l'information.

À la fin, le lecteur devrait pouvoir :
- distinguer multiplicité des configurations et incertitude probabiliste ;
- définir et calculer l'entropie de Shannon d'une variable discrète ;
- expliquer (S=k_B\ln\Omega) et le rôle des micro-états ;
- distinguer entropie statistique et thermodynamique ;
- retrouver Boltzmann comme cas équiprobable de la formulation statistique de Gibbs, sous les hypothèses appropriées ;
- interpréter l'entropie prédictive d'un LLM comme une entropie de distribution de tokens, pas comme une entropie thermodynamique ;
- distinguer entropie prédictive, perplexité, température de sampling et qualité d'une réponse ;
- identifier les limites des rapprochements interdisciplinaires.

**Public :** lecteurs intéressés par mathématiques, data science, physique et IA ; probabilités élémentaires souhaitables.  
**Format proposé :** 9 articles essentiels, 7–15 minutes chacun (20 minutes maximum si une démonstration le justifie). Chaque article reste autonome. Exercices, flashcards et approfondissements sont des ressources dérivées facultatives.

## 2. Parcours proposé — 9 pages

La progression suit les dépendances pédagogiques, pas l'ordre historique.

| # | Titre de travail | Question et contribution | Prérequis / transition |
|---|---|---|---|
| 01 | **Combien de façons d'être ?** | Micro-états, macro-états, configurations et multiplicité. Construire l'intuition du comptage. | Aucun. Prépare le besoin de probabilités lorsque les possibilités ne sont pas équiprobables. |
| 02 | **Mesurer l'incertitude** | Surprise (I(x)=-\log p(x)), entropie de Shannon (H(X)=-\sum_xp(x)\log p(x)), bits/nats, cas déterministe et uniforme, lien prudent avec compression. | Probabilités discrètes et logarithmes. Prépare la lecture probabiliste de la physique statistique. |
| 03 | **Boltzmann : compter les mondes possibles** | (S=k_B\ln\Omega), micro-états compatibles, multiplicité et hypothèses de l'ensemble considéré. | 01 et probabilités élémentaires. Ouvre sur l'interprétation thermodynamique. |
| 04 | **De la statistique à la thermodynamique** | Équilibre, deuxième principe, irréversibilité, échanges thermiques, niveaux micro/macro. | 03. Prépare le rapprochement formel des entropies. |
| 05 | **Une formule, plusieurs interprétations** | Entropie de Gibbs, cas équiprobable de Boltzmann, liens avec Shannon, variables, conventions, unités et limites. | 02, 03 et interprétation de 04. Pont mathématique central. |
| 06 | **Changer d'échelle, changer de description** | Marginalisation, entropie conditionnelle, information mutuelle, coarse-graining, émergence et perte d'information descriptive. | 02 et 05. Prépare l'application aux distributions conditionnelles des LLMs. |
| 07 | **L'entropie d'un modèle de langage** | Distribution du prochain token, entropie prédictive, dépendance au contexte, cross-entropy et perplexité. Ce que ces mesures ne disent pas. | 02 ; 05 en arrière-plan. |
| 08 | **De l'incertitude à la génération** | Logits, softmax, greedy decoding, sampling, température, top-k et top-p ; diversité n'est pas qualité. | 07. |
| 09 | **Ce que l'entropie nous apprend — et ne nous apprend pas** | Synthèse comparative, distinctions entre entropie, information, désordre et complexité ; limites des analogies ; ouvertures. | Parcours précédent. |

### Transitions à rendre explicites

- 01→02 : compter ne suffit plus lorsque les possibilités ne sont pas équiprobables.
- 02→03 : passer de l'incertitude d'une variable aux micro-états d'un système physique.
- 03→04 : relier multiplicité microscopique et évolution macroscopique.
- 04→05 : construire une formulation statistique commune sans confondre les interprétations.
- 05→06 : comprendre l'effet du niveau de description et de l'agrégation.
- 06→07 : appliquer une mesure à une distribution conditionnelle de tokens, objet différent d'un système physique.
- 07→08 : distinguer mesure d'une distribution et procédure de génération.
- 08→09 : synthétiser les structures communes et leurs limites.

### Graphe indicatif

```mermaid
flowchart TD
 A["01 Multiplicité"] --> B["02 Shannon"]
 A --> C["03 Boltzmann"] --> D["04 Thermodynamique"]
 B --> E["05 Shannon / Boltzmann / Gibbs"]
 C --> E
 D --> E
 E --> F["06 Échelles / coarse-graining"]
 B --> F
 B --> G["07 Entropie prédictive LLM"]
 E -. "cadre statistique" .-> G
 G --> H["08 Décodage"]
 F --> I["09 Synthèse"]
 H --> I
```

Une flèche représente ici une dépendance pédagogique, pas nécessairement une relation ontologique ou une filiation historique.

## 3. Squelettes par article

### 01 — Combien de façons d'être ?
- **Objectif :** distinguer micro-état, macro-état et multiplicité.
- **Raisonnement :** système discret simple (particules/objets dans deux compartiments) ; énumération des configurations ; regroupement en macro-états ; comparaison des multiplicités.
- **Média :** visualisation de dénombrement si elle rend le rapport micro/macro intelligible.
- **Confusions :** entropie n'est pas synonyme de désordre visuel ; macro-état ≠ configuration microscopique.
- **Sortie :** intuition de multiplicité, sans prétendre avoir déjà expliqué la thermodynamique.

### 02 — Mesurer l'incertitude
- **Objectif :** calculer surprise et entropie discrète ; interpréter bits/nats.
- **Raisonnement :** pièce équilibrée/biaisée ; surprise ; espérance de surprise ; formule de Shannon ; cas déterministe/uniforme ; lien encadré avec compression sans perte.
- **Média :** distributions comparées et entropie calculée.
- **Application ML courte (encadré, pas une page supplémentaire) :** « Quand Shannon aide à choisir une séparation ». Dans un nœud de classification, les fréquences empiriques des classes définissent une distribution ; son entropie mesure l'impureté du nœud. Pour un split candidat, comparer l'entropie pondérée des enfants à celle du parent :
  \[
  \Delta H=H(\text{parent})-\frac{n_L}{n}H(L)-\frac{n_R}{n}H(R).
  \]
  Le gain d'information est la réduction pondérée d'entropie ; si \(S\) désigne la branche issue du split, il s'écrit \(I(Y;S)=H(Y)-H(Y\mid S)\). Présenter cela comme une application de Shannon, pas comme une nouvelle entropie.
- **Exemple à réutiliser plutôt qu'en inventer un nouveau :** reprendre un nœud de 10 observations (6 A, 4 B) et les deux partitions déjà définies dans l'exemple de comparaison des critères. L'entropie du parent vaut environ 0,971 bit. Les entropies pondérées des enfants valent environ 0,846 bit pour la première partition (gain ≈ 0,125 bit) et 0,361 bit pour la seconde (gain ≈ 0,610 bit). Les valeurs illustrent le calcul sur l'échantillon ; elles ne démontrent pas une meilleure généralisation.

- **Lien avec la forêt :** un random forest entraîne plusieurs arbres ; le critère d'entropie, lorsqu'il est choisi, intervient localement dans la sélection des splits de chaque arbre. Il ne mesure pas l'entropie globale de la forêt et n'est pas le mécanisme d'agrégation des arbres.
- **Confusions :** surprise d'une issue ≠ entropie moyenne ; forte entropie ≠ information utile dans tous les contextes ; impureté d'un nœud ≠ erreur de classification ni performance de généralisation.
- **Source Devoteam :** à conserver comme ressource secondaire d'accroche, pas comme autorité scientifique. Son rapprochement avec le « désordre thermodynamique » ne doit pas être repris ; sa description de Gini comme focalisé sur la classe majoritaire est trop réductrice. Corriger la formulation « entropie globale des feuilles » en réduction locale pondérée de l'impureté au split courant. Les formules et le comportement de l'implémentation doivent être contrôlés sur la documentation scikit-learn et le concept canonique Wiki Knowledge.


### 03 — Boltzmann : compter les mondes possibles
- **Objectif :** interpréter (S=k_B\ln\Omega), les hypothèses et le rôle de la multiplicité.
- **Raisonnement :** reprendre le système discret ; compter les micro-états ; introduire le logarithme ; expliciter ensemble et contraintes ; expliquer la dominance statistique des macro-états de grande multiplicité dans le cadre considéré.
- **Média :** dénombrement et comparaison des multiplicités.
- **Confusions :** pas de comptage naïf universel ; « désordre » reste une métaphore limitée.

### 04 — De la statistique à la thermodynamique
- **Objectif :** distinguer description statistique et grandeur thermodynamique ; expliquer le deuxième principe dans son cadre.
- **Raisonnement :** diffusion ou mise en contact de systèmes ; micro-trajectoires et tendance macro ; états accessibles ; conditions du deuxième principe ; réversibilité microscopique/irréversibilité macroscopique.
- **Média :** schéma d'un processus thermique ou de diffusion.
- **Confusions :** le deuxième principe n'implique pas que toute grandeur locale augmente ; un sous-système peut perdre de l'entropie si l'environnement est pris en compte.

### 05 — Une formule, plusieurs interprétations
- **Objectif :** écrire Gibbs et retrouver Boltzmann dans le cas équiprobable.
- **Raisonnement :** distribution discrète ; (H=-\sum_i p_i\log p_i) ; facteur (k_B) ; si (p_i=1/\Omega), alors (S=k_B\ln\Omega) ; distinguer identité formelle, variables, interprétation et unités.
- **Média :** dérivation pas à pas et tableau comparatif.
- **Confusions :** structure mathématique commune ne signifie pas interchangeabilité de toutes les applications.
- **À préciser :** logarithme naturel/base quelconque, entropie sans dimension/physique, variables et ensemble statistique.

### 06 — Changer d'échelle, changer de description
- **Objectif :** expliquer marginalisation, conditionnement, information mutuelle et coarse-graining.
- **Raisonnement :** comparer description détaillée/agrégée ; mesurer ce qui reste distinguable ; variables jointes et marginales ; information mutuelle ; précautions lors du transfert à la physique.
- **Média :** exemple à deux variables puis schéma micro/macro.
- **Confusions :** perte descriptive ≠ dissipation physique ; émergence ≠ entropie.
- **Lien transversal :** si l'encadré de la page 02 introduit le gain d'information des arbres, cette page peut en rappeler l'identité comme information mutuelle entre l'étiquette et la variable de split, sans refaire l'exemple ni développer les arbres.

### 07 — L'entropie d'un modèle de langage
- **Objectif :** lire une distribution de tokens, interpréter son entropie et distinguer entropie prédictive/perplexité.
- **Raisonnement :** contexte et tokens candidats ; distribution concentrée/diffuse ; calcul ; dépendance au contexte et à la tokenisation ; perplexité comme transformation d'une cross-entropy moyenne dans un protocole défini ; limites pour vérité, compréhension et fiabilité.
- **Média :** visualisation contrôlée d'une distribution de tokens.
- **Confusions :** entropie élevée ≠ ignorance certaine ; entropie faible ≠ vérité ; entropie prédictive ≠ entropie thermodynamique du réseau.
- **Anti-duplication :** auditer J05 et son issue [#157](https://github.com/JM-Brun/knowledge-stories/issues/157). Ne pas réécrire l'article existant sur entropie prédictive, information mutuelle et désaccord entre modèles. Réutiliser ses acquis ; réserver cette page à l'objet token/LLM et à ses mesures propres.

### 08 — De l'incertitude à la génération
- **Objectif :** distinguer greedy et sampling ; expliquer température, top-k et top-p.
- **Raisonnement :** logits et softmax ; sélection gloutonne/tirage ; effet de la température ; top-k/top-p ; diversité et qualité ; la température transforme la distribution d'échantillonnage, elle ne modifie pas les connaissances du modèle.
- **Média :** démonstrateur sur une distribution fixe.
- **Confusions :** température de sampling ≠ température physique ; diversité ≠ créativité ou qualité.

### 09 — Ce que l'entropie nous apprend — et ne nous apprend pas
- **Objectif :** comparer objets, distributions, unités, interprétations ; repérer analogies légitimes et abusives.
- **Contenu :** matrice Shannon/Boltzmann/Gibbs/LLM ; communs et différences ; distinction entropie/information/désordre/complexité ; limites de l'analogie ; ouvertures vers entropie quantique, systèmes vivants et hors équilibre.
- **Média :** matrice comparative et carte conceptuelle.
- **Critère de sortie :** expliquer le lien mathématique et les limites de l'identification.

---

## 4. Matrice comparative scientifique à vérifier

| Dimension | Shannon | Boltzmann | Gibbs (physique statistique) | LLM |
|---|---|---|---|---|
| Objet | Variable aléatoire discrète | Macro-état compatible avec des micro-états | Distribution sur des états physiques | Distribution conditionnelle sur tokens |
| Entrée | Probabilités (p_i) | Multiplicité (Omega), sous hypothèses | Probabilités (p_i) et ensemble | (p(t_i\mid contexte)) |
| Forme | (-\sum_i p_i\log p_i) | (k_B\ln\Omega) | (-k_B\sum_i p_i\ln p_i) | (-\sum_i p_i\log p_i) |
| Unité | bit/nat selon base | J/K | J/K | bit/nat selon base |
| Interprétation | Incertitude/information moyenne | Multiplicité dans le cadre considéré | Entropie statistique physique | Incertitude prédictive du prochain token |
| Précaution | Variable et distribution | Ensemble et contraintes | Ensemble et conventions | Contexte, tokenisation, protocole |

Points de rigueur :
- Shannon et Gibbs ont une structure mathématique commune ; le facteur (k_B) et les unités changent l'interprétation dimensionnelle.
- Boltzmann est retrouvé pour (Omega) micro-états équiprobables.
- L'entropie prédictive LLM porte sur une distribution de tokens ; elle n'implique pas un système thermodynamique à l'équilibre.
- Comparer des valeurs sans contrôler objet probabilisé, représentation et unités est généralement dépourvu de sens.
- Une valeur numérique identique dans deux domaines ne prouve aucune équivalence des systèmes.

---

## 5. Métamodélisation et responsabilités

### Trois niveaux à ne pas confondre

1. **Connaissances canoniques — Wiki Knowledge :** sources, claims, concepts, relations scientifiques, synthèses et validations documentaires.
2. **Parcours pédagogique — Knowledge Stories :** question directrice, objectifs, ordre, explications, démonstrations, exemples, médias, transitions et décisions éditoriales.
3. **Ressources dérivées :** flashcards, exercices, corrigés, résumés et approfondissements, facultatifs et liés à une version de leur contenu source.

Une page n'est pas un concept ; une relation entre pages n'est pas une relation scientifique ; une source citée n'est pas automatiquement une preuve vérifiée.

### Familles de concepts candidates

À dédupliquer avec le registre existant avant toute création :

- **Fondations :** entropie, probabilité, distribution, incertitude, surprise, information, micro-état, macro-état, multiplicité.
- **Information :** entropie de Shannon, entropie conditionnelle, information mutuelle, cross-entropy, compression sans perte, perplexité.
- **Physique statistique :** entropie de Boltzmann, entropie de Gibbs, constante de Boltzmann, ensemble microcanonique, équilibre statistique, entropie thermodynamique, irréversibilité, coarse-graining.
- **LLM/ML :** entropie prédictive, token, distribution du prochain token, logits, softmax, température de sampling, greedy decoding, top-k, top-p.
- **Distinctions/ouvertures :** complexité, désordre, émergence, entropie de von Neumann, systèmes hors équilibre.

Cette liste n'est ni exhaustive ni une demande de créer une fiche par entrée. Réutiliser les concepts existants ; créer uniquement ceux dont l'identité, la définition et les sources justifient une fiche distincte.

### Relations conceptuelles candidates

Les libellés ci-dessous guident l'audit ; ils ne sont pas une demande d'ajouter immédiatement des prédicats au schéma.

| Relation | Sens | Exemple à examiner |
|---|---|---|
| spécialisation (is-a) | Cas particulier | Entropie prédictive comme application d'une mesure à une distribution conditionnelle |
| généralisation | Cadre plus général | Gibbs et cas équiprobable de Boltzmann |
| défini par | Définition mathématique | Shannon comme espérance de surprise |
| mesure | Quantification | Entropie prédictive d'une distribution de tokens |
| dépend de | Dépendance | Distribution, variable, contraintes, convention |
| dérivé de | Filiation/dérivation démontrée | Boltzmann comme cas équiprobable de Gibbs |
| analogue à | Analogie limitée | Incertitude prédictive et multiplicité statistique |
| non équivalent à | Distinction nécessaire | Entropie prédictive LLM / entropie thermodynamique |
| appliqué dans | Domaine d'application | Shannon appliqué aux tokens |

Ne pas encoder analogie, dérivation ou spécialisation sans préciser sens, domaine et limites. Une ressemblance de formule ne suffit pas à établir une relation de spécialisation ou une filiation.

### Squelette conceptuel illustratif

Ce fragment exprime une intention de contenu, pas le contrat réel du registre :

```yaml
concept:
  name: "Entropie de Shannon"
  domain: "information_theory"
  definition: ""
  mathematical_formulation: ""
  interpretation: ""
  assumptions: []
  prerequisites: []
  related_concepts: []
  distinctions: []
  examples: []
  sources: []
  knowledge_status: "proposed"
```

**Ne pas copier ce YAML dans le registre avant inspection des schémas et fiches canoniques.** Les champs et valeurs doivent provenir des contrats existants.

Propriétés à documenter :
- **Entropie discrète :** variable/support, distribution, base du logarithme, unité, domaine, hypothèses, propriétés, cas limites, interprétation et contre-exemples.
- **Entropie physique :** ensemble statistique, contraintes, variables d'état et unités.
- **LLM :** contexte, tokenisation, vocabulaire, distribution avant/après décodage et protocole de mesure.

### Relations pédagogiques entre pages

Ces relations relèvent du modèle éditorial, pas du graphe scientifique.

| Relation éditoriale | Sens | Exemple |
|---|---|---|
| prérequis | Connaissance nécessaire | 01 → 02 |
| poursuit | Suite directe | 03 → 04 |
| formalise | Donne la formulation | 05 formalise 02/03 |
| applique | Transfert de domaine | 07 applique Shannon aux tokens |
| approfondit | Développement facultatif | Von Neumann |
| compare | Confronte des notions | 09 |
| extension facultative | Branche hors parcours essentiel | Hors équilibre |

Ne pas détourner le champ relatedArticles si son contrat ne porte pas ces relations typées. Utiliser les mécanismes éditoriaux existants après inspection.

---

## 6. Approfondissements facultatifs

| Sujet | Apport | Pourquoi hors parcours essentiel |
|---|---|---|
| Entropie et compression | Limites de compression sans perte | Peut devenir un parcours technique |
| Entropie et flèche du temps | Irréversibilité et temps | Cadre physique supplémentaire |
| Information mutuelle | Information partagée | Approfondissement dédié possible |
| Cross-entropy et divergence KL | Évaluation/optimisation ML | Prérequis statistiques supplémentaires |
| Entropie de von Neumann | Information quantique/intrication | Prérequis quantiques |
| Entropie et systèmes vivants | Structures dissipatives | Risque de raccourcis sans cadre solide |
| Entropie et complexité | Désordre, complexité, organisation | Définitions précises nécessaires |
| Entropie hors équilibre | Production d'entropie et dynamique | Dépasse l'introduction |

Toute branche facultative doit avoir question, objectif, prérequis et sources propres.

---

## 7. Corpus documentaire et traçabilité

Aucune bibliographie n'est validée par ce plan. Commencer par inventorier le corpus existant dans Wiki Knowledge et les contenus publics de Knowledge Stories, puis rechercher les lacunes.

**Familles de sources à couvrir :**
1. sources fondatrices : Shannon, Boltzmann, Gibbs ;
2. ouvrages de référence : théorie de l'information, mécanique statistique, thermodynamique, probabilités ;
3. sources LLM : logits, softmax, distributions de tokens, décodage, cross-entropy, perplexité et incertitude prédictive.
4. application ML de Shannon : [Devoteam — Random forest et critère de division](https://www.devoteam.com/fr/expert-view/algorithme-n2-comprendre-comment-fonctionne-un-random-forest-en-5-min/) comme ressource secondaire d'introduction ; documentation [scikit-learn — RandomForestClassifier](https://scikit-learn.org/stable/modules/generated/sklearn.ensemble.RandomForestClassifier.html) et [Decision Trees](https://scikit-learn.org/stable/modules/tree.html) comme références techniques pour les critères, les formules et les détails d'implémentation.

Pour chaque claim important, maintenir la chaîne :

**source → version/localisateur → claim → concept/distinction → article/section → objectif pédagogique**

Chaque référence doit préciser autant que possible : bibliographie complète, URL/DOI, version/date consultée, page/section/équation/figure, type de source, licence/réutilisation, claims soutenus et limites. Une URL n'implique pas une lecture ; une bibliographie sans localisateur n'est pas une preuve localisée ; une synthèse ne remplace pas le retour à la source primaire pour les claims centraux.

### Audit anti-duplication obligatoire

- Examiner les articles de calendrier qui traitent surprise, entropie prédictive, information mutuelle et désaccord entre modèles.
- Examiner en particulier le Jour 05 et son issue de validation [#157](https://github.com/JM-Brun/knowledge-stories/issues/157).
- Identifier ce qui y est déjà expliqué, démontré, illustré ou seulement mentionné.
- Rechercher les autres contenus sur cross-entropy, perplexité, température et génération.
- Décider pour chaque recouvrement : réutiliser, approfondir, fusionner, renvoyer ou créer.
- Vérifier le corpus Wiki Knowledge avant toute ingestion ou création de concept.

**Règle :** ne pas réécrire sous un autre titre un contenu de calendrier déjà satisfaisant. Le sujet LLM doit apporter son angle propre et s'appuyer sur les acquis existants.

---

## 8. Matrice de couverture initiale

À compléter pendant les StoryBlueprints. Ce tableau est une hypothèse, pas une preuve de couverture.

| Élément | Introduit | Expliqué | Démontré/calculé | Limite | Transfert |
|---|---|---|---|---|---|
| Micro/macro-état | 01 | 01, 03 | 01, 03 | 03 | 04, 06 |
| Surprise | 02 | 02 | 02 | 02 | 07 |
| Shannon | 02 | 02, 05 | 02, 05 | 05 | 07 |
| Boltzmann | 03 | 03, 05 | 03, 05 | 04, 05 | 09 |
| Entropie thermodynamique | 04 | 04 | À définir | 04 | 09 |
| Gibbs | 05 | 05 | 05 | 05 | 07 |
| Coarse-graining | 06 | 06 | Exemple à construire | 06 | 09 |
| Conditionnelle / information mutuelle | 06 | 06, renvoi J05 possible | Exemple à construire | 06, 07 | 07 |
| Entropie prédictive LLM | 07 | 07 | 07 | 07 | 08 |
| Perplexité | 07 | 07 | Exemple à construire | 07 | 09 |
| Température/sampling | 08 | 08 | Démonstrateur à vérifier | 08 | 09 |
| Limites des analogies | 09 | 09 | Comparaison argumentée | 09 | — |

Toute notion seulement mentionnée doit être signalée ou déplacée dans un approfondissement.

---

## 9. Risques scientifiques et éditoriaux

| Risque | Garde-fou |
|---|---|
| Entropie réduite au désordre | Distinguer définition, interprétation et métaphore |
| Shannon/Boltzmann/Gibbs identifiés sans conditions | Définir variables, distributions, ensembles, unités |
| Deuxième loi présentée comme règle locale absolue | Préciser système, environnement et hypothèses |
| Entropie confondue avec complexité | Traiter leur relation distinctement |
| Entropie prédictive assimilée à incertitude épistémique | Définir le cadre et les sources d'incertitude |
| Entropie de token assimilée à entropie physique du LLM | Décrire l'objet probabilisé |
| Température de sampling assimilée à température physique | Expliquer la transformation mathématique |
| Faible entropie interprétée comme vérité | Séparer concentration, calibration et exactitude |
| Entropie de distribution confondue avec entropie de séquence | Expliciter variable, contexte et agrégation |
| Parcours surchargé | Garder les branches avancées facultatives |

---

## 10. Plan de travail et priorités

### P0 — Base fiable
1. Auditer les articles et ressources existants sur entropie, incertitude, information mutuelle, LLMs et physique.
2. Auditer concepts, sources, claims, synthèses et relations déjà présents dans Wiki Knowledge.
3. Identifier doublons, lacunes, contradictions et sources déjà vérifiées.
4. Confirmer question directrice, objectifs et nombre de pages après audit.
5. Définir concepts canoniques réutilisés et nouveaux concepts réellement nécessaires.
6. Établir le corpus de référence et les localisateurs des claims centraux.

### P1 — Plans validables
1. Construire carte conceptuelle et matrice des relations.
2. Construire les StoryBlueprints des neuf étapes, ou du nombre révisé.
3. Vérifier prérequis, transitions, couverture et répétitions.
4. Définir exemples, calculs, figures et démonstrateurs.
5. Faire valider le parcours avant rédaction.

### P2 — Rédaction et contrôles
1. Rédiger un article à la fois, en commençant par les fondations.
2. Vérifier indépendamment calculs, unités, hypothèses et exemples.
3. Relier chaque claim important à une preuve publique localisée.
4. Réaliser revues scientifiques, pédagogiques et éditoriales.
5. Contrôler autonomie, navigation, accessibilité et rendu desktop/mobile.
6. Mesurer les temps de lecture sur le rendu réel.

### P3 — Ressources facultatives
Exercices/corrigés, flashcards, synthèse, approfondissements et visualisations. Ne pas engager ces déclinaisons avant stabilisation des articles canoniques.

### Séparation des responsabilités

- **Wiki Knowledge :** ingestion, capture, extraction, provenance, claims, concepts, relations scientifiques, comparaisons, synthèses et validation documentaire.
- **Knowledge Stories :** question éditoriale, StoryBlueprint, ordre pédagogique, articles, exemples destinés au lecteur, médias, liens éditoriaux et validation de publication.
- **Workflows :** définissent les procédures.
- **Skills :** distribuent et orchestrent les responsabilités.
- **Registries :** définissent les données canoniques.
- **Validators :** contrôlent les invariants.

Ne pas créer de taxonomie ou registre concurrent dans Knowledge Stories. Le modèle public reste autonome et ne dépend pas de l'accès au dépôt privé. Aucun identifiant privé, note interne ou lien vers Wiki Knowledge ne doit être publié.

---

## 11. Critères d'acceptation du plan

- [ ] Question directrice et promesse validées.
- [ ] Nombre de pages justifié par des contributions distinctes.
- [ ] Objectif observable et rôle pédagogique pour chaque article.
- [ ] Prérequis et transitions cohérents.
- [ ] Audit anti-duplication effectué, notamment autour de J05.
- [ ] Concepts existants réutilisés ; nouveaux concepts justifiés.
- [ ] Relations scientifiques séparées des relations éditoriales.
- [ ] Comparaison Shannon/Boltzmann/Gibbs qualifiée mathématiquement et physiquement.
- [ ] Frontière entre entropie prédictive LLM et entropie physique explicite.
- [ ] Sources centrales et localisateurs des claims majeurs identifiés.
- [ ] Exemples et calculs à produire listés.
- [ ] Approfondissements séparés du parcours essentiel.
- [ ] Matrice de couverture sans notion indispensable orpheline.
- [ ] Validation humaine enregistrée avec version/commit.

**Décision :** accepter / modifier / réduire / fusionner avec contenus existants / recherches complémentaires / différer.  
**Validateur, date et commit validé :** à renseigner.

## 12. Prochaine séquence

Ne pas rédiger immédiatement les neuf articles.

1. **Audit Knowledge Stories :** recenser articles, calendrier et pistes d'Atelier couvrant surprise, entropie prédictive, information mutuelle, perplexité, génération, thermodynamique et physique statistique. Construire une matrice de recouvrement ; décider réutiliser, approfondir, fusionner, renvoyer ou créer.
2. **Audit Wiki Knowledge :** inventorier concepts, sources, claims et synthèses sur Shannon, Boltzmann, Gibbs, thermodynamique, entropie prédictive et LLMs. Vérifier traçabilité et localisateurs avant toute ingestion complémentaire.
3. Réviser le nombre de pages à partir des résultats, puis produire les StoryBlueprints validables.

Toute nouvelle ingestion doit répondre à une lacune identifiée, et non à la seule présence d'un sujet dans ce plan.
