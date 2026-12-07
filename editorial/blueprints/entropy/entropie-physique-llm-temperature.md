# StoryBlueprint — De la physique aux LLMs : comparer sans confondre

> Statut : provisoire ; synthèse comparative provisoire ; contrôles scientifiques à effectuer avec les références secondaires et les sources techniques LLM Lab.

## Rôle
- **Question :** quand deux domaines utilisent-ils une expression mathématique apparentée, et pourquoi cela ne signifie-t-il pas qu'ils mesurent la même chose ?
- **Promesse :** comparer les entropies de Shannon, Boltzmann et Gibbs, puis comprendre le parallèle limité entre température thermodynamique et température de sampling τ des LLMs.
- **Public :** fiches « Quantifier l’incertitude : l’entropie de Shannon » et « De la probabilité à la température : l’entropie de Gibbs » recommandées ; définitions rappelées brièvement.
- **Durée :** 8–12 min.

## Objectifs observables
Le lecteur peut identifier l'objet de chaque entropie, expliquer le lien formel Shannon/Gibbs, retrouver Boltzmann sous hypothèses d'équiprobabilité, expliquer que l'entropie prédictive LLM porte sur une distribution conditionnelle de tokens, et repérer trois analogies abusives.

## Progression
1. Construire une matrice objets/distributions/unités/interprétations.
2. Montrer la structure formelle Shannon/Gibbs et le facteur \(k_B\).
3. Rappeler le cas équiprobable de Boltzmann.
4. Présenter un exemple minimal de distribution de tokens, sans refaire les calculs LLM.
5. Comparer `pᵢ ∝ exp(−Eᵢ/(k_B T))` et `softmax(logits/τ)` : dans les deux cas, le paramètre de température règle la concentration de la distribution correspondante, mais les grandeurs sous-jacentes sont différentes.
6. Rappeler que, dans le cadre thermodynamique usuel, T est intensive alors que U et S sont extensives ; distinguer ce passage à l’échelle des lois de scaling des modèles LLM.
7. Formuler les limites de l’analogie : unités, objets probabilisés, mécanismes et domaines de validité.
8. Conclure par une grille de lecture : quelle variable, quelle distribution, quel ensemble, quelles unités, quelles hypothèses ?

## Claims et preuves
| Claim | Statut | Preuve requise |
|---|---|---|
| Structure mathématique apparentée Shannon/Gibbs | À contrôler | Tong, §1.3.3 ; Bain, §§2–3 ; MIT OCW, unités 8–9 |
| Boltzmann comme cas équiprobable | À contrôler | Tong, §§1.2–1.3 ; Bain, §§2.1–2.2 |
| Entropie prédictive LLM = distribution conditionnelle de tokens | Source LLM Lab existante ; vérifier lien/version | Page canonique et protocole |
| Température de sampling = transformation des logits avant softmax | À contrôler | Documentation LLM Lab versionnée ; formule et limites T→0 et T élevée |
| Température LLM et température thermodynamique sont analogues sans être identiques | À démontrer | Comparaison mathématique des distributions ; expliciter les transformations de signe et d'échelle sans identifier les paramètres |
| Cette mesure ne suffit pas à établir vérité/compréhension/qualité | À argumenter | Sources et portée de la métrique |

## Exemple et média
Tableau de logits et de distributions après softmax pour τ = 0,5 et τ = 2 ; ajouter un exemple canonique à trois niveaux d’énergie pour montrer l’effet de T thermodynamique. Montrer les limites T→0 et T élevée, puis juxtaposer le schéma extensif/intensif en physique. Ne pas construire un démonstrateur de décodage. Matrice comparative lisible plutôt qu’une infographie chargée.

## Anti-duplication
J05 reste propriétaire de l'entropie prédictive de classes et de l'information mutuelle entre modèle et prédiction. LLM Lab conserve l’explication technique complète des logits, softmax, tokenisation, cross-entropy, NLL, perplexité, compression et stratégies de décodage. Cette page ne garde que le parallèle conceptuel de température. 3Blue1Brown peut être référencé comme ressource pédagogique, sans copier visuels ni transcription.

## Limites
Une forme algébrique commune ne prouve pas une équivalence ontologique ou opérationnelle. Le rapprochement porte sur le rôle d'un paramètre d'échelle dans la concentration d'une distribution ; il ne fournit pas une identification physique entre `zᵢ` et `Eᵢ`, ni entre `τ` et `k_B T`. Dans un système canonique à spectre borné inférieur, la limite T→0⁺ concentre la probabilité sur les états fondamentaux (avec partage entre dégénérescences éventuelles), tandis que T→∞ tend vers l'uniformité sur un espace d'états fini. Pour le sampling, τ→0⁺ concentre la distribution sur les logits maximaux (en cas d'égalité, sur les maxima), tandis que τ→∞ tend vers l'uniformité sur le vocabulaire fini. Comparer des valeurs exige d'aligner variables, distributions, base logarithmique, unités et protocole. Ne pas inférer intelligence, créativité ou compréhension d'une seule mesure d'entropie.

## Liens
Réutilise les fiches Boltzmann, Shannon, Gibbs et Agrégation, ainsi que J05, J13 et LLM Lab. Sortie : lecteur capable de qualifier un rapprochement avant généralisation.

## Acceptation
- [ ] Matrice relue par statisticien/physicien.
- [ ] Liens LLM Lab et J05 vérifiés.
- [ ] Aucun développement LLM redondant.
- [ ] Chaque analogie assortie de conditions et limites.


## Références de contrôle
- David Tong, *Statistical Physics*, §§1.2.1, 1.3.1–1.3.3 : https://www.damtp.cam.ac.uk/user/tong/statphys/statmechhtml/S1.html
- Jonathan Bain, *Notes on Entropy*, §§1–3 : https://research.engineering.nyu.edu/~jbain/tcs_seminar/Notes_Entropy.pdf
- MIT OpenCourseWare, *Information and Entropy*, chap. 8 « Inference » et chap. 9 « Principle of Maximum Entropy » : https://ocw.mit.edu/courses/6-050j-information-and-entropy-spring-2008/resources/readings/
- Documentation et notes techniques LLM Lab : à référencer sur les pages versionnées réellement utilisées.

Le parallèle de température est une comparaison de forme de distribution, non une identité physique. Les détails de sampling restent dans LLM Lab.
