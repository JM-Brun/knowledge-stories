# Audit ciblé — statut des résultats et des preuves sur la multiplication entière

Date : 14 décembre 2026  
Article concerné : `frontiere-theorique-multiplication-entiere-2026.mdx`  
Périmètre : résultats de complexité en bits, modèles de calcul, formalisation Lean et vérifications externes des artefacts.  
Nature : audit documentaire fondé sur les manuscrits, dépôts et notes de portée consultés ; ce n'est ni une revue mathématique exhaustive ni une évaluation par les pairs.

## Décision éditoriale

L'article doit présenter comme résultat asymptotique le plus fort de son périmètre le travail du 24 novembre 2026 : une borne supérieure déterministe multitape en (n(1+\log n)^{1/2+o(1)}), avec (O(n)) cellules visitées, et une borne inférieure conditionnelle (Omega(n\sqrt{\log n})) sous variable-count Weak ETH. Il doit préciser que l'exposant (1/2) est l'infimum des exposants atteignables sous l'hypothèse, mais que l'atteinte exacte de (r=1/2) n'est pas démontrée.

Les résultats antérieurs (O(n(\log n)^{1-\kappa})) restent des jalons importants : ils réfutent la conjecture d'optimalité de (n\log n) dans le modèle multitape déterministe concerné, mais sont asymptotiquement dominés par le résultat de novembre pour la borne supérieure. Les constantes (kappa) ne sont pas un classement universel des algorithmes dès lors que les modèles et les énoncés diffèrent.

## Matrice des résultats

| Résultat | Énoncé de complexité | Modèle / mesure | Hypothèses | Statut documentaire |
|---|---|---|---|---|
| Schönhage–Strassen (1971) | (O(n\log n\log\log n)) | Multiplication entière, modèle multitape | Modèle de calcul de l'article | Article publié |
| Harvey–van der Hoeven (2021) | (O(n\log n)) | Entiers de (n) bits, machine multitape déterministe à nombre fixe de rubans | Aucune hypothèse de complexité signalée pour la borne supérieure | Article publié dans *Annals of Mathematics* |
| OpenAI (23 septembre 2026) | (O(n(\log n)^{1-2^{-182}})) | Machine de Turing multitape déterministe, alphabet fini, nombre fixe de rubans unidimensionnels | Exact pour toute longueur d'entrée | Prépublication ; examen critique partiel de David Harvey, non équivalent à une validation complète |
| Cui, Liu & Woodruff (2026) | Preuve écrite : (kappa=2^{-56}) ; formalisation annoncée : (kappa=2^{-46}) | Développement Lean fondé sur la machine multi-piles de Mathlib TM2 ; papier et dépôt présentent le raccord au modèle multitape | Hypothèses algébriques et construction détaillées dans les artefacts | Manuscrit et dépôt d'auteurs ; formalisation Lean ; audit externe de reproductibilité partiel |
| Brown & Daniel / dépôt communautaire (2026) | Valeur de (kappa) dépendant du commit ; le README cité dans l'article donne une constante explicite | `FinTM2` / machine multi-piles de Mathlib | La portée exacte dépend du théorème et du commit épinglé | Développement Lean distinct ; vérification secondaire incomplète pour raisons de ressources |
| OpenAI (24 novembre 2026) | (n(1+\log n)^{1/2+o(1)}), espace visité (O(n)) | Une machine multitape déterministe fixe, produit complet de (2n) bits | Borne supérieure inconditionnelle dans le modèle décrit | Prépublication ; portée Lean documentée |
| Même travail, borne inférieure | (Omega(n\sqrt{\log n})) | Coût multitape au pire cas ; même les (n) bits de poids faible suffisent à la borne | Variable-count Weak ETH pour 3-SAT | Borne conditionnelle ; portée Lean documentée |

**Précaution :** cette matrice ne prétend pas comparer des constantes ou des performances pratiques entre modèles hétérogènes. Elle sert à empêcher les glissements entre mesure de taille, modèle, conditionnalité et statut de preuve.

## Ce que la formalisation Lean vérifie — et ce qu'elle ne vérifie pas

La note de portée officielle `openai/math/lean/docs/379.md` décrit :

- une machine multitape déterministe fixe qui écrit le produit complet de deux entiers de (n) bits ;
- un temps majoré par (n(\log n)^{1/2+o(1)}) et un espace visité (O(n)) ;
- une borne inférieure sous Weak ETH, y compris pour les seuls (n) bits de poids faible ;
- le fait que l'exposant (1/2) est un infimum et que son atteinte exacte reste ouverte.

