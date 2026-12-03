# Audit du corpus — série Atelier Entropie

**Date :** 2026-12-03  
**Statut :** audit éditorial P0 réalisé ; proposition de périmètre à valider. Ce document ne vaut ni validation scientifique ni approbation du parcours.

## 1. Périmètre inspecté

Audit des fichiers du dépôt et des référentiels liés :
- Les 18 articles de l'Atelier et le registre des séries.
- Les trois séries existantes : Karatsuba, énergie libre / inférence active et paradoxe des jumeaux.
- Les cinq articles de calendrier effectivement présents (J01–J05), le manifeste 2026 et les 19 squelettes J06–J24.
- Les pages françaises et ressources LLM Lab pertinentes : Probabilités, Entropie, Surprisal, Cross-entropy, Vraisemblance, Compression, stratégies de décodage, calendrier Advent 2026 et synthèses documentaires.
- Le dossier scientifique Wiki Knowledge et l'issue #321.

Les squelettes J06–J24 sont des dossiers de conception, pas des articles achevés ; leur statut n'est pas assimilé à une publication ni à une preuve scientifique.

## 2. Résultats Knowledge Stories

### Atelier et séries

Aucune série Entropie n'existe dans le registre éditorial actuel.

- **Karatsuba** : série algorithmique autonome (mécanisme, complexité, Toom–Cook, FFT, frontière théorique), sans recouvrement substantiel.
- **Énergie libre / inférence active** : l'article « Le cerveau prédit-il ce qu’il va percevoir ? » traite surprise, modèle génératif, inférence bayésienne et borne variationnelle. Il distingue explicitement énergie informationnelle et énergie physique. Il faut donc distinguer surprise d'une observation, entropie d'une distribution et énergie libre variationnelle ; ne pas utiliser le principe d'énergie libre comme preuve d'un rapprochement avec la thermodynamique.
- **Paradoxe des jumeaux** : relativité restreinte, hors périmètre.
- Les articles autonomes sur mesure en ML, multicolinéarité, Simpson, vraisemblance et arbres de récursion apportent des exemples de mesure, d'agrégation ou d'inférence, mais n'enseignent pas les fondements de Shannon/Boltzmann/Gibbs.

### Calendrier

