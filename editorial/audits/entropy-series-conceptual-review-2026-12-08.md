# Revue conceptuelle transversale — série Entropie

> Date : 2026-12-08  
> Statut : diagnostic et propositions de révision ; ne vaut ni validation globale de la série ni autorisation de rédiger les articles.  
> Périmètre : vue Atelier Entropie, cinq StoryBlueprints, synthèse transversale et frontières avec J05, J13 et LLM Lab.

## 1. Objet et conclusion exécutive

Cette revue examine la cohérence conceptuelle et la progression pédagogique de la série, au-delà de la seule exactitude des formules.

**Conclusion : le parcours à cinq fiches est conservé.** Les cinq sujets couvrent un périmètre cohérent et les frontières éditoriales sont pertinentes. Le principal travail restant porte sur la qualité des articulations : rendre explicite pourquoi on passe du comptage aux distributions, des distributions aux ensembles physiques, puis aux transformations de description.

Le fil conducteur proposé est :

> **Une entropie caractérise une description probabiliste ou statistique déterminée ; son interprétation dépend des objets décrits, de la distribution retenue, des contraintes et du niveau de description.**

Cette formulation est préférable à une présentation de l'entropie comme mesure universelle de l'ignorance ou du désordre. Elle permet de comparer les domaines sans assimiler leurs objets ni leurs mécanismes.

La question directrice peut être reformulée ainsi :

> **Comment quantifier la dispersion ou l'incertitude d'une description probabiliste, et que devient cette mesure lorsque l'on change de représentation ?**

Le terme « incertitude » reste approprié pour Shannon dans le cadre d'une variable aléatoire discrète. Il ne doit pas être étendu sans qualification à toutes les entropies physiques.

## 2. État de référence et règle de non-duplication

Cette revue ne repart pas de zéro. Elle s'appuie sur les éléments déjà intégrés dans `main` :

