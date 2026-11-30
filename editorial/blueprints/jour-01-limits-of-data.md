# Story blueprint — Jour 1 : ce que les chiffres ne savent pas voir

**Statut :** blueprint v2 — modélisation éditoriale et pédagogique ; pas encore un article publiable.

**État de production (2026-11-30) :** l'ancienne version est archivée sous `editorial/archive/calendar-2026/jour-01/` (PR #281). Le nouveau brouillon est rédigé dans `editorial/drafts/calendar-2026/jour-01-limits-of-data.qmd` ; il contient environ 2 111 mots selon un comptage mécanique du brouillon (balises et URL exclues ; texte SVG, légendes et sources inclus). Les trois schémas sont intégrés (PR #285) et la distinction proxy/cible et la sémantique du schéma ont été précisées (PR #287 et #288). Les affirmations principales ont été contrôlées directement contre Nguyen et Fazelpour & Danks (2026-11-30) ; une seconde revue éditoriale et les validations de rendu restent nécessaires. Le brouillon reste hors du site public ; le rendu réel, la durée de lecture et l'accessibilité restent à valider.
**Sources principales :** C. Thi Nguyen, “The Limits of Data”, *Issues in Science and Technology*, vol. XL, no. 2, Winter 2024, https://issues.org/limits-of-data-nguyen/ ; Sina Fazelpour et David Danks, “Algorithmic bias: Senses, sources, solutions”, *Philosophy Compass*, 16(8), e12760, 2021, https://doi.org/10.1111/phc3.12760
**Modèle documentaire :** [Wiki Knowledge — limits-of-data-and-value-capture](https://github.com/JM-Brun/wiki-knowledge/blob/main/wiki/syntheses/limits-of-data-and-value-capture.md)
**Fiches source :** [Nguyen](https://github.com/JM-Brun/wiki-knowledge/blob/main/wiki/sources/nguyen-the-limits-of-data-2024.md) ; [Fazelpour & Danks](https://github.com/JM-Brun/wiki-knowledge/blob/main/wiki/sources/fazelpour-danks-algorithmic-bias-2021.md)

## 1. Décision éditoriale

- **Titre recommandé :** Ce que les chiffres ne savent pas voir
- **Sous-titre :** Pourquoi rendre le monde mesurable, c'est aussi choisir ce qui compte.
- **Question directrice :** Que perd-on lorsqu'on transforme une réalité complexe en données comparables, puis ces données en critères de décision ?
- **Promesse lecteur :** comprendre comment la standardisation rend les données puissantes à grande échelle, pourquoi elle filtre certains aspects du réel, et comment les indicateurs peuvent finir par redéfinir ce qu'une institution appelle une réussite.
- **Public :** lecteur curieux, sans prérequis technique.
- **Durée :** 12 minutes estimées selon le compteur du site (180 mots/minute ; durée à confirmer au rendu Quarto).
- **Rôle dans le calendrier :** ouverture transversale ; installer une grille critique qui sera réutilisable dans les articles suivants, sans en faire un prérequis technique.
- **Ton :** enquête intellectuelle, concret, non polémique. Ne pas adopter une posture anti-data ou anti-IA.

## 2. Thèse éditoriale

Les données à grande échelle sont puissantes parce qu'elles sont portables, standardisées et agrégeables. Ces propriétés supposent des choix de collecte, de catégories et de procédures qui rendent certaines informations comparables tout en en filtrant d'autres. Quand un indicateur devient une cible institutionnelle, il peut aussi transformer la valeur qu'il devait aider à apprécier.

### Ce que l'article doit démontrer

1. La standardisation résout un vrai problème : comparer, coordonner et décider entre des contextes éloignés.
2. Ce gain a un coût : le contexte, la nuance et certaines expertises ne voyagent pas aussi facilement que les nombres.
3. Les catégories ne sont pas de simples contenants : elles fixent ce qui sera enregistré et oublié.
4. La reproductibilité d'une procédure n'assure pas qu'elle mesure le phénomène le plus pertinent.
5. Les indicateurs ne sont pas seulement des résumés : lorsqu'ils guident les ressources et les comportements, ils peuvent devenir des définitions pratiques de la réussite.
6. La réponse est d'interroger les choix et de confronter plusieurs méthodes, pas de renoncer aux données.

### Garde-fous

- Ne pas présenter les données comme intrinsèquement fausses ou inutiles.
- Ne pas confondre biais d'échantillonnage, perte de contexte, choix de classification et capture de valeur.
- Ne pas assimiler reproductibilité, exactitude et pertinence.
- Ne pas assimiler *value capture* à Goodhart ou au gaming d'indicateurs.
- Ne pas idéaliser les méthodes qualitatives ni l'expertise locale.
- Distinguer les arguments de Nguyen, ses anecdotes, les exemples historiques rapportés et les travaux secondaires qu'il cite.

## 3. Architecture narrative recommandée

Le récit utilise une accroche courte, puis un fil d'application principal sur la définition du « succès étudiant » dans un système prédictif. Les autres exemples sont des éclairages ponctuels, pas une succession de mini-essais.

| Partie | Question / tension | Fonction narrative | Contenu et preuve | Budget |
|---|---|---|---|---:|
| 0. Une œuvre est-elle bonne parce qu'on la regarde longtemps ? | Les heures d'engagement peuvent-elles représenter la qualité artistique ? | Accroche qui rend immédiatement visible l'écart entre valeur et indicateur | Anecdote rapportée par Nguyen ; signaler explicitement qu'il s'agit d'une conversation, pas d'un audit de Netflix | 120 mots |
| 1. Pourquoi les données doivent-elles voyager ? | Pourquoi ne pas conserver toute la richesse du contexte ? | Faire comprendre le bénéfice avant le coût | Note et commentaire professoral ; portabilité et agrégabilité | 230 mots |
| 2. Le prix de la reproductibilité | Une procédure identique pour tous est-elle nécessairement la plus exacte ? | Introduire l'objectivité mécanique comme mécanisme institutionnel de la décontextualisation | Définition de Nguyen ; seuil d'alcoolémie ou âge légal, un seul exemple développé | 180 mots |
| 3. Les cases décident aussi de ce qu'on oublie | Qui choisit les catégories ? | Montrer que le filtre est aussi classificatoire et politique | Catégories du recensement ; granularité de l'ICD en exemple bref | 220 mots |
| 4. Quand la mesure devient la définition du succès | Que se passe-t-il quand l'indicateur pilote les décisions ? | Point culminant : passer de la représentation à la transformation des valeurs | Cas de réussite étudiante et objectifs ML rapporté par Nguyen via Fazelpour et Danks ; définir *value capture* | 300 mots |
| 5. Réintroduire ce que les chiffres ne voient pas | Faut-il abandonner les données ? | Résolution nuancée et grille de transfert | Questions de provenance/catégories/intérêts et pluralisme méthodologique | 220 mots |
| Conclusion | Que faire la prochaine fois qu'un score prétend résumer une réalité ? | Donner un outil mental mémorisable | 5 questions d'audit | 100 mots |

Les budgets sont des ordres de grandeur ; conserver la durée cible plutôt que remplir artificiellement chaque section.

## 4. Fil conducteur : le succès étudiant dans un système prédictif

L'exemple de la réussite étudiante est le meilleur lien avec les lecteurs intéressés par les données et le machine learning. Il permet de montrer que la définition de la cible précède l'entraînement du modèle. Fazelpour et Danks fournissent une analyse conceptuelle primaire du mécanisme, tandis que Nguyen en donne une illustration plus spécifique.

### Décomposition

- **Valeur visée :** permettre aux étudiants de réussir une expérience éducative riche et bénéfique.
- **Cibles institutionnelles rapportées par Nguyen :** taux de diplomation et taux d'abandon. À l'échelle individuelle, un modèle peut prendre pour cible le statut d'obtention du diplôme ou d'abandon ; un taux est ensuite un indicateur agrégé à l'échelle d'une cohorte.
- **Autres dimensions mentionnées par Nguyen :** santé mentale et richesse des expériences sociales.
- **Choix de cible :** Fazelpour et Danks montrent que les universités peuvent poursuivre plusieurs objectifs (aider les étudiants, réduire les coûts d'abandon, améliorer leur réputation, obtenir des financements) et que la traduction de « réussite » en variables cibles (notes, respect des pairs, prestige de l'employeur, salaire après diplôme) demande des arbitrages entre parties prenantes.
- **Détail rapporté par Nguyen :** des cibles administratives comme diplomation et abandon auraient été privilégiées par rapport à la santé mentale ou l'expérience sociale, et définies par les administrateurs plutôt que les étudiants. La revue de Fazelpour et Danks consultée confirme le problème général de pluralité des objectifs et de spécification des cibles, mais pas explicitement ces détails précis.
- **Conséquence algorithmique :** la cible d'apprentissage est une variable définie en amont. Dans un exemple individuel, le modèle peut estimer la probabilité d'obtenir un diplôme ; le taux de diplomation agrégé reste un indicateur distinct. Le modèle ne découvre pas une définition neutre de la réussite.
- **Risque de value capture :** si les indicateurs guident les ressources et les comportements, ils peuvent devenir la définition pratique du succès.
- **Limite supplémentaire :** une variable prédictive n'est pas nécessairement une cause sur laquelle agir ; ne pas passer d'un score de risque à une intervention sans raisonnement causal.

### Précautions de formulation

Ne pas inventer le dataset, les variables, le modèle, les performances ou le déploiement d'un système particulier. Le scénario étudiant de Fazelpour et Danks est un exemple analytique fil rouge, pas une étude empirique unique d'un modèle réellement déployé. Les détails « administrateurs plutôt qu'étudiants » et « santé mentale / expérience sociale » sont rapportés par Nguyen ; ils ne sont pas explicitement corroborés par la revue primaire consultée.

L'accroche artistique sert à poser le problème du proxy ; le cas étudiant sert à montrer comment le problème se prolonge jusque dans les objectifs de machine learning.

## 5. Modèle conceptuel à enseigner

### Trois filtres

1. **Décontextualisation** — rendre les observations portables et agrégeables, au prix d'une réduction du contexte et de la nuance.
2. **Classification** — transformer la complexité en catégories stables, au prix de distinctions qui ne sont pas conservées.
3. **Métriques et valeurs** — utiliser des indicateurs pour piloter l'action, avec le risque que l'indicateur devienne la valeur institutionnelle.

**Objectivité mécanique** n'est pas un quatrième filtre : c'est une exigence de reproductibilité institutionnelle liée à la décontextualisation.

### Chaîne de production de données

Réalité et pratiques locales  
→ protocole d'observation  
→ catégories et codage  
→ variables et indicateurs  
→ agrégation et comparaison  
→ décision institutionnelle.

### Boucle de capture de valeur

Valeur visée  
→ proxy mesurable  
→ adoption institutionnelle du proxy  
→ optimisation et allocation des ressources autour du proxy  
→ adaptation des comportements  
→ proxy devenu définition pratique du succès.

La chaîne de production décrit des transformations informationnelles ; la boucle de capture décrit une dynamique institutionnelle et normative. Ne pas fusionner les deux schémas.

## 6. Claims et preuves : matrice de traçabilité

| ID | Claim utilisable | Localisateur Nguyen | Statut | Section cible |
|---|---|---|---|---|
| C1 | Engagement et qualité artistique ne sont pas équivalents | Opening, lignes 19–21 | Anecdote + argument de l'auteur | Accroche |
| C2 | Portabilité et agrégabilité impliquent un compromis avec le contexte et la nuance | Decontextualization, lignes 37–48 | Argument conceptuel + exemple professoral | Partie 1 |
| C3 | L'objectivité mécanique vise des résultats reproductibles par différents opérateurs | Decontextualization, lignes 58–60 | Définition de l'auteur | Partie 2 |
| C4 | Reproductibilité et exactitude sont distinctes | Decontextualization, lignes 60–67 | Distinction conceptuelle + exemples | Partie 2 |
| C5 | Les catégories décident de ce qui sera mémorisé et oublié | The politics of classification, lignes 69–87 | Argument conceptuel + exemples rapportés | Partie 3 |
| C6 | Les métriques publiques peuvent évincer des évaluations expertes | Metrics and values, lignes 88–97 | Exemples rapportés | Partie 4, contexte |
| C7 | Value capture désigne la capture et la déformation des valeurs par les métriques institutionnelles | Metrics and values, lignes 98–100 | Définition explicite de Nguyen | Partie 4 |
| C8 | Les cibles ML reflètent les choix de ceux qui définissent le succès | Nguyen, Metrics and values, 100–107 ; Fazelpour & Danks, 3.1, 150–159 | Nguyen rapporte le détail administrateurs/étudiants ; la source primaire confirme les objectifs multiples et la spécification négociée des cibles | Partie 4 |
| C9 | Une variable prédictive ne prescrit pas à elle seule une intervention causale | Fazelpour & Danks, 3.4, 184–198 | Argument conceptuel + exemples de déploiement | Partie 4 ou 5 |
| C10 | La réponse consiste à questionner provenance/catégories/intérêts et à équilibrer les méthodes | What can we do?, lignes 108–120 | Recommandation de l'auteur | Partie 5 |

Chaque claim public doit pointer vers la fiche source Wiki Knowledge, puis vers le localisateur précis de l'article. Les détails administrateurs/étudiants et santé mentale/expérience sociale restent attribués à Nguyen, puisque la revue primaire consultée confirme le mécanisme général mais pas ces détails précis.

## 7. Concepts et relations à modéliser dans Wiki Knowledge

Ne pas créer une page canonique par terme extrait. La synthèse porte le modèle transversal ; les concepts existants sont réutilisés lorsqu'ils couvrent déjà la notion.

| Nœud / notion | Décision provisoire | Relations typées |
|---|---|---|
| Observation et mesure | Réutiliser `data-observation-and-measurement` | fondement de → décontextualisation |
| Décontextualisation | Garder comme mécanisme dans la synthèse | facilite → portabilité ; réduit → sensibilité au contexte |
| Objectivité mécanique | Garder comme notion liée à la décontextualisation | favorise → reproductibilité ; ne garantit pas → exactitude |
| Classification statistique (CONCEPT-002) | Lien de contraste seulement | distinction avec → politique des catégories |
| Politique des systèmes de classification | Garder dans la synthèse en attendant des sources primaires | sélectionne → distinctions mémorisées |
| Métriques de classification / évaluation ML (CONCEPT-004, CONCEPT-006) | Réutiliser sans les confondre avec la valeur sociale visée | mesure → propriété opérationnelle du modèle |
| Validité de construit / proxy | Relier aux pages mesure et évaluation ; vérifier avant nouvelle page | approxime → construit |
| Value capture | Garder dans la synthèse jusqu'à ingestion complémentaire | transforme → définition pratique de la valeur |
| Pluralisme méthodologique | Conclusion transversale, pas de page autonome immédiate | complète / met en tension → méthodes quantitatives |

Les relations doivent être ajoutées aux pages canoniques uniquement après revue de leur contenu. Les tags ne remplacent pas les relations sémantiques.

## 8. Visualisations nécessaires

Limiter à trois visuels, chacun avec une question précise.

1. **Pipeline de production des données** : réalité → observation → catégories → indicateurs → agrégation → décision. Sous chaque étape, montrer le gain et l'information filtrée. Fonction : rendre visible la décontextualisation.
2. **Construit / variable / proxy / cible** : distinguer la réussite éducative, le statut individuel d'obtention du diplôme, son rôle de proxy partiel et la cible d'apprentissage (statut individuel oui/non), en distinguant la probabilité prédite et le taux agrégé à l'échelle d'une cohorte. Rappeler que le taux de diplomation est une agrégation à l'échelle d'une cohorte. Expliciter que la même variable observée peut être à la fois proxy du construit et cible du modèle : il s'agit de deux rôles, pas de deux variables. Fonction : empêcher la confusion entre construit, mesure, indicateur agrégé et cible d'apprentissage.
3. **Boucle de value capture** : valeur visée → proxy → adoption → optimisation → adaptation → proxy comme définition pratique du succès. Fonction : montrer la dynamique, pas seulement la perte d'information.

Les visuels doivent rester lisibles sur mobile, comporter une légende explicative et une alternative textuelle. Ne pas illustrer les chiffres de manière décorative.

## 9. Transfert et activité de lecture

En fin d'article, proposer un mini-audit d'un indicateur connu du lecteur (taux de diplomation, clics, temps de réponse hospitalier ou score de satisfaction).

Questions :
1. Quel construit ou quelle valeur cherche-t-on à représenter ?
2. Qui a choisi l'indicateur et les catégories ?
3. Quelles dimensions ne sont pas observées ou disparaissent à l'agrégation ?
4. Que se passe-t-il si cet indicateur devient une cible assortie de conséquences ?
5. Quelle expertise ou méthode complémentaire pourrait révéler ses angles morts ?

Ne pas donner une réponse unique aux questions ouvertes. Le corrigé doit séparer ce que la source affirme, ce qui découle du raisonnement et ce qui reste une hypothèse contextuelle.

## 10. Articulation avec le reste du calendrier

Le jour 1 doit fournir une grille générale, sans pré-enseigner les contenus des jours suivants.

- **Échantillonnage et biais :** distinguer la sélection des observations du filtrage lié à la standardisation et aux catégories.
- **Statistiques descriptives :** distinguer résumé statistique et représentation exhaustive d'une population.
- **Corrélation / covariance :** rappeler qu'une relation statistique ne définit pas à elle seule le construit ou la valeur pertinente.
- **Évaluation ML :** distinguer métrique de performance technique, validité de la cible et valeur sociale de l'objectif.

Ne pas multiplier les liens dans le corps du récit ; privilégier quelques prolongements en fin d'article.

## 11. Critères de validation

### Fond scientifique et documentaire
- [x] Les trois filtres sont correctement distingués.
- [x] L'objectivité mécanique est située dans la décontextualisation, pas présentée comme une section autonome de la source.
- [x] Reproductibilité, exactitude et pertinence sont distinguées.
- [x] Les exemples sont attribués et leur statut probatoire explicité.
- [x] Le cas étudiant/ML est correctement attribué à Nguyen rapportant les travaux de Fazelpour et Danks.
- [x] *Value capture* n'est pas réduit à Goodhart ou au gaming.
- [x] Les contrepoints et la réponse nuancée de Nguyen sont présents.
- [x] Les claims ont été confrontés aux sources et localisateurs primaires/secondaires indiqués ; cette vérification documentaire n'est pas une revue indépendante par un pair.

### Progression pédagogique
- [x] L'accroche pose une question compréhensible sans prérequis.
- [x] Le bénéfice de la standardisation est expliqué avant ses coûts.
- [x] La progression relie portabilité, procédures, catégories, métriques et conséquences décisionnelles.
- [x] Le cas étudiant/ML porte la seconde moitié du récit.
- [x] Le brouillon distingue construit, variable observée, proxy et cible ; une même variable observée peut remplir les rôles de proxy et de cible.
- [x] La cible individuelle est distinguée de la probabilité prédite et du taux agrégé.
- [x] Le schéma de capture de valeur distingue le proxy individuel (statut de diplomation) de l'indicateur institutionnel agrégé (taux de diplomation).
- [x] Le transfert final propose cinq questions utilisables pour examiner un indicateur sans prérequis spécialisé.

### Édition et publication
- [x] Comptage mécanique du brouillon : 2 111 mots, environ 12 minutes à 180 mots/minute ; durée à confirmer sur le rendu final.
- [x] Trois visuels sont intégrés au brouillon, avec titres, descriptions et légendes.
- [x] Rendu Quarto dédié dans un projet temporaire isolé, sans inclusion dans `dist` ni dans l'artefact Pages.
- [x] Vérifier dans le HTML rendu les trois SVG, leurs titres/descriptions accessibles, leurs éléments graphiques et les trois régions de défilement focusables ; aucun lien d'ancrage interne cassé.
- [x] Contrôle statique des couples texte/fond utilisés dans les SVG : les contrastes vérifiés dépassent 4,5:1.
- [x] Appliquer aux schémas une largeur minimale mobile de 1 200 px pour préserver la taille native des libellés, avec défilement horizontal.
- [ ] Contrôle visuel navigateur sur desktop et mobile, vérification du défilement réel, du clavier et des technologies d'assistance.
- [x] Les PR #281, #282, #283, #285, #287, #288, #290, #291, #292 et #293 sont fusionnées ; l'ancienne version sur les capteurs est archivée.
- [x] Les contrôles CI et le build de validation du calendrier Quarto sont passés sur la PR #288.
- [x] Effectuer un rendu Quarto spécifique du nouveau brouillon et vérifier la langue française, les titres, les schémas, les ancrages internes et l'absence d'inclusion dans le site publié.
- [ ] Vérifier la durée de lecture sur le rendu final et les liens externes lors de la relecture éditoriale.
- [ ] Adapter le contenu au format de la route publique du calendrier, puis vérifier navigation, index FR/EN et liens entre journées.
- [ ] Ne remplacer la page publique du jour 1 qu'après validation documentaire, pédagogique et technique.

## 12. État de production et prochaines validations

Le brouillon courant est `editorial/drafts/calendar-2026/jour-01-limits-of-data.qmd`. Il comporte trois schémas SVG et environ 2 111 mots selon le comptage mécanique (balises et URL exclues, texte SVG, légendes et sources inclus), soit environ 12 minutes à 180 mots/minute. Cette durée n'a pas encore été confirmée sur le rendu final.

L'ancienne version consacrée aux capteurs est conservée dans `editorial/archive/calendar-2026/jour-01/`. Les PR #281, #282, #283, #285, #287, #288, #290, #291, #292 et #293 sont fusionnées dans `main`. La PR #288 a corrigé la sémantique du construit, de la variable observée, du proxy et de la cible. La PR #290 a synchronisé le présent blueprint avec l'état réel du travail. La PR #291 a corrigé une incohérence résiduelle dans le schéma de capture de valeur : le proxy est le statut individuel, tandis que le taux de diplomation est l'indicateur agrégé suivi par l'institution. Les contrôles qualité et les builds de validation (Astro, Knowledge Stories et rendu du calendrier Quarto) des PR #288, #291 et #293 ont réussi. La PR #293 ajoute un rendu privé automatisé du brouillon ; ce rendu a révélé puis corrigé la troncature du deuxième SVG, causée par une ligne vide dans le bloc HTML brut. Le fichier rendu contient désormais les trois SVG complets et accessibles. La PR #293 applique aussi une largeur minimale de 1 200 px aux schémas sur mobile. Le job de déploiement a été ignoré parce qu'il s'agissait d'un événement de pull request : cela ne constitue pas une publication du nouveau brouillon.

La route publique `calendar/days/jour-01.qmd` contient toujours l'enquête sur les capteurs. Le nouveau texte n'a pas encore été substitué à cette page. Le fond documentaire, la structure du brouillon et son rendu Quarto isolé ont été contrôlés. Le HTML de prévisualisation a été archivé comme artefact GitHub Actions (run `46434919824`, artefact `15385283712`, expiration le 7 décembre 2026) : https://github.com/JM-Brun/knowledge-stories/actions/runs/46434919824/artifacts/15385283712. Le contrôle DOM confirme trois SVG complets, chacun avec titre et description, trois régions focusables et aucun ancrage interne cassé. Les contrastes des couples testés dépassent 4,5:1. Le contrôle visuel réel dans un navigateur, le défilement sur appareil mobile et l'essai avec des technologies d'assistance restent à faire.

Restent à effectuer, dans cet ordre :

1. **Contrôle visuel et accessibilité** : ouvrir l'artefact privé sur desktop et mobile ; vérifier les dimensions réelles, le défilement horizontal, le focus clavier et les alternatives avec les technologies d'assistance. Les contrôles statiques et le rendu Quarto sont passés, mais ils ne remplacent pas cette inspection.
2. **Contrôle éditorial final** : relire le rendu, vérifier les transitions, la cohérence des exemples, les liens externes et la durée de lecture effective ; corriger uniquement les problèmes observés, sans ajouter de développements qui alourdiraient le récit.
3. **Adaptation au calendrier** : préparer une modification distincte de `calendar/days/jour-01.qmd`, en respectant ses composants, métadonnées, références, exercices, navigation et liens. Conserver l'ancienne version archivée et ne pas supprimer de contenu utile lors de l'adaptation.
4. **Validation d'intégration** : vérifier les index FR/EN, le calendrier, les liens entre journées, les exercices et les contrôles de publication. Les autres journées du calendrier ne sont pas considérées comme prêtes : elles devront faire l'objet de leurs propres audits et améliorations. Leur état ne doit pas être masqué par la validation du jour 1.
5. **Décision de publication** : publier le nouveau jour 1 uniquement après validation de son rendu, de son contenu et de son intégration ; cette décision ne vaut pas validation des autres journées.

La ligne éditoriale reste inchangée : une accroche courte, le bénéfice de la standardisation avant ses coûts, puis le cas étudiant comme fil conducteur vers la capture de valeur et une grille de transfert.
