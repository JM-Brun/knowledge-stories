---
title: "Corriger ses erreurs, arbre après arbre"
day: 14
calendar: "2026"
status: "skeleton"
readingTimeTarget: "10–15 min"
canonicalConcept: "gradient-boosting — page canonique draft"
---

# Squelette éditorial — calendrier 2026

Ce document est un **dossier de conception évolutif**, pas un article destiné à être publié tel quel. Il sera progressivement enrichi, puis converti en article autonome dans `calendar/days/jour-XX.qmd`. Le récit et les concepts doivent avancer ensemble : l'histoire ouvre une enquête, l'explication construit une connaissance réutilisable.

## Contrat de rédaction

- Cible : 7 à 20 minutes de lecture réelle ; enrichir par un raisonnement ou fusionner si le noyau reste inférieur à 7 minutes, hiérarchiser ou scinder au-delà de 20 minutes sans perte d'information.
- Le concept canonique est la source de vérité ; ne pas recopier sa page. Les liens internes ci-dessous sont des repères de travail, jamais une dépendance du futur article public.
- Knowledge Stories reste généraliste. Les exemples principaux sont non-LLM ; tokenisation, embeddings, attention/QKV, Transformers et génération autorégressive restent dans LLM Lab.
- Ne pas inventer de source, de chiffre, de statut de concept ou de résultat. Les références listées sont des pistes à vérifier avant rédaction.
- La progression du calendrier est éditoriale : les connexions ne sont pas automatiquement des prérequis.
- Chaque article doit rester autonome et expliquer les hypothèses, notations, unités, limites et implications pratiques.

## État

- [x] Concept canonique et statut vérifiés dans Wiki Knowledge : `gradient-boosting`, statut `draft`.
- [x] Sources primaires et références vérifiées pour les affirmations retenues ; localisateurs Friedman (2001) contrôlés dans la fiche source.
- [x] Exemple quadratique à une étape recalculé indépendamment : somme des carrés 40 → 33,16.
- [x] Angle distinctif formulé : résidus exacts pour la perte quadratique, pseudo-résidus pour les pertes différentiables générales.
- [ ] Article rédigé, durée mesurée, liens et accessibilité vérifiés.

---

# Jour 14 — Corriger ses erreurs, arbre après arbre

## 1. Promesse et question

**Question directrice :** Pourquoi le boosting construit-il les arbres séquentiellement plutôt que de les faire voter indépendamment ?

**Objectif observable :** Suivre une étape de boosting et expliquer ce que le nouvel apprenant ajoute au modèle courant.

**Durée cible :** 10–15 minutes.

À la fin, le lecteur doit être capable de reformuler le problème, de suivre le raisonnement annoncé, d'en reconnaître les hypothèses et d'identifier au moins une limite. La vérification formelle de ces acquis relève d'un atelier séparé, pas de l'article du calendrier.

## 2. Situation d'entrée et fil narratif

**Scène d'ouverture :** Une première prédiction constante laisse des erreurs structurées. Un petit arbre vient corriger une partie de ces erreurs.

**Tension à maintenir :** faire évoluer une question concrète vers une explication conceptuelle. Ne pas commencer par une définition encyclopédique. Le récit doit apporter une situation, une décision ou une surprise ; il ne remplace pas l'explication.

**Déroulé narratif provisoire :** Définir une baseline ; calculer erreurs/résidus ; ajuster un apprenant correcteur ; mettre à jour avec un pas ; répéter ; discuter la perte.

**Question de relance :** quelle observation ou quel calcul pourrait faire changer l'intuition initiale du lecteur ?

## 3. Carte de couverture conceptuelle

**Concept pivot :** Gradient Boosting (`gradient-boosting`) — page canonique draft. Le registre Wiki Knowledge confirme cet identifiant sémantique ; `CONCEPT-027` est un identifiant historique à ne plus utiliser. Les concepts enfants XGBoost, LightGBM et CatBoost sont des approfondissements, pas des prérequis.

**Notions centrales :** prédicteur additif, perte quadratique, résidu, arbre correcteur, taux d’apprentissage (shrinkage), dépendance séquentielle.

**Notions à signaler sans les développer :** pseudo-résidus pour les pertes autres que quadratiques ; gradient fonctionnel ; variantes XGBoost/LightGBM/CatBoost.

