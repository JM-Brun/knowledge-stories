# StoryBlueprint — De la physique aux LLMs : comparer sans confondre

> Statut : comparaison formelle et liens techniques LLM Lab vérifiés ; revue éditoriale globale restante.

## Rôle
- **Question :** quand deux domaines utilisent-ils une expression mathématique apparentée, et pourquoi cela ne signifie-t-il pas qu'ils mesurent la même chose ?
- **Promesse :** comparer les entropies de Shannon, Boltzmann et Gibbs, puis comprendre le parallèle limité entre température thermodynamique et température de sampling τ des LLMs.
- **Public :** fiches « Quantifier l’incertitude : l’entropie de Shannon » et « De la probabilité à la température : l’entropie de Gibbs » recommandées ; définitions rappelées brièvement.
- **Durée :** 8–12 min.

## Objectifs observables
Le lecteur peut identifier l'objet de chaque entropie, expliquer le lien formel Shannon/Gibbs, retrouver Boltzmann sous hypothèses d'équiprobabilité, expliquer que l'entropie prédictive LLM porte sur une distribution conditionnelle de tokens, et repérer trois analogies abusives.

## Progression pédagogique

1. **Commencer par l'objet probabilisé.** Pour chaque domaine, demander ce qui reçoit une probabilité : une variable aléatoire abstraite, des micro-états d'un système physique, ou le prochain token conditionnellement à un préfixe. Cette question précède la comparaison des formules.
2. **Établir le lien Shannon–Gibbs.** Pour une même loi discrète normalisée \(p=(p_i)\), écrire l'entropie de Shannon en nats \(H_{\mathrm{nat}}(p)=-\sum_i p_i\ln p_i\), puis l'entropie statistique de Gibbs \(S_G(p)=-k_B\sum_i p_i\ln p_i=k_BH_{\mathrm{nat}}(p)\). Préciser que l'égalité porte sur la même distribution et le même support ; le facteur \(k_B\) donne à l'expression physique son unité.
3. **Retrouver Boltzmann sous condition.** Si les \(\Omega\) micro-états sont équiprobables, \(p_i=1/\Omega\), alors \(S_G=k_B\ln\Omega\). Le comptage est donc un cas particulier de la formule statistique lorsque l'équiprobabilité est justifiée, et non une identité valable pour toute multiplicité.
4. **Réutiliser les deux exemples sans les recalculer.** Reprendre le système canonique à deux niveaux de la fiche Gibbs et la distribution de quatre tokens déjà étudiée dans LLM Lab. La page rappelle seulement les éléments nécessaires à la comparaison.
5. **Comparer les mécanismes de pondération.** Présenter côte à côte :
   \[
   p_i^{\mathrm{phys}}=\frac{e^{-E_i/(k_BT)}}{Z}
   =\operatorname{softmax}\!\left(-\frac{E}{k_BT}\right)_i,
   \qquad
   p_i^{\mathrm{LLM}}=\operatorname{softmax}\!\left(\frac{z}{\tau}\right)_i.
   \]
   Dans les deux cas, une exponentielle normalisée produit une distribution ; les scores, les paramètres d'échelle et leur interprétation diffèrent. \(E_i/(k_BT)\) est sans dimension ; les logits et \(\tau\) sont des quantités numériques du protocole de génération, pas des grandeurs thermodynamiques.
6. **Interpréter les limites dans chaque cadre.** Pour un système canonique fini à spectre borné inférieurement, \(T\to0^+\) concentre la loi sur les états fondamentaux (avec partage entre états dégénérés), et \(T\to\infty\) tend vers l'uniformité sur les états accessibles. Pour un vocabulaire fini, \(\tau\to0^+\) concentre la loi sur le ou les logits maximaux, et \(\tau\to\infty\) tend vers l'uniformité sur le vocabulaire. Ces limites formelles ne rendent pas les paramètres interchangeables.
7. **Conclure par un test anti-analogie.** Pour toute comparaison, identifier l'objet, les scores, la distribution, le paramètre d'échelle, les unités, les hypothèses et le mécanisme. Rejeter toute identification directe entre énergie et logit, ou entre température physique et température de sampling.

