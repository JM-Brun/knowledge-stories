# Série Entropie — contrat de la vue publique de révision

## Décision éditoriale

La série sera publiée en deux temps, dans cet ordre :

- **Vue de révision (squelette public)** : publication autonome de la modélisation de la série et de ses cinq étapes. Elle doit permettre de revoir le raisonnement global sans relire les futurs articles.
- **Articles développés** : rédaction ultérieure à partir de ces modèles. Les articles approfondissent les éléments déjà structurés ; ils ne redéfinissent pas librement le parcours.

La vue de révision est un véritable contenu public, pas une page de relecture interne, pas une table des matières et pas une version dégradée des articles.

## Deux niveaux de représentation

### A. Synthèse de la série

La page de série expose :

- la question directrice et la promesse du parcours ;
- une carte visuelle de la progression (étapes, prérequis, dépendances et transitions) ;
- les distinctions conceptuelles indispensables ;
- les relations entre les cinq étapes, sans confondre dépendance pédagogique et relation scientifique ;
- les formules structurantes, avec définition des symboles et hypothèses ;
- les limites du parcours et les sujets volontairement exclus ;
- un accès direct à chaque squelette d'article.

Cette synthèse doit être parcourable rapidement et rester intelligible sans article développé.

### B. Squelette de chaque article

Chaque étape possède une fiche de révision autonome contenant :

- **Question** : le problème précis auquel l'étape répond.
- **Idée centrale** : réponse courte, formulée sans ambiguïté.
- **Notions** : concepts nécessaires, définis en une ou deux phrases.
- **Relations** : équations, identités ou dépendances, avec conditions de validité.
- **Exemple minimal** : calcul ou situation qui permet de vérifier la compréhension.
- **À distinguer** : confusions probables et analogies à ne pas faire.
- **À retenir** : quelques propositions synthétiques qui peuvent être restituées de mémoire.
- **Place dans le parcours** : prérequis, apport et transition vers l'étape suivante.
- **Références et statut** : sources publiques vérifiables et indication explicite des points encore à valider.

La fiche ne doit pas contenir un texte d'article simplement raccourci. Sa forme est structurée, visuelle et orientée révision.

## Parcours Entropie provisoire

Le parcours provisoire issu de l’audit P0 reste composé de cinq fiches, identifiées par leur sens plutôt que par leur numéro :

- **Des configurations à l’entropie de Boltzmann** — micro-états, macro-états, multiplicité et relation de Boltzmann sous hypothèses.
- **Quantifier l’incertitude : l’entropie de Shannon** — surprise d’une issue, espérance, entropie discrète de Shannon, bits et nats.
- **De la probabilité à la température : l’entropie de Gibbs** — états, probabilités, contraintes, ensemble canonique et lien avec Boltzmann dans le cas équiprobable.
- **Changer d’échelle : agréger les états et l’information** — marginalisation, conditionnement, information mutuelle et coarse-graining.
- **De la physique aux LLMs : comparer sans confondre** — objets, variables, distributions, unités et interprétations de Shannon, Boltzmann, Gibbs et entropie prédictive des LLM.

Ce parcours reste soumis à validation éditoriale et scientifique. Les claims doivent être soutenus par des sources secondaires fiables, avec localisateurs et hypothèses ; les sources primaires ne sont mobilisées que si elles résolvent une question scientifique ou pédagogique précise.

## Architecture de publication à privilégier

- Ajouter une page publique dédiée à la série, indépendante des routes de l'Atelier (noindex) et des pages d'articles.
- Séparer les données structurées du rendu Astro : la représentation de la série et des cinq fiches doit être maintenable comme contenu, pas enfouie dans un composant monolithique.
- Faire de cette modélisation éditoriale la référence de rédaction des articles Entropie. Les articles renvoient à la fiche correspondante et reprennent ses objectifs, notions, relations et exemples.
- Éviter de recopier manuellement les mêmes titres, ordres, rôles et dépendances dans plusieurs registres. Les données de série doivent avoir une seule source éditoriale.
- Ne pas modifier le graphe scientifique canonique de Wiki Knowledge : cette page représente un parcours pédagogique. Les relations scientifiques restent dans Wiki Knowledge.
- Ne pas ajouter de workflow ou de registre technique générique pour une seule série. Réutiliser les mécanismes Astro et les contrats de contenu existants lorsque cela reste simple.

## Statuts et publication scientifique

La publication anticipée des squelettes ne signifie pas que les claims non vérifiés deviennent vrais ou validés.

- Les faits établis doivent être reliés à des références publiques et à des localisateurs.
- Les éléments en attente de preuve doivent être exclus de la synthèse affirmative, ou explicitement présentés comme questions/limites non résolues.
- Les formules affichées doivent préciser variables, conventions et hypothèses. La température thermodynamique T et la température de sampling τ doivent être distinguées explicitement.
- La page doit distinguer une définition, une identité mathématique, une interprétation physique et une analogie.
- Une publication de la vue de révision requiert une revue scientifique et éditoriale de cette vue elle-même, même si les articles n'existent pas encore.

## Critères d'acceptation de la vue de révision