À compléter lors de la revue canonique :
- **Prérequis à rappeler :** identifier ceux qui sont réellement indispensables et les expliquer brièvement dans l'article.
- **Distinctions à rendre explicites :** préciser les confusions voisines qui changeraient le raisonnement.
- **Approfondissements à signaler seulement :** éviter de transformer l'article en chapitre encyclopédique.
- **Statut de la connaissance :** vérifier le contenu et le statut du concept dans Wiki Knowledge ; un concept draft n'est pas une référence validée.

Le futur article devra définir chaque notion centrale, expliquer son mécanisme, préciser ses hypothèses et limites, puis la faire travailler dans un exemple. Il ne doit pas simplement énumérer les concepts.

## 4. Expérience, démonstration ou preuve

**Question expérimentale :** comment un arbre correcteur modifie-t-il le prédicteur courant, et pourquoi n'ajoute-t-on qu'une fraction de sa correction ?

### Une étape numérique en régression quadratique

Considérer quatre observations ordonnées selon une variable \(x\) :

| \(x\) | \(y\) |
|---:|---:|
| 1 | 2 |
| 2 | 4 |
| 3 | 8 |
| 4 | 10 |

Avec la perte quadratique, le meilleur prédicteur constant initial est la moyenne :

\[
F_0(x)=\bar y=6.
\]

Les résidus initiaux \(r_i=y_i-F_0(x_i)\) valent \((-4,-2,2,4)\). Fixons un arbre de profondeur 1 qui sépare \(x\leq2.5\) et \(x>2.5\). Pour la perte quadratique, la correction optimale dans chaque feuille est la moyenne des résidus qui y arrivent :

- feuille gauche : \((-4-2)/2=-3\) ;
- feuille droite : \((2+4)/2=3\).

L'arbre correcteur vaut donc \(h_1(x)=-3\) à gauche et \(+3\) à droite. Avec un taux d'apprentissage \(\eta=0.1\) et une amplitude \(\rho_1=1\) :

\[
F_1(x)=F_0(x)+\eta h_1(x)
=
\begin{cases}
5.7 & x\leq2.5,\\
6.3 & x>2.5.
\end{cases}
\]

La somme des carrés des résidus passe, sur ces quatre observations, de \(40\) à \(33.16\). Ce calcul illustre une mise à jour sur l'échantillon d'entraînement ; il ne mesure pas la généralisation et ne constitue pas un réglage de modèle.

### Formalisation minimale

Après \(m\) étapes :

\[
F_m(x)=F_{m-1}(x)+\eta\,\rho_m h_m(x).
\]

Pour une perte différentiable \(\ell(y,F(x))\), la cible locale de l'apprenant à l'étape \(m\) est le pseudo-résidu :

\[
r_{im}=
-\left.
\frac{\partial \ell(y_i,F(x_i))}
{\partial F(x_i)}
\right|_{F=F_{m-1}}.
\]

Pour la perte \(\ell(y,F)=\tfrac12(y-F)^2\), cette quantité est le résidu \(y-F\). Pour la log-loss binaire exprimée en fonction du logit \(F\), elle vaut \(y-\sigma(F)\) : ce n'est pas l'erreur de classe après seuillage. Le récit principal doit développer le cas quadratique ; les autres pertes ne nécessitent qu'un contrepoint bref.

### Ce que l'exemple établit — et ce qu'il n'établit pas

- Chaque arbre dépend du prédicteur construit aux étapes précédentes : les apprenants ne sont pas indépendants.
- Le taux \(\eta\) réduit l'amplitude de chaque mise à jour ; il interagit avec le nombre d'étapes et la complexité des arbres.
- L'exemple montre une baisse de perte d'entraînement sur quatre points, pas une amélioration garantie sur de nouvelles données.
- Le mécanisme général dépend de la fonction de perte ; « corriger les résidus » n'est qu'une intuition exacte dans le cas quadratique.

### Visualisation utile

Un schéma en trois temps : prédiction constante \(F_0\), résidus et arbre stump ajusté, prédiction mise à jour \(F_1\). Montrer les deux feuilles et le facteur \(\eta\). Ne pas ajouter de courbe de performance ou de comparaison de bibliothèques sans protocole expérimental distinct.

