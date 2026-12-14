---
title: "Une bonne prédiction conduit-elle à une bonne décision ?"
day: 24
calendar: "2026"
status: "draft"
readingTimeTarget: "8–9 min (estimation)"
---

# Squelette éditorial — calendrier 2026

Ce document est un **dossier de conception et de suivi éditorial**. Un premier jet d'article autonome existe désormais dans [`calendar/days/jour-24.qmd`](../../calendar/days/jour-24.qmd) ; il ne doit pas être présenté comme validé ou publié avant la revue de fond, du rendu et de l'accessibilité. Le récit et les concepts doivent avancer ensemble : l'histoire ouvre une enquête, l'explication construit une connaissance réutilisable.

## Contrat de rédaction

- Cible : 7 à 20 minutes de lecture réelle ; enrichir par un raisonnement ou fusionner si le noyau reste inférieur à 7 minutes, hiérarchiser ou scinder au-delà de 20 minutes sans perte d'information.
- Le concept canonique est la source de vérité ; ne pas recopier sa page. Les liens internes ci-dessous sont des repères de travail, jamais une dépendance du futur article public.
- Knowledge Stories reste généraliste. Les exemples principaux sont non-LLM ; tokenisation, embeddings, attention/QKV, Transformers et génération autorégressive restent dans LLM Lab.
- Ne pas inventer de source, de chiffre, de statut de concept ou de résultat. Vérifier les références et conserver explicitement leur statut documentaire.
- La progression du calendrier est éditoriale : les connexions ne sont pas automatiquement des prérequis.
- Chaque article doit rester autonome et expliquer les hypothèses, notations, unités, limites et implications pratiques.

## État

- [x] Concept canonique `classification-metrics-and-probability-calibration` et statut vérifiés dans Wiki Knowledge ; l'extension sur le coût conditionnel attendu est intégrée dans `main`, tandis que la source Elkan reste `draft` ; la relation est désormais réciproque dans le registre après fusion de Wiki Knowledge #623.
- [x] Source primaire Elkan (2001) et localisateurs vérifiés sur le texte auteur.
- [x] Exemple de maintenance stylisée, hypothèses et calculs contrôlés indépendamment.
- [x] Angle distinctif et contribution pédagogique formulés.
- [x] Premier jet rédigé ; durée estimée à 8–9 minutes. Liens, rendu et accessibilité restent à vérifier.

---

# Jour 24 — Une bonne prédiction conduit-elle à une bonne décision ?

## 1. Promesse et question

**Question directrice :** Pourquoi la meilleure prédiction au sens statistique n'est-elle pas toujours la meilleure décision au regard des coûts et conséquences ?

**Objectif observable :** Calculer un coût attendu pour plusieurs actions et dériver un seuil de décision à partir des coûts relatifs.

**Durée observée estimée du premier jet :** 8–9 minutes. Cette durée se situe dans la plage éditoriale générale (7–20 min), mais sous la cible habituelle de 10–15 minutes ; ne pas ajouter de contenu artificiel pour atteindre une durée.

À la fin, le lecteur doit être capable de comparer deux actions par leur coût conditionnel attendu, de dériver un seuil simple et d'identifier les hypothèses qui rendent cette règle pertinente. La vérification formelle des acquis relève d'un atelier séparé.

## 2. Situation d'entrée et fil narratif

**Scène d'ouverture :** Un système estime le risque d'une panne. Faut-il intervenir dès que le risque dépasse 50 %, même si une intervention coûte cher et qu'une panne coûte beaucoup plus ?

**Tension à maintenir :** faire évoluer une question concrète vers une explication conceptuelle. Ne pas commencer par une définition encyclopédique. Le récit doit apporter une situation, une décision ou une surprise ; il ne remplace pas l'explication.

**Déroulé narratif provisoire :** Estimer risque ; énumérer actions et conséquences ; calculer coûts attendus ; dériver seuil ; varier hypothèses et contraintes.

**Question de relance :** quelle observation ou quel calcul pourrait faire changer l'intuition initiale du lecteur ?

## 3. Carte de couverture conceptuelle

**Décision de couverture — 11 décembre 2026 :** ne pas créer un concept général de théorie de la décision pour le périmètre limité de J24. Le concept actif `classification-metrics-and-probability-calibration` couvre déjà le classement, la calibration et le choix d'un seuil opérationnel. Son extension par le coût conditionnel attendu et le seuil binaire a été intégrée dans `main` par [Wiki Knowledge PR #618](https://github.com/JM-Brun/wiki-knowledge/pull/618). La source Elkan (2001) est enregistrée au statut `draft` et son champ `related` pointe vers le concept ; la liste inverse `sources` du concept a été synchronisée par [Wiki Knowledge PR #623](https://github.com/JM-Brun/wiki-knowledge/pull/623), fusionnée dans `main`. La fusion de #618 n'a pas validé la source ni les contrôles privés, signalés sans steps/logs exploitables.