## Claims et preuves
| Claim | Statut | Preuve requise |
|---|---|---|
| Pour une même distribution discrète, l'entropie de Gibbs est \(k_B\) fois l'entropie de Shannon en nats | Vérifié par les définitions | Tong, §1.3.3 ; Bain, §2.2 et §3 ; même distribution et même support requis |
| Boltzmann comme cas équiprobable de Gibbs | Vérifié algébriquement | Pour Ω états équiprobables, l'entropie de Gibbs vaut −k_B × Ω × (1/Ω) × ln(1/Ω) = k_B ln Ω ; Tong, §1.3.3 ; Bain, §2.2 |
| Entropie prédictive LLM = entropie d'une distribution conditionnelle sur les tokens pour un préfixe fixé | Vérifié dans LLM Lab | [Entropie prédictive](https://jm-brun.github.io/llm-lab/fr/entropy.html), source `site/fr/entropy.qmd` |
| Température de sampling = division des logits par un paramètre positif avant softmax | Vérifié dans LLM Lab | [Stratégies avancées de décodage, § Température](https://jm-brun.github.io/llm-lab/fr/decoding-strategies.html#temperature), source `site/fr/decoding-strategies.qmd` ; [Probabilités de sortie](https://jm-brun.github.io/llm-lab/fr/probabilites.html) |
| Température LLM et température thermodynamique ont un rôle formel apparenté sans être identiques | Vérifié par comparaison des expressions | Même opérateur softmax appliqué à des scores différents ; les arguments sont sans dimension, mais les paramètres et leurs unités/interprétations ne sont pas identifiés |
| L'entropie prédictive ne suffit pas à établir vérité, calibration ou qualité factuelle | Vérifié dans LLM Lab | [Entropie prédictive](https://jm-brun.github.io/llm-lab/fr/entropy.html) et [Probabilités de sortie](https://jm-brun.github.io/llm-lab/fr/probabilites.html) |

## Exemple et média
Réutiliser l'exemple canonique à deux niveaux déjà calculé dans la fiche Gibbs et l'exemple à quatre tokens de LLM Lab ; ne pas créer un second jeu de nombres qui ferait doublon. Construire une matrice comparative à deux colonnes (physique / LLM) et sept lignes (objet, scores, distribution, paramètre d'échelle, unités, interprétation, limites). Placer les deux expressions normalisées au-dessus ; mettre en évidence l'opérateur softmax commun sans signe d'égalité entre les domaines. Texte alternatif : « Les deux distributions partagent une forme softmax, mais portent sur des objets et scores différents, avec des paramètres d'échelle non identifiables physiquement. » La température de sampling est notée \(\tau\) dans cette série pour la distinguer de \(T\), température thermodynamique. LLM Lab écrit actuellement \(T\) dans sa formule de décodage ; il s'agit du même paramètre algorithmique, avec une convention de symbole différente. Ne pas construire un démonstrateur de décodage.

## Anti-duplication
J05 reste propriétaire de l'entropie prédictive de classes et de l'information mutuelle entre modèle et prédiction. LLM Lab conserve l’explication technique complète des logits, softmax, tokenisation, cross-entropy, NLL, perplexité, compression et stratégies de décodage. Cette page ne garde que le parallèle conceptuel de température. 3Blue1Brown peut être référencé comme ressource pédagogique, sans copier visuels ni transcription.

## Limites
Une forme algébrique commune ne prouve pas une équivalence ontologique ou opérationnelle. Les deux expressions appliquent une softmax à des scores mis à l'échelle, mais les scores et les échelles n'ont pas la même signification. L'argument physique \(-E_i/(k_BT)\) est sans dimension ; les logits et le paramètre de sampling sont des quantités numériques du modèle. La température de sampling \(\tau\) est un paramètre algorithmique positif, pas une température thermodynamique. Il n'existe aucune identification physique entre \(z_i\) et \(E_i\), ni entre \(\tau\) et \(k_BT\). Pour \(\tau>0\), modifier \(\tau\) change la concentration de la distribution mais ne change pas le classement des logits ; cela ne garantit ni calibration, ni exactitude, ni qualité des réponses.

Dans un système canonique à spectre borné inférieurement, la limite \(T\to0^+\) concentre la probabilité sur les états fondamentaux (avec partage entre dégénérescences éventuelles), tandis que \(T\to\infty\) tend vers l'uniformité sur un espace d'états fini. Pour le sampling, \(\tau\to0^+\) concentre la distribution sur les logits maximaux (en cas d'égalité, sur les maxima), tandis que \(\tau\to\infty\) tend vers l'uniformité sur le vocabulaire fini. Comparer des valeurs exige d'aligner variables, distributions, base logarithmique, unités et protocole. Ne pas inférer intelligence, créativité ou compréhension d'une seule mesure d'entropie.

## Liens
Réutilise les fiches Boltzmann, Shannon, Gibbs et Agrégation, ainsi que J05, J13 et LLM Lab. Sortie : lecteur capable de qualifier un rapprochement avant généralisation.

## Acceptation
- [ ] Matrice relue par statisticien/physicien.
- [x] Liens LLM Lab vérifiés sur les pages canoniques FR/EN : entropie prédictive, probabilités de sortie et stratégies de décodage.
- [x] Aucun développement LLM technique supplémentaire : logits, softmax, NLL, perplexité et décodage restent dans LLM Lab.
- [x] Chaque analogie assortie de conditions et limites ; convention \(T\) physique / \(\tau\) sampling explicitée.

## Références de contrôle
- David Tong, *Statistical Physics*, §§1.2.1, 1.3.1–1.3.3 : https://www.damtp.cam.ac.uk/user/tong/statphys/statmechhtml/S1.html
- Jonathan Bain, *Notes on Entropy*, §§1–3 : https://research.engineering.nyu.edu/~jbain/tcs_seminar/Notes_Entropy.pdf
- MIT OpenCourseWare, *Information and Entropy*, chap. 8 « Inference » et chap. 9 « Principle of Maximum Entropy » : https://ocw.mit.edu/courses/6-050j-information-and-entropy-spring-2008/resources/readings/
- LLM Lab, [Probabilités de sortie](https://jm-brun.github.io/llm-lab/fr/probabilites.html), [Entropie prédictive](https://jm-brun.github.io/llm-lab/fr/entropy.html) et [Stratégies avancées de décodage, section Température](https://jm-brun.github.io/llm-lab/fr/decoding-strategies.html#temperature) ; sources versionnées : `site/fr/probabilites.qmd`, `site/fr/entropy.qmd`, `site/fr/decoding-strategies.qmd`.

Le parallèle de température est une comparaison de forme de distribution, non une identité physique. Les détails de sampling restent dans LLM Lab.