La note de portée indique également que les bornes correspondantes pour la division entière et la racine carrée restent non formalisées. Elles ne doivent pas être présentées comme couvertes par la formalisation de la multiplication.

Un rapport externe de Carlos Toledo (14 décembre 2026) décrit la reconstruction et le contrôle de deux versions Lean antérieures :

- Pour Cui–Liu–Woodruff, le rapport indique que le noyau Lean et deux vérificateurs distincts (nanoda et con-leche) acceptent le développement publié.
- Pour le développement communautaire, le rapport indique que le build ordinaire compile et vérifie l'énoncé avec le noyau Lean. Les relectures fraîches indépendantes, y compris une nouvelle exécution complète du noyau Lean, ont toutefois été interrompues pour consommation mémoire ; il ne rapporte pas de rejet.
- Le rapport souligne que les déclarations formelles portent sur la machine multi-piles de Mathlib. Le passage au modèle multitape du manuscrit est une simulation classique qui n'est pas formalisée dans les versions contrôlées. L'identité entre les déclarations Lean et les théorèmes des papiers est une correspondance interprétée, pas une équivalence automatiquement vérifiée.

Ce rapport est un contrôle de reproductibilité d'artefacts par un auteur, pas une revue par les pairs ni une validation mathématique indépendante exhaustive. Il concerne les deux développements Lean associés au résultat de septembre 2026 ; il ne contrôle pas indépendamment la formalisation du résultat multitape du 24 novembre, documentée séparément dans la note de portée 379. Le nombre de vérificateurs logiciels ne doit pas être décrit comme un nombre de relecteurs humains.

## Corrections et précisions à préserver dans l'article

1. **Ne pas confondre modèles :** machine multitape déterministe du papier, machine multi-piles de Mathlib, et modèles d'implémentation ne sont pas interchangeables sans preuve de simulation et analyse de coût.
2. **Ne pas surinterpréter Lean :** le noyau vérifie une proposition formalisée ; il ne garantit pas, à lui seul, que cette proposition reproduit exactement l'énoncé du manuscrit.
3. **Séparer preuve et évaluation :** prépublication, formalisation, contrôle externe de reproductibilité et évaluation par les pairs sont quatre statuts différents.
4. **Séparer borne supérieure et inférieure :** la borne supérieure de novembre est inconditionnelle dans son modèle ; la borne inférieure et l'optimalité de l'infimum reposent sur variable-count Weak ETH.
5. **Ne pas annoncer l'atteinte de l'exposant (1/2) :** (1/2) est l'infimum ; la borne supérieure conserve (o(1)).
6. **Ne pas conclure à une performance pratique :** aucune de ces bornes ne fournit, à elle seule, un benchmark utile sur les tailles accessibles.

## Sources primaires et contrôle externe

- Schönhage & Strassen (1971), [DOI](https://doi.org/10.1007/BF02242355).
- Harvey & van der Hoeven (2021), [Annals of Mathematics](https://annals.math.princeton.edu/2021/193-2/p04).
- OpenAI, *Integer multiplication below n log n* (23 septembre 2026), [manuscrit](https://github.com/openai/math/blob/adc7f1241b42e322a6451854ab7e4b4c146bf78a/preprints/Integer-multiplication-below-n-log-n-September-23-2026/build/main.tex).
- Cui, Liu & Woodruff, [dépôt et artefacts épinglés](https://github.com/lockqueue/intmul/tree/4738aeff839dafd4bbcd176a0550f70242d966a6).
- OpenAI, *The logarithmic exponent of integer multiplication on tapes* (24 novembre 2026), [prépublication](https://github.com/openai/math/blob/92b516ef8e2abf66c3db7aa31438d3010bc7956f/preprints/The-logarithmic-exponent-of-integer-multiplication-on-tapes-November-24-2026/paper.pdf).
- OpenAI, [note de portée Lean, famille 379](https://github.com/openai/math/blob/main/lean/docs/379.md).
- Carlos Toledo, [rapport de reproductibilité des deux développements Lean](https://carlostoledo.co/reports/intmul.html) (consulté le 14 décembre 2026).

## Validation et limites

- Contrôle documentaire des affirmations et des statuts effectué à partir des pages de portée Lean et du rapport externe.
- Le rapport externe a été traité comme source secondaire, non comme source primaire des théorèmes.
- Aucun build Astro/MDX, test local, audit de rendu ou validation par un spécialiste externe n'a été exécuté dans cette étape.
- Aucune CI GitHub Actions n'a été déclenchée.
- L'article conserve `status: review`.