- Elle permet de restituer le fil logique des cinq étapes en quelques minutes.
- Chaque étape possède une question, une idée centrale, des notions, des relations et une transition explicites.
- Les dépendances sont lisibles et leur nature est qualifiée.
- Les formules sont accompagnées de leurs hypothèses et notations.
- Les exemples sont calculables et vérifiables.
- Les confusions fréquentes et limites sont visibles, pas reléguées dans les futurs articles.
- Les contenus de J05, J13 et LLM Lab sont réutilisés par renvoi, sans duplication.
- Les claims dont la source, les hypothèses ou le domaine de validité ne sont pas vérifiés ne sont pas présentés comme établis.
- Le rendu est responsive, accessible, navigable et lisible sur mobile.
- Les futurs articles peuvent être rédigés à partir des fiches sans réinventer la progression.

## Séquencement de production

1. Finaliser l'audit anti-duplication et arbitrer le parcours.
2. Contrôler les claims essentiels avec des manuels, cours universitaires ou revues de synthèse fiables ; utiliser Wiki Knowledge pour la traçabilité et les distinctions conceptuelles, sans imposer une ingestion primaire systématique.
3. Stabiliser les cinq fiches de révision et la synthèse de série.
4. Implémenter et relire le rendu public de révision ; publier cette vue avant les articles.
5. Rédiger les articles à partir des fiches, dans l'ordre pédagogique.
6. Vérifier la cohérence entre chaque article développé et sa fiche de révision ; mettre à jour les deux en cas de changement justifié.

Les exercices et flashcards restent des dérivés facultatifs, après stabilisation des articles.


## Porte de validation obligatoire avant toute rédaction

**La rédaction des articles est bloquée jusqu'à la validation formelle de la modélisation complète de la série.**

La validation est globale et porte simultanément sur la synthèse, la carte de progression, les cinq fiches, les dépendances, les objectifs, le périmètre, les preuves, les hypothèses, les limites et l'anti-duplication. Une fiche isolée validée, un blueprint terminé, la publication de la vue de révision ou la fusion d'une PR ne vaut pas validation globale.

Avant cette décision, le travail autorisé concerne exclusivement la modélisation, la recherche et la vérification des preuves, les représentations de révision et leur revue. Il ne faut commencer ni brouillon narratif d'article, ni rédaction d'une section d'article.

Le déblocage exige une décision explicite d'acceptation de l'ensemble par revue scientifique, éditoriale et pédagogique. Toute modification substantielle ultérieure de la modélisation impose de réexaminer les éléments affectés et, si nécessaire, de suspendre à nouveau la rédaction.

**État au 2026-12-07 : BLOQUÉ.** Les cinq StoryBlueprints restent provisoires ; la modélisation complète n'est ni validée ni publiée.


## Mise à jour du périmètre des preuves — 2026-12-07

La série a pour objectif la vulgarisation scientifique rigoureuse. Une source secondaire universitaire fiable peut suffire à établir et expliquer un résultat, à condition de localiser précisément le passage et de contrôler les hypothèses. Les extractions de textes primaires, captures et empreintes ne sont pas des prérequis génériques. La distinction reste stricte entre résultat établi, hypothèse du modèle, convention mathématique et interprétation pédagogique.

Références de base actuellement retenues :
- Tong, *Statistical Physics*, §§1.2.1–1.2.2 et §§1.3.1–1.3.3 : https://www.damtp.cam.ac.uk/user/tong/statphys/statmechhtml/S1.html
- Sigrist, ETH Zürich, *Statistical Physics*, §§2.1–2.5 : https://edu.itp.phys.ethz.ch/hs14/StatPhys/Lecture-Notes.pdf
- Bain, *Notes on Entropy*, §§1–3 : https://research.engineering.nyu.edu/~jbain/tcs_seminar/Notes_Entropy.pdf
- MIT OpenCourseWare, *Information and Entropy*, chapitres 1, 5, 6, 8 et 9 : https://ocw.mit.edu/courses/6-050j-information-and-entropy-spring-2008/resources/readings/

Cette mise à jour ne lève pas la porte de validation globale : le parcours, les cinq fiches et la vue publique de révision doivent encore être revus ensemble.


## Implémentation de revue existante — 2026-12-07

Une surface de revue noindex existe déjà dans l'Atelier :
- Données de révision : \`src/data/entropy-series.ts\).
- Rendu générique : \`src/components/atelier/SeriesRevision.astro\).
- Parcours et cinq fiches : \`src/pages/atelier/entropie.astro\).
- Synthèse transversale : \`src/pages/atelier/entropie-synthese.astro\).

Ces routes sont des surfaces de revue, pas la vue publique finale décrite plus haut. Elles doivent rester \`noindex\` jusqu'à validation globale. La donnée \`entropy-series.ts\) est la source de contenu de la vue de révision ; ne pas créer un second registre YAML/JSON. Les StoryBlueprints sont les spécifications de conception et de preuve, tandis que le fichier TypeScript contient leur transposition pédagogique pour le rendu.

Après validation explicite, créer la route publique dédiée en réutilisant cette donnée et le composant générique, plutôt que de recopier manuellement les fiches. Le contenu de la synthèse transversale doit rester aligné avec les cinq fiches et les sources secondaires contrôlées.

**État :** les données et pages noindex sont synchronisées avec les blueprints révisés ; le contrôle de rendu et la validation globale restent à faire.