**Périmètre retenu pour J24 :** décision binaire sous incertitude par minimisation du coût conditionnel attendu. Il ne s'agit pas d'un cours général sur l'utilité, les préférences, la décision séquentielle ou l'optimisation sous contraintes.

**Notions centrales :** probabilité conditionnelle de l'événement, actions possibles, matrice de coûts cohérente, coût conditionnel attendu, règle de décision et seuil.

**Distinctions obligatoires :**
- probabilité estimée vs décision prise ;
- score brut vs probabilité conditionnelle utilisable ;
- coût statistique d'une erreur vs coût opérationnel complet ;
- seuil par défaut 0,5 vs seuil dérivé des coûts ;
- règle optimale sous un modèle et des coûts donnés vs décision optimale dans un système réel avec contraintes.

La source primaire retenue est Elkan (2001). Sa note de lecture et sa fiche `src-elkan-foundations-cost-sensitive-learning-2001` sont présentes dans `main` de Wiki Knowledge. La source a été enregistrée au registre par la PR [#618](https://github.com/JM-Brun/wiki-knowledge/pull/618), fusionnée ; elle conserve le statut documentaire `draft`. La relation source → concept et la relation inverse dans la liste `sources` du concept sont présentes dans `main` après fusion de [PR #623](https://github.com/JM-Brun/wiki-knowledge/pull/623). La présence dans le dépôt ne vaut pas validation sémantique ni promotion de la source.

## 4. Expérience, démonstration ou preuve

**Dispositif retenu :** maintenance préventive stylisée. Un modèle estime \(p=P(E=1\mid X=x)\), la probabilité conditionnelle d'une panne sur l'horizon considéré. L'organisation choisit entre intervenir et ne pas intervenir.

Pour isoler la règle de décision, on suppose que :
- l'intervention coûte \(c_I\), qu'une panne soit présente ou non ;
- si l'on n'intervient pas et qu'une panne survient, le coût de défaillance est \(c_F\) ;
- l'absence de panne sans intervention a un coût de référence nul ;
- l'intervention empêche la panne sur l'horizon considéré. Cette hypothèse simplificatrice devra être explicitée, et non présentée comme une propriété générale de la maintenance.

Les coûts conditionnels attendus sont alors :
\[
C(\text{intervenir}\mid x)=c_I,
\qquad
C(\text{ne pas intervenir}\mid x)=p\,c_F.
\]
On intervient lorsque \(c_I<p c_F\), soit :
\[
p>p^*=\frac{c_I}{c_F}.
\]

**Exemple chiffré**, en unités de coût abstraites : \(c_I=1\), \(c_F=20\), \(p=0{,}10\). Le seuil est \(p^*=0{,}05\). Le coût attendu de l'intervention est 1 ; celui de l'absence d'intervention est 2. La règle à 0,5 choisirait de ne pas intervenir et ferait ici un choix plus coûteux sous les hypothèses du modèle.

**Sensibilité :** si \(c_I=3\) et \(c_F=20\), le seuil devient 0,15 ; pour la même probabilité \(p=0{,}10\), ne pas intervenir minimise le coût attendu. La probabilité n'a pas changé : seule la structure des coûts a changé.

Cette formule est un cas particulier de la règle binaire générale dérivée à partir d'une matrice de coûts. Elle ne s'applique pas telle quelle si l'intervention n'empêche pas complètement l'événement, si les coûts dépendent du profil, si la capacité est limitée ou si plusieurs actions sont possibles.

**Vérifications numériques :**
- \(p=0{,}10\), \(c_I=1\), \(c_F=20\) : coûts attendus 1 et 2 ; intervention optimale.
- \(p=0{,}10\), \(c_I=3\), \(c_F=20\) : coûts attendus 3 et 2 ; absence d'intervention optimale.
- \(p=0{,}05\), \(c_I=1\), \(c_F=20\) : indifférence, les deux actions ont un coût attendu égal à 1.

Aucun résultat empirique n'est annoncé : il s'agit d'une démonstration déterministe à partir d'hypothèses explicitement choisies.

## 5. Angle distinctif — contribution de cette journée

**Piège central à désamorcer :** Le seuil 0,5 n'est pas universel ; minimiser une erreur statistique ne minimise pas nécessairement le coût réel. Les coûts et probabilités doivent être suffisamment fiables.

**Contribution pédagogique retenue :** rendre visible la séparation entre trois opérations souvent confondues dans un système prédictif : estimer un risque, traduire ce risque en coût attendu pour chaque action, puis choisir l'action qui minimise ce coût. Le seuil de 0,5 n'est pas une propriété de la probabilité : il correspond à un cas particulier de coûts symétriques. Le seuil dérivé n'est pas non plus une vérité universelle : il dépend du modèle probabiliste, de la population cible, de l'horizon et de la matrice de coûts.

L'article doit faire découvrir cette séparation par le calcul, pas par une simple affirmation. Le cas stylisé de maintenance donne un seuil simple ; le second jeu de coûts montre qu'une même probabilité peut conduire à une décision différente. La discussion finale doit ensuite indiquer ce que le modèle simplifie : efficacité parfaite de l'intervention, coûts fixes, deux actions seulement et absence de contrainte de capacité. Cette contribution est une reconstruction pédagogique de résultats établis, pas une nouveauté scientifique.

## 6. Transfert vers la pratique

Le transfert principal reste la maintenance préventive, mais la conclusion devra montrer pourquoi la règle individuelle ne suffit plus dès qu'une organisation dispose d'une capacité limitée. Si dix équipements dépassent leur seuil mais que deux interventions seulement sont possibles, il faut comparer les réductions de coût attendues (ou les bénéfices nets) et tenir compte des contraintes de ressources. Ce problème d'allocation est signalé comme une extension, sans prétendre le résoudre avec le seuil binaire de l'article.

Le dépistage et la détection de fraude peuvent être cités en une phrase comme domaines où les coûts des faux positifs et faux négatifs diffèrent ; ils ne feront pas l'objet d'exemples supplémentaires, afin de préserver la cohérence du récit.

## 7. Atelier séparé — vérification des acquis

L'article du calendrier reste narratif et explicatif ; il ne contient pas d'exercices ni de correction. Un atelier distinct pourra faire varier les quatre coûts d'une matrice binaire, retrouver le seuil optimal, puis ajouter une contrainte de capacité pour montrer pourquoi un seuil individuel ne suffit plus lorsque les ressources sont limitées. La correction devra expliciter la convention de matrice (lignes = actions, colonnes = états réels), les hypothèses de probabilité et les limites de la règle.

## 8. Connexions

J05 (incertitude), J06 (causalité), J17–J18 (métriques/calibration), J19 (incertitude statistique).

Ces renvois servent à comparer ou prolonger des idées. Ils ne doivent pas devenir des prérequis cachés ; l'article reste compréhensible sans ouvrir les autres journées.

## 9. Source vérifiée et statut documentaire

**Source primaire retenue :** Charles Elkan (2001), [*The Foundations of Cost-Sensitive Learning*](https://ijcai.org/proceedings/2001/133), *Proceedings of IJCAI-01*, pp. 973–977. Les affirmations sur la distinction entre classement et calibration sont appuyées par Guo et al. (2017), *On Calibration of Modern Neural Networks*, et par la documentation scikit-learn 1.8.0 sur les diagrammes de fiabilité et leurs limites. Ces deux fiches sources sont actives dans Wiki Knowledge ; Elkan reste `draft`. Le texte auteur consultable localise : §1, Eq. (1), coût conditionnel attendu ; §1.1–1.2, cohérence de la matrice et choix du référentiel des coûts ; §1.3, Eq. (2), seuil optimal ; §2, séparation entre apprentissage des probabilités et application de la décision sensible aux coûts. L'auteur souligne que les coûts ne sont pas nécessairement monétaires.

La note de lecture brute Elkan a été intégrée dans `main` de Wiki Knowledge par la PR [#602](https://github.com/JM-Brun/wiki-knowledge/pull/602). La fiche canonique `src-elkan-foundations-cost-sensitive-learning-2001` et son entrée de registre ont été ajoutées par la PR [#618](https://github.com/JM-Brun/wiki-knowledge/pull/618), fusionnée dans `main`. La fiche conserve le statut documentaire `draft` : sa présence dans le dépôt ne vaut pas validation sémantique ni promotion canonique. La relation source → concept et la relation inverse dans la liste `sources` du concept sont toutes deux intégrées dans `main` après fusion de [PR #623](https://github.com/JM-Brun/wiki-knowledge/pull/623). Leur présence dans le registre a été vérifiée ; les contrôles privés de cette PR n'ont toutefois pas été exécutés faute de runner alloué. Berger n'est pas conservé comme source centrale : le périmètre retenu est la décision binaire à coûts asymétriques, pas la théorie générale de la décision bayésienne.

Les localisateurs ont été contrôlés sur le texte auteur : §1 et Eq. (1) pour le coût conditionnel attendu ; §1.1–1.2 pour la cohérence de la matrice et le référentiel des coûts ; §1.3 pour le seuil optimal ; §2 pour la séparation entre apprentissage des probabilités et décision. La formule \(p^*=c_I/c_F\) est redérivée dans l'article sous les hypothèses spécifiques de la maintenance stylisée ; elle ne doit pas être attribuée mot pour mot à Elkan. La fiche Wiki Knowledge reste `draft` : l'intégration documentaire ne constitue pas une validation canonique.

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

## 11. Critères de validation éditoriale

- [x] L'angle narratif est concret et ne masque pas la question scientifique.
- [x] Le concept pivot existant `classification-metrics-and-probability-calibration` est actif et son extension sur le coût conditionnel attendu est intégrée ; la source Elkan reste `draft` ; la relation inverse est maintenant intégrée par #623.
- [x] Les calculs et exemples déterministes sont vérifiés ; les coûts sont des unités abstraites, non des observations.
- [x] Le piège conceptuel est désamorcé avec un contre-exemple et une explication.
- [x] Le transfert clarifie le passage d'une probabilité à une action, et expose la limite d'une décision individuelle sous contrainte de capacité.
- [ ] La correction des exercices teste l'objectif annoncé.
- [x] La durée estimée est comprise entre 7 et 20 minutes (8–9 min), sans remplissage.
- [ ] Le contenu est autonome, sourcé, accessible et sans dépendance à un dépôt privé.


## Mise à jour documentaire — 11 décembre 2026

L'audit de périmètre conclut à une extension du concept existant plutôt qu'à la création d'un concept général de théorie de la décision. Wiki Knowledge PR #618 est fusionnée dans `main` : elle enregistre la fiche source Elkan (2001) et ajoute au concept actif la minimisation du coût conditionnel attendu et le seuil binaire `C_FP/(C_FP+C_FN)` sous les hypothèses indiquées. La dérivation de maintenance `p*=c_I/c_F` reste distincte et dépend de l'hypothèse de prévention parfaite.

La source Elkan reste `draft`. Au moment de cette mise à jour, les workflows de #618 étaient signalés sans étapes ni logs exploitables ; la fusion ne prouvait donc pas que les contrôles privés avaient été exécutés. La relation inverse du concept vers Elkan a ensuite été intégrée par Wiki Knowledge PR #623, fusionnée le 11 décembre 2026 ; voir la rectification documentaire ci-dessous. L'article conserve `draft: true`, le manifeste `outline` ; aucune publication ni validation éditoriale n'est demandée par cette mise à jour.


## Mise à jour de suivi — 11 décembre 2026

Wiki Knowledge PR #623, qui ajoute la relation inverse entre la fiche Elkan et le concept `classification-metrics-and-probability-calibration`, a été fusionnée dans `main` le 11 décembre 2026 (merge commit `08302df6d732d3f6f91933c96ffa68b89df03a58`). La présence des deux côtés a été vérifiée dans `wiki/REGISTRY.yml` : l'entrée concept référence `src-elkan-foundations-cost-sensitive-learning-2001` et l'entrée source référence le concept. Les contrôles de cette PR avaient échoué avant attribution d'un runner (`runner_id=0`, sans étapes ni logs exploitables) ; la fusion ne doit donc pas être présentée comme une validation CI. La fiche Elkan reste `draft` et le concept conserve son statut actuel. Le premier jet J24 reste en draft ; les vérifications éditoriales et de rendu restent à effectuer.


## Rectification documentaire — 13 décembre 2026

Le suivi précédent indiquait que Wiki Knowledge #623 était encore ouverte. Cette information est obsolète : la PR a été fusionnée dans `main` le 11 décembre 2026. La relation est maintenant réciproque dans le registre canonique : la page concept et son entrée de registre listent la source Elkan, tandis que la fiche et l'entrée de registre de la source pointent vers `classification-metrics-and-probability-calibration`.

Cette correction ne modifie aucun statut de cycle de vie. La source Elkan conserve `lifecycle: draft`. Les workflows de #623 ont échoué avant attribution du runner ; il ne faut pas assimiler la fusion à une validation automatisée. J24 conserve `draft: true` et le manifeste reste `outline`. La revue du rendu réel, l'accessibilité et la validation éditoriale humaine restent à effectuer.