- cinq StoryBlueprints révisés ;
- revue scientifique ciblée des claims et calculs ;
- matrice de couverture et carte pédagogique ;
- spécifications des cinq figures ;
- vue Atelier noindex et synthèse synchronisées par la PR #419, fusionnée le 7 décembre ;
- frontières explicites avec J05 (#157), J13 et LLM Lab.

En conséquence :

- ne pas créer un second registre ou une nouvelle carte concurrente ;
- ne pas recopier dans ce document les preuves et localisateurs déjà maintenus dans Wiki Knowledge #321 et les blueprints ;
- traiter ce document comme un **rapport de revue et une liste de décisions proposées**, puis reporter les changements retenus dans les sources existantes ;
- ne pas commencer la rédaction des articles avant validation globale explicite, conformément à l'issue #365.

La PR #419 est fusionnée : la synchronisation des données de révision est donc intégrée. Cela ne signifie pas que le parcours est éditorialement validé.

## 3. Diagnostic de la progression générale

### 3.1. Ce qui est solide et doit être conservé

- Boltzmann et Shannon constituent deux entrées complémentaires, mais indépendantes.
- Gibbs établit le lien entre une distribution sur des états physiques, les contraintes énergétiques et le cas équiprobable relié à Boltzmann.
- La fiche Agrégation traite les transformations de description et les dépendances probabilistes sans les confondre avec une dissipation physique.
- La comparaison finale explicite les objets probabilisés, les paramètres, les unités et les interprétations.
- Les développements techniques sur l'entropie prédictive, les tokens, la cross-entropy, la NLL, la perplexité et le décodage restent dans J05 ou LLM Lab selon le sujet.
- La démonstration du deuxième principe, l'irréversibilité et les systèmes hors équilibre restent hors du périmètre du parcours court.

### 3.2. Faiblesse principale

La progression est encore plus facile à lire comme une succession de définitions que comme une construction intellectuelle. Les transitions doivent expliquer le changement de question :

1. **Compter** : combien de micro-états correspondent à une description macroscopique donnée ?
2. **Pondérer** : comment caractériser une distribution de probabilités sur des issues ?
3. **Contraindre physiquement** : pourquoi les états physiques reçoivent-ils certaines probabilités plutôt que d'autres ?
4. **Changer de description** : quelles distinctions sont conservées, conditionnées, marginalisées ou regroupées ?
5. **Comparer** : quelles structures mathématiques sont communes, et quelles interprétations restent propres à chaque domaine ?

Cette progression ne doit pas être dessinée comme une chaîne de dépendances scientifiques stricte. Boltzmann et Shannon sont deux portes d'entrée ; les relations ultérieures sont de natures différentes.

## 4. Recommandations par fiche

### 4.1. Boltzmann — des configurations à la multiplicité

**Diagnostic.** Le dénombrement fini est une bonne entrée. L'exemple de quatre objets répartis entre deux compartiments permet de montrer les multiplicités des macro-états.

**Amélioration proposée.** Faire ressortir que la multiplicité dépend de la définition du macro-état : le regroupement des micro-états dépend de la description macroscopique retenue. C'est le pont conceptuel vers l'agrégation.

**Précisions à préserver.**

- Le dénombrement seul ne définit pas une probabilité.
- La relation $S_B=k_B\\ln\\Omega$ doit rester qualifiée par le cadre statistique et les hypothèses d'équiprobabilité des micro-états accessibles.
- Ne pas introduire de flèche temporelle dans la figure de comptage.
- Ne pas présenter la relation de Boltzmann comme une formule universelle indépendante du choix des états et du macro-état.

**Modification minimale attendue.** Ajouter une explication ou une légende qui explicite le rôle du partitionnement des micro-états ; ne pas ajouter un nouveau développement de thermodynamique.

### 4.2. Shannon — de la surprise à son espérance

**Diagnostic.** La fiche est scientifiquement bien cadrée et son exemple de pièce biaisée est pertinent. C'est la priorité pédagogique de la prochaine révision, car elle porte le passage entre une quantité associée à une réalisation et une mesure globale d'une distribution.

**Progression recommandée.**

1. Comparer trois distributions sur le même support : uniforme, biaisée et déterministe.
2. Définir la surprise d'une issue : $I(x)=-\\log_2 p(x)$.
3. Justifier brièvement le logarithme : monotonie en probabilité et additivité de la surprise pour des événements indépendants, puisque leurs probabilités se multiplient.
4. Passer à l'espérance : $H(X)=\\mathbb E[I(X)] = \\sum_x p(x)I(x)$.
5. Calculer et interpréter les contributions des issues.
6. Présenter le maximum uniforme comme une conséquence importante, puis préciser ce que l'entropie ne mesure pas.

**Exemple calculable à conserver.** Pour $p=(0,8;0,2)$ :

- surprise de l'issue de probabilité $0,8$ : $0,321928\\ldots$ bit ;
- surprise de l'issue de probabilité $0,2$ : $2,321928\\ldots$ bits ;
- contribution de la première issue à l'entropie : $0,8\\times0,321928\\ldots=0,257542\\ldots$ bit ;
- contribution de la seconde : $0,2\\times2,321928\\ldots=0,464386\\ldots$ bit ;
- entropie totale : $H=0,721928\\ldots$ bit.

Ce calcul rend visible la différence entre surprise ponctuelle et contribution à une espérance. Il peut être présenté dans un petit tableau ou une note accompagnant la figure, sans surcharger celle-ci.

**Pourquoi le logarithme ?** Ne pas se contenter de dire qu'une issue rare est plus surprenante. Montrer que si deux événements sont indépendants, alors $p(x,y)=p(x)p(y)$ et donc $I(x,y)=I(x)+I(y)$. L'indépendance est une condition nécessaire à cette égalité sous cette forme ; ne pas généraliser l'additivité à des événements dépendants.

**Maximum uniforme.** Conserver le résultat $H(X)\\leq\\log_2 n$ pour un support fini de taille $n$, avec égalité pour la loi uniforme. En revanche, déplacer la divergence KL du fil principal vers une conséquence ou une note : $D_{KL}(p\\|u)=\\log_2 n-H(p)\\geq0$. Cela évite d'imposer un nouvel objet mathématique avant que la définition de Shannon soit acquise.

**Probabilités nulles.** Conserver la convention $0\\log 0=0$ dans la somme d'entropie, car elle correspond à la limite $p\\log p\\to0$ lorsque $p\\to0^+$. Distinguer cette convention de la surprise $-\\log 0=+\\infty$ : une issue de probabilité nulle ne se réalise pas sous le modèle.

**Interprétation et frontière éditoriale.** Distinguer explicitement :
- surprise : quantité associée à une issue réalisée ;
- entropie : espérance de la surprise sous une distribution ;
- calibration/qualité prédictive : propriétés qui ne se déduisent pas de l'entropie seule.

Ne pas développer ici calibration, désaccord entre modèles ou incertitude épistémique : J05 (#157) conserve ces questions. Ne pas développer les arbres de décision : J13 en est propriétaire. Ne pas développer les tokens et métriques LLM : LLM Lab en est propriétaire.

### 4.3. Gibbs — distribution, contraintes et température

**Diagnostic.** La fiche doit distinguer plus explicitement les niveaux de raisonnement, sans augmenter son périmètre.

1. Entropie d'une distribution sur des états.
2. Distribution canonique issue du cadre physique d'un système en contact avec un réservoir thermique.
3. Principe de maximum d'entropie sous contraintes, comme justification inférentielle distincte.

**Pont mathématique à rendre visible.** Pour une même distribution discrète normalisée sur les états physiques :

\\[
S_G=-k_B\sum_i p_i\ln p_i = k_B H_{\mathrm{nat}}(P).
\\]

Dans le cas équiprobable sur $\\Omega$ états :

\\[
p_i=1/\Omega\quad\Longrightarrow\quad S_G=k_B\ln\Omega.
\\]

Ces égalités montrent une parenté formelle précise ; elles ne rendent pas identiques l'entropie informationnelle et l'entropie thermodynamique dans toutes leurs interprétations.

**À préserver.** L'ensemble canonique, le rôle de l'énergie et de la température, l'exemple à deux niveaux et la distinction entre dérivation par réservoir et maximum d'entropie. Ne pas présenter le principe de Jaynes comme une dynamique physique ni comme un substitut à la justification par le réservoir.

### 4.4. Agrégation — séparer les opérations

**Diagnostic.** Plusieurs opérations pertinentes risquent d'être comprises comme des variantes d'une même transformation. La fiche doit nommer précisément leur rôle.

| Opération | Rôle |
|---|---|
| Marginalisation | Éliminer une variable d'une loi jointe en sommant sur ses valeurs |
| Conditionnement | Décrire la loi d'une variable sachant une autre |
| Projection déterministe | Construire une variable à partir d'une autre, en fusionnant éventuellement des distinctions |
| Coarse-graining | Regrouper des états fins en catégories macroscopiques |
| Information mutuelle | Quantifier la dépendance statistique entre deux variables |

Faire de la règle de chaîne la relation structurante :

\\[
H(X,Y)=H(Y)+H(X\mid Y).
\\]

Elle exprime la décomposition de l'entropie jointe en l'information portée par $Y$ et l'incertitude résiduelle sur $X$ sachant $Y$.

**Précision importante.** Une projection déterministe ou un coarse-graining peut faire perdre des distinctions dans la description conservée. Cela ne signifie pas, à soi seul, que de l'information a été physiquement détruite ou qu'une dissipation a eu lieu. La marginalisation, le conditionnement et le coarse-graining ne sont pas synonymes.

**Règle de charge cognitive.** Réutiliser la même loi jointe pour montrer la table, les marginales, les conditionnelles et la projection. Ne pas ajouter un second exemple numérique.

### 4.5. Comparaison — comparer les objets avant les formules

**Diagnostic.** La conclusion doit être une comparaison raisonnée, pas un catalogue de formules.

Pour chaque cadre, répondre aux mêmes questions :
- quelle variable ou quels états sont probabilisés ?
- quelle distribution est utilisée et d'où vient-elle ?
- quelles contraintes ou quels scores la déterminent ?
- quelle est l'unité de l'entropie ?
- quelle interprétation est légitime, et quelle analogie doit être refusée ?

Le parallèle entre distribution canonique et softmax de sampling peut être conservé comme comparaison de formes mathématiques :

\\[
p_i^{\mathrm{phys}}\propto \exp\left(-\frac{E_i}{k_BT}\right),
\qquad
p_i^{\mathrm{LLM}}\propto \exp\left(\frac{z_i}{\tau}\right).
\\]

Le point commun est une pondération exponentielle normalisée. Les objets, les scores, les paramètres et les mécanismes ne sont pas équivalents : les logits ne sont pas des énergies physiques et la température de sampling n'est pas une température thermodynamique. Conserver $T$ pour la température physique et $\\tau$ pour la température de sampling dans cette série.

La comparaison reste courte et renvoie vers LLM Lab pour logits, softmax, NLL, cross-entropy, perplexité et décodage.

## 5. Carte conceptuelle : relations à représenter correctement

La carte doit montrer deux entrées indépendantes et plusieurs relations qualifiées :

- **Entrée Boltzmann** : micro-états → macro-états → multiplicité → relation de Boltzmann sous hypothèses.
- **Entrée Shannon** : distribution discrète → surprise → espérance de surprise → entropie.
- **Boltzmann ↔ Gibbs** : le cas équiprobable relie multiplicité et entropie de Gibbs ; l'ensemble canonique introduit des probabilités non uniformes.
- **Shannon ↔ Gibbs** : la forme fonctionnelle est reliée par le facteur $k_B$ et le choix du logarithme naturel, pour une même distribution discrète ; l'interprétation dépend du cadre.
- **Shannon → Agrégation** : lois jointes, marginalisation, conditionnement et information mutuelle.
- **Gibbs → Agrégation** : contexte physique possible pour les changements de description, sans assimiler agrégation et dissipation.
- **Synthèse** : Boltzmann, Shannon, Gibbs et les applications LLM sont comparés selon leurs objets, distributions, contraintes, unités et interprétations.

La carte doit distinguer visuellement :
- dépendance pédagogique ;
- relation mathématique ;
- application ou contexte physique ;
- renvoi éditorial.

L'ordre des fiches ne doit pas être utilisé comme preuve d'une dépendance scientifique.

## 6. Fil rouge transversal à faire apparaître dans la synthèse

Quatre distinctions structurent la série :

1. **Objet et représentation** : une entropie s'applique à un objet défini dans un cadre de description déterminé.
2. **Issue et distribution** : la surprise concerne une réalisation ; l'entropie de Shannon concerne l'espérance sous une loi.
3. **Forme mathématique et interprétation** : des expressions apparentées ne rendent pas identiques les objets ni les mécanismes.
4. **Perte descriptive et processus physique** : perdre des distinctions dans une représentation n'établit pas une dissipation physique.

Éviter les slogans « entropie = désordre », « entropie = ignorance » ou « entropie = information ». Ils masquent les hypothèses et les différences de sens.

## 7. Présentation et figures

La vue de révision doit rester un support de compréhension rapide, non une spécification documentaire exposée au lecteur. Les preuves et références restent accessibles, mais les informations de pilotage éditorial ne doivent pas prendre le pas sur le raisonnement.

Améliorations de présentation proposées :

- révéler les notions au moment où elles deviennent nécessaires, plutôt que présenter de longues listes ;
- distinguer une formule centrale de ses conséquences ;
- utiliser les comparaisons pour exposer les confusions probables ;
- limiter « À retenir » à quelques acquis non redondants ;
- conserver les statuts de preuve et les sources, mais les séparer visuellement du fil pédagogique.

Les cinq briefs visuels existants restent la base. Pour Shannon, la figure doit comparer les lois équilibrée et biaisée sur une échelle commune, indiquer probabilités et surprisals, et donner les entropies moyennes. Les contributions $p(x)I(x)$ peuvent être expliquées dans un tableau adjacent ou une note, mais ne doivent pas rendre la figure illisible.

Toutes les figures doivent :
- expliciter les hypothèses dans la légende ou à proximité ;
- ne pas reposer uniquement sur la couleur ;
- avoir un texte alternatif informatif ;
- rester lisibles sur mobile ;
- représenter des calculs vérifiables plutôt que des métaphores décoratives.

## 8. Ordre de travail recommandé

### P0 — Cohérence du modèle

- [ ] Valider le fil rouge « objet / représentation / distribution / mesure ».
- [ ] Valider la reformulation de la question directrice.
- [ ] Valider la carte à deux entrées et les relations qualifiées.
- [ ] Confirmer que le parcours reste composé de cinq fiches.

### P1 — Révision ciblée des contenus existants

- [ ] Réviser le StoryBlueprint Shannon : justification du logarithme, distinction surprise/espérance, contributions numériques, maximum uniforme en conséquence, limites d'interprétation.
- [ ] Ajouter à Boltzmann le rôle du choix de macro-état dans le regroupement.
- [ ] Rendre explicites les trois niveaux de raisonnement dans Gibbs.
- [ ] Séparer les opérations dans Agrégation et conserver un seul exemple.
- [ ] Structurer la comparaison finale autour des objets, distributions, contraintes, unités et interprétations.
- [ ] Répercuter les modifications retenues dans la vue de révision et la synthèse, sans créer de source de données parallèle.

### P2 — Revue de la vue rendue

- [ ] Vérifier que la carte n'induit pas une chaîne scientifique artificielle.
- [ ] Vérifier les ancres, liens, notations et hypothèses.
- [ ] Contrôler figures, textes alternatifs, clavier, lecteur d'écran et responsive.
- [ ] Évaluer la charge cognitive et la durée sur la vue réellement rendue.

### Porte de validation

La revue présente des recommandations, pas une acceptation. La validation globale reste celle définie dans l'issue #365 : revue scientifique, pédagogique, éditoriale et anti-duplication de l'ensemble cohérent. Aucune rédaction d'article ne commence avant cette décision explicite.

## 9. Critères d'acceptation de cette révision conceptuelle

La révision est prête pour la revue globale lorsque :

- les deux entrées Boltzmann et Shannon sont visibles et leur indépendance correctement expliquée ;
- les relations Boltzmann/Gibbs et Shannon/Gibbs sont formulées avec leurs hypothèses ;
- le passage surprise → espérance est compris à partir d'un calcul explicite ;
- la justification du logarithme ne généralise pas abusivement l'additivité ;
- le rôle du choix de macro-état est visible dans Boltzmann ;
- les opérations d'agrégation ne sont pas confondues ;
- les analogies physiques/LLM sont limitées à leurs propriétés communes ;
- aucune duplication de J05, J13 ou LLM Lab n'a été introduite ;
- la synthèse et les cinq fiches restent cohérentes entre elles ;
- les preuves et références existantes restent traçables dans les blueprints et Wiki Knowledge.

## 10. Références de contrôle déjà retenues

Cette revue ne crée pas de nouveau corpus de sources. Les références secondaires universitaires déjà inscrites dans les blueprints et la carte de couverture restent les références de contrôle :

- MIT OpenCourseWare, *Information and Entropy*, chapitres 1, 5 et 6 pour bits, probabilités et information : https://ocw.mit.edu/courses/6-050j-information-and-entropy-spring-2008/resources/readings/
- Jonathan Bain, *Notes on Entropy*, §3 pour l'entropie de Shannon et §§1–3 pour les rapprochements thermodynamiques : https://research.engineering.nyu.edu/~jbain/tcs_seminar/Notes_Entropy.pdf
- David Tong, *Statistical Physics*, §§1.2.1–1.2.2 et §§1.3.1–1.3.3 : https://www.damtp.cam.ac.uk/user/tong/statphys/statmechhtml/S1.html
- Manfred Sigrist, ETH Zürich, *Statistical Physics*, §§2.1–2.5 : https://edu.itp.phys.ethz.ch/hs14/StatPhys/Lecture-Notes.pdf

Les localisateurs et la traçabilité claim par claim restent maintenus dans les blueprints et Wiki Knowledge #321 ; ce rapport ne les duplique pas.

## 11. Références de pilotage

- Knowledge Stories #365 — préparation éditoriale et validation globale de la série.
- Knowledge Stories #157 — frontière avec J05.
- Knowledge Stories #377 — contrat commun des vues de révision de série.
- StoryBlueprints : `editorial/blueprints/entropy/`.
- Vue Atelier noindex : `src/data/entropy-series.ts`, `src/pages/atelier/entropie.astro`, `src/pages/atelier/entropie-synthese.astro`.
- Wiki Knowledge #321 — recherche, preuves et cohérence conceptuelle.

**Décision attendue :** examiner et arbitrer les recommandations de ce rapport, puis reporter les modifications acceptées dans les sources éditoriales canoniques. Le présent rapport ne devient pas un registre parallèle ni un nouveau backlog.