J01–J04 (datafication, sélection, quartette d'Anscombe, covariance) sont thématiquement adjacents mais ne constituent pas une couverture des entropies de Shannon ou de physique statistique. Ils peuvent être liés en ouverture, sans devenir des prérequis.

**J05 est un recouvrement direct.** Il traite déjà entropie binaire et prédictive, surprisal, information mutuelle entre modèle et prédiction, ambiguïté partagée et désaccord entre modèles. Son objet est la distribution de classes et l'incertitude des modèles, pas l'entropie physique ni la distribution du prochain token d'un LLM. Décision : le réutiliser comme ressource connexe ; ne pas réécrire son explication, son exemple ou sa validation (#157).

**J13 réserve déjà l'application aux arbres de décision** : son squelette couvre impureté de Gini, entropie, splits et élagage. L'exemple chiffré Random Forest prévu dans la page Shannon ferait doublon. Décision : retirer ce développement de la série Entropie ; au plus, ajouter un renvoi bref vers J13 une fois l'article disponible. La source Devoteam reste secondaire et ne justifie ni page ni encadré développé.

J06–J24 couvrent causalité / Simpson, multicolinéarité, vraisemblance, pertes, optimisation, régularisation, validation, métriques, calibration, significativité, ablation, réduction dimensionnelle, clustering, séries temporelles et décision. Aucun ne constitue une couverture autonome de Boltzmann, Gibbs ou de la thermodynamique. J09 (fonction de perte) et J18 (calibration) peuvent recevoir des liens contextuels, pas être absorbés dans la série.

| Sujet | État existant | Décision |
|---|---|---|
| Entropie prédictive de classes et information mutuelle | J05 | Réutiliser, ne pas refaire |
| Entropie / impureté des arbres | Squelette J13 | Laisser J13 propriétaire |
| Surprise perceptive / énergie libre variationnelle | Série énergie libre | Distinguer strictement |
| Entropie de Shannon générale | Pas de leçon Atelier autonome | Couverture possible |
| Micro/macro-états, multiplicité, Boltzmann | Pas de couverture dédiée | Lacune à documenter |
| Gibbs, équilibre, thermodynamique, irréversibilité | Pas de couverture dédiée | Lacune majeure |
| Coarse-graining / passage micro–macro | Pas de parcours dédié | À traiter si preuves suffisantes |
| Entropie token, cross-entropy, perplexité, décodage | LLM Lab | Renvoi, pas duplication |

## 3. Recouvrements LLM Lab et frontière éditoriale

LLM Lab possède déjà une progression technique publiée :
- Probabilités : logits, softmax, distribution conditionnelle du prochain token.
- Entropie : dispersion de la distribution du prochain token, distincte du surprisal observé ; contexte, tokenisation et température.
- Surprisal : information propre d'un token, probabilités conditionnelles et score de séquence.
- Cross-entropy / vraisemblance : cible, NLL, perplexité et conventions d'alignement.
- Compression : codage prédictif, compression de séquence, compression du modèle et mémoire d'exécution.
- Stratégies de décodage : greedy, sampling, température, top-k/top-p et compromis qualité-diversité.
- Calendrier Advent 2026 et ressources Practice associées.

**Frontière retenue :** Knowledge Stories explique les fondements mathématiques et physiques et construit la comparaison interdisciplinaire. LLM Lab reste propriétaire des mécanismes LLM (logits, softmax, scoring token, NLL/cross-entropy, perplexité, génération et décodage). L'article final de Knowledge Stories peut présenter un cas de distribution de tokens très court, puis renvoyer vers LLM Lab ; il ne doit pas refaire les démonstrations, explorateurs ou explications techniques.

La ressource 3Blue1Brown « Reinventing Entropy » analysée dans LLM Lab peut inspirer l'ordre pédagogique (codage → surprisal → entropie → contexte), mais sa synthèse n'est pas une validation primaire des résultats de Shannon. Réutiliser le lien et l'apport pédagogique, sans copier visuels ni transcription.

## 4. Synchronisation scientifique avec Wiki Knowledge #321

Le dossier et l'issue #321 confirment les limites suivantes :
- CONCEPT-020 (entropie de Shannon) et CONCEPT-021 (entropie croisée / KL) existent, mais restent des bases draft ; leurs formules ne prouvent pas que les claims sont vérifiés.
- SOURCE-012 (Cover–Thomas), SOURCE-013 (Jaynes, 1957) et SOURCE-014 (Shannon, 1948) sont metadata-only dans le registre canonique ; captures et extractions source-scoped ne sont pas attestées par ces fiches.
- Le lot Shannon doit être audité, localisé, extrait et comparé, sans créer une seconde fiche source ni un second suivi.
- Aucune source Boltzmann dédiée n'a été identifiée. Micro-états, macro-états, multiplicité et formule de Boltzmann restent à documenter.
- La couverture Gibbs / Jaynes est insuffisante : ensembles statistiques, contraintes et dérivation des distributions ne sont pas établis.
- Thermodynamique, deuxième principe, équilibre, irréversibilité et passage micro–macro restent des lacunes de recherche.
- Les extractions LLM Lab ne remplacent pas les artefacts canoniques et validations attendus dans Wiki Knowledge.

**Conséquence :** l'architecture éditoriale peut être préparée, mais aucun StoryBlueprint ne doit déclarer un claim physique ou informationnel validé tant que #321 et ses artefacts n'apportent pas de preuve localisée suffisante. Les tâches d'ingestion restent exclusivement dans #321.

## 5. Parcours révisé : cinq pages essentielles proposées

Le parcours initial de neuf pages sur-segmente les notions et crée des duplications. L'audit conduit à proposer **cinq articles essentiels** :

| Ordre | Page proposée | Révision du plan initial | Contribution distincte |
|---|---|---|---|
| 01 | **Combien de configurations ? Micro-états, macro-états et multiplicité** | Fusion anciens 01 + 03 | Dénombrement, états accessibles, formule de Boltzmann et hypothèses ; ne pas définir l'entropie comme « désordre ». |
| 02 | **Mesurer l'incertitude : surprise et entropie de Shannon** | Ancien 02, sans développement Random Forest | Surprise, espérance, entropie discrète, bits/nats et conditions du lien au codage ; renvoi bref vers J13. |
| 03 | **De Gibbs à la thermodynamique statistique** | Fusion conditionnelle anciens 04 + 05 | Ensembles et distributions physiques, formulation de Gibbs, cas équiprobable de Boltzmann, équilibre et deuxième principe sans raccourci micro/macro. |
| 04 | **Changer d'échelle : conditionnement, information et coarse-graining** | Ancien 06 resserré | Marginalisation, conditionnement, information mutuelle et agrégation ; distinguer perte descriptive et évolution physique. |
| 05 | **Une même forme, des objets différents** | Synthèse 09 + transfert LLM réduit | Comparer Shannon, Boltzmann, Gibbs et entropie prédictive des tokens ; cas LLM bref et liens vers J05 et LLM Lab. |

### Articles retirés comme unités autonomes

- **Ancien 08 — génération :** sort du parcours principal ; température, top-k, top-p et décodage sont déjà traités dans LLM Lab.
- **Ancien 07 — entropie LLM :** les développements techniques sont transférés vers LLM Lab ; seul un transfert comparatif bref reste dans la page 05.
- **Ancien 09 — synthèse :** conservé comme page 05, sans répéter les définitions.
- **Random Forest / arbres :** le développement est retiré de la page Shannon ; J13 en est propriétaire.

La progression pédagogique proposée : 01 mène à 03 ; 02 mène à 04 ; 03 et 04 convergent vers 05. J05, J13 et LLM Lab sont des liens de réutilisation, pas des prérequis. Les relations éditoriales ne doivent pas être confondues avec les relations scientifiques canoniques.

Cette réduction est une proposition argumentée, pas une décision éditoriale humaine acquise. La page 03 devra notamment être testée contre le risque de surcharge ; si son périmètre n'est pas tenable, le réduire ou scinder sur preuve, pas ajouter une page par défaut.

## 6. État P0 et passage à P1

### Audit réalisé
- [x] Inventaire réel du corpus Atelier et des articles Knowledge Stories.
- [x] Contrôle des cinq pages calendrier présentes et des 19 squelettes J06–J24.
- [x] Inventaire des séries existantes et articles autonomes.
- [x] Contrôle des pages et ressources LLM Lab pertinentes.
- [x] Synchronisation des lacunes scientifiques avec #321.
- [x] Identification des duplications à éviter (J05, J13, LLM Lab).
- [x] Proposition de réduction de neuf à cinq pages avec justification de chaque contribution.

### Arbitrages humains encore nécessaires
- [ ] Valider la question directrice, le public, la promesse et le parcours de cinq pages.
- [ ] Arbitrer si Gibbs, ensembles et deuxième principe peuvent tenir dans la page 03 sans surcharge.
- [ ] Confirmer que le cas LLM de la page 05 reste comparatif et que LLM Lab demeure propriétaire des développements techniques.
- [ ] Confirmer les renvois vers J05 et J13 sans en faire des prérequis.

Après ces arbitrages, produire cinq StoryBlueprints définitifs, chacun avec objectifs observables, claims à prouver, prérequis, progression argumentative, exemple/calcul, média, limites, durée et transition. Les claims bloqués par #321 restent explicitement bloqués.

## 7. Références de pilotage

- Knowledge Stories #365 : issue éditoriale unique de la série.
- Knowledge Stories #157 : validation existante de J05.
- Wiki Knowledge #321 : ingestion et validation scientifique.
- Wiki Knowledge docs/research/entropie-series-preparation.md : dossier documentaire.
- LLM Lab : pages canoniques françaises listées en section 3.
- Knowledge Stories editorial/atelier-editorial-model.md : contrat des parcours et articles autonomes.

**Conclusion P0 :** l'audit ne justifie pas neuf pages. Il justifie cinq contributions éditoriales distinctes, à condition de préserver les frontières entre les trois dépôts et de ne pas faire passer les bases documentaires actuelles pour des preuves scientifiques validées.
