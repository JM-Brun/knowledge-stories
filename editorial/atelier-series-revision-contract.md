# Contrat des vues de révision des séries Atelier

**Statut :** contrat d'implémentation et de relecture. Une vue conforme à ce contrat ne vaut ni validation scientifique ni autorisation de rédaction.

## Responsabilités

- `src/data/series.ts` conserve le registre des séries éditoriales et les libellés de rôle des articles effectivement présents.
- `src/types/atelier-series.ts` définit le contrat TypeScript partagé des vues de révision.
- `src/data/*-series.ts` contient les données de révision propres à chaque série : intention, progression, étapes, dépendances et ressources.
- `src/components/atelier/SeriesRevision.astro` présente ces données sans déduire de relations ni modifier les contenus des articles.
- `src/pages/atelier/*.astro` fournit la route, le titre SEO, `noindex` et, si nécessaire, les compléments éditoriaux spécifiques via le slot du composant.

Le registre des séries et les données de révision ont des responsabilités différentes. Les métadonnées éditoriales générales restent dans le registre ; les informations de relecture détaillées restent dans le module de la série. Lorsqu'un intitulé commun change, les deux représentations doivent être synchronisées. Les articles restent la source de leur propre contenu : une vue ne les recopie pas.

## Contrat d'une série

Chaque objet `SeriesRevisionData` doit renseigner :

| Champ | Attendu |
|---|---|
| `title` | Intitulé du parcours, cohérent avec le registre. |
| `question` | Question directrice, formulée comme un problème à résoudre. |
| `promise` | Transformation intellectuelle attendue et limites du parcours. |
| `progressionTitle` | Intitulé court du fil pédagogique. |
| `overview` | Justification narrative de la progression réelle. |
| `status` | Maturité éditoriale et scientifique, lacunes et décisions ouvertes. |
| `audience` | Public visé et niveau de lecture. |
| `prerequisites` | Prérequis réellement nécessaires, pas simplement souhaitables. |
| `steps` | Étapes réelles, ou étapes disponibles seulement si le dossier est incomplet. |
| `dependencies` | Relations pédagogiques justifiées entre étapes existantes. |
| `relatedResources` | Sources et ressources connexes, avec leur rôle explicite. |

Le type garantit la présence des champs et la cohérence de forme. Il ne valide pas la justesse scientifique, l'existence des URL, la réalité d'un article ni la pertinence d'une dépendance.

## Contrat d'une étape

Chaque étape décrit une contribution pédagogique distincte :

- `number` : identifiant d'affichage stable dans la vue ;
- `slug` : ancre interne de la fiche ;
- `articleSlug` : facultatif ; à renseigner uniquement si un article Atelier correspondant existe réellement ;
- `title`, `question`, `idea` : contribution et raisonnement central ;
- `notions`, `relations` : notions et formules avec leur objet ;
- `example` : contrôle minimal ou exemple calculable ;
- `distinctions`, `takeaways` : confusions à éviter et acquis visés ;
- `evidenceStatus` : état des preuves et limites, sans inférer une validation à partir de la seule formule ;
- `position` : rôle de l'étape et transition vers la suite.

Ne pas créer une fiche vide pour représenter un article futur. Les intentions de développement peuvent être présentées séparément dans le slot de la page, avec un statut explicite « à construire » ; elles ne sont alors ni des étapes existantes ni des dépendances.

## Dépendances pédagogiques

Une dépendance `from → to` doit :

1. référencer des numéros d'étapes présents dans `steps` ;
2. expliquer la relation pédagogique (prérequis, préparation, convergence, application ou approfondissement) ;
3. exprimer une nécessité ou une aide identifiable, pas seulement un ordre de lecture ;
4. rester distincte d'une relation scientifique canonique ou ontologique.

L'ordre de navigation n'implique pas automatiquement une dépendance. Si le corpus disponible ne permet pas de justifier une relation, laisser la liste vide et expliquer la lacune dans `dependencyNote`.

## Traçabilité et maturité

- Un lien vers un article de travail est rendu uniquement par `articleSlug` et doit correspondre à une route réelle.
- Une ressource externe doit avoir une URL vérifiée et un rôle explicite ; les références déclarées dans un frontmatter ne sont pas automatiquement des preuves suffisantes.
- Les claims mathématiques, physiques ou empiriques doivent être distingués. Une identité formelle ne prouve pas une interprétation biologique ou une portée universelle.
- Les statuts doivent signaler les éléments provisoires, à vérifier, controversés ou hors périmètre.
- La page est un outil de travail Atelier, conserve `noindex` et ne doit pas être présentée comme une publication validée.

## Présentation et validation

Le composant partagé doit rester générique et accessible ; les pages spécifiques ne doivent ajouter que des éléments qui apportent une valeur propre à la série.

Avant fusion d'une nouvelle vue :

- vérifier le typage, les tests et le build Astro ;
- vérifier les routes des articles et les ressources liées ;
- vérifier que chaque dépendance référence des étapes existantes ;
- vérifier le rendu sur mobile et desktop ;
- effectuer une revue clavier et lecteur d'écran ;
- confirmer que les statuts ne confondent pas relecture éditoriale, preuve scientifique et publication.

Les contrôles CI ne remplacent pas les vérifications manuelles d'accessibilité.

## Inventaire au 3 décembre 2026

| Série | Contenu de la vue | État |
|---|---|---|
| Entropie | Cinq étapes proposées, dépendances explicites et frontières avec J05/J13/LLM Lab | Modélisation provisoire ; validation documentaire et scientifique requise |
| Karatsuba | Mécanisme, complexité, Toom–Cook, FFT, frontière théorique facultative | Audit éditorial disponible ; état de l'art à revalider |
| Paradoxe des jumeaux | Entrée, préparation facultative, parcours essentiel, Doppler et extension | Audit pédagogique disponible ; tests manuels à compléter |
| Énergie libre / inférence active | Un article existant et quatre directions de travail non rédigées | Dossier incomplet ; progression inter-articles non validée |

## Références

- [Modèle éditorial de l'Atelier](atelier-editorial-model.md)
- [Préparation d'une histoire depuis un dossier de recherche](knowledge-story-preparation.md)
- [Issue #377 — Standardiser une vue squelette de révision pour chaque série](https://github.com/JM-Brun/knowledge-stories/issues/377)