## 5. Angle distinctif — contribution de cette journée

**Piège central à désamorcer :** les résidus ordinaires ne sont les pseudo-résidus que pour la perte quadratique (à un facteur de convention près). Pour une autre perte, la correction est l’opposé du gradient par rapport au score courant. Le boosting n’est pas une moyenne d’arbres indépendants.

**Question éditoriale à résoudre avant rédaction :**
1. Comment les ressources de référence expliquent-elles généralement le sujet ?
2. Quelle hypothèse implicite, confusion, limite ou conséquence reste peu visible ?
3. Qu'apporte précisément cette enquête au lecteur ?
4. Quel exemple ou dispositif lui permet de découvrir cet apport ?
5. Quelle question de transfert permet de vérifier qu'il l'a compris ?

L'apport peut être une reconstruction pédagogique, une démonstration, un contre-exemple ou une connexion rigoureuse. Ne pas fabriquer une originalité scientifique.

## 6. Transfert vers la pratique

XGBoost/LightGBM, optimisation fonctionnelle et ensembles séquentiels, sans réduire le sujet à une bibliothèque.

Le texte final devra expliciter une situation de travail, l'erreur plausible, la méthode ou le diagnostic pertinent, la conséquence sur l'analyse ou la décision, puis une limite de validité. Le transfert ne doit pas être une simple liste d'applications.

## 7. Vérification des acquis — atelier séparé

L'article du calendrier reste narratif et explicatif ; il ne contient pas de questions d'exercice ni de correction. Un atelier distinct pourra demander de calculer une mise à jour après une étape de boosting, de comparer plusieurs taux d'apprentissage et d'identifier ce qui change lorsque la fonction de perte n'est plus quadratique. La correction devra détailler les conventions et les hypothèses.

## 8. Connexions

J09 (perte), J10 (gradient), J13 (arbres).

Ces renvois servent à comparer ou prolonger des idées. Ils ne doivent pas devenir des prérequis cachés ; l'article reste compréhensible sans ouvrir les autres journées.

## 9. Sources à vérifier

Friedman (2001), *Greedy Function Approximation: A Gradient Boosting Machine*, §§2–4 et Algorithmes 1–2 (direction du gradient négatif, apprenants contraints, résidus quadratiques) ; Friedman (2002), *Stochastic Gradient Boosting*, pour le sous-échantillonnage, seulement si cette extension est évoquée. Réutiliser les localisateurs déjà vérifiés dans la fiche Wiki Knowledge `gradient-boosting`. Pour les détails de l’API, consulter la documentation scikit-learn correspondant à la version retenue.

Pour chaque référence retenue, relever l'édition/version, le chapitre ou passage utile, le type de source et les affirmations qu'elle soutient. Vérifier les sources primaires quand elles existent. Ne pas publier de lien vers un espace privé.

## 10. Plan d'article pressenti

1. Question concrète et enjeu.
2. Intuition construite à partir de la situation.
3. Définitions et distinctions nécessaires.
4. Mécanisme ou formalisation, avec notation explicitée.
5. Exemple calculé, expérience ou démonstration.
6. Limite ou contre-exemple.
7. Application à une situation de Data Science.
8. Synthèse.
9. Références.

Les titres définitifs pourront varier pour servir la narration. Ne pas forcer du code si un calcul, un schéma ou un raisonnement est plus pertinent.

## 11. Critères de passage à l'article

- [ ] L'angle narratif est concret et ne masque pas la question scientifique.
- [ ] L’identifiant canonique `gradient-boosting` et le statut `draft` sont vérifiés ; les variantes spécialisées ne sont pas présentées comme prérequis.
- [ ] L’exemple à une étape est recalculé indépendamment ; la relation résidu / pseudo-résidu est qualifiée selon la perte.
- [ ] Le piège conceptuel est désamorcé avec un contre-exemple ou une explication.
- [ ] Le transfert change effectivement une pratique ou une interprétation.
- [ ] La correction des exercices teste l'objectif annoncé.
- [ ] La durée est comprise entre 7 et 20 minutes sans remplissage.
- [ ] Le contenu est autonome, sourcé, accessible et sans dépendance à un dépôt privé.
