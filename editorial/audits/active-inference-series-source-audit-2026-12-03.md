# Audit documentaire — énergie libre et inférence active

**Date :** 3 décembre 2026  
**Périmètre :** article d'introduction, références déclarées et progression proposée dans l'Atelier.  
**Statut :** audit documentaire initial ; ne vaut ni validation scientifique finale ni autorisation de rédaction.

## 1. Constats vérifiés

### Correction bibliographique

La référence du tutoriel de 2022 était attribuée à « Parr, Pezzulo & Friston ». Les métadonnées PubMed et l'article identifient les auteurs comme **Ryan Smith, Karl J. Friston et Christopher J. Whyte**. La référence correcte est :

- Smith, R., Friston, K. J., & Whyte, C. (2022). *A step-by-step tutorial on active inference and its application to empirical data*. Journal of Mathematical Psychology, 107, 102632. DOI : [10.1016/j.jmp.2021.102632](https://doi.org/10.1016/j.jmp.2021.102632).

Le tutoriel est une ressource méthodologique, pas une étude primaire démontrant la théorie dans son ensemble. Le type documentaire `secondary` est donc plus exact que `primary` dans les métadonnées éditoriales.

La référence Friston (2010), *The free-energy principle: a unified brain theory?*, est également un article de revue dans Nature Reviews Neuroscience ; son type documentaire est `secondary`, non `primary`.

### Sources structurantes ajoutées

| Source | Apport | Limite d'interprétation |
|---|---|---|
| Friston (2010), [DOI](https://doi.org/10.1038/nrn2787) | Formulation du principe, lien entre surprise, borne variationnelle, perception, apprentissage et action | Article de synthèse théorique ; ne pas le traiter comme validation expérimentale globale |
| Smith, Friston & Whyte (2022), [DOI](https://doi.org/10.1016/j.jmp.2021.102632) | Construction pratique de modèles d'inférence active, POMDP, sélection de politiques, ajustement aux données | Un tutoriel méthodologique n'établit pas à lui seul l'implémentation cérébrale |
| Hodson, Mehta & Smith (2024), [DOI](https://doi.org/10.1016/j.neubiorev.2023.105473) | Évaluation du statut empirique du predictive coding et de l'inférence active | La revue conclut notamment à la nécessité de comparer les modèles d'inférence active à des modèles concurrents |
| Lageman, Fahrenfort & Slagter (2026), [DOI](https://doi.org/10.1016/j.neubiorev.2026.106817) | Prédictions empiriques distinctives en décision et contrôle moteur ; comparaison avec d'autres cadres | Les résultats sont jugés prometteurs mais encore incomplets ; ne pas convertir cette revue en verdict définitif |

Une critique technique complémentaire à considérer dans le dossier approfondi est Biehl, Pollock & Kanai (2020), [*A Technical Critique of Some Parts of the Free Energy Principle*](https://arxiv.org/abs/2001.06408). Elle porte sur des formulations précises du principe et sur les hypothèses associées aux Markov blankets. Elle doit être présentée comme une critique ciblée de certaines formulations, non comme une réfutation générale de toute inférence variationnelle ou de tous les modèles d'inférence active.

## 2. Contrôle du socle mathématique de l'article

L'article définit, pour une observation fixée o, un état latent s, un modèle conjoint p(o,s) et une approximation q(s) :

\[
F[q;o] = \mathbb{E}_{q(s)}[-\log p(o,s)] - H[q].
\]

Sous les conditions usuelles de normalisation et de support permettant de définir la divergence KL :

\[
F[q;o] = -\log p(o) + D_{KL}(q(s)\Vert p(s\mid o)).
\]

La non-négativité de la divergence donne bien :

\[
F[q;o] \geq -\log p(o).
\]

**Verdict limité :** la décomposition et la borne sont mathématiquement correctes sous ces hypothèses. La formule ne démontre ni que le cerveau calcule explicitement cette fonctionnelle, ni que tout comportement biologique minimise une grandeur unique, ni que la théorie possède une portée universelle.

### Points à préciser lors d'une révision mathématique

- Déclarer explicitement les variables et la condition p(o)>0.
- Distinguer densités et probabilités si les variables sont continues ; l'entropie différentielle n'a pas toutes les propriétés de l'entropie discrète.
- Expliciter le sens de q : distribution variationnelle sur les états latents, et non distribution directement observée.
- Ne pas présenter « précision moins complexité » comme une identité indépendante des conventions de signe ; définir chaque terme avant de l'interpréter.
- Garder séparés surprise d'une observation, entropie moyenne et énergie libre variationnelle.

## 3. Décision sur la progression éditoriale

Les quatre pistes initiales ne doivent pas devenir automatiquement quatre articles. La piste A recouvre en partie le contenu déjà présent : l'article courant donne la décomposition KL et la borne. La répéter dans un article autonome créerait un doublon.

### Progression recommandée à soumettre à validation

| Étape | Fonction | Décision proposée | Question propre |
|---|---|---|---|
| 01 — Socle variationnel | Article existant | Conserver ; améliorer éventuellement par un encadré ou une annexe mathématique | Pourquoi une divergence KL transforme-t-elle l'énergie libre en borne sur la surprise ? |
| 02 — Inférence et apprentissage | Nouvel article candidat | À modéliser | Que met-on à jour : les états latents, les paramètres, ou la structure du modèle ? |
| 03 — Action et exploration | Nouvel article candidat | À modéliser après 02 | Comment l'énergie libre attendue relie-t-elle préférences, incertitude et choix de politiques ? |
| 04 — Portée empirique et limites | Article critique candidat | À modéliser en transversal, potentiellement en conclusion de série | Quelles prédictions distinguent effectivement l'inférence active des modèles concurrents ? |

La piste A devient donc un approfondissement du socle 01, pas un article supplémentaire à ce stade. Les pistes B et C correspondent à des objets conceptuels distincts. La piste D doit traverser les étapes 02 et 03 (preuve, opérationnalisation, comparaison), puis éventuellement former une synthèse critique si le matériau le justifie.

### Dépendances à ne pas présumer

- 01 fournit le vocabulaire variationnel nécessaire à 02 et 03.
- 02 est un prérequis conceptuel probable pour 03, mais la dépendance doit être précisée après définition du niveau de détail sur les modèles génératifs et les paramètres.
- 04 n'est pas simplement un dernier chapitre : les critères empiriques doivent être introduits dès la modélisation de 02 et 03.
- Aucune dépendance scientifique canonique ne doit être inférée de cet ordre éditorial.

## 4. Registre provisoire des affirmations

| Affirmation | Nature | État | Contrôle nécessaire |
|---|---|---|---|
| La surprise d'une observation vaut −log p(o) | Définition informationnelle | Établi dans le cadre probabiliste défini | Préciser le modèle et la base du logarithme |
| L'entropie est l'espérance de la surprise | Identité mathématique | Établi | Distinguer cas discret et continu |
| L'énergie libre variationnelle borne la surprise | Identité mathématique | Établi sous hypothèses | Vérifier supports, normalisation et conventions |
| L'inférence perceptive peut être modélisée comme minimisation de VFE | Proposition de modélisation | Cadre théorique documenté | Préciser le modèle et la dynamique d'inférence |
| L'apprentissage ajuste des paramètres du modèle | Proposition algorithmique | Décrit dans les cadres d'inférence active | Distinguer paramètres, états latents et structure du modèle |
| L'action minimise une énergie libre attendue | Proposition algorithmique | Développée dans la littérature d'inférence active | Définir politiques, horizon, préférences et décomposition retenue |
| L'inférence active explique empiriquement le comportement | Affirmation empirique générale | Non établie globalement | Comparaisons formelles avec modèles concurrents et prédictions discriminantes |
| Le principe unifie toute cognition ou tout système vivant | Thèse de portée générale | Non démontrée par les résultats précédents | Traiter comme programme théorique contestable, non comme résultat acquis |

## 5. Lacunes avant de valider le plan

1. Retrouver dans Wiki Knowledge les fiches canoniques, claims et localisateurs liés à Friston (2010), Smith et al. (2022), Hodson et al. (2024), Lageman et al. (2026) et Biehl et al. (2020). Les liens bibliographiques seuls ne remplacent pas une traçabilité claim → passage source.
2. Examiner les dérivations exactes de l'énergie libre attendue et ses décompositions (valeur épistémique/pragmatique, risque/ambiguïté) ; éviter de mélanger des conventions équivalentes mais non identiques.
3. Déterminer si la partie « apprentissage » couvre uniquement l'apprentissage des paramètres ou aussi l'apprentissage de structure et la sélection de modèles. Ne pas élargir sans sources.
4. Choisir un exemple filé simple (par exemple une tâche de recherche d'information sous incertitude) qui permette de distinguer croyance sur l'état, apprentissage des paramètres, préférence et politique.
5. Pour l'étape critique, comparer au moins un modèle concurrent dans un même paradigme empirique ; ne pas confondre meilleure adéquation d'un modèle ajusté et confirmation de la théorie.

## 6. Décision et statut

- Correction des métadonnées du tutoriel 2022 : réalisée dans la branche de travail.
- Qualification de Friston (2010) et du tutoriel 2022 comme sources secondaires : réalisée dans la branche de travail.
- Ajout des revues 2024 et 2026 : réalisé dans la branche de travail.
- Validation de la progression 01–04 : **non acquise** ; proposition à discuter après retour au registre documentaire de Wiki Knowledge.
- Rédaction des nouveaux articles : **non autorisée à ce stade**.
- Validation scientifique globale du principe : **hors de portée de cet audit**.

## Sources publiques vérifiées

- Friston (2010), [Nature Reviews Neuroscience](https://doi.org/10.1038/nrn2787).
- Smith, Friston & Whyte (2022), [Journal of Mathematical Psychology](https://doi.org/10.1016/j.jmp.2021.102632).
- Hodson, Mehta & Smith (2024), [Neuroscience & Biobehavioral Reviews](https://doi.org/10.1016/j.neubiorev.2023.105473).
- Lageman, Fahrenfort & Slagter (2026), [Neuroscience & Biobehavioral Reviews](https://doi.org/10.1016/j.neubiorev.2026.106817).
- Biehl, Pollock & Kanai (2020), [arXiv:2001.06408](https://arxiv.org/abs/2001.06408).